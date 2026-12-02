async function showGuidanceOptions(page){if(await page.locator('#guidanceMore').isHidden())await page.locator('#guidanceMoreButton').click()}
import {test,expect} from '@playwright/test';
import {setupSelectedTollApp as setup} from '../helpers/selected-toll-app.mjs';
import {points,time,network,rawRoute} from '../helpers/selected-tolls.mjs';
import {detailedRoute} from '../../server/selected-tolls/route-adapter.mjs';
import {confirmStationPreview} from '../helpers/dragonroute.mjs';
import {fixture,begin,fix as standardFix,start,end,road,watches} from '../helpers/navigation.mjs';
import {checkAccessibility,checkOverflow,capture} from '../helpers/inspection.mjs';

async function background(page){
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'))});
}
async function adopt(page,recall=false){
 await page.locator(recall?'#preparedTollReview':'#selectedTollOpen').click();
 const d=page.getByRole('dialog',{name:'Choisir une portion payante'});
 await d.getByLabel('Classe de péage',{exact:true}).selectOption('1');
 await d.getByRole('button',{name:'Comparer les parcours',exact:true}).click();
 await d.getByRole('radio').first().check();
 await d.getByRole('button',{name:'Calculer cette portion',exact:true}).click();
 await d.getByRole('button',{name:'Choisir ce trajet',exact:true}).click();
}
async function tick(page,index,seconds,watch=null){
 await page.clock.setSystemTime(new Date(time+seconds*1000));
 await page.evaluate(({p,watch})=>{gpsTest.point=p;gpsTest.callbacks[watch??gpsTest.callbacks.length-1].ok({coords:{longitude:p[0],latitude:p[1],accuracy:5,speed:10},timestamp:Date.now()})},{p:Array.isArray(index)?index:points[index],watch});
}
async function hardware(page){
 await page.evaluate(()=>{
  gpsTest.cleared=[];gpsTest.wakes=[];gpsTest.released=0;
  navigator.geolocation.clearWatch=id=>gpsTest.cleared.push(id);
  Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{async request(){const lock={release:async()=>gpsTest.released++,addEventListener(){}};gpsTest.wakes.push(lock);return lock}}});
 });
}
async function selectedBegin(page){
 await hardware(page);await page.locator('#guidanceOpen').click();await page.locator('#guidanceVoice').check();await page.locator('#guidanceStart').click();
 await expect.poll(()=>page.evaluate(()=>gpsTest.callbacks.length)).toBe(1);
}
async function terminal(page,status){
 await expect.poll(()=>page.evaluate(()=>tollTest.snapshot().nav?.status)).toBe(status);
 await expect(page.locator('#guidanceInstruction')).toHaveText(status==='stop'?'Arrêt à l’étape':'Arrivée');
 await expect(page.locator('#guidanceStart')).toBeHidden();
}
async function finish(page,info){
 await terminal(page,'arrived');const count=await page.evaluate(()=>gpsTest.callbacks.length),speech=await page.evaluate(()=>gpsTest.spoken.length);
 await background(page);await background(page);await terminal(page,'arrived');
 await expect(page.locator('#guidanceTollDistance')).toHaveText('Trajet terminé');await expect(page.locator('#guidanceRangeAlert')).toBeHidden();
 await tick(page,0,100,count-1);await terminal(page,'arrived');
 expect(await page.evaluate(()=>gpsTest.callbacks.length)).toBe(count);expect(await page.evaluate(()=>gpsTest.spoken.length)).toBe(speech);
 await expect(page.locator('#guidanceContinue')).toBeHidden();await expect(page.locator('#guidanceFuelOpen')).toBeHidden();
 await checkOverflow(page);await checkAccessibility(page,info,'journey-arrival');await capture(page,info,'journey-arrival');
 await page.locator('#guidanceClose').click();await expect(page.locator('#guidanceOpen')).toBeFocused();
 const hw=await page.evaluate(()=>({cleared:gpsTest.cleared,watches:gpsTest.callbacks.length,released:gpsTest.released,wakes:gpsTest.wakes.length}));
 expect(hw.cleared).toEqual(Array.from({length:hw.watches},(_,i)=>i));expect(hw.released).toBe(hw.wakes);
}

