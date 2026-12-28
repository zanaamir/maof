/* שיתוף אירוע: הכתובת של עמוד כל האירועים מאותו סוג, מסומן על האירוע ששותף. ההעתקה ב־assets/share.js */
var Share=(function(){
var M=typeof Maof!=='undefined'?Maof:require('./engine.js'),O='https://flyvo.co.il';
var slug=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');};
// ---- עמוד אחד לכל אירוע: אמן, או פסטיבל עם כמה סופי שבוע. הכתובות קבועות כדי שקישורים ששותפו לא יישברו
var key=function(e){return e.k==='music'?e.cat:e.k==='fest'||e.cat==='ten'?e.en.split(/[,:]/)[0].trim():e.id;},P=null;
function pages(){if(P)return P;P={};var G={},taken={};['champions-league','concerts','festivals','football','formula-1','nba','tennis','trance','sport','running'].forEach(function(x){taken[x]=1;});
 M.EVENTS.slice().sort(function(a,b){return a.days[0]<b.days[0]?-1:1;}).forEach(function(e){var k=key(e);(G[k]=G[k]||[]).push(e);});
 Object.keys(G).forEach(function(k){var l=G[k],e=l[0],x=slug((e.k==='music'?e.en+' tour':l.length>1?e.en.split(/[,:]/)[0]:e.en).replace(/[’']/g,''));
  if(taken[x])x+='-'+slug(M.DEST[e.c].en);if(taken[x])x+='-'+e.days[0];taken[x]=1;P[k]=x;});return P;}
var page=function(e){return '/events/'+pages()[key(e)]+'/';};
var img=function(e){return '/assets/og/'+pages()[key(e)]+'.jpg';};
var CP={nba:'nba',ucl:'champions-league',f1:'formula-1',ten:'tennis',mar:'running',half:'running',r10:'running',foot:'football',trance:'trance'};
var cat=function(e){return '/events/'+(e.k==='run'?'running':CP[e.cat]||(e.k==='music'?'concerts':e.k==='fest'?'festivals':'sport'))+'/';};
// עברית: עמוד הקטגוריה. שפה אחרת: אותה רשימה בתוך האתר, שמתורגם
var link=function(e,L){return L==='he'?O+cat(e)+'#'+e.id:O+'/#c='+e.cat;};
// כתובות קצרות לסרטונים ולסטוריז: flyvo.co.il/run מוביל לכל הריצות
var SHORT={run:'/events/running/',trance:'/events/trance/',party:'/events/festivals/',music:'/events/concerts/',sport:'/events/sport/',nba:'/events/nba/',football:'/events/football/',ucl:'/events/champions-league/',f1:'/events/formula-1/',tennis:'/events/tennis/',bike:'/trips/cycling/',ski:'/trips/ski/',beach:'/trips/beach/'};
var short=function(l){var g=function(e){var c=cat(e);return Object.keys(SHORT).filter(function(k){return SHORT[k]===c;})[0];},a=l.map(g);if(!a.length)return null;if(a.every(function(x){return x===a[0];}))return a[0];return l.every(function(e){return e.k==='fest';})?'party':l.every(function(e){return e.k==='sport';})?'sport':'events';};
return {SHORT:SHORT,short:short,key:key,page:page,img:img,cat:cat,link:link,slug:slug};})();
if(typeof module!=='undefined'&&module.exports)module.exports=Share;
