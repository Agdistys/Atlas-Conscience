import {test,expect} from '@playwright/test';
import {fixture,begin,fix,start,watches} from '../helpers/navigation.mjs';
import {capture,checkAccessibility,checkOverflow} from '../helpers/inspection.mjs';
const key='dragonroute.profile.v4.public';
const profile={version:4,vehicles:[{id:'car',name:'Voiture publique',type:'car',fuel:'E10',cons:7,liters:35}],activeVehicleId:'car',preferences:{defaultMode:'car',lastMode:null,theme:'day'},folders:[{id:'friends',name:'Amis'},{id:'fuel',name:'Stations'}],stations:[],addresses:[{id:'a',name:'École publique',value:'Valence',folderId:'friends',place:{lat:45.005,lon:5.005,label:'Arrivée publique',source:'ign',resolvedAt:'2026-09-17T10:00:00.000Z'}},{id:'b',name:'Station exemple',value:'Rue du test',folderId:'fuel'},{id:'c',name:'<img src=x onerror=alert(1)>',value:'Texte seulement'}]};
async function seed(page){await page.addInitScript(({key,profile})=>localStorage.setItem(key,JSON.stringify(profile)),{key,profile})}
async function more(page){await page.locator('#guidanceMoreButton').click()}
test('guidage connecté : carnet filtrable, dossiers et lieu conservé sans calcul implicite',async({page},info)=>{
 await seed(page);const h=await fixture(page);const calls=h.calls.length;
 await page.locator('#addressBookBtn').click();await expect(page.locator('#addressBookSearch')).toBeFocused();await expect(page.locator('[data-book-id]')).toHaveCount(3);await expect(page.locator('#addressBookList img')).toHaveCount(0);
 await page.locator('#addressBookFolder').selectOption('fuel');await expect(page.locator('[data-book-id]')).toHaveCount(1);await expect(page.locator('#addressBookList')).toContainText('Station exemple');
 await page.locator('#addressBookSearch').fill('absent');await expect(page.locator('#addressBookStatus')).toContainText('Aucune adresse ne correspond');
 await page.locator('#addressBookFolder').selectOption('all');await page.locator('#addressBookSearch').fill('ecole');await expect(page.locator('[data-book-id]')).toHaveCount(1);
 await checkAccessibility(page,info,'carnet-direct');await checkOverflow(page);await capture(page,info,'carnet-direct');
 await page.locator('[data-book-id=a]').click();await expect(page.locator('#end')).toBeFocused();await expect(page.locator('#end')).toHaveValue('Valence');await expect(page.locator('#endPlaceNote')).toContainText('Arrivée publique');await expect(page.locator('#summary')).toBeHidden();expect(h.calls).toHaveLength(calls);expect(await watches(page)).toBe(0);expect(h.errors).toEqual([]);
});
test('guidage connecté : carnet vide, gestion existante et retour sans modification',async({page})=>{
 const h=await fixture(page);await page.locator('#addressBookBtn').click();await expect(page.locator('#addressBookStatus')).toContainText('Aucune adresse enregistrée');await page.keyboard.press('Escape');await expect(page.locator('#addressBookBtn')).toBeFocused();
 await page.locator('#addressBookBtn').click();await page.locator('#addressBookManage').click();await expect(page.locator('#addressName')).toBeFocused();await expect(page.locator('#profileDialog')).toBeVisible();expect(h.calls).toHaveLength(1);expect(await watches(page)).toBe(0);
});
test('guidage connecté : changement de destination confirmé, GPS libéré et carnet accessible',async({page})=>{
 await seed(page);const h=await fixture(page);await begin(page);await fix(page,start);await more(page);await page.locator('#guidanceBook').click();await expect(page.locator('#guidanceDestinationDialog')).toBeVisible();await page.getByRole('button',{name:'Garder ce trajet'}).click();await expect(page.locator('#guidanceDialog')).toBeVisible();expect(await page.evaluate(()=>gpsTest.cleared)).toEqual([]);
 await page.locator('#guidanceBook').click();await page.locator('#guidanceDestinationConfirm').click();await expect(page.locator('#guidanceDialog')).toBeHidden();await expect(page.locator('#addressBookDialog')).toBeVisible();expect(await page.evaluate(()=>gpsTest.cleared)).toEqual([0]);expect(h.calls).toHaveLength(2);expect(h.errors).toEqual([]);
});
test('guidage connecté : recherche de destination retrouve le champ existant',async({page})=>{
 const h=await fixture(page);await begin(page);await fix(page,start);await more(page);await page.locator('#guidanceDestination').click();await page.locator('#guidanceDestinationConfirm').click();await expect(page.locator('#end')).toBeFocused();await expect(page.locator('#end')).toHaveValue('Valence');expect(h.errors).toEqual([]);
});
test('guidage connecté : arrivée après minuit et retrait sur GPS incertain',async({page})=>{
 await fixture(page);await page.clock.setFixedTime(new Date('2026-12-01T22:59:50Z'));await begin(page);await fix(page,start);
 await expect(page.locator('#guidanceArrival')).toHaveText(/Arrivée 00:0[01]/);await fix(page,start,{accuracy:100});await expect(page.locator('#guidanceTripStats')).toBeHidden();await expect(page.locator('#guidanceArrival')).toBeEmpty();
});
test('guidage connecté : informations officielles distinctes des alertes automatiques',async({page},info)=>{
 const h=await fixture(page);await page.locator('#roadInfoBtn').click();await expect(page.locator('#roadInfoDialog')).toContainText('Pas encore d’alertes automatiques');await expect(page.locator('#roadInfoDialog nav a')).toHaveCount(2);
 for(const a of await page.locator('#roadInfoDialog nav a').all()){const u=new URL(await a.getAttribute('href'));expect(u.host).toBe('www.bison-fute.gouv.fr');expect(u.search).toBe('');await expect(a).toHaveAttribute('rel','noopener noreferrer')}
 await checkAccessibility(page,info,'informations-route');await checkOverflow(page);await page.keyboard.press('Escape');await expect(page.locator('#roadInfoBtn')).toBeFocused();expect(h.calls).toHaveLength(1);expect(await watches(page)).toBe(0);
 await begin(page);await fix(page,start);await more(page);await page.locator('#guidanceRoadInfo').click();await page.keyboard.press('Escape');await expect(page.locator('#guidanceRoadInfo')).toBeFocused();await expect(page.locator('#guidanceDialog')).toBeVisible();expect(h.errors).toEqual([]);
});
