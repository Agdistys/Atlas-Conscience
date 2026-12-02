import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {road,start,end} from './helpers/navigation.mjs';
const c={structuredClone};vm.createContext(c);vm.runInContext(fs.readFileSync('DragonRoute/app.js','utf8').split('// BEGIN GUIDANCE MODEL\n')[1].split('// END GUIDANCE MODEL')[0],c);
const nodes=[start,end].map(p=>({point:[p[1],p[0]]})),model=()=>c.guidanceModel(road(),'osrm',nodes),now=1800000000000,fix=(p,t=now,accuracy=5)=>({coords:{longitude:p[0],latitude:p[1],accuracy},timestamp:t});
for(const provider of ['ign','osrm'])test('guidage : réponse réelle archivée '+provider,()=>{const f=JSON.parse(fs.readFileSync('tests/fixtures/navigation/'+provider+'-public.json'));assert.match(f.url,/^https:/);const r=provider==='ign'?{...f.data,legs:f.data.portions}:f.data.routes[0],m=c.guidanceModel(r,provider,[{point:[45.1866,5.7355]},{point:[45.1435,5.7192]}]);assert.ok(m.steps.length>10);assert.ok(m.meters>5000);assert.ok(m.steps.every(s=>typeof s.text==='string'))});
test('guidage : manœuvres serveur, distance à la prochaine instruction et arrivée confirmée',()=>{const m=model();let s=c.guidanceTrack(m,{status:'waiting'},fix(start),now);assert.equal(s.status,'active');assert.match(s.next.text,/gauche/);assert.ok(s.next.distance>390);s=c.guidanceTrack(m,s,fix([5.005,45],now+30000),now+30000);assert.match(s.next.text,/gauche/);assert.ok(s.next.distance<1);s=c.guidanceTrack(m,s,fix(end,now+90000),now+90000);assert.equal(s.status,'active');s=c.guidanceTrack(m,s,fix(end,now+92000),now+92000);assert.equal(s.status,'arrived');assert.equal(s.next,null)});
test('guidage : étape intermédiaire distincte de la destination',()=>{const pts=[start,[5.005,45.005],[5.01,45.01]],m=c.guidanceModel(road(pts),'osrm',pts.map(p=>({point:[p[1],p[0]]})));let s=c.guidanceTrack(m,null,fix(pts[1]),now);s=c.guidanceTrack(m,s,fix(pts[1],now+2000),now+2000);assert.equal(s.status,'stop');assert.equal(s.leg,0);s=c.guidanceTrack(m,{...s,leg:1,last:null},fix(pts[1],now+4000),now+4000);assert.equal(s.status,'active');assert.ok(s.remaining>800)});
test('guidage : aucune instruction avec position douteuse',()=>{for(const raw of [null,fix(start,now-15001),fix(start,now+3001),fix(start,now,51),fix([NaN,45]),fix([181,45]),fix(start,now,-1)]){const s=c.guidanceTrack(model(),null,raw,now);assert.equal(s.status,'uncertain');assert.equal(s.next,null)}});
test('guidage : jitter isolé, écart durable et retour sur route',()=>{const m=model();let s=c.guidanceTrack(m,null,fix(start),now);s=c.guidanceTrack(m,s,fix([5.02,45.02],now+1000),now+1000);assert.equal(s.status,'uncertain');s=c.guidanceTrack(m,s,fix([5.02,45.02],now+4000),now+4000);assert.equal(s.status,'uncertain');s=c.guidanceTrack(m,s,fix([5.02,45.02],now+7000),now+7000);assert.equal(s.status,'offroute');s=c.guidanceTrack(m,s,fix(start,now+8000),now+8000);assert.equal(s.status,'active');assert.equal(s.offCount,0)});
test('guidage : date dupliquée et saut instantané ne font pas progresser',()=>{const m=model(),s=c.guidanceTrack(m,null,fix(start),now);assert.equal(c.guidanceTrack(m,s,fix(end),now).ignored,true);const jump=c.guidanceTrack(m,s,fix(end,now+1000),now+1000);assert.equal(jump.status,'uncertain');assert.equal(jump.progress,s.progress)});
test('guidage : corruption du tracé, étapes ou totaux refusée',()=>{for(const mutate of [r=>delete r.legs,r=>r.legs.pop(),r=>r.legs[0].steps.pop(),r=>r.legs[0].steps[1].maneuver.type='unknown',r=>delete r.legs[0].steps[1].maneuver.modifier,r=>r.legs[0].steps[1].maneuver.location=[1,1],r=>r.distance+=30,r=>r.duration+=30,r=>r.legs[0].steps[0].distance+=50,r=>r.geometry.coordinates[1]=[6,46],r=>r.legs[0].steps[1].geometry.coordinates[0]=[4,44]]){const r=road();mutate(r);assert.throws(()=>c.guidanceModel(r,'osrm',nodes))}});
test('guidage : rond-point avec sortie vérifiée et direction inconnue refusée',()=>{assert.match(c.guidanceInstruction({type:'roundabout',exit:3},'Rue'),/sortie 3/);assert.throws(()=>c.guidanceInstruction({type:'roundabout'},''));assert.throws(()=>c.guidanceInstruction({type:'turn',modifier:'unknown'},''));assert.equal(c.guidanceInstruction({type:'turn',modifier:'uturn'},''),'Faire demi-tour')});
test('guidage : deux tracés proches mais distincts ne sont pas interchangeables',()=>{const a=road(),b=structuredClone(a);assert.equal(c.guidanceSameTrace(a,b),true);b.geometry.coordinates[1][0]+=.0001;assert.equal(c.guidanceSameTrace(a,b),false)});
test('guidage : embranchement spatialement ambigu suspend la consigne',()=>{const m=model();m.segments.push({...m.segments[0],at:500});const s=c.guidanceTrack(m,null,fix(start),now);assert.equal(s.status,'uncertain');assert.equal(s.next,null)});
test('guidage : paramètres de véhicule et nombre de points bornés',()=>{assert.throws(()=>c.guidanceModel(road(),'ors',nodes));assert.throws(()=>c.guidanceModel(road(),'osrm',[]));assert.throws(()=>c.guidanceModel(road(),'osrm',Array(13).fill(nodes[0])))});