test('selected journey: saved portion station autonomy interruptions and final arrival',async({page},info)=>{
 const h=await setup(page,{leaflet:true});await adopt(page);
 await page.locator('#savePreparationBtn').click();await page.locator('#preparedName').fill('Voyage public avec portion');await page.locator('#preparedConfirm').check();await page.locator('#preparedSave').click();await expect(page.locator('#preparedMessage')).toContainText('Préparation enregistrée');
 const storage=await page.evaluate(()=>JSON.stringify({...localStorage}));await page.reload();
 await page.locator('#preparedBtn').click();await page.locator('[data-prepared-show]').last().click();await page.locator('#preparedResumeBtn').click();await page.locator('#goBtn').click();await expect(page.locator('#guidanceOpen')).toBeDisabled();await adopt(page,true);
 await page.locator('#stationsBtn').click();await page.locator('[data-select="S1"]').click();await confirmStationPreview(page);
 const prepared=await page.evaluate(()=>tollTest.snapshot().trip),stop=await page.evaluate(()=>tollTest.snapshot().stop);await selectedBegin(page);await tick(page,0,1);await tick(page,1,10);await tick(page,1,13);await terminal(page,'stop');
 const reached=await page.evaluate(()=>tollTest.snapshot().nav),count=h.requests.length,gets=await page.evaluate(()=>gpsTest.gets);
 // An interrupted draft at the station must neither lose the reached leg nor declare a fill-up.
 await showGuidanceOptions(page);await page.locator('#guidanceRangeOpen').click();await page.locator('#guidanceRangeAmount').fill('999');await background(page);await expect(page.locator('#guidanceRangeDialog')).toBeHidden();await terminal(page,'stop');await background(page);await terminal(page,'stop');
 expect(await page.evaluate(()=>gpsTest.gets)).toBe(gets);await expect(page.locator('#guidanceRangeStatus')).toHaveText('Autonomie inconnue.');
 expect(await page.evaluate(()=>tollTest.snapshot().nav.leg)).toBe(reached.leg);expect(await page.evaluate(()=>tollTest.snapshot().nav.progress)).toBe(reached.progress);
 await tick(page,2,16,0);await terminal(page,'stop');expect(h.requests.length).toBe(count);expect(await page.evaluate(()=>gpsTest.callbacks.length)).toBe(1);
 await showGuidanceOptions(page);await page.locator('#guidanceRangeOpen').click();await expect(page.locator('#guidanceRangeAmount')).toHaveValue('');await page.locator('#guidanceRangeAmount').fill('300');await page.locator('#guidanceRangeCons').fill('5');await page.locator('#guidanceRangeReserve').fill('30');await page.evaluate(p=>gpsTest.point=p,points[1]);await page.locator('#guidanceRangeSave').click();await expect(page.locator('#guidanceRangeDialog')).toBeHidden();
 await tick(page,1,17);await expect(page.locator('#guidanceRangeStatus')).toContainText('300,0 km');await expect(page.locator('#guidanceToll')).toHaveAttribute('data-phase','before');
 for(let i=2;i<=7;i++)await tick(page,i,17+(i-1)*8);await expect(page.locator('#guidanceToll')).toHaveAttribute('data-phase','after');await tick(page,8,73);await tick(page,8,76);await finish(page,info);
 expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(prepared);expect(await page.evaluate(()=>tollTest.snapshot().stop)).toEqual(stop);expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(storage);expect(h.errors).toEqual([]);
});

test('selected journey: station after the paid portion resumes without repeating it',async({page},info)=>{
 const f=network(),calculate=f.calculate,afterExit=[5.0065,45];
 f.calculate=async input=>{if(input.coordinates[0][0]!==afterExit[0])return calculate(input);const endIndex=points.findIndex(p=>p[0]===input.coordinates[1][0]);if(endIndex<7)throw Error('Unexpected synthetic free leg');const coords=[afterExit,...points.slice(7,endIndex+1)];return detailedRoute(rawRoute(coords,coords.slice(1).map(()=>0)),new Date(time).toISOString())};
 const h=await setup(page,{leaflet:true,fixture:f});await adopt(page);const original=await page.evaluate(()=>tollTest.snapshot().trip);await selectedBegin(page);
 for(let i=0;i<=6;i++)await tick(page,i,1+i*8);await tick(page,afterExit,53);await expect(page.locator('#guidanceToll')).toHaveAttribute('data-phase','after');
 await page.locator('#guidanceFuelOpen').click();await page.locator('#guidanceFuelSearch').click();await page.locator('[data-guidance-station="S7"]').click();await page.locator('#guidanceFuelApply').click();await expect(page.locator('#guidanceFuelDialog')).toBeHidden();
 await tick(page,afterExit,54);await tick(page,7,58);await tick(page,7,61);await terminal(page,'stop');const count=h.requests.length;await background(page);await terminal(page,'stop');
 await page.locator('#guidanceContinue').click();await tick(page,7,62);await expect(page.locator('#guidanceToll')).toHaveAttribute('data-phase','after');expect(h.requests.length).toBe(count);
 await tick(page,8,70);await tick(page,8,73);await finish(page,info);expect(await page.evaluate(()=>tollTest.snapshot().trip)).toEqual(original);expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(h.before.storage);expect(h.errors).toEqual([]);
});

for(const ign of [false,true])test('journey interruptions: reached station and arrival remain final '+(ign?'IGN':'OSRM'),async({page})=>{
 const h=await fixture(page,{ign}),station=[5.003,45],route=road([start,station,end],ign?'ign':'osrm');
 await page.evaluate(({route,station})=>navTest.station(route,station),{route,station});await begin(page);await standardFix(page,station,{seconds:10});await standardFix(page,station,{seconds:13});await expect(page.locator('#guidanceInstruction')).toHaveText('Arrêt à l’étape');const count=h.calls.length;
 await background(page);await expect(page.locator('#guidanceContinue')).toBeVisible();await expect(page.locator('#guidanceStart')).toBeHidden();expect(await watches(page)).toBe(1);
 await page.locator('#guidanceContinue').click();await standardFix(page,[5.005,45],{seconds:20});await standardFix(page,end,{seconds:30});await standardFix(page,end,{seconds:33});await expect(page.locator('#guidanceInstruction')).toHaveText('Arrivée');
 await background(page);await expect(page.locator('#guidanceInstruction')).toHaveText('Arrivée');await expect(page.locator('#guidanceStart')).toBeHidden();expect(await watches(page)).toBe(2);expect(h.calls.length).toBe(count);await standardFix(page,start,{seconds:40,watch:1});await expect(page.locator('#guidanceInstruction')).toHaveText('Arrivée');await page.locator('#guidanceClose').click();
 expect(await page.evaluate(()=>gpsTest.cleared)).toEqual([0,1]);expect(await page.evaluate(()=>gpsTest.released)).toBe(await page.evaluate(()=>gpsTest.wakes.length));expect(await page.evaluate(()=>JSON.stringify({...localStorage}))).toBe(h.before.storage);expect(h.errors).toEqual([]);
});

