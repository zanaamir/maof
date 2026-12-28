// Flyvo – מונה אנונימי + דשבורד פרטי. רץ כ־Cloudflare Worker עם מסד D1 בשם DB וסוד בשם ADMIN_PASS.
// נשמרים רק סכומים ליום. לא נשמרים IP, מזהה, טקסט חיפוש, תאריכי טיסה או גילאים.
/*NAMES*/
const SITE=['https://flyvo.co.il','https://www.flyvo.co.il'];
const STYLE={ski:'סקי',beach:'בטן גב',city:'ערים באירופה',safari:'ספארי',nature:'טבע',romantic:'ירח דבש',party:'מסיבות',bike:'אופניים',sport:'ספורט',music:'הופעות',fest:'פסטיבלים ומסיבות',run:'אירועי ריצה',family:'משפחתי',usa:'ארצות הברית',fe:'המזרח הרחוק',any:'הפתעה'};
const OUT={sky:'Skyscanner',gf:'Google Flights',kayak:'Kayak',momo:'Momondo',exp:'Expedia',avia:'Aviasales',booking:'Booking (מלונות)',tickets:'כרטיסים לאירוע',maps:'Google Maps'};
const LANG={he:'עברית',en:'אנגלית',fr:'צרפתית',es:'ספרדית',ru:'רוסית',ar:'ערבית',zh:'סינית'};
const ALLOW={view:{all:1},search:{text:'חיפוש חופשי',tile:'בחירת סגנון',guide:'מעמודי המדריכים'},style:STYLE,dest:DEST,outdest:DEST,event:EVENTS,out:OUT,lang:LANG,device:{phone:'טלפון',computer:'מחשב'}};
// שמות אירועים חדשים נטענים מהאתר פעם בשעה, כך שאין צורך להדביק את הקוד מחדש
let evAt=0;async function syncEv(){if(Date.now()-evAt<36e5)return;evAt=Date.now();try{const r=await fetch(SITE[0]+'/stats/events.json',{cf:{cacheTtl:3600}});if(!r.ok)return;const j=await r.json();Object.keys(j).slice(0,1000).forEach(k=>{if(/^[A-Z]{3}-\d{4}-\d\d-\d\d-[a-z0-9]{1,12}$/.test(k)&&typeof j[k]==='string')EVENTS[k]=j[k].slice(0,120);});}catch(e){}}
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const day=(n=0)=>new Date(Date.now()+n*864e5).toLocaleDateString('en-CA',{timeZone:'Asia/Jerusalem'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const HEAD={'X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Robots-Tag':'noindex, nofollow','Cache-Control':'no-store','Strict-Transport-Security':'max-age=31536000','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"};
const html=(b,st=200,h={})=>new Response(b,{status:st,headers:{'Content-Type':'text/html; charset=utf-8',...HEAD,...h}});
let ready=false,B='/'; // B = נתיב הדשבורד. עם סוד ADMIN_PATH הוא נסתר, ובכתובת הראשית מוצג 404
async function init(db){if(ready)return;await db.batch([db.prepare('CREATE TABLE IF NOT EXISTS n(d TEXT,k TEXT,v TEXT,c INTEGER NOT NULL,PRIMARY KEY(d,k,v)) WITHOUT ROWID'),db.prepare('CREATE TABLE IF NOT EXISTS fail(t TEXT PRIMARY KEY,c INTEGER NOT NULL)')]);ready=true;}
async function mac(key,msg){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);return [...new Uint8Array(await crypto.subtle.sign('HMAC',k,e.encode(msg)))].map(x=>x.toString(16).padStart(2,'0')).join('');}
function same(a,b){if(a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0;}
async function authed(req,env){const m=/(?:^|; )__Host-fv=(\d+)\.([0-9a-f]{64})/.exec(req.headers.get('Cookie')||'');return !!m&&+m[1]>Date.now()&&same(m[2],await mac(env.ADMIN_PASS,'fv'+m[1]));}

async function count(req,env){
 const o=req.headers.get('Origin')||'',cors={'Access-Control-Allow-Origin':SITE.includes(o)?o:SITE[0],'Vary':'Origin'};
 if(!SITE.includes(o)||/bot|crawl|spider|headless|lighthouse|preview/i.test(req.headers.get('User-Agent')||''))return new Response(null,{status:204,headers:cors});
 let a;try{const t=await req.text();if(t.length>600)throw 0;a=JSON.parse(t);}catch(e){return new Response(null,{status:400,headers:cors});}
 if(!Array.isArray(a))return new Response(null,{status:400,headers:cors});
 if(a.some(x=>x&&x[0]==='event'))await syncEv();
 // רק ערכים שמופיעים ברשימות הידועות נספרים
 const ok=a.slice(0,5).filter(x=>Array.isArray(x)&&own(ALLOW,x[0])&&typeof x[1]==='string'&&own(ALLOW[x[0]],x[1])).map(x=>[x[0],x[1]]);
 if(ok.some(x=>x[0]==='view')){const c=req.cf&&req.cf.country;if(/^[A-Z]{2}$/.test(c||''))ok.push(['country',c]);}
 if(ok.length){await init(env.DB);const d=day(),q=env.DB.prepare('INSERT INTO n VALUES(?,?,?,1) ON CONFLICT(d,k,v) DO UPDATE SET c=c+1');await env.DB.batch(ok.map(x=>q.bind(d,x[0],x[1])));}
 return new Response(null,{status:204,headers:cors});
}
async function login(req,env){
 await init(env.DB);const slot=String(Math.floor(Date.now()/9e5)),f=await env.DB.prepare('SELECT c FROM fail WHERE t=?').bind(slot).first();
 if(f&&f.c>=10)return html(loginPage('יותר מדי ניסיונות. נסה שוב בעוד רבע שעה.'),429);
 const p=String((await req.formData()).get('p')||'');
 if(!same(await mac('cmp',p),await mac('cmp',env.ADMIN_PASS))){await env.DB.batch([env.DB.prepare('DELETE FROM fail WHERE t<>?').bind(slot),env.DB.prepare('INSERT INTO fail VALUES(?,1) ON CONFLICT(t) DO UPDATE SET c=c+1').bind(slot)]);return html(loginPage('הסיסמה לא נכונה.'),401);}
 const x=Date.now()+14*864e5;return new Response(null,{status:303,headers:{Location:B,...HEAD,'Set-Cookie':`__Host-fv=${x}.${await mac(env.ADMIN_PASS,'fv'+x)}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=1209600`}});
}
const CSS=`*{box-sizing:border-box}body{margin:0;background:#f4f8fd;color:#0d1b2e;font:16px/1.45 Rubik,'Segoe UI',Arial,sans-serif}main{max-width:1180px;margin:0 auto;padding:16px}header{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:14px}h1{font-size:28px;margin:0;font-weight:800;color:#0d2b4e}h2{font-size:19px;margin:0 0 10px;color:#0d2b4e}.r{display:flex;gap:6px;flex-wrap:wrap}.r a,.r button{border:1px solid #cfdaea;background:#fff;color:#0957b6;border-radius:999px;padding:8px 14px;text-decoration:none;font:inherit;font-weight:600;cursor:pointer}.r a.on{background:#0b6bde;border-color:#0b6bde;color:#fff}.g{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}.k{grid-template-columns:repeat(auto-fit,minmax(165px,1fr));margin-bottom:12px}.c{background:#fff;border:1px solid #e1e7ef;border-radius:16px;padding:15px}.k b{display:block;font-size:34px;line-height:1.15;font-weight:800}.k span{color:#5a6779;font-weight:500}.k small{display:block;font-weight:600}.up{color:#157347}.dn{color:#b3341f}.eq{color:#5a6779}.in{background:#0d2b4e;color:#fff;margin-bottom:12px}.in h2{color:#fff}.in ul{margin:0;padding-inline-start:20px;font-size:17px;line-height:1.7}.w{margin-bottom:12px}.row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:8px 0}.row span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row b{font-variant-numeric:tabular-nums}.bar{grid-column:1/-1;height:8px;border-radius:99px;background:#eaf1fb;overflow:hidden}.bar i{display:block;height:100%;background:#0b6bde;border-radius:99px}.n{color:#5a6779;font-size:14px}.sv{overflow-x:auto}svg{width:100%;min-width:640px;height:auto;display:block}.lo{max-width:380px;margin:12vh auto;padding:24px}.lo input{width:100%;padding:13px;border:1px solid #8fa3bd;border-radius:12px;font:inherit;margin:6px 0 12px}.lo button{width:100%;padding:13px;border:0;border-radius:999px;background:#0b6bde;color:#fff;font:inherit;font-weight:700;cursor:pointer}.er{color:#b3341f;font-weight:600}:focus-visible{outline:3px solid #ffc233;outline-offset:2px}`;
const wrap=(t,b)=>`<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><style>${CSS}</style></head><body>${b}</body></html>`;
function loginPage(e=''){return wrap('כניסה',`<form class="c lo" method="post" action="${B}login"><h1>כניסה</h1><p class="er" role="alert">${esc(e)}</p><label>סיסמה<input type="password" name="p" autocomplete="current-password" required autofocus></label><button>כניסה</button></form>`);}
async function dash(url,env){await syncEv();
 await init(env.DB);await env.DB.prepare('DELETE FROM n WHERE d<?').bind(day(-760)).run(); // שומרים עד 25 חודשים
 const R=[1,7,30,90,365].includes(+url.searchParams.get('r'))?+url.searchParams.get('r'):30;
 const from=day(-(R-1)),prev=day(-(2*R-1)),to=day();
 const [cur,old,ds]=(await env.DB.batch([env.DB.prepare('SELECT k,v,SUM(c) s FROM n WHERE d>=? AND d<=? GROUP BY k,v ORDER BY s DESC').bind(from,to),env.DB.prepare('SELECT k,v,SUM(c) s FROM n WHERE d>=? AND d<? GROUP BY k,v').bind(prev,from),env.DB.prepare("SELECT d,k,SUM(c) s FROM n WHERE d>=? AND d<=? AND k IN('view','out') GROUP BY d,k").bind(from,to)])).map(x=>x.results);
 const FL=['sky','gf','kayak','momo','exp','avia'];
 const list=(rows,k)=>rows.filter(x=>x.k===k),sum=(rows,k,f)=>list(rows,k).filter(x=>!f||f.includes(x.v)).reduce((a,x)=>a+x.s,0);
 const nm=(k,v)=>k==='country'?new Intl.DisplayNames(['he'],{type:'region'}).of(v):own(ALLOW[k]||{},v)?ALLOW[k][v]:v;
 const chg=(a,b)=>!b?'<small class="eq">אין תקופה קודמת להשוואה</small>':a===b?'<small class="eq">ללא שינוי</small>':`<small class="${a>b?'up':'dn'}">${a>b?'▲':'▼'} ${Math.abs(Math.round((a-b)/b*100))}% מהתקופה הקודמת</small>`;
 const V=sum(cur,'view'),V0=sum(old,'view'),Q=sum(cur,'search'),Q0=sum(old,'search'),C=sum(cur,'out',FL),C0=sum(old,'out',FL),B=sum(cur,'out',['booking','tickets']),B0=sum(old,'out',['booking','tickets']);
 const rate=V?Math.round(C/V*100):0,rate0=V0?Math.round(C0/V0*100):0;
 const kpi=(t,n,x)=>`<div class="c"><span>${t}</span><b>${n}</b>${x}</div>`,fmt=n=>n.toLocaleString('en-US');
 const top=(k,t,n=10,note='')=>{const l=list(cur,k),m=l.length?l[0].s:1,all=l.reduce((a,x)=>a+x.s,0);return `<section class="c"><h2>${t}</h2>${note?`<div class="n">${note}</div>`:''}${l.length?l.slice(0,n).map(x=>`<div class="row"><span>${esc(nm(k,x.v))}</span><b>${fmt(x.s)} <span class="n">${Math.round(x.s/all*100)}%</span></b><div class="bar"><i style="width:${Math.max(2,Math.round(x.s/m*100))}%"></i></div></div>`).join(''):'<p class="n">עוד אין נתונים</p>'}</section>`;};
 // גרף: כניסות ולחיצות לפי יום
 const days=[];for(let i=R-1;i>=0;i--)days.push(day(-i));const g={};ds.forEach(x=>{(g[x.d]=g[x.d]||{})[x.k]=x.s;});
 const W=1000,H=230,pd=30,mx=Math.max(4,...days.map(d=>Math.max((g[d]||{}).view||0,(g[d]||{}).out||0))),X=i=>W-pd-(days.length<2?(W-2*pd)/2:i*(W-2*pd)/(days.length-1)),Xr=i=>W-X(i),Y=v=>H-26-v*(H-46)/mx;
 const line=k=>days.map((d,i)=>`${Xr(i).toFixed(1)},${Y((g[d]||{})[k]||0).toFixed(1)}`).join(' ');
 const dl=d=>+d.slice(8)+'.'+ +d.slice(5,7),mid=Math.floor(days.length/2);
 const chart=`<div class="sv"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="כניסות ולחיצות לפי יום">${[0,.5,1].map(f=>`<line x1="${pd}" x2="${W-pd}" y1="${Y(mx*f)}" y2="${Y(mx*f)}" stroke="#e1e7ef"/><text x="${pd-6}" y="${Y(mx*f)+4}" font-size="13" fill="#5a6779" text-anchor="end" direction="ltr">${Math.round(mx*f)}</text>`).join('')}${days.length>1?`<polyline points="${line('view')}" fill="none" stroke="#0b6bde" stroke-width="3" stroke-linejoin="round"/><polyline points="${line('out')}" fill="none" stroke="#e06a2c" stroke-width="3" stroke-linejoin="round"/>`:''}${days.length<=31?days.map((d,i)=>`<circle cx="${Xr(i)}" cy="${Y((g[d]||{}).view||0)}" r="4" fill="#0b6bde"><title>${dl(d)}: ${(g[d]||{}).view||0} כניסות</title></circle><circle cx="${Xr(i)}" cy="${Y((g[d]||{}).out||0)}" r="4" fill="#e06a2c"><title>${dl(d)}: ${(g[d]||{}).out||0} לחיצות</title></circle>`).join(''):''}${[...new Set([0,mid,days.length-1])].map(i=>`<text x="${Xr(i)}" y="${H-5}" font-size="14" fill="#5a6779" text-anchor="middle" direction="ltr">${dl(days[i])}</text>`).join('')}</svg></div><div class="n"><b style="color:#0b6bde">●</b> כניסות &nbsp; <b style="color:#b9501a">●</b> לחיצות החוצה</div>`;
 // תובנות: רק ממה שנספר, ורק כשיש מספיק נתונים
 const I=[],D=list(cur,'dest'),O=list(cur,'outdest'),ST=list(cur,'style'),P=list(cur,'out').filter(x=>FL.includes(x.v));
 if(V<30)I.push('עוד מעט מדי נתונים למסקנות. אחרי כ־30 כניסות יופיעו כאן תובנות.');else{
  if(D[0])I.push(`היעד הכי מבוקש: <b>${esc(nm('dest',D[0].v))}</b> (${D[0].s} בחירות)${D[1]?`, ואחריו ${esc(nm('dest',D[1].v))}`:''}.`);
  if(ST[0])I.push(`הסגנון הכי פופולרי: <b>${esc(nm('style',ST[0].v))}</b>.`);
  if(P[0]&&C)I.push(`הכי הרבה לחיצות הולכות ל־<b>${esc(nm('out',P[0].v))}</b>: ${Math.round(P[0].s/C*100)}% מהלחיצות לאתרי טיסות.`);
  const lost=D.filter(x=>x.s>=10).map(x=>({v:x.v,s:x.s,o:(O.find(y=>y.v===x.v)||{s:0}).s})).filter(x=>x.o<x.s*.3).sort((a,b)=>b.s-a.s)[0];if(lost)I.push(`<b>${esc(nm('dest',lost.v))}</b> נבחר ${lost.s} פעמים, אבל היו ממנו רק ${lost.o} לחיצות. שווה לבדוק מה עוצר שם.`);
  const rise=ST.map(x=>({v:x.v,s:x.s,b:(list(old,'style').find(y=>y.v===x.v)||{s:0}).s})).filter(x=>x.b>=5&&x.s>=x.b*1.5).sort((a,b)=>b.s/b.b-a.s/a.b)[0];if(rise)I.push(`<b>${esc(nm('style',rise.v))}</b> בעלייה: ${rise.s} לעומת ${rise.b} בתקופה הקודמת.`);
  const ph=list(cur,'device').find(x=>x.v==='phone');if(ph)I.push(`${Math.round(ph.s/Math.max(1,sum(cur,'device'))*100)}% מהכניסות הן מטלפון.`);}
 return html(wrap('Flyvo · נתונים',`<main><header><h1>הנתונים של Flyvo</h1><div class="r">${[[1,'היום'],[7,'7 ימים'],[30,'30 ימים'],[90,'90 ימים'],[365,'שנה']].map(x=>`<a href="${B}?r=${x[0]}"${x[0]===R?' class="on" aria-current="page"':''}>${x[1]}</a>`).join('')}<a href="${B}csv">הורדת הכול</a><form method="post" action="${B}logout"><button>יציאה</button></form></div></header>
 <div class="g k">${kpi('כניסות לאתר',fmt(V),chg(V,V0))}${kpi('חיפושים',fmt(Q),chg(Q,Q0))}${kpi('לחיצות לאתרי טיסות',fmt(C),chg(C,C0))}${kpi('לחיצות לכל 100 כניסות',rate,chg(rate,rate0))}${kpi('לחיצות למלונות ולכרטיסים',fmt(B),chg(B,B0))}</div>
 <section class="c in"><h2>מה כדאי לדעת</h2><ul>${I.map(x=>`<li>${x}</li>`).join('')}</ul></section><section class="c w"><h2>לפי יום</h2>${chart}</section>
 <div class="g">${top('dest','יעדים פופולריים')}${top('style','סגנונות פופולריים')}${top('out','לאן לחצו')}${top('outdest','יעדים שהביאו לחיצות',10,'רק לחיצות לאתרי טיסות')}${top('event','אירועים פופולריים')}${top('country','מדינות')}${top('lang','שפות')}${top('device','מכשיר')}${top('search','איך חיפשו')}</div>
 <p class="n">כניסה = טעינה של האתר, ולכן אותו אדם יכול להיספר כמה פעמים. גולשים שביקשו "אל תעקוב" לא נספרים.</p></main>`));
}
export default{
 async fetch(req,env){const u=new URL(req.url),m=req.method;let P=u.pathname;
  try{
   if(P==='/c'&&m==='POST')return await count(req,env);
   B=env.ADMIN_PATH&&/^[A-Za-z0-9_-]{6,40}$/.test(env.ADMIN_PATH)?'/'+env.ADMIN_PATH+'/':'/';
   if(P+'/'===B)P=B;if(!P.startsWith(B))return new Response('Not found',{status:404,headers:HEAD});P='/'+P.slice(B.length);
   if(!env.ADMIN_PASS||env.ADMIN_PASS.length<10)return html(wrap('Setup','<main class="c">חסר הסוד ADMIN_PASS (לפחות 10 תווים).</main>'),503);
   if(m==='POST'&&req.headers.get('Origin')!==u.origin)return new Response('Forbidden',{status:403});
   if(P==='/login'&&m==='POST')return await login(req,env);
   if(P==='/logout'&&m==='POST')return new Response(null,{status:303,headers:{Location:B,...HEAD,'Set-Cookie':'__Host-fv=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0'}});
   if(m!=='GET'||!['/','/csv'].includes(P))return new Response('Not found',{status:404,headers:HEAD});
   if(!await authed(req,env))return html(loginPage(),P==='/'?200:401);
   if(P==='/csv'){await init(env.DB);const r=(await env.DB.prepare('SELECT d,k,v,c FROM n ORDER BY d,k,c DESC').all()).results;return new Response('\ufeffdate,type,value,count\n'+r.map(x=>[x.d,x.k,x.v,x.c].join()).join('\n'),{headers:{...HEAD,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="flyvo-stats.csv"'}});}
   return await dash(u,env);
  }catch(e){return new Response('Error',{status:500,headers:HEAD});}
 },
};
