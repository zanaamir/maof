// חיפוש אומן: node tests/find.js
const M=require('../src/engine.js');let bad=0,n=0;
const L=M.EVENTS.filter(e=>e.k==='music').map(e=>({e,day:e.days[0],days:e.days}));
const cats=q=>[...new Set(M.findIn(L,q).map(x=>x.e.cat))].sort().join();
const T={'ברונו':'bruno','ברונו מרס':'bruno','bruno':'bruno','BRUNO MARS':'bruno','ברנו מארס':'bruno','יו טו':'u2','u2':'u2','U2 לונדון':'u2','סלין':'celine','celine':'celine','Céline':'celine','הארי סטיילז':'harry','הארי':'harry','harry stiles':'harry','אואסיס':'oasis','oasis':'oasis','בון גובי':'bonjovi','בון ג׳ובי':'bonjovi',"בון ג'ובי":'bonjovi','bonjovi':'bonjovi','סטרייקידס':'skz','stray':'skz','צ׳רלי':'charli','charlie':'charli','גרייסי':'gracie','abrams':'gracie','הופעה של ברונו מארס':'bruno','הארי סטיילס ברומא':'harry','бруно':'bruno',
'קולדפליי':'','coldplay':'','טיילור סוויפט':'','taylor swift':'','מדונה':'','מטאליקה':'','metallica':'','adele':'','אדל':'','עומר אדם':'','ed sheeran':'','queen':'','dua lipa':'','the weeknd':'','beyonce':'','rihanna':'','lady gaga':'','zzzz':'','???':null};
for(const q in T){if(T[q]===null){M.findIn(L,q);continue}n++;const g=cats(q);if(g!==T[q]){bad++;console.log('✗',q,'→',g||'(ריק)','ציפינו',T[q]||'(ריק)')}}
// עיר: כל התוצאות באותה עיר
for(const [q,c] of [['לונדון','LON'],['london','LON'],['ברצלונה','BCN'],['paris','PAR'],['לונדן','LON']]){n++;const r=M.findIn(L,q);if(!r.length||r.some(x=>x.e.c!==c)){bad++;console.log('✗ עיר',q,r.map(x=>x.e.id).join())}}
// כל אומן ברשימה נמצא לפי שמו בעברית ובאנגלית, עם כל ההופעות שלו
for(const x of L)for(const q of [x.e.he,x.e.en]){n++;const r=M.findIn(L,q);if(!r.some(y=>y.e.id===x.e.id)||r.some(y=>y.e.cat!==x.e.cat)){bad++;console.log('✗',q,x.e.id)}}
console.log('חיפוש אומן: '+n+' בדיקות · '+bad+' תקלות');process.exit(bad?1:0);
