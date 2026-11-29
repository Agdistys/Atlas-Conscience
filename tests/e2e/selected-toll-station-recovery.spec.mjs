import {test,expect} from '@playwright/test';
import {setupSelectedTollApp as setup} from '../helpers/selected-toll-app.mjs';
import {network,points,time} from '../helpers/selected-tolls.mjs';
import {confirmStationPreview} from '../helpers/dragonroute.mjs';
import {checkOverflow,capture} from '../helpers/inspection.mjs';

async function adopt(page){
 await page.locator('#selectedTollOpen').click();const d=page.getByRole('dialog',{name:'Choisir une portion payante'});
 await d.getByLabel('Classe de péage',{exact:true}).selectOption('1');await d.getByRole('button',{name:'Comparer les parcours',exact:true}).click();await d.getByRole('radio').first().check();await d.getByRole('button',{name:'Calculer cette portion',exact:true}).click();await d.getByRole('button',{name:'Choisir ce trajet',exact:true}).click();
}
async function fixture(page,kind){
 const f=network(),calculate=f.calculate;f.calculate=input=>calculate({...input,coordinates:input.coordinates.map(p=>p[0]===points[1][0]?[p[0],45]:p)});
 const context=await setup(page,{fixture:f});await adopt(page);const original=await page.evaluate(()=>tollTest.snapshot().trip);let rejected=0;
 if(kind==='snapped')await page.route('https://data.economie.gouv.fr/**/records?**',r=>r.fulfill({json:{total_count:2,results:[1,7].map(i=>({id:'S'+i,adresse:'Station publique '+i,cp:'26000',ville:'Test',geom:[i===1?45.0003:45,points[i][0]],e10_prix:1.7,e10_maj:new Date(time).toISOString(),horaires_automate_24_24:'Oui'}))}}));
 else await page.route('https://ouquandqui-routing.d-serant.workers.dev/api/route',r=>{if(r.request().postDataJSON().coordinates.at(-1)[0]!==points[1][0])return r.fallback();rejected++;const status=kind==='restricted'?422:kind==='quota'?429:502,code=kind==='restricted'?'ROAD_ACCESS_RESTRICTED':kind==='quota'?'MINUTE_LIMIT':'UPSTREAM_UNAVAILABLE';return r.fulfill({status,headers:status===429?{'Retry-After':'60'}:{},json:{error:{code}}})});
 return {...context,original,rejected:()=>rejected};
}
for(const kind of ['restricted','snapped'])test('selected toll station recovery: preparation skips '+kind+' access only on explicit continuation',async({page},info)=>{
 const f=await fixture(page,kind);await page.locator('#stationsBtn').click();await expect(page.locator('#stationsBtn')).toBeEnabled();
 await expect(page.locator('#stationCoverageBrief')).toContainText('1 candidates examinées sur 2');await expect(page.locator('#fuelStatus')).toContainText('sans accès calculable');await expect(page.locator('[data-select="S1"]')).toHaveCount(0);
 const count=f.requests.length;await page.waitForTimeout(100);expect(f.requests.length).toBe(count);expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(f.original);expect(await page.evaluate(()=>tollTest.snapshot().stop)).toBeNull();
 await page.locator('#continueStationsBtn').click();await expect(page.locator('[data-select="S7"]')).toBeVisible();await page.locator('[data-select="S7"]').click();await confirmStationPreview(page);const s=await page.evaluate(()=>tollTest.snapshot());expect(s.stop.station.id).toBe('S7');expect(s.stop.via.legs).toHaveLength(2);expect(s.stop.via.tollAttributes.tolls).toEqual(s.trip.base.tollAttributes.tolls);expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(f.before.storage);expect(f.errors).toEqual([]);await checkOverflow(page);await capture(page,info,'station-recovery-'+kind);
});
for(const kind of ['restricted','snapped'])test('selected toll station recovery: guidance can continue after '+kind+' candidate without adopting it',async({page})=>{
 const f=await fixture(page,kind);await page.locator('#guidanceOpen').click();await page.locator('#guidanceStart').click();await page.evaluate(p=>{gpsTest.point=p;gpsTest.callbacks.at(-1).ok({coords:{longitude:p[0],latitude:p[1],accuracy:5,speed:0},timestamp:Date.now()})},points[0]);
 await page.locator('#guidanceFuelOpen').click();await page.locator('#guidanceFuelSearch').click();await expect(page.locator('#guidanceFuelSearch')).toBeEnabled();await expect(page.locator('#guidanceFuelCoverage')).toContainText('1');await expect(page.locator('[data-guidance-station="S1"]')).toHaveCount(0);
 await page.locator('#guidanceFuelMore').click();await expect(page.locator('[data-guidance-station="S7"]')).toBeVisible();await page.locator('[data-guidance-station="S7"]').click();await page.locator('#guidanceFuelApply').click();await expect(page.locator('#guidanceFuelDialog')).toBeHidden();expect(await page.evaluate(()=>tollTest.snapshot().route.legs.length)).toBe(2);expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(f.original);expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(f.before.storage);expect(f.errors).toEqual([]);
});
for(const kind of ['quota','unavailable'])test('selected toll station recovery: '+kind+' service keeps candidate pending without automatic retry',async({page})=>{
 const f=await fixture(page,kind);await page.locator('#stationsBtn').click();await expect(page.locator('#stationsBtn')).toBeEnabled();await expect(page.locator('#stationCoverageBrief')).toContainText('0 candidates examinées sur 2');await expect(page.locator('#fuelStatus')).toContainText('Résultat non concluant');expect(f.rejected()).toBe(1);await page.waitForTimeout(100);expect(f.rejected()).toBe(1);expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(f.original);expect(await page.evaluate(()=>tollTest.snapshot().stop)).toBeNull();expect(f.errors).toEqual([]);
});