test('guidage : retour en arrière durable permet le recalcul',()=>{const m=model();let s=c.guidanceTrack(m,null,fix([5.005,45.003]),now);for(const seconds of [1,4,7])s=c.guidanceTrack(m,s,fix([5.003,45],now+seconds*1000),now+seconds*1000);assert.equal(s.status,'offroute');assert.match(s.message,/Retour en arrière/);assert.equal(s.next,null)});

const loopFixture=JSON.parse(fs.readFileSync('tests/fixtures/navigation/ign-station-loop-public.json')),loopParams=new URL(loopFixture.url).searchParams,loopNodes=[loopParams.get('start'),...loopParams.get('intermediates').split('|'),loopParams.get('end')].map(p=>({point:p.split(',').map(Number).reverse()})),loopModel=()=>c.guidanceModel({...loopFixture.data,legs:loopFixture.data.portions},'ign',loopNodes);
test('guidage : boucle réelle après station, départ connu sans saut vers le retour',()=>{const m=loopModel(),p=m.ends[0].point,raw=fix(p),unknown=c.guidanceTrack(m,{leg:1,progress:0},raw,now);assert.equal(unknown.status,'uncertain');const entry=c.guidanceNextLeg(m,{status:'stop',leg:0,progress:m.ends[0].at}),s=c.guidanceTrack(m,entry,raw,now);assert.equal(s.status,'active');assert.equal(s.progress,m.ends[0].at);assert.equal(s.entry,null);const later=c.guidanceTrack(m,s,fix(p,now+3000),now+3000);assert.equal(later.status,'active');assert.equal(later.progress,s.progress)});
test('guidage : une entrée de portion ne peut provenir d’une étape non atteinte',()=>{const m=loopModel();for(const state of [{status:'active',leg:0},{status:'stop',leg:1},{status:'stop',leg:-1}])assert.throws(()=>c.guidanceNextLeg(m,state));const p=m.ends[0].point,entry=c.guidanceNextLeg(m,{status:'stop',leg:0});entry.entry.leg=0;assert.equal(c.guidanceTrack(m,entry,fix(p),now).status,'uncertain')});

