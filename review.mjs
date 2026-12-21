// Simple deterministic review queue; no external dependencies. Not FSRS.
export const INTERVALS = [1,3,7,14,30,60,120];
export const keyOf = x => x.item_id + '|' + x.modality;
export function addDays(day,n) { const d = new Date(day+'T00:00:00Z'); if (!Number.isFinite(+d)) throw new Error('Invalid day'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
export function due(queue,day,attempted=[],limit=6,difficulties={}) {
  const weight = card => (card.priority??0) + (Object.values(difficulties).some(d=>keyOf(d)===keyOf(card)&&['active','improving'].includes(d.status))?2:0);
  const tried=new Set(attempted); const sorted=queue.filter(x=>x.due_date<=day&&!tried.has(keyOf(x))).sort((a,b)=>weight(b)-weight(a)||a.due_date.localeCompare(b.due_date)||keyOf(a).localeCompare(keyOf(b)));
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

 // Difficulties are a compact, optional projection of unique persisted events.
export const DIFFICULTY_CODES = ['word_choice','meaning','word_order','grammar','missing_word','pronunciation','listening_confusion','recall'];
export const difficultyKey = (e,code) => keyOf(e)+'|'+code;
export function trackDifficulties(previous={},event) {
  const {item_id,modality,date,result,assistance,activity,difficulty_code,checked_difficulty_codes=[],evidence}=event;
  const next={...previous};
  if(!['REVIEW','RECALL','ROLEPLAY','CHECK','LISTEN','SUBSTITUTE'].includes(activity)||assistance!=='independent')return next;
  const valid=code=>DIFFICULTY_CODES.includes(code)&&(code!=='pronunciation'||(modality==='speaking'&&evidence==='audio'));
  if(result==='incorrect'&&valid(difficulty_code)){
    const k=difficultyKey(event,difficulty_code), old=next[k];
    const newDay=!old||old.last_error_date!==date;
    next[k]={item_id,modality,code:difficulty_code,first_error_date:old?.first_error_date??date,last_error_date:date,
      error_days:(old?.error_days??0)+(newDay?1:0),recurrences:(old?.recurrences??0)+(old?.status==='resolved'?1:0),
      status:old&&(old.status!=='watch'||newDay)?'active':'watch',
      success_dates:[],resolved_date:null};
  } else if(result==='correct'){
    for(const code of new Set(checked_difficulty_codes)){
      const k=difficultyKey(event,code),old=next[k];
      if(!valid(code)||!old||old.status==='resolved'||date<=old.last_error_date||old.success_dates.includes(date))continue;
      const success_dates=[...old.success_dates,date].slice(-3);
      const resolved=success_dates.length>=3&&date>=addDays(old.last_error_date,7);
      next[k]={...old,success_dates,status:resolved?'resolved':old.status==='watch'?'watch':'improving',resolved_date:resolved?date:null};
    }
  }
  return next;
}
