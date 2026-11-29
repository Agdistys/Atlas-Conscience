import {detailedRoute} from './route-adapter.mjs';
export const relayEndpoint='https://ouquandqui-routing.d-serant.workers.dev/api/route';
const messages={ROAD_ACCESS_RESTRICTED:'Accès routier réservé ou restreint. Choisir un autre point.',ORIGIN_REFUSED:'Cette page n’est pas autorisée à utiliser le service de calcul.',NOT_CONFIGURED:'Service de calcul indisponible.',UPSTREAM_ACCESS:'Service de calcul indisponible.',EXCLUSION_NOT_RESPECTED:'Les évitements ne sont pas confirmés.',INVALID_INSTRUCTIONS:'Les indications ne sont pas suffisamment précises pour ce parcours.'};
function request(input){
 const p=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)&&Math.abs(v[0])<=180&&Math.abs(v[1])<=90;
 if(!input||input.vehicle?.type!=='car'||Object.keys(input.vehicle).length!==1||input.alternatives!==false||input.coordinates?.length!==2||!input.coordinates.every(p)||input.coordinates[0].every((n,i)=>n===input.coordinates[1][i])||!Array.isArray(input.avoid)||new Set(input.avoid).size!==input.avoid.length||input.avoid.some(x=>!['tollways','highways','ferries'].includes(x)))throw Error('Calcul limité à deux points voiture et aux évitements proposés.');
 return {coordinates:structuredClone(input.coordinates),avoid:[...input.avoid].sort(),vehicle:{type:'car'},alternatives:false};
}
export function createRelayCalculator({fetchImpl=fetch,now=Date.now,timeoutMs=25000}={}){
 if(typeof fetchImpl!=='function'||typeof now!=='function'||!Number.isSafeInteger(timeoutMs)||timeoutMs<1||timeoutMs>30000)throw Error('Service non configuré.');
 let limit=null;const cache=new Map();
 const block=(code,raw)=>{const stamp=now(),parsed=/^\d+$/.test(raw||'')?Number(raw):Math.ceil((Date.parse(raw)-stamp)/1000),daily=Math.ceil((Date.parse(new Date(stamp).toISOString().slice(0,10)+'T00:00:00Z')+86400000-stamp)/1000),seconds=Number.isFinite(parsed)&&parsed>0?Math.min(86400,Math.ceil(parsed)):code==='DAILY_LIMIT'?daily:60;limit={code,retryAt:stamp+Math.max(1,seconds)*1000};};
 const limited=()=>{const seconds=Math.max(1,Math.ceil((limit.retryAt-now())/1000)),wait=seconds<=60?seconds+' s':Math.ceil(seconds/60)+' min';const message=limit.code==='DAILY_LIMIT'?'Quota quotidien du service atteint. Réessayer après le '+new Date(limit.retryAt).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'.':(limit.code==='MINUTE_LIMIT'?'Calculs trop rapprochés. ':'Service de calcul temporairement limité. ')+'Réessayer dans '+wait+'.';return Object.assign(Error(message),limit);};
 return async(input,{signal}={})=>{
  const body=request(input);if(signal?.aborted)throw Object.assign(Error('Calcul annulé.'),{code:'CANCELLED'});
  const key=JSON.stringify(body),cached=cache.get(key),age=cached?now()-Date.parse(cached.observedAt):Infinity;
  if(age>=0&&age<=60000)return structuredClone(cached);if(cached)cache.delete(key);
  if(limit&&now()<limit.retryAt)throw limited();limit=null;
  const controller=new AbortController(),abort=()=>controller.abort(),timer=setTimeout(abort,timeoutMs);signal?.addEventListener('abort',abort,{once:true});
  try{
   const response=await fetchImpl(relayEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body),signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error'});
   if(response.status===429)block('ROUTING_LIMIT',response.headers.get('Retry-After'));
   if(response.redirected||response.status>=300&&response.status<400)throw Error('Redirection du service refusée.');
   const reader=response.body?.getReader();if(!reader)throw Error('Réponse du service vide.');let bytes=0;const chunks=[];
   try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>4*1024*1024){await reader.cancel();throw Error('Réponse du service trop volumineuse.')}chunks.push(value)}}finally{reader.releaseLock()}
   const dataBytes=new Uint8Array(bytes);let offset=0;for(const c of chunks){dataBytes.set(c,offset);offset+=c.length}
   let data;try{data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(dataBytes))}catch(e){if(response.status===429)throw limited();throw e}
   if(!response.ok){const code=typeof data?.error?.code==='string'?data.error.code:'ROUTING_UNAVAILABLE';
    if(response.status===429){block(['DAILY_LIMIT','MINUTE_LIMIT','UPSTREAM_LIMIT'].includes(code)?code:'ROUTING_LIMIT',response.headers.get('Retry-After'));throw limited()}
    throw Object.assign(Error(messages[code]||'Calcul indisponible. Réessayer volontairement plus tard.'),{code,retryAt:null,...(response.status===422&&code==='ROAD_ACCESS_RESTRICTED'?{noRoute:true}:{})});
   }
   if(signal?.aborted||controller.signal.aborted)throw Object.assign(Error('Calcul annulé.'),{code:'CANCELLED'});
   // Freshness is the local receipt time, not a provider timestamp or fixture field.
   const result=detailedRoute(data,new Date(now()).toISOString());cache.set(key,structuredClone(result));if(cache.size>12)cache.delete(cache.keys().next().value);return result;
  }catch(e){if(signal?.aborted)throw Object.assign(Error('Calcul annulé.'),{code:'CANCELLED'});if(controller.signal.aborted)throw Object.assign(Error('Le calcul n’a pas répondu à temps. Réessayer.'),{code:'TIMEOUT'});throw e}
  finally{clearTimeout(timer);signal?.removeEventListener('abort',abort)}
 };
}
