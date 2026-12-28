/* שיתוף אירוע: טקסט מזמין לוואטסאפ בכל שפה, וקישור לעמוד האירוע. החלון עצמו ב־assets/share.js */
var Share=(function(){
var M=typeof Maof!=='undefined'?Maof:require('./engine.js'),I=typeof I18N!=='undefined'?I18N:require('./i18n.js').I18N,O='https://flyvo.co.il',LG=['he','en','fr','es','ru','ar','zh'];
var EMO={nba:'🏀',euro:'🏀',ucl:'⚽',foot:'⚽',f1:'🏎️',ten:'🎾',trance:'🎧',edm:'🎧',techno:'🎧',street:'🎉',pop:'🎶'};
var T={
game:['מי טס איתי למשחק?','Who’s flying to the game with me?','Qui vient au match avec moi ?','¿Quién se viene al partido?','Кто летит со мной на матч?','من يسافر معي إلى المباراة؟','谁和我一起飞去看比赛？'],
race:['מי בא איתי למירוץ?','Who’s coming to the race?','Qui vient à la course ?','¿Quién se viene a la carrera?','Кто со мной на гонку?','من يأتي معي إلى السباق؟','谁和我一起去看比赛？'],
show:['מי בא איתי להופעה?','Who’s coming to the show?','Qui vient au concert ?','¿Quién se viene al concierto?','Кто со мной на концерт?','من يأتي معي إلى الحفل؟','谁和我一起去看演唱会？'],
fest:['מי בא איתי?','Who’s in?','Qui vient ?','¿Quién se apunta?','Кто со мной?','من يأتي معي؟','谁一起去？'],
fly:['טיסה מ{o}: בערך {a} עד {b} לאדם','Flight from {o}: about {a} to {b} per person','Vol depuis {o} : environ {a} à {b} par personne','Vuelo desde {o}: unos {a} a {b} por persona','Перелёт из {o}: примерно {a}–{b} на человека','الرحلة من {o}: حوالي {a} إلى {b} للشخص','从{o}出发机票：每人约{a}至{b}'],
more:['כל הפרטים והטיסות:','All the details and flights:','Tous les détails et les vols :','Todos los detalles y vuelos:','Все детали и рейсы:','كل التفاصيل والرحلات:','详情与机票：'],
sold:['שימו לב: הכרטיסים הרשמיים אזלו','Note: official tickets are sold out','Attention : billetterie officielle complète','Ojo: entradas oficiales agotadas','Внимание: официальные билеты распроданы','تنبيه: نفدت التذاكر الرسمية','注意：官方门票已售罄']};
var slug=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');};
// ---- עמוד אחד לכל אירוע: אמן, או פסטיבל עם כמה סופי שבוע. הכתובות קבועות כדי שקישורים ששותפו לא יישברו
var key=function(e){return e.k==='music'?e.cat:e.k==='fest'||e.cat==='ten'?e.en.split(/[,:]/)[0].trim():e.id;},P=null;
function pages(){if(P)return P;P={};var G={},taken={};['champions-league','concerts','festivals','football','formula-1','nba','tennis','trance','sport'].forEach(function(x){taken[x]=1;});
 M.EVENTS.slice().sort(function(a,b){return a.days[0]<b.days[0]?-1:1;}).forEach(function(e){var k=key(e);(G[k]=G[k]||[]).push(e);});
 Object.keys(G).forEach(function(k){var l=G[k],e=l[0],x=slug((e.k==='music'?e.en+' tour':l.length>1?e.en.split(/[,:]/)[0]:e.en).replace(/[’']/g,''));
  if(taken[x])x+='-'+slug(M.DEST[e.c].en);if(taken[x])x+='-'+e.days[0];taken[x]=1;P[k]=x;});return P;}
var page=function(e){return '/events/'+pages()[key(e)]+'/';};
var img=function(e){return '/assets/og/'+pages()[key(e)]+'.jpg';};
var f=function(d,y){var x=d.split('-');return x[2]+'/'+x[1]+(y?'/'+x[0]:'');};
function text(e,day,L,p,from,url){var n=LG.indexOf(L);if(n<0)n=1;var g=function(k){return T[k][n];},he=n===0;
 var q=e.k==='music'?'show':e.cat==='f1'?'race':e.k==='sport'&&e.cat!=='ten'?'game':'fest';
 var w=e.note&&n<2?e.note[n]:(I[e.kw.indexOf('avdija')>=0?'ew_avdija':e.kw.indexOf('clasico')>=0?'ew_clasico':e.k==='music'?'ew_music':'ew_'+e.cat]||I.ew_music)[n];
 w=w.split(/[.。](?:\s|$)/)[0].trim();
 var nm=he?e.he:e.en,city=M.cname(e.c,L),dt=e.end?f(e.days[0])+' – '+f(e.end,1):f(day||e.days[0],1),usd=function(x){return '$'+x.toLocaleString('en-US');};
 return (EMO[e.cat]||(e.k==='music'?'🎤':'🎉'))+' *'+nm+'*\n'+g(q)+'\n\n'+w+'.\n\n📅 '+dt+'\n📍 '+city+', '+e.v+(p?'\n✈️ '+g('fly').replace('{o}',from||M.cname('TLV',L)).replace('{a}',usd(p.lo)).replace('{b}',usd(p.hi)):'')+(e.sold?'\n⚠️ '+g('sold'):'')+'\n\n'+g('more')+'\n'+url;}
// קישור לאירוע אחד: בעברית לעמוד האירוע (עם תמונה בוואטסאפ), בשפה אחרת ישר לאתר
var link=function(e,L){return L==='he'?O+page(e)+(e.k==='music'?'#'+e.id:''):O+'/#e='+e.id;};
var wa=function(t){return 'https://wa.me/?text='+encodeURIComponent(t);};
return {key:key,page:page,img:img,text:text,link:link,wa:wa,slug:slug};})();
if(typeof module!=='undefined'&&module.exports)module.exports=Share;
