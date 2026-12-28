// בדיקת אירועים: נתונים תקינים, תאריכי טיסה סביב האירוע, קישורים בכל האתרים, והבנת טקסט חופשי
const M=require('../src/engine.js'),seed=+process.argv[2]||1,N=+process.argv[3]||10000;
let s=seed>>>0;const R=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,pick=a=>a[Math.floor(R()*a.length)];
let bad=[],n=0;const ok=(c,m)=>{n++;if(!c)bad.push(m);};
const min=M.iso(M.add(M.today(),2)),ids=new Set();
for(const e of M.EVENTS){ids.add(e.id);
 ok(M.DEST[e.c],e.id+' dest');ok(e.he&&e.en&&e.v&&/^\d:\d\d$/.test(e.dr),e.id+' fields');
 ok([...e.days,...(e.end?[e.end]:[])].every(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&M.iso(M.pd(d))===d),e.id+' date');
 ok(e.days.join()===[...e.days].sort().join()&&(!e.end||e.end>=e.days[0]),e.id+' order');
 ok(/^https:\/\//.test(M.evURL(e))&&!/undefined/.test(M.evURL(e)),e.id+' url');new URL(M.evURL(e));
 for(const day of e.days)for(const from of ['TLV','LON','NYC','PAR'])if(from!==e.c&&day>=min)for(const oneway of [false,true]){
  const q={from,oneway,adults:2,kids:[5],infants:0,cabin:'economy',types:[e.k],lang:pick(M.LANGS)};
  const t=M.evTrip(e,day,q);ok(t.dep<day,e.id+' arrives late '+t.dep);ok(oneway?t.ret===null:t.ret>((e.end&&M.diff(day,e.end)<=5)?e.end:day),e.id+' leaves early '+t.ret);
  Object.assign(q,{to:e.c,dep:t.dep,ret:t.ret,nights:t.ret?M.diff(t.dep,t.ret):null});
  const ps=M.rank(q);ok(ps.length>=5,e.id+' providers');
  const D=t.dep.split('-'),forms=[t.dep,D[0].slice(2)+D[1]+D[2],D[2]+D[1],+D[1]+'/'+ +D[2]+'/'+D[0]];
  for(const p of ps){let u=p.url(q);new URL(u);ok(!/undefined|NaN|null/.test(u),e.id+' '+p.id+' '+u);
   if(p.id==='gf')u=Buffer.from(new URL(u).searchParams.get('tfs').replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('latin1');
   ok(forms.some(f=>u.includes(f)),e.id+' '+p.id+' wrong date '+u);}
  const pr=M.price(q);ok(pr&&pr.lo>0&&pr.hi>pr.lo,e.id+' price');}
}
ok(ids.size===M.EVENTS.length,'duplicate ids');
// מירוצי ריצה: מחיר, מרחקים ומצב הרשמה תקינים
for(const e of M.EVENTS.filter(e=>e.run)){const r=e.run,D=/^\d{4}-\d\d-\d\d$/;
 ok(r.fee.length&&r.fee.every(x=>x>=15&&x<=600)&&(!r.fee[1]||r.fee[1]>r.fee[0]),e.id+' fee');ok(r.km.every(k=>k>0&&k<=200),e.id+' km');ok(['','s','y'].includes(r.est),e.id+' est');
 ok('ofbrc'.includes(r.st[0])&&r.st.slice(1).every(d=>D.test(d)&&d<=(e.end||e.days[0])),e.id+' status');ok(r.st[0]!=='b'||r.st.length===3,e.id+' ballot');ok(D.test(r.at)&&r.at<=M.iso(M.today()),e.id+' checked');ok(e.note&&e.note[0]&&e.note[1],e.id+' note');}
// חיפושי טקסט: אמן/קבוצה/פסטיבל, עם או בלי עיר, חודש ונוסעים
const EK=require('../src/events.js').EVKEYS,KN={s:'sport',m:'music',f:'fest',r:'run'};
// מילות זיהוי של אירועים שכבר עברו לא נבדקות
const live=k=>Object.keys(EK[k]).filter(key=>M.EVENTS.some(e=>e.k===KN[k]&&(e.cat===key||e.kw.includes(key))&&e.days.some(d=>d>=min))),LV={s:live('s'),m:live('m'),f:live('f'),r:live('r')},KS=['s','m','f','r'].filter(k=>LV[k].length);
const pax=[['זוג',2],['4 חברים',4],['אני לבד',1],['אני ואשתי',2],['3 מבוגרים',3]],mon=M.MN;
for(let i=0;i<N&&KS.length;i++){const k=pick(KS),key=pick(LV[k]),w=pick(EK[k][key]),p=pick(pax),m=R()<.3?1+Math.floor(R()*12):0;
 const ci=R()<.3?pick(Object.values(M.DEST).filter(d=>d.c!=='ETM')):null;
 const txt=[pick(['לראות את ','','טיסה ל','בא לי '])+w,ci?'ב'+ci.he:'',m?'ב'+mon[m-1]:'',p[0]].filter(Boolean).join(' ');
 let r;try{r=M.parse(txt);}catch(e){ok(false,'crash '+txt+' '+e.message);continue;}
 ok(r.types.includes(KN[k])&&r.evk.includes(key),'kind '+txt+' → '+r.types+' '+r.evk);ok(r.adults===p[1],'pax '+txt+' → '+r.adults);
 if(ci)ok(r.to===ci.c,'city '+txt+' → '+r.to+' '+r.cands);
 if(m)ok(r.month&&+r.month.slice(5)===m,'month '+txt+' → '+r.month+' '+r.dep);
 const x=M.eventsFor(r);ok(x.list.length>0,'empty '+txt);ok(x.list.every(y=>y.day>=min),'past '+txt);
 if(!x.miss)ok(x.list.every(y=>(!r.to||y.e.c===r.to)&&(!m||y.day.slice(0,7)===r.month||(y.e.end||'').slice(0,7)===r.month)&&(y.e.cat===key||y.e.kw.includes(key))),'mismatch '+txt+' '+x.list.map(y=>y.e.id));
}
const uniq=[...new Set(bad)];console.log(`אירועים seed=${seed}: ${M.EVENTS.length} אירועים · ${n} בדיקות · ${bad.length} כשלים`);uniq.slice(0,12).forEach(x=>console.log(' ✗',x));process.exit(bad.length?1:0);
