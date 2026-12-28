// מחזיר את נתוני האירועים מהאתר לסרטון: node ev.js ID ID ...
const M=require('../src/engine.js'),S=require('../src/share.js'),out={},he={weekday:'narrow'},MN=M.MN;
const f=(x,y)=>{const[a,b,c]=x.split('-');return `${c}/${b}`+(y?'/'+a:'')};
for(const id of process.argv.slice(2)){const e=M.evById(id);if(!e){console.error('אין אירוע '+id);process.exit(1)}
 const D=M.DEST[e.c],q={from:'TLV',to:e.c,adults:1,kids:[],infants:0,cabin:'economy',types:[e.k]},tr=M.evTrip(e,e.days[0],q);Object.assign(q,{dep:tr.dep,ret:tr.ret,nights:M.diff(tr.dep,tr.ret)});
 const last=e.end||e.days[0],strip=[];for(let d=tr.dep,i=0;d<=tr.ret&&i<8;d=M.iso(M.add(M.pd(d),1)),i++)strip.push({d:+d.slice(8),wd:'אבגדהוש'[M.pd(d).getDay()]+'׳',on:d>=e.days[0]&&d<=last,fly:d===tr.dep||d===tr.ret});
 const[h,m]=e.dr.split(':').map(Number),min=h*60+m,dr=min<60?min+' דק׳':h+(m?':'+String(m).padStart(2,'0'):'')+' שעות';
 out[id]={id,k:e.k,cat:e.cat,name:e.he,en:e.en,city:D.he,where:e.v+', '+D.he,dates:e.end?f(e.days[0])+' – '+f(e.end,1):f(e.days[0],1),driveTxt:dr==='1 שעות'?'שעה':dr,hours:M.hours('TLV',e.c),price:M.price(q).lo,dep:tr.dep,ret:tr.ret,strip:strip.length>7?strip.slice(0,7):strip,monthYear:MN[+e.days[0].slice(5,7)-1]+' '+e.days[0].slice(0,4),sold:e.sold,tbc:e.tbc,url:M.evURL(e),note:e.note&&e.note[0]}}
out._short=S.short(process.argv.slice(2).map(M.evById));out._all=Object.keys(S.SHORT).concat('events');
console.log(JSON.stringify(out));
