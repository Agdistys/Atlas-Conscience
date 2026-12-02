async function showGuidanceOptions(page){if(await page.locator('#guidanceMore').isHidden())await page.locator('#guidanceMoreButton').click()}
import {test,expect} from '@playwright/test';
import {fixture,begin,fix,start,end,watches} from '../helpers/navigation.mjs';

async function interrupt(page,kind){
 if(kind==='GPS indisponible'||kind==='délai GPS dépassé'){
  await page.evaluate(code=>gpsTest.callbacks.at(-1).fail({code}),kind==='GPS indisponible'?2:3);
  await expect(page.locator('#guidanceDistance')).toBeEmpty();
 }else if(kind==='position périmée'){
  await page.clock.setFixedTime(new Date('2026-09-17T10:00:20Z'));
  await expect(page.locator('#guidanceStatus')).toContainText('ancienne');
 }
 // The silent case delivers a fresh sample without giving the watchdog a turn.
}
for(const kind of ['GPS indisponible','délai GPS dépassé','position périmée','silence entre positions']){
 test('continuité GPS : arrivée reconfirmée après '+kind,async({page})=>{
  const first=kind.startsWith('GPS')||kind.startsWith('délai')?7:21;
  const ctx=await fixture(page);await begin(page);await fix(page,end);await interrupt(page,kind);
  await fix(page,end,{seconds:first});
  await expect(page.locator('#guidanceInstruction')).not.toHaveText('Arrivée');
  await expect(page.locator('#guidancePause')).toBeVisible();
  expect(await page.evaluate(()=>gpsTest.cleared)).toEqual([]);
  await fix(page,end,{seconds:first+1});await expect(page.locator('#guidanceInstruction')).not.toHaveText('Arrivée');
  await fix(page,end,{seconds:first+2});await expect(page.locator('#guidanceInstruction')).toHaveText('Arrivée');
  expect(await page.evaluate(()=>gpsTest.cleared)).toEqual([0]);expect(await watches(page)).toBe(1);
  expect(ctx.calls).toHaveLength(2);expect(ctx.errors).toEqual([]);
  expect(await page.evaluate(()=>({storage:JSON.stringify({...localStorage}),route:navTest.route()}))).toEqual(ctx.before);
 });
 test('continuité GPS : écart reconfirmé après '+kind,async({page})=>{
  const first=kind.startsWith('GPS')||kind.startsWith('délai')?7:21;
  const ctx=await fixture(page);await begin(page);await fix(page,start);
  for(const seconds of [1,4])await fix(page,[5.02,45.02],{seconds});
  await interrupt(page,kind);await fix(page,[5.02,45.02],{seconds:first});
  await expect(page.locator('#guidanceStatus')).toContainText('vérification en cours');expect(ctx.calls).toHaveLength(2);
  await fix(page,[5.02,45.02],{seconds:first+3});expect(ctx.calls).toHaveLength(2);
  await fix(page,[5.02,45.02],{seconds:first+6});await expect(page.locator('#guidanceSummary')).toContainText('recalculé');expect(ctx.calls).toHaveLength(3);
  await fix(page,[5.02,45.02],{seconds:first+7});await expect(page.locator('#guidanceStatus')).toContainText('Position suivie');
  expect(ctx.errors).toEqual([]);expect(await page.evaluate(()=>({storage:JSON.stringify({...localStorage}),route:navTest.route()}))).toEqual(ctx.before);
 });
}

for(const kind of ['perte GPS','pause volontaire'])test('continuité GPS : annonce reprise une seule fois après '+kind,async({page})=>{
 const ctx=await fixture(page);await page.locator('#guidanceOpen').click();await showGuidanceOptions(page);await page.locator('#guidanceSettings > summary').click();await page.locator('#guidanceVoice').check();await page.locator('#guidanceStart').click();await expect.poll(()=>watches(page)).toBe(1);
 await fix(page,start);expect(await page.evaluate(()=>gpsTest.spoken.length)).toBe(1);
 if(kind==='perte GPS')await page.evaluate(()=>gpsTest.callbacks.at(-1).fail({code:2}));
 else{await page.locator('#guidancePause').click();await page.locator('#guidanceStart').click();await expect.poll(()=>watches(page)).toBe(2);}
 await fix(page,start,{seconds:2});await expect(page.locator('#guidanceInstruction')).toContainText('gauche');
 expect(await page.evaluate(()=>gpsTest.spoken.length)).toBe(2);
 await fix(page,start,{seconds:3});expect(await page.evaluate(()=>gpsTest.spoken.length)).toBe(2);
 expect(await page.evaluate(()=>gpsTest.spoken[0].text===gpsTest.spoken[1].text)).toBe(true);expect(ctx.calls).toHaveLength(2);expect(ctx.errors).toEqual([]);
});
