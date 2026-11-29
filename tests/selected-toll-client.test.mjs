import {test} from 'node:test';import assert from 'node:assert/strict';import {createRelayCalculator,relayEndpoint} from '../server/selected-tolls/client.mjs';import {rawRoute,points,time} from './helpers/selected-tolls.mjs';
test('short session cache preserves receipt time, isolation, options and expiry',async()=>{let at=time,calls=0;const calc=createRelayCalculator({now:()=>at,fetchImpl:async()=>{calls++;return success()}});const first=await calc(input());assert.throws(()=>{first.coordinates[0][0]=0},TypeError);at+=30000;const second=await calc(input());assert.equal(calls,1);assert.equal(second.coordinates[0][0],5);assert.equal(second.observedAt,new Date(time).toISOString());second.coordinates[0][0]=0;assert.equal((await calc(input())).coordinates[0][0],5);await calc({...input(),avoid:[]});assert.equal(calls,2);at=time+60001;await calc(input());assert.equal(calls,3);at=time;await calc(input());assert.equal(calls,4)});
const input=()=>({coordinates:structuredClone([points[0],points[1]]),avoid:['tollways'],vehicle:{type:'car'},alternatives:false}),success=()=>Response.json(rawRoute(points.slice(0,2),[0]));
test('client sends only public coordinates and options, omits credentials and refuses redirects',async()=>{let seen;const calc=createRelayCalculator({now:()=>time,fetchImpl:async(...args)=>{seen=args;return success()}});const r=await calc({...input(),profile:{name:'private'},key:'never-transmit'});assert.equal(seen[0],relayEndpoint);assert.deepEqual(JSON.parse(seen[1].body),input());assert.equal(seen[1].credentials,'omit');assert.equal(seen[1].referrerPolicy,'no-referrer');assert.equal(seen[1].redirect,'error');assert.deepEqual(Object.keys(seen[1].headers),['Content-Type','Accept']);assert.equal(r.observedAt,new Date(time).toISOString())});
test('malformed vehicle or multi-point calls are rejected without egress',async()=>{for(const change of [x=>x.vehicle.type='truck',x=>x.vehicle.dimensions={},x=>x.coordinates.push(points[2]),x=>x.alternatives=true,x=>x.avoid.push('unknown'),x=>x.coordinates[0][0]=Infinity]){let calls=0;const calc=createRelayCalculator({fetchImpl:async()=>{calls++;return success()}}),data=input();change(data);await assert.rejects(calc(data));assert.equal(calls,0)}});
test('429 is cached as a wait, never retried or replaced with a standard route',async()=>{let at=time,calls=0;const calc=createRelayCalculator({now:()=>at,fetchImpl:async()=>{calls++;return Response.json({error:{code:'MINUTE_LIMIT'}},{status:429,headers:{'Retry-After':'60'}})}});await assert.rejects(calc(input()),{code:'MINUTE_LIMIT'});await assert.rejects(calc(input()),{code:'MINUTE_LIMIT'});assert.equal(calls,1);at+=60001;await assert.rejects(calc(input()),{code:'MINUTE_LIMIT'});assert.equal(calls,2)});
test('daily limit without Retry-After remains blocked until the next UTC day',async()=>{let at=time,calls=0;const calc=createRelayCalculator({now:()=>at,fetchImpl:async()=>{calls++;return Response.json({error:{code:'DAILY_LIMIT'}},{status:429})}});await assert.rejects(calc(input()),{code:'DAILY_LIMIT'});at+=3600000;await assert.rejects(calc(input()),{code:'DAILY_LIMIT'});assert.equal(calls,1);at=Date.parse('2026-11-29T00:00:00Z');await assert.rejects(calc(input()),{code:'DAILY_LIMIT'});assert.equal(calls,2)});
test('restricted access, malformed instructions, redirects and network errors produce no fallback',async()=>{for(const fetchImpl of [async()=>Response.json({error:{code:'ROAD_ACCESS_RESTRICTED'}},{status:422}),async()=>Response.json({}),async()=>new Response('',{status:302}),async()=>{throw Error('offline')},async()=>new Response(new Uint8Array(4*1024*1024+1))]){let calls=0;const calc=createRelayCalculator({fetchImpl:async(...a)=>{calls++;return fetchImpl(...a)}});await assert.rejects(calc(input()));assert.equal(calls,1)}});
test('timeout and cancellation propagate with one request maximum',async()=>{for(const stop of ['timeout','cancel']){let calls=0;const a=new AbortController(),calc=createRelayCalculator({timeoutMs:10,fetchImpl:async(_,{signal})=>{calls++;return new Promise((_,reject)=>{signal.addEventListener('abort',()=>reject(Error('abort')),{once:true});if(stop==='cancel')a.abort()})}});await assert.rejects(calc(input(),{signal:a.signal}),{code:stop==='timeout'?'TIMEOUT':'CANCELLED'});assert.equal(calls,1)}});
test('only a qualified restricted-access response marks the candidate inaccessible',async()=>{
 for(const [status,code,local] of [[422,'ROAD_ACCESS_RESTRICTED',true],[502,'ROAD_ACCESS_RESTRICTED',false],[502,'UPSTREAM_UNAVAILABLE',false],[429,'MINUTE_LIMIT',false],[503,'NOT_CONFIGURED',false],[422,'INVALID_INSTRUCTIONS',false]]){
  let calls=0;const calc=createRelayCalculator({fetchImpl:async()=>{calls++;return Response.json({error:{code}},{status})}});
  await assert.rejects(calc(input()),e=>e.code===code&&(e.noRoute===true)===local);assert.equal(calls,1);
 }
});

