export const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
export const TYPES=[{id:'easy',name:'Easy run',minutes:25,focus:'Consistency'},{id:'short',name:'Short run',minutes:20,focus:'Manageable effort'},{id:'long',name:'Long run',minutes:40,focus:'Endurance'}];
export const ROUTES=['splash','welcome','goal','level','availability','college','review','today','plan','adjust','easy','short','long','active','paused','log','complete','energy','move','review-move','pending','progress','journal','reflection','race','checklist','profile','reminders','privacy','notifications'];
export const initial=()=>({onboarded:false,level:'',days:[1,3,5],sessions:makeWeek([1,3,5]),college:{start:'08:00',end:'17:00',exam:'',notes:''},raceDate:'',energy:'Good',logs:[],notes:[],reminders:{enabled:true,lead:30},checklist:{},active:null});
export const fresh=(days)=>[...new Set(days)].sort((a,b)=>a-b);
export function makeWeek(days,old=[]){const sorted=fresh(days);return TYPES.slice(0,sorted.length).map((type,i)=>{const day=sorted[i],prev=old.find(s=>s.id===type.id);if(prev?.status==='done')return prev;return {...type,day,time:day>=5?'07:00':'18:00',status:'planned'};});}
export function reviseWeek(days,old){const selected=fresh(days), done=old.filter(s=>s.status==='done'), used=new Set(done.map(s=>s.day));const remaining=selected.filter(day=>!used.has(day)).slice(0,Math.max(0,3-done.length)); const types=TYPES.filter(t=>!done.some(s=>s.id===t.id));return [...done,...remaining.map((day,i)=>{const prev=old.find(s=>s.id===types[i].id);return prev?.day===day?prev:{...types[i],day,time:day>=5?'07:00':'18:00',status:'planned'};})].sort((a,b)=>a.day-b.day);}
export function validDays(days){const d=fresh(days);return d.length>0&&d.length<=3&&!d.some(x=>d.includes((x+1)%7));}
export const formatTime=t=>{const [h,m]=t.split(':').map(Number);return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h>=12?'PM':'AM'}`};
export const slotLabel=(day,time)=>`${DAYS[day]} · ${formatTime(time)}`;
export const sessionLabel=s=>s.status==='pending'?'Time pending':slotLabel(s.day,s.time);
export const secondsAt=(a,now=Date.now())=>a?Math.max(0,a.elapsed+(a.startedAt?Math.floor((now-a.startedAt)/1000):0)):0;
export const clock=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
export function slotsFor(s,college){const asMin=t=>Number(t.slice(0,2))*60+Number(t.slice(3));return (s.day>=5?['06:30','07:30','08:00']:['17:30','18:15','18:00']).filter(t=>(s.status==='pending'||t!==s.time)&&asMin(t)+s.minutes<=19*60&&(s.day>=5||asMin(t)>=asMin(college.end)));}
export function recordRun(state,entry){if(state.logs.some(l=>l.id===entry.id))return state;return {...state,active:null,logs:[...state.logs,entry],sessions:state.sessions.map(s=>s.id===entry.sessionId?{...s,status:'done'}:s),notes:entry.note.trim()?[...state.notes,{text:entry.note.trim(),date:entry.date}]:state.notes};}
export const nextSession=state=>state.sessions.find(s=>s.status==='planned')||state.sessions.find(s=>s.status==='pending')||null;

export function fitCommitments(sessions,college){return sessions.map(s=>{if(s.status!=='planned'||s.day>=5)return s;const min=t=>+t.slice(0,2)*60 + +t.slice(3);if(min(s.time)>=min(college.end)&&min(s.time)+s.minutes<=1140)return s;const start=Math.max(18*60,min(college.end));if(start+s.minutes>1140)return {...s,status:'pending'};const time=`${String(Math.floor(start/60)).padStart(2,'0')}:${String(start%60).padStart(2,'0')}`;return {...s,time};});}
