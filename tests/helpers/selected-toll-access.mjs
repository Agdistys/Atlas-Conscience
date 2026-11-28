// A synthetic directed road graph. It is not a map or a real access certificate.
import {rawRoute,time} from './selected-tolls.mjs';
import {detailedRoute,meters} from '../../server/selected-tolls/route-adapter.mjs';
export {time};
export function accessNetwork(){
 const points=Array.from({length:11},(_,i)=>[Number((5+i*.01).toFixed(2)),45]),free=points.map(p=>[p[0],45.002]),gates=[4,6].map(i=>[points[i][0],45.0005]),nodes=new Map(),edges=new Map(),key=p=>p.join(',');
 const edge=(a,b,toll)=>{for(const [x,y]of [[a,b],[b,a]]){nodes.set(key(x),x);nodes.set(key(y),y);if(!edges.has(key(x)))edges.set(key(x),[]);edges.get(key(x)).push({to:key(y),toll,cost:meters(x,y)/(toll?25:10)})}};
 for(let i=0;i<10;i++){edge(points[i],points[i+1],i>=2&&i<8?1:0);edge(free[i],free[i+1],0)}
 edge(points[0],free[0],0);edge(points[10],free[10],0);for(const [j,i]of [4,6].entries()){edge(points[i],gates[j],1);edge(gates[j],free[i],0)}
 const calls=[],state={now:time,context:{revision:'r1',coordinates:[points[0],points[10]],vehicle:'car',vehicleClass:'1',date:'2026-11-28',optimization:'fastest',avoid:['tollways']}},inventory={schemaVersion:1,source:'https://example.org/inventory',referenceDate:'2025-01-01',gates:gates.map((p,i)=>({id:'access-'+i,name:['Entrée intermédiaire','Sortie intermédiaire'][i],type:'Echangeur',road:'TEST',positions:[[p[1],p[0],'D',i+1]]}))};
 const calculate=async input=>{
  calls.push(structuredClone(input));const start=key(input.coordinates[0]),end=key(input.coordinates[1]);if(!nodes.has(start)||!nodes.has(end))throw Error('Unknown synthetic node');
  const distances=new Map([[start,0]]),previous=new Map(),todo=new Set(nodes.keys());
  while(todo.size){const current=[...todo].reduce((a,b)=>(distances.get(a)??Infinity)<=(distances.get(b)??Infinity)?a:b);todo.delete(current);if(current===end)break;for(const e of edges.get(current)||[]){if(e.toll&&(input.avoid.includes('tollways')||input.avoid.includes('highways')))continue;const d=(distances.get(current)??Infinity)+e.cost;if(d<(distances.get(e.to)??Infinity)){distances.set(e.to,d);previous.set(e.to,{from:current,...e})}}}
  if(!previous.has(end))throw Error('No synthetic path');const path=[end],tolls=[];let cur=end;while(cur!==start){const e=previous.get(cur);if(!e)throw Error('Broken fixture');tolls.unshift(e.toll);path.unshift(e.from);cur=e.from}
  const coordinates=path.map(k=>nodes.get(k)),raw=rawRoute(coordinates,tolls,{categories:tolls.map(v=>v?3:0)}),segment=raw.features[0].properties.segments[0];
  segment.steps=coordinates.slice(1).map((p,i)=>({type:i?6:11,name:'Route de test',instruction:i?'Continuer':'Départ',distance:meters(coordinates[i],p),duration:meters(coordinates[i],p)/10,way_points:[i,i+1]}));segment.steps.push({type:10,name:'-',instruction:'Arrivée',distance:0,duration:0,way_points:[coordinates.length-1,coordinates.length-1]});return detailedRoute(raw,new Date(state.now).toISOString());
 };
 return {points,free,gates,calls,state,inventory,calculate,getContext:()=>structuredClone(state.context),now:()=>state.now};
}
