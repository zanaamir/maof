// בוחר את הקמפיין של היום ומחזיר JSON (יעד, טמפרטורות, מחיר משוער, כיתוב)
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..');
const ctx={console};vm.createContext(ctx);
for(const f of ['data.js','engine.js','i18n.js'])vm.runInContext(fs.readFileSync(path.join(root,'src',f),'utf8').replace(/if\(typeof module[^\n]*\n?/g,''),ctx);
const M=ctx.Maof,ORIGIN=process.env.ORIGIN||'TLV',SITE=process.env.SITE_URL||'https://zanaamir.github.io/maof/';
const now=new Date(process.env.DATE||Date.now());
const day=Math.floor(now/864e5);
const ym=M.plusMonths(1,now);
const kinds=['season','beach','ski','city','honeymoon','family','anywhere','bike'];
let kind=kinds[day%kinds.length];
const mo=+ym.slice(5);
if(kind==='ski'&&![12,1,2,3].includes(mo))kind='season';
if(kind==='bike'&&![3,4,5,6,7,8,9,10].includes(mo))kind='season';
const types={bike:['bike'],beach:['beach'],ski:['ski'],city:['city'],honeymoon:['romantic'],family:['family']}[kind]||[];
const q=Object.assign(M.parse(''),{from:ORIGIN,month:ym,types,adults:1,nights:7,region:kind==='city'?'eu':null});
let pool=M.suggest(q,12).filter(x=>{const v=M.verdict(x.d.c,q);return v&&v.lvl==='good';});
if(!pool.length)pool=M.suggest(q,12);
const pick=pool[day%pool.length].d,v=M.verdict(pick.c,q),p=M.price(q,pick.c);
const mn=new Intl.DateTimeFormat('en-GB',{month:'long'}).format(new Date(2027,mo-1,15));
const hook={season:`${pick.en} is calling in ${mn}`,beach:`Beach weather in ${pick.en}`,ski:`Fresh snow near ${pick.en}`,city:`${mn} city break: ${pick.en}`,honeymoon:`Honeymoon idea: ${pick.en}`,family:`Family trip: ${pick.en}`,anywhere:`Where to in ${mn}? ${pick.en}`,bike:`Ride season near ${pick.en}`}[kind];
const why=ctx.I18N['w_'+v.why][1],whyHe=ctx.I18N['w_'+v.why][0];
const caption=[`✈️ ${hook}`,``,`🌡️ ${v.lo}°–${v.hi}°C in ${mn}. ${why}`,`💸 Round trip from about $${p.lo} per person (estimate).`,``,
 `Tell Aerivo your trip in your own words and compare Skyscanner, Google Flights, Kayak & more in one tap.`,`🔗 ${SITE}`,``,
 `🇮🇱 ${pick.he} ב${new Intl.DateTimeFormat('he-IL',{month:'long'}).format(new Date(2027,mo-1,15))}: ${v.lo}°–${v.hi}°C. ${whyHe}`,``,
 `#aerivo #travel #flights #cheapflights #${pick.en.replace(/[^A-Za-z]/g,'')} #traveltips #טיסות #חופשה`].join('\n');
const out={date:now.toISOString().slice(0,10),kind,code:pick.c,city:pick.en,country:pick.iso,month:mn,lo:v.lo,hi:v.hi,why,price:p.lo,hook,caption,site:SITE};
console.log(JSON.stringify(out,null,1));