test('guidage : pictogramme issu de la manœuvre structurée, jamais du nom de rue',()=>{
 const r=road();r.legs[0].steps[1].name='Rue à droite';const m=c.guidanceModel(r,'osrm',nodes);
 assert.equal(m.steps[1].modifier,'left');assert.equal(c.guidanceSymbol(m.steps[1]),'↰');
 assert.equal(c.guidanceSymbol({type:'roundabout',exit:3}),'⟲');assert.equal(c.guidanceSymbol({type:'arrive'}),'⚑');assert.equal(c.guidanceSymbol({type:'turn',modifier:'uturn'}),'↶');
});

for(const destination of ['finale','étape'])test('continuité GPS : arrivée '+destination+' après silence exige une nouvelle proximité',()=>{
 const points=destination==='finale'?[start,end]:[start,end,[5.01,45.01]],m=c.guidanceModel(road(points),'osrm',points.map(p=>({point:[p[1],p[0]]})));
 let s=c.guidanceTrack(m,null,fix(end),now);s=c.guidanceTrack(m,s,fix(end,now+20000),now+20000);
 assert.equal(s.status,'active');assert.equal(s.nearSince,now+20000);
 s=c.guidanceTrack(m,s,fix(end,now+22000),now+22000);assert.equal(s.status,destination==='finale'?'arrived':'stop');
});
test('continuité GPS : sortie de route après silence exige trois observations récentes',()=>{
 const m=model(),p=[5.02,45.02];let s=null;
 for(const dt of [0,3000,20000])s=c.guidanceTrack(m,s,fix(p,now+dt),now+dt);
 assert.equal(s.status,'uncertain');assert.equal(s.offCount,1);assert.equal(s.offSince,now+20000);
 s=c.guidanceTrack(m,s,fix(p,now+23000),now+23000);assert.equal(s.status,'uncertain');
 s=c.guidanceTrack(m,s,fix(p,now+26000),now+26000);assert.equal(s.status,'offroute');
});
test('continuité GPS : intervalle limite et date dupliquée ne créent pas une interruption',()=>{
 const m=model();let s=c.guidanceTrack(m,null,fix(end),now);
 const duplicate=c.guidanceTrack(m,s,fix(end),now+15000);assert.equal(duplicate.ignored,true);assert.equal(duplicate.nearSince,now);
 s=c.guidanceTrack(m,s,fix(end,now+15000),now+15000);assert.equal(s.status,'arrived');
});
test('continuité GPS : incertitude conserve progression et étape, annule seulement les confirmations',()=>{
 const m=model();let s=c.guidanceTrack(m,null,fix([5.005,45.003]),now);s={...s,nearSince:now,offSince:now,offCount:2};
 const uncertain=c.guidanceUncertain(s,'GPS indisponible');assert.equal(uncertain.progress,s.progress);assert.equal(uncertain.leg,s.leg);assert.equal(uncertain.last,s.last);assert.equal(uncertain.next,null);assert.equal(uncertain.remaining,null);assert.equal(uncertain.nearSince,null);assert.equal(uncertain.offCount,0);assert.equal(uncertain.offSince,null);
 const back=c.guidanceTrack(m,uncertain,fix([5.003,45],now+3000),now+3000);assert.equal(back.status,'uncertain');assert.equal(back.offCount,1);assert.match(back.message,/arrière/);
});
test('continuité GPS : position ambiguë annule un écart en cours',()=>{
 const m=model();let s=c.guidanceTrack(m,null,fix(start),now);s={...s,offCount:2,offSince:now};
 m.segments.push({...m.segments[0],at:110});s=c.guidanceTrack(m,s,fix(start,now+3000),now+3000);assert.equal(s.status,'uncertain');assert.equal(s.offCount,0);assert.equal(s.offSince,null);
});
