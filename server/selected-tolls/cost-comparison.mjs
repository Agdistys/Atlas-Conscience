// Advisory comparison only. This never supplies a quote or authorizes a price cap.
export function comparisonFuel(raw={}) {
 const read=(value,min,max,label)=>{
  if(value===null||value===undefined||typeof value==='string'&&!value.trim())return null;
  if(!['number','string'].includes(typeof value)||typeof value==='string'&&!/^\d+(?:[.,]\d+)?$/.test(value.trim()))throw Error(label+' à vérifier.');
  const n=typeof value==='string'?Number(value.trim().replace(',','.')):value;
  if(!Number.isFinite(n)||n<min||n>max)throw Error(label+' à vérifier.');return n;
 };
 return {consumption:read(raw.consumption,1,100,'Consommation (1 à 100 L/100 km)'),price:read(raw.price,.001,10,'Prix du carburant (0,001 à 10 €/L)')};
}

export function compareSelectedTollCosts({baseline,proposal,fuel={}}) {
 const measures=r=>{if(!r||!['distance','duration'].every(k=>typeof r[k]==='number'&&Number.isFinite(r[k])&&r[k]>0))throw Error('Mesures du parcours incomplètes.');return r;};
 measures(baseline);measures(proposal?.route);const inputs=comparisonFuel(fuel);
 // Only a session-validated proposal may enter here. Keep its coverage unchanged.
 const amount=proposal.price||proposal.estimate;
 if(amount&&(!Number.isSafeInteger(amount.cents)||amount.cents<0||amount.currency!=='EUR'))throw Error('Montant de péage invalide.');
 if(!proposal.price&&proposal.estimate&&proposal.estimate.coverage!=='DECLARED_NOT_ROUTE_VERIFIED')throw Error('Couverture tarifaire inconnue.');
 const completeFuel=inputs.consumption!==null&&inputs.price!==null;
 const row=(route,tollCents)=>{
  const liters=inputs.consumption===null?null:route.distance/1000*inputs.consumption/100;
  const fuelEuro=completeFuel?liters*inputs.price:null;
  return {distance:route.distance,duration:route.duration,liters,fuelEuro,tollCents,totalEuro:fuelEuro===null||tollCents===null?null:fuelEuro+tollCents/100};
 };
 const free=row(baseline,0),selected=row(proposal.route,amount?.cents??null);
 return {fuel:inputs,free,selected,coverage:proposal.price?'QUOTED':proposal.estimate?'DECLARED_NOT_ROUTE_VERIFIED':'INCOMPLETE',delta:{distance:selected.distance-free.distance,seconds:selected.duration-free.duration,totalEuro:free.totalEuro===null||selected.totalEuro===null?null:selected.totalEuro-free.totalEuro}};
}
