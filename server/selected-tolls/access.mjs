import {sections,selectionKey} from './planner.mjs';
import {meters} from './route-adapter.mjs';
const copy=v=>structuredClone(v),need=(ok,message)=>{if(!ok)throw Object.assign(Error(message),{code:'ACCESS_UNVERIFIED'})};
const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;
const same=(a,b)=>point(a)&&point(b)&&a.every((v,i)=>Math.abs(v-b[i])<=1e-7);
const length=coords=>coords.slice(1).reduce((s,p,i)=>s+meters(coords[i],p),0);
function line(coords){let total=0;const edges=coords.slice(1).map((b,i)=>{const a=coords[i],size=meters(a,b),edge={a,b,start:total,size};total+=size;return edge});return {edges,total}}
function project(points,route,radius){
 const hits=[];
 for(const p of points){const kx=111320*Math.cos(p[1]*Math.PI/180),ky=110574;if(kx<1000)continue;
  for(const e of route.edges){const {a,b}=e;if(p[0]<Math.min(a[0],b[0])-radius/kx||p[0]>Math.max(a[0],b[0])+radius/kx||p[1]<Math.min(a[1],b[1])-radius/ky||p[1]>Math.max(a[1],b[1])+radius/ky)continue;
   const vx=(b[0]-a[0])*kx,vy=(b[1]-a[1])*ky,wx=(p[0]-a[0])*kx,wy=(p[1]-a[1])*ky,den=vx*vx+vy*vy,t=den?Math.max(0,Math.min(1,(wx*vx+wy*vy)/den)):0,distance=Math.hypot(wx-t*vx,wy-t*vy);
   if(distance<=radius)hits.push({distance,progress:e.start+t*e.size,point:p});
  }
 }
 if(!hits.length)return null;const best=hits.reduce((a,b)=>a.distance<=b.distance?a:b),near=hits.filter(h=>h.distance<=best.distance+20);
 return {...best,ambiguous:Math.max(...near.map(h=>h.progress))-Math.min(...near.map(h=>h.progress))>300};
}
/** Inventory hints anchored to actual vertices of a verified free reference.
 * Never use a plaza coordinate as proof that a free road can reach its centre.
 * The two routed approaches and their exact joins must be checked separately.
 */
