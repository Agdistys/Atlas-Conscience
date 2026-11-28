import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {accessTariffPair,assertAccessTariffChoice} from '../server/selected-tolls/gates.mjs';
import {declaredSectionTariff} from '../server/selected-tolls/tariffs.mjs';
import {createSelectedTollSession} from '../server/selected-tolls/session.mjs';
import {accessNetwork,time} from './helpers/selected-toll-access.mjs';
const w={window:{}};vm.runInNewContext(fs.readFileSync('DragonRoute/config.js','utf8'),w);const catalogue=w.window.DRAGONROUTE_TARIFFS,inventory=w.window.DRAGONROUTE_TOLL_GATES;
const section={key:'public-archived-chanas-tain',coordinates:JSON.parse(fs.readFileSync('tests/fixtures/selected-tolls/access-price-geometry.json')).coordinates};
const access={entryId:'mte2025-348',exitId:'mte2025-226',entryLabel:'Chanas',exitLabel:'Tain',source:inventory.source,referenceDate:inventory.referenceDate,coverage:'ROUTED_ENDPOINTS_NOT_PHYSICAL_VALIDATION'};
const binding=()=>accessTariffPair(section,access,inventory,catalogue);
test('archived Chanas–Tain aligns both chosen access identities and ordered tariff names, without certifying a price',()=>{
 const b=binding();assert.equal(b.coverage,'ACCESS_MATCHED_DECLARATION_REQUIRED');assert.deepEqual(b.located.rows.map(x=>x.id),[access.entryId,access.exitId]);assert.equal(b.pair.entryLabel,'A7 · CHANAS');assert.equal(b.pair.exitLabel,'A7 · TAIN');assert.equal(b.amount,undefined);
 for(const [vehicleClass,cents]of [['1',270],['2',410]]){const r=declaredSectionTariff(catalogue,{...b.pair,confirmed:true},{date:'2026-11-28',vehicleClass},section.key,time);assert.equal(r.cents,cents);assert.equal(r.coverage,'DECLARED_NOT_ROUTE_VERIFIED')}
});
test('unrouted candidates and stale inventory identities cannot attach a price',()=>{
 for(const change of [{coverage:'CANDIDATE'},{source:'https://example.org/other'},{referenceDate:'2024-01-01'},{entryId:'other'},{exitId:'other'},{entryLabel:'Vienne'},{exitLabel:'Valence Nord'},{entryId:'',exitId:''}])assert.equal(accessTariffPair(section,{...access,...change},inventory,catalogue),null);
});
test('a single chosen boundary still requires two unambiguous ordered geographic candidates',()=>{
 for(const side of ['entry','exit']){const c={...access,[side+'Id']:'',[side+'Label']:'Initial'};assert.ok(accessTariffPair(section,c,inventory,catalogue));const i=structuredClone(inventory);i.gates=i.gates.filter(g=>g.id!==access[side+'Id']);assert.equal(accessTariffPair(section,c,i,catalogue),null)}
});
test('reversing the route does not infer an unpublished reverse tariff',()=>assert.equal(accessTariffPair({...section,coordinates:[...section.coordinates].reverse()},{...access,entryId:access.exitId,exitId:access.entryId,entryLabel:access.exitLabel,exitLabel:access.entryLabel},inventory,catalogue),null));
test('matching names in the middle of a route are not its selected entry and exit',()=>{
 const coordinates=[[section.coordinates[0][0],section.coordinates[0][1]+.005],...section.coordinates];assert.equal(accessTariffPair({...section,coordinates},access,inventory,catalogue),null);
});
test('nearby opposite carriageways and extra gates do not become a payment certificate',()=>{
 const i=structuredClone(inventory),g=i.gates.find(x=>x.id===access.entryId);g.positions=g.positions.map(p=>[p[0],p[1]+.0001,...p.slice(2)]);const b=accessTariffPair(section,access,i,catalogue);assert.ok(b);assert.equal(b.coverage,'ACCESS_MATCHED_DECLARATION_REQUIRED');assert.equal(b.verified,undefined);
 i.gates.push({...g,id:'ambiguous'});assert.equal(accessTariffPair(section,access,i,catalogue),null);
});
test('multiple tariff names or a non-interchange chosen endpoint stay unqualified',()=>{
 const c=structuredClone(catalogue);c.networks.AREA.gates.push('CHANAS');assert.equal(accessTariffPair(section,access,inventory,c),null);
 const i=structuredClone(inventory);i.gates.find(g=>g.id===access.entryId).type='Barriere';assert.equal(accessTariffPair(section,access,i,catalogue),null);
});
test('invalid inputs and copies do not mutate source identities',()=>{
 const before=JSON.stringify([section,access,inventory,catalogue]);assert.equal(accessTariffPair(null,access,inventory,catalogue),null);assert.equal(accessTariffPair(section,access,null,catalogue),null);const b=binding();b.pair.entry=999;b.located.rows[0].id='changed';assert.equal(JSON.stringify([section,access,inventory,catalogue]),before);assert.ok(binding());
});
test('a manual tariff for another entry, exit or network is rejected for shortened accesses',()=>{
 const b=binding();assert.doesNotThrow(()=>assertAccessTariffChoice(section,access,inventory,catalogue,b.pair));
 for(const change of [{entry:122},{exit:120},{network:'AREA'}])assert.throws(()=>assertAccessTariffChoice(section,access,inventory,catalogue,{...b.pair,...change}),e=>e.code==='ACCESS_TARIFF_MISMATCH');
 assert.doesNotThrow(()=>assertAccessTariffChoice(section,access,inventory,catalogue,null));assert.doesNotThrow(()=>assertAccessTariffChoice(section,null,inventory,catalogue,{network:'ASF',entry:122,exit:120}));
});
async function setup(){const n=accessNetwork();n.inventory.gates.forEach((g,i)=>g.name=['Chanas','Tain'][i]);const s=createSelectedTollSession({...n,tariffs:catalogue});const initial=await s.compare(),short=await s.shorten(initial.sections[0].id,{entryId:'access-0',exitId:'access-1'});return {n,s,short,choice:{network:'ASF',entry:109,exit:119,confirmed:true}}}
test('session rejects a mismatched declared amount before routing, preserving unknown as an option',async()=>{
 const {n,s,short,choice}=await setup(),calls=n.calls.length;await assert.rejects(s.choose(short.sections[0].id,{tariffChoice:{...choice,entry:122,exit:120}}),e=>e.code==='ACCESS_TARIFF_MISMATCH');assert.equal(n.calls.length,calls);assert.throws(()=>s.confirm());const p=await s.choose(short.sections[0].id);assert.equal(p.proposal.estimate,null);
});
test('matching declared access prices survive explicit adoption with a separate unknown certified price',async()=>{
 const {s,short,choice}=await setup();const p=await s.choose(short.sections[0].id,{tariffChoice:choice});assert.equal(p.proposal.estimate.cents,270);const a=s.confirm();assert.equal(a.selection.estimate.sectionKey,short.sections[0].key);assert.equal(a.selection.price,null);assert.equal(a.selection.accessChoice.entryId,'access-0');
});
test('access match never satisfies a strict ceiling and never carries an old confirmation to changed context',async()=>{
 const {n,s,short,choice}=await setup(),calls=n.calls.length;await assert.rejects(s.choose(short.sections[0].id,{tariffChoice:choice,maxCents:300}),e=>e.code==='PRICE_LIMIT');assert.equal(n.calls.length,calls);await s.choose(short.sections[0].id,{tariffChoice:choice});n.state.context.vehicleClass='2';assert.throws(()=>s.confirm(),/changé/);
});
