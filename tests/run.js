// מריץ סבב בדיקה: 10,000 שאילתות, משווה לתשובה הידועה, בודק את כל הקישורים
const M=require('../src/engine.js'),gen=require('./gen.js');
const seed=+process.argv[2]||1,N=+process.argv[3]||10000;
const tests=gen(seed,N);
const F={};const fails={};let okAll=0,linkBad=0,crash=0;
function rec(f,ok,t,got){F[f]=F[f]||[0,0];F[f][1]++;if(ok)F[f][0]++;else{(fails[f]=fails[f]||[]).push({q:t.q,exp:t.exp,got});}return ok;}
for(const t of tests){
 let r;try{r=M.parse(t.q,gen.NOW);}catch(e){crash++;(fails.crash=fails.crash||[]).push({q:t.q,e:e.message});continue;}
 const e=t.exp;let all=true;
 if(e.to)all&=rec('dest',r.to===e.to||(r.cands||[]).includes(e.to)&&!r.to&&false,t,{to:r.to,c:r.cands});
 if(e.group)all&=rec('group',r.cands.length>1&&!r.to,t,{to:r.to,c:r.cands});
 if(e.type)all&=rec('type',r.types.includes(e.type),t,r.types);
 if(e.region)all&=rec('region',r.region===e.region,t,r.region);
 if(e.anywhere)all&=rec('anywhere',r.anywhere,t,r.anywhere);
 if(e.A!==undefined&&!e.skipA)all&=rec('adults',r.adults===e.A,t,r.adults);
 if(e.K!==undefined)all&=rec('kids',r.kids.length===e.K,t,r.kids);
 if(e.ages&&e.ages.length)all&=rec('ages',JSON.stringify(r.kids)===JSON.stringify(e.ages),t,r.kids);
 if(e.I!==undefined)all&=rec('infants',r.infants===e.I,t,r.infants);
 if(e.dep)all&=rec('dep',r.dep===e.dep,t,{dep:r.dep,m:r.month});
 if(e.ret)all&=rec('ret',r.ret===e.ret,t,r.ret);
 if(e.month)all&=rec('month',r.month===e.month&&!r.dep||(r.dep&&r.dep.slice(0,7)===e.month&&false),t,{m:r.month,dep:r.dep});
 if(e.nights)all&=rec('nights',r.nights===e.nights,t,r.nights);
 all&=rec('direct',r.direct===!!e.direct,t,r.direct);
 all&=rec('cabin',r.cabin===(e.cabin||'economy'),t,r.cabin);
 all&=rec('oneway',r.oneway===!!e.oneway,t,r.oneway);
 if(e.budget)all&=rec('budget',r.budget===e.budget&&r.cur===e.cur,t,[r.budget,r.cur]);
 // קישורים: לכל יעד (או יעד ראשון מההמלצות) — כתובת תקינה, ללא undefined/NaN
 const q=Object.assign({},r);if(!q.to&&!q.anywhere){const s=M.suggest(q,3);if(s[0])q.to=s[0].d.c;}
 if(!q.adults)q.adults=2;
 for(const p of M.rank(q)){let u;try{u=p.url(q);new URL(u);}catch(x){u='ERR '+x.message;}
  if(/undefined|NaN|null|ERR/.test(u)){linkBad++;(fails.links=fails.links||[]).push({q:t.q,p:p.id,u});}}
 // סינון לפי סוג חופשה: כל היעדים המוצעים חייבים להתאים לסוג
 if(e.type&&!r.to&&!r.cands.length){const sg=M.suggest(r,8);all&=rec('typeFilter',sg.length>0&&sg.every(x=>x.d.t.includes(e.type)&&(e.type!=='ski'||M.SKI[x.d.c])&&(e.type!=='beach'||M.HOTELS[x.d.c])&&(e.type!=='bike'||M.BIKE[x.d.c])),t,sg.map(x=>x.d.c));
  const pool=M.typePool(r.types,r.region);all&=rec('dropdownFilter',pool.length>0&&pool.every(c=>M.DEST[c].t.includes(e.type)),t,pool);
  if(e.type==='beach')for(const x of sg){try{const u=new URL(M.bookingURL(x.d.c,Object.assign({adults:2},r)));all&=rec('bookingLink',u.searchParams.get('checkin')&&(u.searchParams.get('childrenAges')||'').split(',').filter(Boolean).length===(r.kids.length+r.infants)&&u.searchParams.get('aid')==='flyvo'&&+u.searchParams.get('children')===(r.kids.length+r.infants)&&!/undefined|NaN|null/.test(u.href),t,u.href);}catch(z){all&=rec('bookingLink',false,t,z.message);}
   for(const h of M.HOTELS[x.d.c].h)all&=rec('hotelRatingLink',/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=.+/.test(M.mapsURL(h[0]+' '+M.HOTELS[x.d.c].ss)),t,h[0]);}
  if(e.type==='ski')for(const x of sg)for(const rs of M.SKI[x.d.c].r)all&=rec('skiRatingLink',!!rs[3]&&!/undefined/.test(M.mapsURL(rs[3])),t,rs);}
 // המלצה על תאריכים: עקבית עם עונת היעד
 if(r.to&&(r.dep||r.month)){const v=M.verdict(r.to,r);const mo=+(r.month||r.dep).slice(5,7);const c=M.climate(r.to,mo);
  const ok=!!v&&['good','ok','bad'].includes(v.lvl)&&v.lo<=v.hi&&c.hi===v.hi&&
   (v.why!=='beach_hot'||(v.hi>=26&&v.hi<=36&&!c.rain))&&(v.why!=='pleasant'||(v.hi>=16&&v.hi<32&&!c.rain))&&
   (v.why!=='cold'||v.hi<9)&&(v.why!=='beach_cold'||v.hi<23)&&(v.why!=='ski_peak'||M.SKI[r.to].peak.includes(mo))&&
   (v.why!=='ski_closed'||!M.SKI[r.to].season.includes(mo))&&(v.why!=='bike_good'||M.BIKE[r.to].season.includes(mo))&&(v.why!=='bike_closed'||!M.BIKE[r.to].season.includes(mo))&&(v.why!=='rain'||c.rain)&&(v.lvl!=='good'||v.best.includes(mo));
  all&=rec('verdict',ok,t,v);
  const pr=M.price(r);all&=rec('priceRange',!!pr&&pr.lo>0&&pr.hi>pr.lo&&pr.cur==='USD'&&pr.hi<60000,t,pr);}
 // Google Flights: פענוח הקישור ובדיקה שהוא תואם לחיפוש
 if(q.to){const u=M.PROV.find(p=>p.id==='gf').url(q);const tfs=new URL(u).searchParams.get('tfs');
  const hex=Buffer.from(tfs.replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('latin1');
  const d=M.dates(q);const pax=(q.adults||1)+(q.kids||[]).length+(q.infants||0);
  const okG=hex.includes(d.dep)&&(!d.ret||hex.includes(d.ret))&&(hex.match(/@/g)||[]).length>=pax&&hex.includes(q.from.length===3?(({LON:'LHR'})[q.from]||q.from):'');
  all&=rec('googleLink',okG,t,u);}
 const ids=M.rank(q).map(p=>p.id);all&=rec('noBadProviders',!ids.includes('kiwi')&&!ids.includes('trip')&&ids.length>=(q.to?5:2),t,ids);
 if(all)okAll++;
}
const rows=Object.keys(F).map(k=>[k,(100*F[k][0]/F[k][1]).toFixed(2)+'%',F[k][1]-F[k][0]]);
console.log(`סבב seed=${seed}: ${N} שאילתות | הבנה מלאה ומדויקת: ${(100*okAll/N).toFixed(2)}% | קריסות: ${crash} | קישורים פגומים: ${linkBad}`);
console.table(rows);
const show=process.argv[4];
if(show){for(const k of show.split(','))(fails[k]||[]).slice(0,+process.argv[5]||8).forEach(f=>console.log(k,'|',f.q,'|',JSON.stringify(f.exp),'|',JSON.stringify(f.got||f.u||f.e)));}
require('fs').writeFileSync('fails_'+seed+'.json',JSON.stringify(fails,null,1));
