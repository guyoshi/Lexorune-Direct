// Simple deterministic review queue; no external dependencies. Not FSRS.
export const INTERVALS = [1,3,7,14,30,60,120];
export const keyOf = x => x.item_id + '|' + x.modality;
export function addDays(day,n) { const d = new Date(day+'T00:00:00Z'); if (!Number.isFinite(+d)) throw new Error('Invalid day'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
export function due(queue,day,attempted=[],limit=6) {
  const tried=new Set(attempted); const sorted=queue.filter(x=>x.due_date<=day&&!tried.has(keyOf(x))).sort((a,b)=>(b.priority??0)-(a.priority??0)||a.due_date.localeCompare(b.due_date)||keyOf(a).localeCompare(keyOf(b)));
  const out=[]; if(limit<=0)return out;
  for(const mod of ['listening','speaking']){const card=sorted.find(x=>x.modality===mod);if(card&&out.length<limit)out.push(card)}
  for(const card of sorted)if(out.length<limit&&!out.some(x=>keyOf(x)===keyOf(card)))out.push(card);
  return out;
}
export function schedule(previous,event) {
  const {item_id,modality,date,result,assistance,activity}=event;
  const base={item_id,modality,due_date:addDays(date,1),interval_days:1,streak:0,last_reviewed_date:null,last_success_date:null,last_result:null,priority:0,...previous};
  const independent=assistance==='independent', review=activity==='REVIEW';
  if(result==='inconclusive'||result==='skipped')return {...base,last_reviewed_date:date,last_result:result,due_date:base.due_date<=date?addDays(date,1):base.due_date};
  if(result==='incorrect'&&independent)return {...base,streak:0,priority:1,interval_days:1,due_date:addDays(date,1),last_reviewed_date:date,last_result:result};
  if(result==='correct'&&independent){
    if(base.last_success_date===date)return {...base,last_reviewed_date:date,last_result:result};
    if(previous&&base.last_success_date&&base.due_date>date&&base.priority===0)return {...base,last_reviewed_date:date,last_result:result};
    const streak=base.last_success_date&&base.priority===0?Math.min((base.streak??0)+1,INTERVALS.length-1):0;
    const interval_days=INTERVALS[streak];
    return {...base,streak,priority:0,interval_days,due_date:addDays(date,interval_days),last_reviewed_date:date,last_success_date:date,last_result:result};
  }
  if(review) return {...base,streak:0,priority:1,interval_days:1,due_date:addDays(date,1),last_reviewed_date:date,last_result:result};
  return base;
}
export function upsert(queue,event) {
  const key=keyOf(event);const current=queue.find(x=>keyOf(x)===key);
  return [...queue.filter(x=>keyOf(x)!==key),schedule(current,event)];
}