export function accessCandidates(section,baseline,inventory){
 need(section?.key&&Array.isArray(section.coordinates)&&section.coordinates.length>=2&&section.coordinates.length<=20000&&section.coordinates.every(point),'Portion de référence invalide.');
 sections(baseline);need(!baseline.tolls.some(Boolean)&&!baseline.categories.some(v=>v&2),'Référence sans péage non confirmée.');
 need(inventory?.schemaVersion===1&&Array.isArray(inventory.gates)&&inventory.gates.length<=10000,'Inventaire des échangeurs indisponible.');
 const path=line(section.coordinates),free=line(baseline.coordinates),ids=new Set(),rows=[];
 for(const gate of inventory.gates){
  need(typeof gate?.id==='string'&&gate.id.length<=100&&!ids.has(gate.id),'Inventaire ambigu.');ids.add(gate.id);
  if(gate.type!=='Echangeur'||typeof gate.name!=='string'||!gate.name.trim()||gate.name.length>200||!Array.isArray(gate.positions)||gate.positions.length>16)continue;
  const points=gate.positions.filter(p=>Array.isArray(p)&&point([p[1],p[0]])).map(p=>[p[1],p[0]]);if(!points.length)continue;
  const onPaid=project(points,path,2500);if(!onPaid||onPaid.ambiguous||onPaid.progress<150||path.total-onPaid.progress<150)continue;
  const onFree=project(points,free,3000);if(!onFree||onFree.ambiguous)continue;
  let best=null,progress=0;for(let i=0;i<baseline.coordinates.length;i++){if(i)progress+=meters(baseline.coordinates[i-1],baseline.coordinates[i]);const p=baseline.coordinates[i],distance=Math.min(...points.map(g=>meters(p,g)));if(!best||distance<best.distance)best={point:copy(p),distance,progress,index:i}}
  if(best.distance>3000||best.index===0||best.index===baseline.coordinates.length-1)continue;
  rows.push({id:gate.id,label:gate.name,road:gate.road,points,mapPoint:copy(onPaid.point),progress:onPaid.progress,anchor:best.point,anchorProgress:best.progress,anchorDistance:best.distance});
 }
 rows.sort((a,b)=>a.progress-b.progress||a.id.localeCompare(b.id));
 return {sectionKey:section.key,source:copy(inventory.source),referenceDate:inventory.referenceDate,rows:rows.slice(0,40),total:rows.length,coverage:'INTERCHANGE_CANDIDATES_NOT_PHYSICAL_VALIDATION'};
}
export function accessPairOrdered(entry,exit){
 if(!entry||!exit)return true;
 return entry.id!==exit.id&&[entry.progress,exit.progress,entry.anchorProgress,exit.anchorProgress].every(Number.isFinite)&&entry.progress+150<exit.progress&&entry.anchorProgress+150<exit.anchorProgress;
}
export function resolveAccessChoice(section,baseline,candidates,entryId,exitId){
 need(candidates?.sectionKey===section.key&&typeof entryId==='string'&&typeof exitId==='string','Choix d’accès invalide.');
 const get=id=>id===''?null:candidates.rows.find(g=>g.id===id),entry=get(entryId),exit=get(exitId);
 need((entryId===''||entry)&&(exitId===''||exit)&&(entry||exit),'Choisir au moins un accès intermédiaire.');
 need(accessPairOrdered(entry,exit),'Choisir deux accès distincts dans le sens du trajet.');
 return {entry:entry?copy(entry):null,exit:exit?copy(exit):null,entryAnchor:copy(entry?.anchor||baseline.coordinates[0]),exitAnchor:copy(exit?.anchor||baseline.coordinates.at(-1)),parentKey:section.key,source:copy(candidates.source),referenceDate:candidates.referenceDate};
}
function free(part,avoid){need(!part.tolls.some(Boolean)&&!part.categories.some(v=>v&2),'Un péage subsiste sur un accès.');for(const [name,flag]of [['highways',1],['ferries',8]])if(avoid.includes(name))need(!part.categories.some(v=>v&flag),'Un évitement a changé sur un accès.');}
/** Reference geometry only. Actual guidance is assembled by the existing planner
 * after the newly bounded paid range and both free approaches are recalculated.
 */