for(const mode of ['preparation','guidance'])for(const kind of ['daily','minute'])test('free routing limits: '+mode+' preserves '+kind+' wait and resumes only voluntarily',async({page},info)=>{
 const f=await setup(page);await adopt(page);const before=await page.evaluate(()=>tollTest.snapshot());let denied=0,allow=false;
 await page.route('https://ouquandqui-routing.d-serant.workers.dev/api/route',r=>{
  if(allow||r.request().postDataJSON().coordinates.at(-1)[0]!==points[1][0])return r.fallback();denied++;
  return r.fulfill({status:429,headers:{'Retry-After':kind==='daily'?'43200':'30','Access-Control-Expose-Headers':'Retry-After'},json:{error:{code:kind==='daily'?'DAILY_LIMIT':'MINUTE_LIMIT'}}});
 });
 let status,more,search;
 if(mode==='guidance'){
  await page.locator('#guidanceOpen').click();await page.locator('#guidanceStart').click();await page.evaluate(p=>{gpsTest.point=p;gpsTest.callbacks.at(-1).ok({coords:{longitude:p[0],latitude:p[1],accuracy:5,speed:0},timestamp:Date.now()})},points[0]);
  await page.locator('#guidanceFuelOpen').click();search=page.locator('#guidanceFuelSearch');more=page.locator('#guidanceFuelMore');status=page.locator('#guidanceFuelStatus');
 }else{search=page.locator('#stationsBtn');more=page.locator('#continueStationsBtn');status=page.locator('#fuelStatus')}
 await search.click();await expect(search).toBeEnabled();await expect(status).toContainText(kind==='daily'?'Quota quotidien du service atteint':'Calculs trop rapprochés');expect(denied).toBe(1);
 const requests=f.requests.length;await more.click();await expect(search).toBeEnabled();await expect(status).toContainText(kind==='daily'?'Réessayer après le':'Réessayer dans 30 s');expect(denied).toBe(1);expect(f.requests).toHaveLength(requests);
 allow=true;await page.clock.setFixedTime(new Date(time+(kind==='daily'?61000:31000)));expect(denied).toBe(1);expect(f.requests).toHaveLength(requests);
 // After waiting, guidance reacquires a current position; no freshness threshold is relaxed.
 await (mode==='guidance'?search:more).click();await expect(search).toBeEnabled();
 if(kind==='daily'){await expect(status).toContainText('Quota quotidien du service atteint');expect(f.requests).toHaveLength(requests)}
 else await expect(page.locator(mode==='guidance'?'[data-guidance-station="S1"]':'[data-select="S1"]')).toBeVisible();
 expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(before.trip);expect(await page.evaluate(()=>tollTest.snapshot().stop)).toBeNull();expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(f.before.storage);expect(f.errors).toEqual([]);await checkOverflow(page);await capture(page,info,'free-limit-'+mode+'-'+kind);
});

test('free routing limits: fresh station already compared remains confirmable during a later quota refusal',async({page})=>{
 const f=await setup(page);await adopt(page);await page.locator('#guidanceOpen').click();await page.locator('#guidanceStart').click();await page.evaluate(p=>{gpsTest.point=p;gpsTest.callbacks.at(-1).ok({coords:{longitude:p[0],latitude:p[1],accuracy:5,speed:0},timestamp:Date.now()})},points[0]);await page.locator('#guidanceFuelOpen').click();await page.locator('#guidanceFuelSearch').click();await expect(page.locator('[data-guidance-station="S1"]')).toBeVisible();
 f.control.quota=true;await page.locator('#guidanceFuelMore').click();await expect(page.locator('#guidanceFuelStatus')).toContainText('Calculs trop rapprochés');const calls=f.requests.length;
 await page.locator('[data-guidance-station="S1"]').click();await page.locator('#guidanceFuelApply').click();await expect(page.locator('#guidanceFuelDialog')).toBeHidden();expect(f.requests).toHaveLength(calls);expect(await page.evaluate(()=>tollTest.snapshot().route.legs.length)).toBe(2);expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(f.before.storage);expect(f.errors).toEqual([]);
});