test('equivalent avoidance orders reuse only fresh exact routes, including during a quota wait',async()=>{
 let at=time,calls=0,limited=false;const calc=createRelayCalculator({now:()=>at,fetchImpl:async()=>{calls++;return limited?Response.json({error:{code:'DAILY_LIMIT'}},{status:429,headers:{'Retry-After':'7200'}}):success()}});
 const a={...input(),avoid:['tollways','ferries']};await calc(a);limited=true;
 await assert.rejects(calc({...input(),avoid:[]}),{code:'DAILY_LIMIT'});assert.equal(calls,2);
 at+=30000;const cached=await calc({...a,avoid:['ferries','tollways']});assert.equal(calls,2);assert.equal(cached.observedAt,new Date(time).toISOString());
 cached.coordinates[0][0]=8;assert.equal((await calc(a)).coordinates[0][0],5);
 at+=30001;await assert.rejects(calc(a),{code:'DAILY_LIMIT'});assert.equal(calls,2);
});
test('cooldown keeps its reason and deadline, counts down and never retries automatically',async()=>{
 let at=time,calls=0;const calc=createRelayCalculator({now:()=>at,fetchImpl:async()=>{calls++;return Response.json({error:{code:'MINUTE_LIMIT'}},{status:429,headers:{'Retry-After':'42'}})}});
 await assert.rejects(calc(input()),e=>e.code==='MINUTE_LIMIT'&&e.retryAt===time+42000&&e.message.includes('42 s'));
 at+=10000;await assert.rejects(calc(input()),e=>e.code==='MINUTE_LIMIT'&&e.retryAt===time+42000&&e.message.includes('32 s'));assert.equal(calls,1);
 at+=32000;await assert.rejects(calc(input()),{code:'MINUTE_LIMIT'});assert.equal(calls,2);
});
test('provider Retry-After dates and bounded delays survive; daily means the supplied reset, not local tomorrow',async()=>{
 for(const [code,header,seconds]of [['UPSTREAM_LIMIT',new Date(time+120000).toUTCString(),120],['MINUTE_LIMIT','999999',86400],['DAILY_LIMIT','7200',7200]]){
  const calc=createRelayCalculator({now:()=>time,fetchImpl:async()=>Response.json({error:{code}},{status:429,headers:{'Retry-After':header}})});
  await assert.rejects(calc(input()),e=>e.code===code&&e.retryAt===time+seconds*1000&&(code!=='DAILY_LIMIT'||e.message.includes('Réessayer après le ')));
 }
});
test('malformed quota responses still block repeated requests without exposing response text',async()=>{
 for(const text of ['invalid json','{"error":{"code":"private provider text"}}']){
  let calls=0;const calc=createRelayCalculator({now:()=>time,fetchImpl:async()=>{calls++;return new Response(text,{status:429,headers:{'Retry-After':'30'}})}});
  for(let i=0;i<2;i++)await assert.rejects(calc(input()),e=>e.code==='ROUTING_LIMIT'&&e.retryAt===time+30000&&!e.message.includes('private'));
  assert.equal(calls,1);
 }
});