export function buildAccessReference(root,parent,choice,{before=null,middle,after=null},now=Date.now()){
 need(choice.parentKey===parent.key&&typeof now==='number'&&Number.isFinite(now),'Référence d’accès incohérente.');
 const parts=[before,middle,after].filter(Boolean),start=root.baseline.coordinates[0],end=root.baseline.coordinates.at(-1);
 need(Boolean(before)===Boolean(choice.entry)&&Boolean(after)===Boolean(choice.exit),'Accès manquant.');
 for(const p of parts){sections(p);need(p.graphDate===root.reference.graphDate&&now>=Date.parse(p.observedAt)&&now-Date.parse(p.observedAt)<=300000,'Réseau changé ou réponse ancienne.');}
 need(same(parts[0].coordinates[0],start)&&same(parts.at(-1).coordinates.at(-1),end),'Départ ou arrivée non raccordé.');
 need(same(middle.coordinates[0],choice.entryAnchor)&&same(middle.coordinates.at(-1),choice.exitAnchor),'Points d’accès déplacés.');
 if(before)free(before,root.context.avoid);if(after)free(after,root.context.avoid);
 const coordinates=[],tolls=[],categories=[],steps=[];let offset=0;
 for(const p of parts){if(coordinates.length)need(same(coordinates.at(-1),p.coordinates[0]),'Accès non raccordé exactement.');coordinates.push(...p.coordinates.slice(coordinates.length?1:0));tolls.push(...p.tolls);categories.push(...p.categories);steps.push(...p.steps.map(s=>({...copy(s),way_points:s.way_points.map(v=>v+offset)})));offset+=p.coordinates.length-1;}
 const reference={source:'ors',graphDate:root.reference.graphDate,observedAt:new Date(Math.min(...parts.map(p=>Date.parse(p.observedAt)))).toISOString(),coordinates,tolls,categories,steps,distance:parts.reduce((s,p)=>s+p.distance,0),duration:parts.reduce((s,p)=>s+p.duration,0)};
 const found=sections(reference);need(found.length===1,'Les accès ne délimitent pas une seule portion payante.');const selected=found[0],paid=coordinates.slice(selected.from,selected.to+1);
 for(const [gate,actual,original]of [[choice.entry,selected.entry,parent.entry],[choice.exit,selected.exit,parent.exit]])need(gate?Math.min(...gate.points.map(p=>meters(p,actual)))<=100:same(actual,original),'Le moteur propose une autre entrée ou sortie.');
 // Preserve a contiguous core of the original paid road in the same direction.
 // Only entrance/exit ramps outside that core may differ (at most 3km each).
 const key=(a,b)=>JSON.stringify([a,b]),original=new Map();parent.coordinates.slice(1).forEach((p,i)=>{const k=key(parent.coordinates[i],p);original.set(k,original.has(k)?null:i)});
 const matches=paid.slice(1).map((p,i)=>original.get(key(paid[i],p))),shared=matches.flatMap((v,i)=>Number.isInteger(v)?[{i,v}]:[]);
 need(shared.length>0,'Aucun tronçon commun dans le même sens.');const first=shared[0],last=shared.at(-1);
 need(matches.slice(first.i,last.i+1).every((v,i)=>v===first.v+i)&&length(paid.slice(first.i,last.i+2))>=200,'Le cœur de la portion choisie a changé.');
 need(length(paid.slice(0,first.i+1))<=3000&&length(paid.slice(last.i+1))<=3000&&length(paid)+100<length(parent.coordinates),'La portion ne peut pas être raccourcie avec ces accès.');
 return {reference,section:{...selected,key:selectionKey(reference,selected.id),coordinates:paid},accessChoice:{entryId:choice.entry?.id||'',exitId:choice.exit?.id||'',entryLabel:choice.entry?.label||'Début initial',exitLabel:choice.exit?.label||'Fin initiale',source:copy(choice.source),referenceDate:choice.referenceDate,coverage:'ROUTED_ENDPOINTS_NOT_PHYSICAL_VALIDATION'}};
}

/** Group overlapping screen targets without changing source access positions. */
export function groupAccessMarkers(rows,spacing=44){
 if(!Array.isArray(rows)||rows.length>40||!Number.isFinite(spacing)||spacing<24||rows.some(r=>!Number.isFinite(r.x)||!Number.isFinite(r.y)))throw Error('Repères de carte invalides.');
 const groups=rows.map(r=>({rows:[r],x:r.x,y:r.y}));
 let merged=true;while(merged){merged=false;for(let i=0;i<groups.length&&!merged;i++)for(let j=i+1;j<groups.length;j++)if(Math.hypot(groups[i].x-groups[j].x,groups[i].y-groups[j].y)<spacing){const a=groups[i],b=groups[j],n=a.rows.length+b.rows.length;groups[i]={rows:[...a.rows,...b.rows],x:(a.x*a.rows.length+b.x*b.rows.length)/n,y:(a.y*a.rows.length+b.y*b.rows.length)/n};groups.splice(j,1);merged=true;break}}
 const order=new Map(rows.map((r,i)=>[r,i]));for(const g of groups)g.rows.sort((a,b)=>order.get(a)-order.get(b));return groups;
}
