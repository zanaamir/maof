// מה לבדוק היום ברשימת הריצות: node studio/due.js
const M=require('../src/engine.js'),t=M.iso(M.today()),R=M.EVENTS.filter(e=>e.run&&(e.end||e.days[0])>=t),d=x=>M.diff(t,x),why={};
const add=(e,w)=>{(why[e.id]=why[e.id]||{e,w:[]}).w.push(w)};
for(const e of R){const s=M.runStat(e),k=e.run.st;
 if(s.s==='open'&&s.d&&d(s.d)<=14)add(e,'ההרשמה נסגרת ב־'+s.d);
 if(k[0]==='f'&&d(k[1])<=1)add(e,'ההרשמה הייתה אמורה להיפתח ב־'+k[1]);
 if(k[0]==='b'&&Math.abs(d(k[1]))<=2)add(e,'ההגרלה נפתחת ב־'+k[1]);
 if(d(e.days[0])<=30&&M.diff(e.run.at,t)>=5)add(e,'המירוץ בעוד '+d(e.days[0])+' ימים');}
// ועוד 4 שלא נבדקו הכי הרבה זמן; קודם מצב לא ידוע ומחיר משוער
R.filter(e=>!why[e.id]).sort((a,b)=>a.run.at<b.run.at?-1:a.run.at>b.run.at?1:((b.run.st[0]==='c')+(b.run.est==='s'))-((a.run.st[0]==='c')+(a.run.est==='s'))||(a.days[0]<b.days[0]?-1:1)).slice(0,4).forEach(e=>add(e,'תור רגיל, נבדק ב־'+e.run.at));
for(const {e,w} of Object.values(why))console.log(`${e.id} | ${e.en} ${e.days[0]} | מצב ${JSON.stringify(e.run.st)} | מחיר ${JSON.stringify(e.run.fee)} ${e.run.est||'רשמי'} | ${w.join(', ')}`);
