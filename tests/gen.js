// מחולל 10,000 שאילתות סינתטיות עם תשובה ידועה — פרסונות שונות, ניסוחים שונים
const M=require('../src/engine.js');
const NOW='2026-12-11T12:00:00';
function rng(seed){let s=seed>>>0;return ()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
module.exports=function(seed,N){
 const R=rng(seed),pick=a=>a[Math.floor(R()*a.length)],ch=p=>R()<p;
 const codes=Object.keys(M.DEST).filter(c=>c!=='ETM');
 const HN=['','אחד','שניים','שלושה','ארבעה','חמישה','שישה'];
 const HNf=['','אחת','שתיים','שלוש','ארבע','חמש','שש'];
 const MN=M.MN;
 const out=[];
 for(let i=0;i<N;i++){
  const persona=pick(['family','couple','solo','friends','senior','business','student','religious','eng','typo','minimal','parent_infant']);
  const exp={};const parts=[];
  // יעד
  const dmode=pick(['city','city','city','alias','group','type','region','anywhere']);
  if(dmode==='city'||dmode==='alias'){const c=pick(codes);const d=M.DEST[c];let name=d.he;
   if(dmode==='alias'&&d.al.length){const al=d.al.filter(a=>!/[a-z]/.test(a)&&!M.DEST[c].he.includes(a));if(al.length&&!Object.keys(require('../src/engine.js').DEST).some(k=>k!==c&&M.DEST[k].al.includes(al[0])))name=pick(al);}
   const isGroupName=['הודו','יפן','קניה','מרוקו','טנזניה','ארגנטינה','מקסיקו','גאורגיה','גרוזיה','קרואטיה','הולנד','צכיה','הונגריה','אנגליה','בריטניה'].includes(name);
   if(['הודו','מרוקו','טנזניה','גאורגיה','גרוזיה'].includes(name)){name=d.he;}
   exp.to=c;parts.push(pick(['ל','ל','ל-',' ל ','טיסה ל','לטוס ל','חופשה ב','טיול ל'])+name);}
  else if(dmode==='group'){const g=pick(['יוון','איטליה','ספרד','תאילנד','טורקיה','פורטוגל','קפריסין','בולגריה','האלפים']);exp.group=g;parts.push(pick(['ל','ב','טיול ב','חופשה ב'])+g);}
  else if(dmode==='type'){const t=pick(['ski','beach','city','safari','nature','romantic','party','bike']);exp.type=t;parts.push(pick(M.TYPES[t].w.filter(w=>!/[a-z]/.test(w)&&w.length>2)));}
  else if(dmode==='region'){const rg=pick([['אירופה','eu'],['המזרח הרחוק','fe'],['אפריקה','af'],['ארה״ב','usa'],['ארצות הברית','usa'],['דרום אמריקה','sa']]);exp.region=rg[1];parts.push(pick(['טיול ב','טיול ל','לטוס ל','חופשה ב'])+rg[0]);}
  else {exp.anywhere=true;parts.push(pick(['לאן שזול','הפתעה','לא משנה לאן','לכל מקום','איפה שזול']));}
  // נוסעים
  let A=null,K=[],I=0;
  if(persona==='family'){A=2;const n=1+Math.floor(R()*3);for(let j=0;j<n;j++)K.push(2+Math.floor(R()*14));}
  else if(persona==='parent_infant'){A=pick([1,2]);I=1;}
  else if(persona==='couple'||persona==='religious'){A=2;}
  else if(persona==='solo'||persona==='business'||persona==='student'){A=1;}
  else if(persona==='friends'){A=3+Math.floor(R()*4);}
  else if(persona==='senior'){A=pick([1,2]);}
  else {A=2;}
  if(persona==='religious'&&ch(.5)){K=[5,9,12].slice(0,1+Math.floor(R()*3));}
  if(persona!=='minimal'){
   if(K.length){const ages=K.slice();const st=pick(['num','word','ages_only','count_ages','plus','plus','plus']);
    const ka=ages.join(pick([', ',' ו',' ו-',',']));
    if(st==='num')parts.push(`${A} מבוגרים ו${ages.length} ילדים בני ${ka}`);
    else if(st==='word')parts.push(`${pick(['אני ואשתי','אני ובעלי','זוג','2 מבוגרים'])} עם ${ages.length===1?'ילד':HN[ages.length]+' ילדים'} ${ages.length===1?'בן':'בני'} ${ka}`);
    else if(st==='ages_only')parts.push(`${pick(['זוג','אני ואשתי'])} + ילדים בגילאי ${ka}`);
    else parts.push(`${pick(['משפחה','זוג'])} עם ${ages.length} ילדים (${ka})`);
    if(st==='plus'){parts.pop();parts.push(pick([`זוג פלוס ${ages.length}`,`זוג + ${ages.length}`,`2+${ages.length}`,`זוג ועוד ${ages.length} ילדים`,`2 פלוס ${ages.length}`,`זוג +${ages.length}`]));exp.noAges=true;}
    if(A!==2){A=2;}
   } else if(I){parts.push(A===1?pick(['אני ותינוק','אמא עם תינוקת','אני לבד עם תינוק']):pick(['זוג עם תינוק','אני ואשתי והתינוק','2 מבוגרים ותינוק בן 8 חודשים']));
    if(A===1&&/אני ותינוק|אמא עם/.test(parts[parts.length-1])){exp.skipA=true;}
   } else if(A===1)parts.push(pick(['לבד','אני לבד','סולו','רק אני','אדם אחד','1 מבוגר']));
   else if(A===2)parts.push(pick(['זוג','אני ואשתי','אני ובעלי','שנינו','2 מבוגרים','אני והחברה','שני מבוגרים']));
   else parts.push(pick([`${A} חברים`,`${HN[A]} חברים`,`אני ו-${A-1} חברים`,`קבוצה של ${A}`,`${A} מבוגרים`,`${HNf[A]} בנות`]));
   exp.A=A;exp.K=K.length;exp.ages=exp.noAges?[]:K;exp.I=I;
  }
  // תאריכים
  const tm=pick(['range','range_month','single_dur','month','month_dur','holiday','relative','weekend','none','iso']);
  const y=2027,mo=1+Math.floor(R()*12),day=1+Math.floor(R()*16),len=3+Math.floor(R()*10);
  const fy=(mo<12||day>11)?(mo===12&&day<12?2027:(mo===12?2026:2027)):2027;
  const Y=mo===12&&day>=11?2026:2027;
  if(tm==='range'){const s=pick(['/','.']);parts.push(`${pick(['','בין ','מ-','בתאריכים '])}${day}${s}${mo} ${pick(['עד','-','עד ה-'])} ${day+len}${s}${mo}`);exp.dep=`${Y}-${String(mo).padStart(2,'0')}-${String(day).padStart(2,'0')}`;exp.ret=`${Y}-${String(mo).padStart(2,'0')}-${String(day+len).padStart(2,'0')}`;}
  else if(tm==='range_month'){parts.push(`${day}-${day+len} ב${MN[mo-1]}`);exp.dep=`${Y}-${String(mo).padStart(2,'0')}-${String(day).padStart(2,'0')}`;exp.ret=`${Y}-${String(mo).padStart(2,'0')}-${String(day+len).padStart(2,'0')}`;}
  else if(tm==='iso'){const d1=`${Y}-${String(mo).padStart(2,'0')}-${String(day).padStart(2,'0')}`;parts.push(d1);exp.dep=d1;}
  else if(tm==='single_dur'){parts.push(`${pick(['ב-','ב','יציאה ב-'])}${day} ב${MN[mo-1]} ${pick(['ל-'+len+' ימים','ל'+len+' לילות','לשבוע','לשבועיים'])}`);exp.dep=`${Y}-${String(mo).padStart(2,'0')}-${String(day).padStart(2,'0')}`;}
  else if(tm==='month'){parts.push(pick(['ב','בחודש ','ב'])+MN[mo-1]);exp.month=`${mo===12?2026:Y}-${String(mo).padStart(2,'0')}`;}
  else if(tm==='month_dur'){const dd=pick([['לשבוע',7],['לשבועיים',14],[`ל-${len} ימים`,len-1],[`ל${len} לילות`,len],['ל-5 ימים',4]]);parts.push(`ב${MN[mo-1]} ${dd[0]}`);exp.month=`${mo===12?2026:Y}-${String(mo).padStart(2,'0')}`;exp.nights=dd[1];}
  else if(tm==='holiday'){const h=pick(M.HOL);parts.push(pick(['ב','בחג ','בחופשת '])+h.k[0]);if(h.month)exp.month=h.month;else exp.dep=h.f;}
  else if(tm==='relative'){const rr=pick([['בחודש הבא','m'],['בעוד שבועיים',14],['בעוד חודש',30],['מחר',1],['בעוד 10 ימים',10]]);parts.push(rr[0]);if(rr[1]==='m')exp.month='2027-01';else exp.dep=M.iso(M.add(M.today(NOW),rr[1]));}
  else if(tm==='weekend'){parts.push(`${pick(['סופ״ש','סוף שבוע','סופש'])} ב${MN[mo-1]}`);exp.month=`${mo===12?2026:Y}-${String(mo).padStart(2,'0')}`;exp.nights=3;}
  // תוספות
  if(ch(.12)){parts.push(pick(['טיסה ישירה','רק ישירות','בלי עצירות','ללא קונקשן']));exp.direct=true;}
  if(ch(.08)||persona==='business'&&ch(.6)){parts.push(pick(['במחלקת עסקים','ביזנס','עסקים']));exp.cabin='business';}
  if(ch(.06)&&!exp.ret&&tm!=='single_dur'&&tm!=='month_dur'&&tm!=='weekend'){parts.push(pick(['כיוון אחד','רק הלוך','בלי חזור']));exp.oneway=true;}
  if(ch(.12)){const b=pick([1500,2000,3500,500,800]);const cu=pick([['ש״ח','ILS'],['שקל','ILS'],['דולר','USD'],['יורו','EUR']]);parts.push(`${pick(['עד','תקציב','תקציב של'])} ${b} ${cu[0]}`);exp.budget=b;exp.cur=cu[1];}
  // סדר וסגנון
  let p=parts.slice();const first=p.shift();
  for(let j=p.length-1;j>0;j--){const k=Math.floor(R()*(j+1));[p[j],p[k]]=[p[k],p[j]];}
  p.splice(Math.floor(R()*(p.length+1)),0,first);
  let q=p.join(pick([' ',', ',' , ']));
  if(ch(.25))q=pick(['אני מחפש ','מחפשים ','רוצה ','בא לי ','תמצא לי ','היי, ','שלום אני צריך '])+q;
  if(ch(.15))q+=pick([' תודה',' בבקשה','!','?',' 🙏',' מה הכי זול?']);
  if(persona==='typo'&&ch(.5))q=q.replace(/  +/g,' ').replace(/,/g,'');
  out.push({q,exp,persona});
 }
 return out;
};
module.exports.NOW=NOW;
