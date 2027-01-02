/* מעוף — מנוע הבנת שפה, יעדים ובניית קישורים */
var Maof=(function(){
'use strict';
// ---------- יעדים: קוד, שם, אנגלית, כינויים, מדינה, אזור, תגיות, חודשים מומלצים, שעות טיסה (בערך), ישירה בדרך כלל, הערה
var D=[
['LON','לונדון','London','אנגליה|בריטניה|england|uk','בריטניה','eu','city,shopping',[4,5,6,9,10,12],5.3,1,''],
['PAR','פריז','Paris','פאריז|פריס','צרפת','eu','city,romantic,shopping',[4,5,6,9,10,12],4.8,1,''],
['ROM','רומא','Rome','','איטליה','eu','city,romantic',[3,4,5,6,9,10,11],3.6,1,''],
['MIL','מילאנו','Milan','מילנו','איטליה','eu','city,shopping,ski',[3,4,5,9,10,12,1,2],4,1,'שער לאתרי הסקי בדולומיטים'],
['VCE','ונציה','Venice','ונצייה','איטליה','eu','city,romantic',[4,5,6,9,10],3.8,1,''],
['NAP','נאפולי','Naples','נפולי|חוף אמאלפי|אמלפי','איטליה','eu','city,beach',[5,6,7,8,9,10],3.4,1,'חוף אמאלפי וקאפרי'],
['FLR','פירנצה','Florence','טוסקנה|פלורנס','איטליה','eu','city,romantic,nature',[4,5,6,9,10],4,0,'טוסקנה'],
['BCN','ברצלונה','Barcelona','ברסלונה','ספרד','eu','city,beach,party',[4,5,6,7,8,9,10],4.8,1,''],
['MAD','מדריד','Madrid','','ספרד','eu','city,shopping',[3,4,5,6,9,10,11],5.2,1,''],
['PMI','מיורקה','Palma de Mallorca','מלורקה|פלמה','ספרד','eu','beach,party,family',[5,6,7,8,9,10],4.8,0,''],
['TFS','טנריף','Tenerife','האיים הקנריים|קנריים','ספרד','eu','beach,family,nature',[11,12,1,2,3,4,5,10],6,0,'חמים גם בחורף'],
['AMS','אמסטרדם','Amsterdam','הולנד','הולנד','eu','city,party',[4,5,6,7,8,9,12],5,1,''],
['BER','ברלין','Berlin','','גרמניה','eu','city,party',[4,5,6,7,8,9,12],4.3,1,''],
['MUC','מינכן','Munich','באוואריה|בוואריה','גרמניה','eu','city,nature,ski',[5,6,7,8,9,12,1,2],4.2,1,'שער לאלפים הבווארים'],
['FRA','פרנקפורט','Frankfurt','','גרמניה','eu','city',[4,5,6,9,10,12],4.3,1,''],
['PRG','פראג','Prague','צכיה','צ׳כיה','eu','city,romantic',[4,5,6,9,10,12],3.9,1,''],
['BUD','בודפשט','Budapest','הונגריה','הונגריה','eu','city,party',[4,5,6,9,10,12],3.3,1,''],
['VIE','וינה','Vienna','','אוסטריה','eu','city,romantic',[4,5,6,9,10,12],3.7,1,''],
['SZG','זלצבורג','Salzburg','','אוסטריה','eu','ski,nature,city',[12,1,2,3,6,7,8],4,0,'אתרי סקי: בד גשטיין, זלבאך'],
['INN','אינסברוק','Innsbruck','טירול','אוסטריה','eu','ski,nature',[12,1,2,3,7,8],4,0,'אתרי סקי: איצגל, מאיירהופן, זולדן'],
['ZRH','ציריך','Zurich','','שווייץ','eu','city,nature,ski',[6,7,8,9,12,1,2],4.3,1,''],
['GVA','ז׳נבה','Geneva','זנבה|שאמוני|שמוני','שווייץ','eu','ski,city,nature',[12,1,2,3,6,7,8],4.5,1,'אתרי סקי: שאמוני, ורבייה, מורזין'],
['GNB','גרנובל','Grenoble','האלפים הצרפתיים|ואל טורנס|קורשבל|טין|ואל תורנס','צרפת','eu','ski',[12,1,2,3],4.4,0,'אתרי סקי: ואל טורנס, טין, לה פלן'],
['TRN','טורינו','Turin','','איטליה','eu','ski,city',[12,1,2,3,4,5,9,10],4,0,'אתרי סקי: סאוזה ד׳אולקס, ססטרייר'],
['VRN','ורונה','Verona','דולומיטים|הדולומיטים|מדונה די קמפיליו|ואל די סולה','איטליה','eu','ski,city,romantic',[12,1,2,3,5,6,9],3.8,1,'אתרי סקי: מדונה די קמפיליו, ואל די סולה'],
['ATH','אתונה','Athens','','יוון','med','city,beach',[4,5,6,7,8,9,10],2,1,''],
['SKG','סלוניקי','Thessaloniki','','יוון','med','city,beach,party',[5,6,7,8,9,10],2.2,1,'חלקידיקי בקרבת מקום'],
['RHO','רודוס','Rhodes','','יוון','med','beach,family,party',[5,6,7,8,9,10],1.7,1,''],
['HER','כרתים','Crete (Heraklion)','הרקליון|כרתיים','יוון','med','beach,family,nature',[5,6,7,8,9,10],1.9,1,''],
['JMK','מיקונוס','Mykonos','','יוון','med','beach,party,romantic',[6,7,8,9],2.2,0,''],
['JTR','סנטוריני','Santorini','','יוון','med','beach,romantic',[5,6,7,8,9,10],2.1,0,''],
['CFU','קורפו','Corfu','','יוון','med','beach,family,nature',[5,6,7,8,9],2.7,0,''],
['LCA','לרנקה','Larnaca','','קפריסין','med','beach,family,city',[4,5,6,7,8,9,10,11],0.9,1,'הטיסה הקצרה ביותר לחו״ל'],
['PFO','פאפוס','Paphos','','קפריסין','med','beach,family,romantic',[4,5,6,7,8,9,10,11],1,1,''],
['IST','איסטנבול','Istanbul','','טורקיה','med','city,shopping',[4,5,6,9,10,11],2.2,0,''],
['AYT','אנטליה','Antalya','','טורקיה','med','beach,family',[5,6,7,8,9,10],1.6,0,''],
['BJV','בודרום','Bodrum','','טורקיה','med','beach,party',[6,7,8,9],1.8,0,''],
['TIV','טיבאט','Tivat','מונטנגרו|בודווה|קוטור','מונטנגרו','med','beach,nature,family',[5,6,7,8,9,10],2.5,1,''],
['DBV','דוברובניק','Dubrovnik','','קרואטיה','med','beach,city,romantic',[5,6,7,8,9,10],2.7,0,''],
['SPU','ספליט','Split','קרואטיה','קרואטיה','med','beach,party,nature',[5,6,7,8,9],2.8,0,''],
['BOJ','בורגס','Burgas','','בולגריה','med','beach,family,party',[6,7,8,9],2.7,1,''],
['VAR','ורנה','Varna','','בולגריה','med','beach,family',[6,7,8,9],2.8,1,''],
['SOF','סופיה','Sofia','בנסקו|בורובץ','בולגריה','eu','ski,city',[12,1,2,3,5,6,9],2.4,1,'אתרי סקי: בנסקו, בורובץ — סקי משתלם וקרוב'],
['BEG','בלגרד','Belgrade','סרביה','סרביה','eu','city,party',[4,5,6,9,10],2.6,1,''],
['BUH','בוקרשט','Bucharest','רומניה','רומניה','eu','city,nature',[4,5,6,9,10],2.4,1,''],
['WAW','ורשה','Warsaw','','פולין','eu','city,shopping',[4,5,6,9,10,12],3.5,1,''],
['KRK','קרקוב','Krakow','קרקאו','פולין','eu','city',[4,5,6,9,10,12],3.4,1,''],
['RIX','ריגה','Riga','לטביה','לטביה','eu','city',[5,6,7,8,9,12],4,1,''],
['VNO','וילנה','Vilnius','וילנוס|ליטא','ליטא','eu','city',[5,6,7,8,9],3.8,1,''],
['CPH','קופנהגן','Copenhagen','דנמרק','דנמרק','eu','city',[5,6,7,8,9,12],4.6,1,''],
['STO','שטוקהולם','Stockholm','שוודיה','שוודיה','eu','city,nature',[5,6,7,8,9],4.8,0,''],
['DUB','דבלין','Dublin','אירלנד','אירלנד','eu','city,party',[5,6,7,8,9],5.7,1,''],
['EDI','אדינבורו','Edinburgh','סקוטלנד','בריטניה','eu','city,nature',[5,6,7,8,9],5.8,0,''],
['BRU','בריסל','Brussels','בלגיה','בלגיה','eu','city',[4,5,6,9,12],4.6,1,''],
['LIS','ליסבון','Lisbon','','פורטוגל','eu','city,beach,romantic',[4,5,6,7,8,9,10],5.8,1,''],
['OPO','פורטו','Porto','','פורטוגל','eu','city,romantic',[5,6,7,8,9],5.8,0,''],
['NCE','ניס','Nice','הריביירה|ריביירה|קאן|מונקו','צרפת','eu','beach,romantic,city',[5,6,7,8,9],4.2,1,'הריביירה הצרפתית'],
['MLA','מלטה','Malta','','מלטה','med','beach,city,party',[5,6,7,8,9,10],3.4,1,''],
['TBS','טביליסי','Tbilisi','גודאורי|גאורגיה|גרוזיה','גאורגיה','eu','city,nature,ski',[12,1,2,3,5,6,9,10],2.7,1,'סקי משתלם בגודאורי'],
['BUS','בטומי','Batumi','באטומי','גאורגיה','med','beach,city',[6,7,8,9],2.4,1,''],
['EVN','ירוואן','Yerevan','ירבן|ירוון|ארמניה','ארמניה','eu','city,nature',[5,6,7,8,9,10],2.2,1,''],
['BAK','באקו','Baku','אזרבייגן','אזרבייג׳ן','eu','city',[4,5,6,9,10],2.8,1,''],
['ETM','אילת','Eilat','','ישראל','il','beach,family',[10,11,12,1,2,3,4,5],0.9,1,'טיסת פנים — חם בחורף'],
['DXB','דובאי','Dubai','','איחוד האמירויות','me','beach,shopping,city,family',[10,11,12,1,2,3,4],3.3,1,''],
['AUH','אבו דאבי','Abu Dhabi','אבודאבי','איחוד האמירויות','me','beach,family,city',[10,11,12,1,2,3,4],3.2,1,''],
['BKK','בנגקוק','Bangkok','','תאילנד','fe','city,shopping,nature',[11,12,1,2,3],11,1,''],
['HKT','פוקט','Phuket','קראבי|פיפי','תאילנד','fe','beach,party,romantic,family',[11,12,1,2,3,4],12.5,0,''],
['USM','קוסמוי','Koh Samui','קו סמוי|סמוי','תאילנד','fe','beach,romantic',[1,2,3,4,5,6,7,8],13,0,''],
['TYO','טוקיו','Tokyo','יפן|קיוטו|אוסקה','יפן','fe','city,nature,shopping',[3,4,5,10,11],12.5,1,''],
['SEL','סיאול','Seoul','קוריאה|דרום קוריאה','דרום קוריאה','fe','city,shopping',[4,5,9,10,11],11,1,''],
['HKG','הונג קונג','Hong Kong','הונגקונג','הונג קונג','fe','city,shopping',[10,11,12,1,2,3,4],11,0,''],
['SIN','סינגפור','Singapore','','סינגפור','fe','city,family,shopping',[2,3,4,5,6,7,8,9],12.5,0,''],
['HAN','האנוי','Hanoi','וייטנאם|ויאטנם|וייטנם|ויטנאם','וייטנאם','fe','city,nature',[3,4,5,10,11],12,0,''],
['SGN','הו צי מין','Ho Chi Minh City','סייגון|הו צי מין סיטי','וייטנאם','fe','city',[12,1,2,3,4],12,0,''],
['DPS','באלי','Bali','אינדונזיה|לומבוק','אינדונזיה','fe','beach,romantic,nature',[4,5,6,7,8,9,10],16,0,''],
['MNL','מנילה','Manila','פיליפינים|הפיליפינים','הפיליפינים','fe','beach,nature',[12,1,2,3,4,5],14,0,''],
['DEL','דלהי','Delhi','ניו דלהי|הודו|הימלאיה','הודו','fe','city,nature',[10,11,12,1,2,3],6.5,1,'שער לטיולי הצפון'],
['BOM','מומבאי','Mumbai','בומבי','הודו','fe','city',[11,12,1,2,3],6,1,''],
['GOI','גואה','Goa','','הודו','fe','beach,party',[11,12,1,2,3],7,0,''],
['KTM','קטמנדו','Kathmandu','נפאל|אנפורנה','נפאל','fe','nature',[3,4,5,10,11],8,0,'טרקים בהימלאיה'],
['CMB','קולומבו','Colombo','סרי לנקה|סרילנקה|ציילון','סרי לנקה','fe','beach,nature,romantic',[12,1,2,3,4],8,0,''],
['MLE','מלדיביים','Maldives','מלדיבים|האיים המלדיביים','מלדיביים','fe','beach,romantic',[11,12,1,2,3,4],8.5,0,''],
['SEZ','סיישל','Seychelles','איי סיישל','סיישל','af','beach,romantic,nature',[4,5,10,11],7.5,0,''],
['MRU','מאוריציוס','Mauritius','','מאוריציוס','af','beach,romantic,family',[5,6,9,10,11,12],10,0,''],
['ZNZ','זנזיבר','Zanzibar','','טנזניה','af','beach,romantic,nature',[6,7,8,9,10,12,1,2],8,0,''],
['JRO','קילימנג׳רו','Kilimanjaro','טנזניה|סרנגטי|קילימנגרו','טנזניה','af','safari,nature',[6,7,8,9,10,1,2],7,0,'ספארי בסרנגטי ובנגורונגורו'],
['NBO','ניירובי','Nairobi','קניה|קנייה|מסאי מארה','קניה','af','safari,nature,city',[7,8,9,10,1,2],5.5,0,'ספארי במסאי מארה'],
['ADD','אדיס אבבה','Addis Ababa','אתיופיה','אתיופיה','af','nature,city',[10,11,12,1,2],4,1,''],
['EBB','אנטבה','Entebbe','אוגנדה|גורילות','אוגנדה','af','safari,nature',[6,7,8,9,12,1,2],7,0,'מעקב גורילות'],
['KGL','קיגאלי','Kigali','רואנדה','רואנדה','af','safari,nature',[6,7,8,9,12,1,2],7.5,0,''],
['JNB','יוהנסבורג','Johannesburg','קרוגר','דרום אפריקה','af','safari,city',[5,6,7,8,9,10],11,0,'ספארי בקרוגר'],
['CPT','קייפטאון','Cape Town','קייפ טאון','דרום אפריקה','af','city,nature,beach,romantic',[11,12,1,2,3],13,0,''],
['WDH','וינדהוק','Windhoek','נמיביה','נמיביה','af','safari,nature',[5,6,7,8,9,10],13,0,''],
['VFA','מפלי ויקטוריה','Victoria Falls','זימבבואה|ויקטוריה פולס','זימבבואה','af','safari,nature',[4,5,6,7,8,9,10],12,0,''],
['RAK','מרקש','Marrakech','מרוקו|מרקאש','מרוקו','af','city,nature',[3,4,5,9,10,11],6,0,''],
['CMN','קזבלנקה','Casablanca','','מרוקו','af','city',[3,4,5,9,10,11],5.5,1,''],
['NYC','ניו יורק','New York','ניויורק|מנהטן|nyc','ארה״ב','usa','city,shopping',[4,5,6,9,10,11,12],12,1,''],
['MIA','מיאמי','Miami','פלורידה','ארה״ב','usa','beach,city,party',[11,12,1,2,3,4],13,1,''],
['ORL','אורלנדו','Orlando','דיסני|דיסני וורלד|יוניברסל','ארה״ב','usa','family',[1,2,3,4,10,11,12],14,0,'פארקי שעשועים'],
['LAX','לוס אנגלס','Los Angeles','הוליווד|אל איי','ארה״ב','usa','city,beach,family',[3,4,5,6,9,10,11],15,1,''],
['SFO','סן פרנסיסקו','San Francisco','','ארה״ב','usa','city,nature',[5,6,7,8,9,10],15,1,''],
['LAS','לאס וגאס','Las Vegas','וגאס|הגרנד קניון|גרנד קניון','ארה״ב','usa','city,party,nature',[3,4,5,9,10,11],16,0,''],
['BOS','בוסטון','Boston','','ארה״ב','usa','city',[5,6,7,8,9,10],11.5,1,''],
['CHI','שיקגו','Chicago','','ארה״ב','usa','city',[5,6,7,8,9],13,0,''],
['WAS','וושינגטון','Washington','','ארה״ב','usa','city',[4,5,6,9,10],12.5,0,''],
['DEN','דנבר','Denver','קולורדו|ויל|אספן','ארה״ב','usa','ski,nature',[12,1,2,3,6,7,8],16,0,'סקי בקולורדו'],
['YTO','טורונטו','Toronto','קנדה','קנדה','usa','city,nature',[5,6,7,8,9,10],12.5,1,''],
['CUN','קנקון','Cancun','מקסיקו|טולום|ריביירה מאיה','מקסיקו','sa','beach,romantic,party',[12,1,2,3,4],17,0,''],
['PUJ','פונטה קאנה','Punta Cana','רפובליקה הדומיניקנית|דומיניקנה','הרפובליקה הדומיניקנית','sa','beach,romantic,family',[12,1,2,3,4],16,0,''],
['RIO','ריו דה ז׳ניירו','Rio de Janeiro','ריו|ברזיל','ברזיל','sa','city,beach,party',[12,1,2,3,4,5,9,10],17,0,''],
['BUE','בואנוס איירס','Buenos Aires','ארגנטינה|פטגוניה','ארגנטינה','sa','city,nature',[10,11,12,1,2,3,4],20,0,''],
['LIM','לימה','Lima','פרו|מאצו פיצו|מאצו פיצ׳ו','פרו','sa','nature,city',[5,6,7,8,9,10],19,0,'מאצ׳ו פיצ׳ו'],
['BOG','בוגוטה','Bogota','קולומביה|קרטחנה','קולומביה','sa','city,nature',[12,1,2,3,7,8],17,0,''],
['SYD','סידני','Sydney','אוסטרליה','אוסטרליה','oc','city,nature',[10,11,12,1,2,3,4],20,0,'']
];
var REG={eu:'אירופה',med:'ים תיכון קרוב',usa:'צפון אמריקה',fe:'המזרח הרחוק',af:'אפריקה',me:'המפרץ',sa:'מרכז ודרום אמריקה',il:'ישראל',oc:'אוקיאניה'};
var _DT=(typeof CITY!=='undefined')?{CITY:CITY,ORIGINS:ORIGINS,CLIM:CLIM,SKITAG:SKITAG,HOTTAG:HOTTAG}:require('./data.js');
var _EV=(typeof EVRAW!=='undefined')?{EVRAW:EVRAW,EVKEYS:EVKEYS,EVNOTE:EVNOTE}:require('./events.js');
var _RN=(typeof RUNS!=='undefined')?{RUNS:RUNS,RUNKEYS:RUNKEYS}:require('./runs.js');
var LANGS=['he','en','fr','es','ru','ar','zh'];
var DEST={};
D.forEach(function(r){var c=_DT.CITY[r[0]];DEST[r[0]]={c:r[0],he:r[1],en:r[2],al:r[3]?r[3].split('|'):[],co:r[4],r:r[5],t:r[6].split(','),m:r[7],h:r[8],dir:!!r[9],note:r[10],
 n:{he:r[1],en:r[2],fr:c[0],es:c[1],ru:c[2],ar:c[3],zh:c[4]},iso:c[5],lat:c[6],lon:c[7],cl:c[8]};});
var ORIG={};Object.keys(_DT.ORIGINS).forEach(function(k){var o=_DT.ORIGINS[k];ORIG[k]={c:k,n:{he:o[0],en:o[1],fr:o[2],es:o[3],ru:o[4],ar:o[5],zh:o[6]},iso:o[7],lat:o[8],lon:o[9]};});
function place(c){return DEST[c]||ORIG[c]||null;}
function cname(c,l){var p=place(c);return p?(p.n[l]||p.n.en):c;}
function distKm(a,b){var p=place(a),q=place(b);if(!p||!q)return 3000;var R=6371,r=Math.PI/180,dl=(q.lat-p.lat)*r,dn=(q.lon-p.lon)*r;var x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(p.lat*r)*Math.cos(q.lat*r)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R*Math.asin(Math.sqrt(x));}
function hours(from,to){var d=distKm(from,to);return Math.round((d/800+0.5)*2)/2;}
var GROUPS={
 'יוון':['ATH','RHO','HER','JTR','JMK','SKG','CFU'],'האיים היוונים':['RHO','HER','JTR','JMK','CFU'],'איים יווניים':['RHO','HER','JTR','JMK','CFU'],
 'איטליה':['ROM','MIL','VCE','NAP','FLR'],'ספרד':['BCN','MAD','PMI','TFS'],'תאילנד':['BKK','HKT','USM'],'תאלנד':['BKK','HKT','USM'],
 'טורקיה':['IST','AYT','BJV'],'פורטוגל':['LIS','OPO'],'צרפת':['PAR','NCE','GNB'],'גרמניה':['BER','MUC','FRA'],'אוסטריה':['VIE','INN','SZG'],
 'שוויץ':['ZRH','GVA'],'שווייץ':['ZRH','GVA'],'בולגריה':['SOF','BOJ','VAR'],'קרואטיה':['DBV','SPU'],'קפריסין':['LCA','PFO'],'פולין':['KRK','WAW'],
 'אמירויות':['DXB','AUH'],'האמירויות':['DXB','AUH'],'איחוד האמירויות':['DXB','AUH'],'קניה':['NBO'],'מקסיקו':['CUN'],
 'הקריביים':['CUN','PUJ'],'קריביים':['CUN','PUJ'],'בלקן':['SOF','BEG','TIV','BUH'],'הבלקן':['SOF','BEG','TIV','BUH'],
 'מזרח אירופה':['BUD','PRG','KRK','WAW','BUH','SOF','RIX'],'סקנדינביה':['CPH','STO'],'האלפים':['GNB','GVA','INN','SZG','VRN','TRN'],'אלפים':['GNB','GVA','INN','SZG','VRN','TRN'],
 'דרום אפריקה':['CPT','JNB'],'טנזניה':['ZNZ','JRO'],'מרוקו':['RAK','CMN'],'וייטנאם':['HAN','SGN'],'הודו':['DEL','GOI','BOM'],'יפן':['TYO'],
 'גאורגיה':['TBS','BUS'],'גרוזיה':['TBS','BUS'],'פלורידה':['MIA','ORL'],'קליפורניה':['LAX','SFO'],'ארגנטינה':['BUE']
};
var REGIONS={
 'אירופה':'eu','מזרח רחוק':'fe','המזרח הרחוק':'fe','אסיה':'fe','דרום מזרח אסיה':'fe','אפריקה':'af','ארהב':'usa','ארצות הברית':'usa','אמריקה':'usa','צפון אמריקה':'usa',
 'דרום אמריקה':'sa','מרכז אמריקה':'sa','לטינית':'sa','מפרץ':'me','המפרץ':'me','europe':'eu','usa':'usa','asia':'fe','africa':'af','america':'usa','סטייטס':'usa','הסטייטס':'usa'
};
var ORIGIN={'תל אביב':'TLV','נתבג':'TLV','בן גוריון':'TLV','ישראל':'TLV','tel aviv':'TLV','tlv':'TLV','הארץ':'TLV','רמון':'ETM'};

// ---------- סוגי חופשה
var TYPES={
 ski:{he:'סקי',w:['סקי','סנובורד','שלג','גלישה על שלג','אתר סקי','אתרי סקי','ski','snowboard'],m:[12,1,2,3],nights:7},
 beach:{he:'בטן גב',w:['בטן גב','חוף','חופים','ים','בריכה','הכל כלול','הכול כלול','אול אינקלוסיב','אולאינקלוסיב','all inclusive','רילקס','שמש','חם','חמים','חמה','לברוח מהחורף','מקום חם','טרופי','טרופית','beach','נופש'],nights:6},
 city:{he:'טיול עירוני',w:['עיר','עירוני','עירונית','סיטי','סיטי ברייק','שופינג','קניות','מוזיאונים','מוזיאון','city break','שווקי חג המולד','שוק חג המולד','כריסמס מרקט'],nights:4},
 safari:{he:'ספארי',w:['ספארי','ספרי','safari','חיות בר'],nights:9},
 nature:{he:'טבע וטרקים',w:['טבע','טרק','טרקים','טרקינג','הרים','הייקינג','נופים','תרמילאים','תרמילאי','מפלים','ג׳יפים','גיפים'],nights:10},
 romantic:{he:'רומנטי',w:['ירח דבש','רומנטי','רומנטית','זוגי','זוגית','יום נישואין','יום הולדת לאשתי','הצעת נישואין','honeymoon'],nights:6},
 party:{he:'מסיבות',w:['מסיבות','מסיבה','בילויים','רווקים','רווקות','מסיבת רווקים','מסיבת רווקות','חיי לילה','party'],nights:4},
 bike:{he:'אופניים',w:['אופניים','אופני','גראבל','gravel','רכיבה','רכיבת','רכיבת שטח','רכיבת כביש','לרכוב','רוכבים','רוכב','מסלולי אופניים','мтб','маунтинбайк','вело','велотур','cyclisme','אופני הרים','אופני כביש','דאונהיל','אנדורו','bike park','biking','cycling','mtb','mountain bike','road bike','vélo','vtt','bicicleta','ciclismo','велосипед','велопрогулк','دراجات','دراجة','骑行','自行车','山地车'],nights:7},
 sport:{he:'ספורט',w:['ספורט','אירוע ספורט','אירועי ספורט','משחק','משחקים','כדורגל','כדורסל','sport','sports','football','basketball','soccer','fútbol','футбол','баскетбол'],nights:3},
 music:{he:'הופעות',w:['הופעה','הופעות','קונצרט','קונצרטים','מופע','concert','concerts','gig'],nights:3},
 fest:{he:'פסטיבלים',w:['פסטיבל','פסטיבלים','פסטיבלי מוזיקה','רייב','רייבים','festival','festivals','rave'],nights:4},
 run:{he:'ריצה',w:['ריצה','ריצות','לרוץ','אירועי ריצה','אירוע ריצה','מירוץ ריצה','מירוצי ריצה','מרוץ ריצה','מרוצי ריצה','running','running race','running event','course à pied','забег','забеги'],nights:3},
 family:{he:'משפחתי',w:['משפחה','משפחתי','משפחתית','פארק שעשועים','פארקי שעשועים','עם הילדים','עם הקטנים','דיסני'],nights:6}
};
var ANY=['הפתעה','תפתיע','תפתיעו','לאן שזול','איפה שזול','לכל מקום','לא משנה לאן','כל יעד','הכי זול שיש','לאנשהו','לאן שהוא','anywhere','everywhere','לאן שיש מבצע','איפה שיש מבצע','לא אכפת לי לאן','כל מקום'];

// ---------- עזר
var HE='א-ת',L='[^'+HE+'a-z0-9]';
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function norm(s){
 s=String(s||'').replace(/[\u0591-\u05C7]/g,'').toLowerCase()
  .replace(/[״"“”„]/g,'').replace(/[׳'`’‘]/g,'').replace(/[–—]/g,'-').replace(/[?!؟]/g,' ').replace(/\s+/g,' ').trim();
 return s;
}
var NUMW={'שניים':2,'שנים':2,'שתיים':2,'שתים':2,'שני':2,'שתי':2,'שלושה':3,'שלוש':3,'שלשה':3,'ארבעה':4,'ארבע':4,'חמישה':5,'חמש':5,'שישה':6,'שש':6,'שבעה':7,'שבע':7,'שמונה':8,'תשעה':9,'תשע':9,'עשרה':10,'עשר':10,'אחת עשרה':11,'שתים עשרה':12,'שתיים עשרה':12,'אחד עשר':11,'שנים עשר':12};
function numWords(t){
 t=t.replace(/כיוון (אחד|אחת)/g,'כיוון-יחיד').replace(/(אדם|מבוגר|נוסע|ילד|ילדה|תינוק|תינוקת) (אחד|אחת)(?![א-ת])/g,'1 $1');
 Object.keys(NUMW).sort(function(a,b){return b.length-a.length;}).forEach(function(w){
  t=t.replace(new RegExp('(^|'+L+')([ולבה]?)'+esc(w)+'(?=$|'+L+')','g'),function(m,a,p){return a+p+NUMW[w];});
 });
 return t;
}
function wre(w){return new RegExp('(^|'+L+')([ולבמהשכ]{0,3})('+esc(norm(w))+')(?=$|'+L+')','g');}
function has(t,list){for(var i=0;i<list.length;i++){if(wre(list[i]).test(t))return list[i];}return null;}
function pad(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function mk(y,m,d){return new Date(y,m-1,d,12);}
function add(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x;}
function pd(s){var a=s.split('-');return mk(+a[0],+a[1],+a[2]);}
function diff(a,b){return Math.round((pd(b)-pd(a))/864e5);}
function today(now){var n=now?new Date(now):new Date();return mk(n.getFullYear(),n.getMonth()+1,n.getDate());}

// ---------- אינדקס כינויים
var IDX=[];
(function(){
 function push(a,k,v){a=norm(a).replace(/-/g,' ');if(a.length>1)IDX.push({a:a,k:k,v:v});}
 Object.keys(DEST).forEach(function(c){var d=DEST[c];LANGS.forEach(function(l){push(d.n[l],'d',c);});d.al.forEach(function(a){push(a,'d',c);});});
 Object.keys(ORIG).forEach(function(c){LANGS.forEach(function(l){push(ORIG[c].n[l],'o2',c);});});
 Object.keys(GROUPS).forEach(function(g){push(g,'g',g);});
 Object.keys(REGIONS).forEach(function(g){push(g,'r',REGIONS[g]);});
 Object.keys(ORIGIN).forEach(function(g){push(g,'o',ORIGIN[g]);});
 IDX.sort(function(x,y){return y.a.length-x.a.length;});
})();
var HOL=[ // חגים ומועדים (תאריכי טיסה מומלצים)
 {k:['חנוכה'],he:'חנוכה',f:'2027-12-24',t:'2028-01-01'},
 {k:['פסח','חג הפסח','חול המועד פסח'],he:'פסח',f:'2027-04-21',t:'2027-04-28'},
 {k:['סוכות','חג הסוכות','חגי תשרי','החגים','חגי תשרי','תשרי'],he:'סוכות',f:'2027-10-15',t:'2027-10-23'},
 {k:['ראש השנה','ראש השנה'],he:'ראש השנה',f:'2027-09-30',t:'2027-10-04'},
 {k:['שבועות'],he:'שבועות',f:'2027-06-09',t:'2027-06-12'},
 {k:['פורים'],he:'פורים',f:'2027-03-21',t:'2027-03-25'},
 {k:['כריסמס','חג המולד','קריסמס'],he:'חג המולד',f:'2026-12-22',t:'2026-12-27'},
 {k:['סילבסטר','ראש השנה האזרחית','השנה החדשה','new year'],he:'סילבסטר',f:'2026-12-29',t:'2027-01-02'},
 {k:['החופש הגדול','חופש הגדול','חופשת הקיץ','החופש','חופש גדול'],he:'החופש הגדול',month:'2027-07'}
];
var MON=[['ינואר','jan','january'],['פברואר','פבואר','feb','february'],['מרץ','מרס','מארס','march'],['אפריל','april','apr'],['מאי'],['יוני','june'],['יולי','july'],['אוגוסט','אוגסט','august','aug'],['ספטמבר','september','sept'],['אוקטובר','october','oct'],['נובמבר','november','nov'],['דצמבר','december','dec']];
var MONTHRE=MON.map(function(a,i){return {i:i+1,re:a};});
var MNAMES=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
function monthAlt(){var all=[];MON.forEach(function(a){all=all.concat(a);});return all.sort(function(a,b){return b.length-a.length;}).join('|');}
var MALT=monthAlt();
function monthIdx(w){for(var i=0;i<MON.length;i++)if(MON[i].indexOf(w)>=0)return i+1;return 0;}
function yearFor(m,d,t0,y){if(y)return y<100?2000+y:y;var y0=t0.getFullYear();var cand=mk(y0,m,d||28);return cand<t0?y0+1:y0;}


// מילות מפתח בשפות נוספות מתורגמות למילים שהמנתח מכיר
var XL=[
 [/(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]/g,function(m,a,b){return ' '+b+' ב'+MNAMES[+a-1]+' ';}],
 [/(?:^|\s)(\d{1,2})\s*月/g,function(m,a){return ' ב'+MNAMES[+a-1]+' ';}],
 [/十二月/g,' בדצמבר '],[/十一月/g,' בנובמבר '],[/十月/g,' באוקטובר '],[/九月/g,' בספטמבר '],[/八月/g,' באוגוסט '],[/七月/g,' ביולי '],[/六月/g,' ביוני '],[/五月/g,' במאי '],[/四月/g,' באפריל '],[/三月/g,' במרץ '],[/二月/g,' בפברואר '],[/一月/g,' בינואר ']
];
var XW=[ // [regex source, replacement]
 ['janvier|enero|январ[а-яё]*|يناير','ינואר'],['février|fevrier|febrero|феврал[а-яё]*|فبراير','פברואר'],['mars|marzo|март[а-яё]*|مارس','מרץ'],['avril|abril|апрел[а-яё]*|أبريل|ابريل','אפריל'],
 ['mai|mayo|май|мая|мае|مايو','מאי'],['juin|junio|июн[а-яё]*|يونيو','יוני'],['juillet|julio|июл[а-яё]*|يوليو','יולי'],['août|aout|agosto|август[а-яё]*|أغسطس|اغسطس','אוגוסט'],
 ['septembre|septiembre|сентябр[а-яё]*|سبتمبر','ספטמבר'],['octobre|octubre|октябр[а-яё]*|أكتوبر|اكتوبر','אוקטובר'],['novembre|noviembre|ноябр[а-яё]*|نوفمبر','נובמבר'],['décembre|decembre|diciembre|декабр[а-яё]*|ديسمبر','דצמבר'],
 ['adultes?|adultos?|взрослы[хе]|взрослых|بالغين|بالغ|个?成人|大人','מבוגרים'],['enfants?|niños|niñas|hijos|дет[а-яё]*|ребен[а-яё]+|ребён[а-яё]+|أطفال|طفل|个?孩子|个?儿童|小孩','ילדים'],
 ['bébé|bebe|bebé|младен[а-я]*|رضيع|婴儿|宝宝','תינוק'],['en couple|couple|pareja|пара|вдвоём|вдвоем|زوجين|夫妻|情侣|两个人','זוג'],['seule?|solo yo|один|одна|وحدي|一个人','לבד'],
 ['nuits?|noches?|ноч[еий]+|ночь|ليال[يٍ]*|ليلة|晚|夜','לילות'],['jours?|días?|дн[яейи]+|день|أيام|يوم|天','ימים'],['semaines?|semanas?|недел[юяи]+|أسبوع|一周|周','שבוע'],
 ['direct|directo|sans escale|sin escalas|прям[а-я]+|без пересадок|مباشر[ةا]?|直飞','ישירה'],['affaires|negocios|бизнес[- ]?класс[а-я]*|бизнес|درجة الأعمال|رجال الأعمال|商务舱','עסקים'],
 ['aller simple|solo ida|в одну сторону|ذهاب فقط|单程','כיוון אחד'],['mois prochain|próximo mes|proximo mes|следующем месяце|в следующем месяце|الشهر القادم|下个月|下月','בחודש הבא'],
 ['été|ete|verano|летом|лето|الصيف|夏天|夏季','בקיץ'],['hiver|invierno|зимой|зима|الشتاء|冬天|冬季','בחורף'],['printemps|primavera|весной|الربيع|春天','באביב'],['automne|otoño|осенью|الخريف|秋天','בסתיו'],
 ['ski|esquí|esqui|лыж[а-я]*|горнолыжн[а-я]*|التزلج|تزلج|滑雪','סקי'],['plage|playa|пляж[а-я]*|на море|شاطئ|海滩|海边|tout compris|todo incluido|всё включено|все включено','חוף'],
 ['lune de miel|luna de miel|медовый месяц|شهر العسل|蜜月|romantique|romántico|романтич[а-я]*|رومانسي','ירח דבש'],['safari|сафари|سفاري|野生动物','ספארי'],
 ['nature|naturaleza|природ[а-я]+|طبيعة|徒步|trekking|randonnée','טבע'],['fête|fiesta|вечеринк[а-я]*|حفلات|派对','מסיבות'],['sports?|deportes?|спорт[а-я]*|رياضة|体育','ספורט'],['concierto|conciertos|концерт[а-я]*|حفلة موسيقية|حفل موسيقي|演唱会','הופעה'],['festivales|фестивал[а-яь]*|مهرجان|音乐节','פסטיבל'],['famille|familia|семь[еяи]|семьёй|عائلة|家庭','משפחה'],
 ['n.importe où|cualquier lugar|куда угодно|أي مكان|任何地方|随便','לאן שזול'],
 ['europe|europa|европ[а-я]*|أوروبا|اوروبا|欧洲','אירופה'],['asie|asia|ази[яию]|آسيا|اسيا|亚洲','אסיה'],['afrique|áfrica|africa|африк[а-я]+|أفريقيا|افريقيا|非洲','אפריקה'],['états-unis|etats-unis|estados unidos|сша|америк[а-я]+|أمريكا|امريكا|美国','ארהב'],
 ['bagage|maleta|equipaje|багаж[а-я]*|حقيبة|أمتعة|行李','מזוודה'],['de |desde |из |من |从','מ'],
];
function xlate(t){
 XL.forEach(function(p){t=t.replace(p[0],p[1]);});
 t=t.replace(/(^|[^a-z])(in|during|for|early|late|mid) may(?![a-z])/g,'$1$2 במאי');
 XW.forEach(function(p){if(p[1]==='מ')return;t=t.replace(new RegExp('(^|[^a-zà-ÿа-яё])('+p[0]+')(?=$|[^a-zà-ÿа-яё])','gi'),function(m,a){return a+' '+p[1]+' ';});});
 return t.replace(/\s+/g,' ');
}
// ---------- ניתוח טקסט חופשי
function parse(input,now){
 var t0=today(now),raw=String(input||'');
 // אירועים (שחקן, קבוצה, אמן, פסטיבל): מזהים ומוציאים מהטקסט לפני התרגום, כדי ש״Bruno Mars״ לא ייקרא מרץ ו״פורמולה 1״ לא ייקרא נוסע אחד
 var ek=evDetect(norm(raw).replace(/([א-ת])-(?=[a-z])/g,'$1'));
 var t=numWords(xlate(ek.t)).replace(/(^|[^א-ת])(ו)?פלוס(?![א-ת])/g,'$1 + ').replace(/\s+/g,' ');
 var w=t.replace(/(^|\s)([ולבמה]) ?-? ?(?=[א-ת])/g,'$1$2').replace(/-/g,' ').replace(/\s+/g,' ');
 var r={from:'TLV',to:null,cands:[],region:null,types:[],dep:null,ret:null,month:null,flex:0,nights:null,oneway:false,adults:null,kids:[],kidsAgeUnknown:0,infants:0,cabin:'economy',direct:false,budget:null,cur:null,perPerson:false,maxH:null,holiday:null,anywhere:false,weekend:false,bags:false,ask:[],notes:[]};
 r.evk=ek.keys;
 // יעדים
 var used=[];
 function free(s,e){for(var i=0;i<used.length;i++)if(s<used[i][1]&&e>used[i][0])return false;return true;}
 var dests=[],origins=[],groups=[],regions=[];
 IDX.forEach(function(x){
  var re=new RegExp('(^|'+L+')([ולבמהש]{0,3})('+esc(x.a)+')(?=$|'+L+')','g'),m;
  while((m=re.exec(w))){
   var s=m.index+m[1].length,e=s+m[2].length+m[3].length;
   if(!free(s,e))continue;
   var pre=m[2],before=w.slice(Math.max(0,s-8),s);
   var isFrom=(/מ/.test(pre)&&!/ל/.test(pre))||/(from|יוצא|יוצאים|המראה)\s*$/.test(before);
   if(x.k==='o'&&!/ל/.test(pre)){origins.push({c:x.v,p:s});used.push([s,e]);continue;}
   if(x.k==='o2'){if(ORIG[x.v]&&x.v!=='TLV'||!/ל/.test(pre)){origins.push({c:x.v,p:s});used.push([s,e]);}continue;}
   used.push([s,e]);
   if(x.k==='d'){(isFrom?origins:dests).push({c:x.v,p:s});}
   else if(x.k==='g'){if(!isFrom)groups.push({g:x.v,p:s});}
   else if(x.k==='r'){if(!isFrom)regions.push({g:x.v,p:s});}
   else if(x.k==='o'){dests.push({c:x.v,p:s});}
  }
 });
 // אנגלית: from X to Y
 var en=/from\s+([a-z ]+?)\s+to\s+([a-z ]+?)(?=$|\s(on|in|for|at|\d))/.exec(t);
 if(en){var a=findEn(en[1]),b=findEn(en[2]);if(a){origins=[{c:a,p:0}];}if(b){dests=dests.filter(function(d){return d.c!==a;});if(!dests.some(function(d){return d.c===b;}))dests.unshift({c:b,p:0});}}
 dests.sort(function(a,b){return a.p-b.p;});
 if(origins.length)r.from=origins[0].c;
 dests=dests.filter(function(d){return d.c!==r.from&&d.c!=='TLV';});
 var dc=[];dests.forEach(function(d){if(dc.indexOf(d.c)<0)dc.push(d.c);});
 if(dc.length===1&&!groups.length)r.to=dc[0];
 else if(dc.length>1)r.cands=dc;
 groups.forEach(function(g){GROUPS[g.g].forEach(function(c){if(r.cands.indexOf(c)<0&&c!==r.to)r.cands.push(c);});});
 if(r.to&&r.cands.length){r.cands.unshift(r.to);r.to=null;}
 if(r.cands.length===1){r.to=r.cands[0];r.cands=[];}
 if(regions.length)r.region=regions[0].g;
 // סוגים
 Object.keys(TYPES).forEach(function(k){if(has(w,TYPES[k].w))r.types.push(k);});
 ek.kinds.forEach(function(k){if(r.types.indexOf(k)<0)r.types.push(k);});
 if(r.types.some(isEvType)){
  if(r.types.indexOf('fest')>=0&&ek.kinds.indexOf('music')<0)r.types=r.types.filter(function(x){return x!=='music';});
  if(r.types.indexOf('run')>=0)r.types=r.types.filter(function(x){return x!=='sport'&&x!=='fest';});
  r.types=r.types.filter(function(x){return isEvType(x)||x==='family';}).sort(function(a,b){return isEvType(b)-isEvType(a);});
  if(!r.evk.length&&r.types[0]==='sport'){if(/(כדורסל|basketball|баскетбол)/.test(w))r.evk=['nba','euro'];else if(/(כדורגל|football|soccer|fútbol|футбол)/.test(w))r.evk=['ucl','foot'];}
 }
 if(r.types.indexOf('bike')>=0)r.types=r.types.filter(function(x){return x!=='nature';});
 if(r.types.indexOf('bike')>=0){if(/(כביש|road|route|carretera|шосс|طريق|公路|gravel|גראבל)/.test(w))r.bikeKind='road';else if(/(הרים|שטח|mtb|мтб|downhill|דאונהיל|אנדורו|enduro|bike ?park|vtt|горн|山地|ترابية)/.test(w))r.bikeKind='mtb';}
 if(r.types.indexOf('safari')<0&&r.region==='af'&&!r.to&&!r.cands.length&&!r.types.length)r.types.push('safari');
 if(has(w,ANY)&&!r.to&&!r.cands.length)r.anywhere=true;
 // מחלקה, ישיר, כיוון, כבודה
 if(/(עסקים|ביזנס|business|מחלקת עסקים)/.test(w))r.cabin='business';
 else if(/(פרימיום|premium)/.test(w))r.cabin='premiumeconomy';
 else if(/(מחלקה ראשונה|first class|פירסט)/.test(w))r.cabin='first';
 if(/(ישיר|ישירה|ישירות|ללא עצירות|בלי עצירות|בלי עצירה|ללא עצירה|בלי קונקשן|בלי קונקשנים|ללא קונקשן|בלי חיבור|ללא חיבור|ללא קונקשנים|nonstop|non stop|direct)/.test(w))r.direct=true;
 if(/(כיוון יחיד|כיוון-יחיד|כיוון אחד|רק הלוך|בלי חזור|ללא חזור|one way|oneway|רק כיוון)/.test(w))r.oneway=true;
 if(/(מזוודה|מזוודות|כבודה|טרולי|כבודת יד)/.test(w))r.bags=true;
 // תקציב
 var bm,bre=/(?:(עד|תקציב(?: של)?|לא יותר מ|מקסימום|מתחת ל|בפחות מ|ב|כ)\s*-?\s*)?([$€₪])?\s*(\d[\d,]{1,6})\s*(k|אלף)?\s*(שח|ש ח|שקל|שקלים|nis|ils|₪|דולר|דולרים|\$|usd|יורו|€|eur)?(?![\d./])/g;
 while((bm=bre.exec(t))){var kw=bm[1]&&/(עד|תקציב|מקסימום|מתחת|בפחות|לא יותר)/.test(bm[1]);if(!(bm[2]||bm[5]||kw&&/תקציב|מקסימום/.test(t)))continue;
  var n=+bm[3].replace(/,/g,'');if(bm[4])n*=1000;if(n<50)continue;
  r.budget=n;var cu=(bm[2]||bm[5]||'');r.cur=/[$]|דולר|usd/.test(cu)?'USD':/[€]|יורו|eur/.test(cu)?'EUR':'ILS';break;}
 if(r.budget&&/(לאדם|לנוסע|לכל אחד|פר אדם|per person|לראש)/.test(t))r.perPerson=true;
 // זמן טיסה מקסימלי
 var mh=/(?:עד|לא יותר מ|מקסימום|פחות מ)\s*(\d{1,2})(?:\.(\d))?\s*שעות?(?: טיסה)?/.exec(w);
 if(mh&&/טיס/.test(w))r.maxH=+mh[1]+(mh[2]?+mh[2]/10:0);
 else if(/(טיסה קצרה|טיסות קצרות|קרוב|קרובה|לא רחוק|קצר|לא רוצה טיסה ארוכה|בלי טיסה ארוכה|לא טיסה ארוכה)/.test(w))r.maxH=4.5;
 var cut=parsePax(t,w,r);
 parseDates(cut.t,cut.w,r,t0);
 finalize(r,t0);
 return r;
}
function findEn(s){s=s.trim();for(var i=0;i<IDX.length;i++){var x=IDX[i];if((x.k==='d'||x.k==='o')&&x.a===s)return x.v;}var c=s.toUpperCase();return DEST[c]?c:(c==='TLV'?'TLV':null);}

function parseDates(t,w,r,t0){
 var m,y0=t0.getFullYear();
 function set(d1,d2){r.dep=iso(d1);if(d2)r.ret=iso(d2);}
 var tt=t.replace(/(^|\s)([בלמה]) ?- ?(?=\d)/g,'$1$2');
 // ISO
 m=/(20\d\d)-(\d{1,2})-(\d{1,2})(?:.*?(20\d\d)-(\d{1,2})-(\d{1,2}))?/.exec(tt);
 if(m){set(mk(+m[1],+m[2],+m[3]),m[4]?mk(+m[4],+m[5],+m[6]):null);return durOnly();}
 // טווח מספרי באותו חודש: 3-10/7 , 3 עד 10.7
 m=/(?:^|[^\d.\/])(\d{1,2})\s*(?:-|עד|ל|ועד|until)\s*(?:ה)?\s*(\d{1,2})\s*[./](\d{1,2})(?:[./](\d{2,4}))?(?![\d.\/])/.exec(tt);
 if(m&&+m[3]<=12&&+m[1]<=31&&+m[2]<=31){var mo=+m[3],y=yearFor(mo,+m[1],t0,m[4]?+m[4]:0);var a=mk(y,mo,+m[1]),b=mk(y,mo,+m[2]);if(b<a)b=mk(y,mo+1,+m[2]);set(a,b);return durOnly();}
 // תאריכים מספריים
 var re=/(?:^|[^\d.\/])(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?(?![\d]|\.\d)/g,ds=[];
 while((m=re.exec(tt))&&ds.length<2){var d=+m[1],mo2=+m[2];if(d>=1&&d<=31&&mo2>=1&&mo2<=12){var y2=yearFor(mo2,d,t0,m[3]?+m[3]:0);ds.push(mk(y2,mo2,d));}}
 if(ds.length){if(ds[1]&&ds[1]<ds[0])ds[1]=mk(ds[1].getFullYear()+1,ds[1].getMonth()+1,ds[1].getDate());set(ds[0],ds[1]);return durOnly();}
 // "3 עד 10 ביולי" / "3-10 ביולי"
 var MR='(?:ב|ל|של|ה)?\\s*('+MALT+')(?:\\s*(20\\d\\d))?';
 m=new RegExp('(?:^|[^\\d])(\\d{1,2})\\s*(?:-|עד|ל|ועד|and)\\s*(\\d{1,2})\\s*'+MR).exec(tt);
 if(m&&+m[1]<=31&&+m[2]<=31){var mi=monthIdx(m[3]),yy=yearFor(mi,+m[1],t0,m[4]?+m[4]:0);var a2=mk(yy,mi,+m[1]),b2=mk(yy,mi,+m[2]);if(b2<a2)b2=mk(yy,mi+1,+m[2]);set(a2,b2);return durOnly();}
 // "15 במרץ" (אחד או שניים)
 var re2=new RegExp('(?:^|[^\\d])(\\d{1,2})\\s*'+MR,'g'),dd=[];
 while((m=re2.exec(tt))&&dd.length<2){var mi2=monthIdx(m[2]);if(+m[1]>=1&&+m[1]<=31)dd.push(mk(yearFor(mi2,+m[1],t0,m[3]?+m[3]:0),mi2,+m[1]));}
 if(dd.length){if(dd[1]&&dd[1]<dd[0])dd[1]=mk(dd[1].getFullYear()+1,dd[1].getMonth()+1,dd[1].getDate());set(dd[0],dd[1]);return durOnly();}
 durOnly();
 // חגים
 var wh=w.replace(/(שוק|שווקי|שוקי)\s*(חג המולד|כריסמס)|(כריסמס|קריסמס)\s*מרקט/g,' ');
 for(var i=0;i<HOL.length;i++){if(has(wh,HOL[i].k)){var h=HOL[i];r.holiday=h.he;
   if(h.month){r.month=h.month;}
   else if(r.nights&&r.nights<diff(h.f,h.t)){r.dep=h.f;r.ret=iso(add(pd(h.f),r.nights));r.flex=3;}
   else{r.dep=h.f;r.ret=h.t;}
   return;}}
 // חודש
 m=new RegExp('(?:^|'+L+')(?:ב|ל|של|ה|מ|בחודש|בתחילת|בסוף|באמצע)?\\s*('+MALT+')(?:\\s*(20\\d\\d))?(?=$|'+L+')').exec(w);
 if(m){var mi3=monthIdx(m[1]),y3=m[2]?+m[2]:yearFor(mi3,28,t0,0);r.month=y3+'-'+pad(mi3);
  if(/(תחילת|בתחילת)/.test(w))r.part='start';else if(/(סוף|בסוף)\s*(חודש)?\s*$/.test(w.slice(0,m.index+3))||new RegExp('בסוף\\s*'+m[1]).test(w))r.part='end';
  return;}
 // יחסיים
 if(/מחרתיים/.test(w)){r.dep=iso(add(t0,2));return;}
 if(/(^|[^א-ת])(מחר|tomorrow)(?![א-ת])/.test(w)){r.dep=iso(add(t0,1));return;}
 if(/(היום|הערב)(\s|$)/.test(w)&&/(טס|לטוס|טיסה)/.test(w)){r.dep=iso(t0);return;}
 if(/(סופש|סוף שבוע|סופשבוע|weekend)\s*(הזה|הקרוב|הבא)/.test(w)||/(הסופש|סוף השבוע)/.test(w)&&!r.month){var dow=t0.getDay();var thu=add(t0,((4-dow+7)%7)||7);if(/הבא/.test(w)&&!/הקרוב/.test(w))thu=add(thu,7);r.dep=iso(thu);r.ret=iso(add(thu,3));r.weekend=true;return;}
 m=/בעוד\s*(\d+)?\s*(ימים|יום|שבועיים|שבועות|שבוע|חודשיים|חודשים|חודש)/.exec(w);
 if(m){var n=m[1]?+m[1]:1,u=m[2],days=/שבועיים/.test(u)?14:/חודשיים/.test(u)?61:/שבוע/.test(u)?7*n:/חודש/.test(u)?30*n:n;r.dep=iso(add(t0,days));r.flex=3;return;}
 if(/(בשבוע הבא|שבוע הבא|next week)/.test(w)){var dw=t0.getDay();r.dep=iso(add(t0,7-dw));r.flex=3;return;}
 if(/(בחודש הבא|חודש הבא|החודש הבא|next month)/.test(w)){var nm=mk(y0,t0.getMonth()+2,1);r.month=nm.getFullYear()+'-'+pad(nm.getMonth()+1);return;}
 if(/(החודש|בחודש הזה)/.test(w)){r.month=y0+'-'+pad(t0.getMonth()+1);r.part='rest';return;}
 var seasons=[[/(בקיץ|קיץ|summer)/,7],[/(בחורף|חורף|winter)/,r.types.indexOf('ski')>=0?2:1],[/(באביב|אביב|spring)/,4],[/(בסתיו|סתיו|autumn|fall)/,10]];
 for(var s=0;s<seasons.length;s++){if(seasons[s][0].test(w)){var sm=seasons[s][1];r.month=yearFor(sm,28,t0,0)+'-'+pad(sm);r.season=true;return;}}
 if(/(בהקדם|כמה שיותר מהר|דחוף|ברגע האחרון|דקה 90|דקה תשעים|last minute)/.test(w)){r.dep=iso(add(t0,3));r.flex=3;r.lastMinute=true;return;}
 function durOnly(){
  var mm;
  if(/(סופש|סוף שבוע|סופשבוע|weekend)/.test(w)){r.weekend=true;if(!r.nights)r.nights=3;}
  if((mm=/(\d{1,2})\s*(ימים|יום|לילות|לילה|days|nights)/.exec(w))){var n=+mm[1];r.nights=/(לילות|לילה|nights)/.test(mm[2])?n:Math.max(1,n-1);}
  else if((mm=/(\d{1,2})\s*(שבועות|weeks)/.exec(w)))r.nights=7*+mm[1];
  else if(/שבועיים/.test(w))r.nights=14;
  else if(/חודשיים/.test(w))r.nights=60;
  else if((mm=/(\d)\s*חודשים/.exec(w))&&!/תינוק/.test(w))r.nights=30*+mm[1];
  else if(/יומיים/.test(w))r.nights=2;
  else if(/(^|[^א-ת])(ל|למשך|של|כ)?שבוע(?![א-ת])/.test(w)&&!/(סוף שבוע|שבוע הבא|בעוד שבוע)/.test(w))r.nights=7;
  else if(/(לחודש|למשך חודש|חודש שלם)/.test(w))r.nights=30;
 }
}
function parsePax(t,w,r){
 var m,a=null,k=null,ages=[];
 var tw=w;
 // גילאים: "בני 5 ו 8", "בגילאי 3,6 ו10", "ילד בן 4"
 var AR='(?:^|[^א-ת])(?:בני|בנות|בגילאי|בגילאים|גילאי|גילאים|בגיל|בן|בת|גיל|ages?|aged)\\s*((?:\\d{1,2}(?!\\d|[./]\\d)(?:\\s*(?:,|ו-?|and|&|\\+)\\s*)?)+)';
 var kx=/(\d{1,2})\s*(ילדים|ילדות|ילד|ילדה|kids|children)(?![א-ת])/.exec(tw),kExp=kx?+kx[1]:0;
 var MR='ב?('+MALT+')';
 function scan(txt,collect){
  var re=new RegExp(AR,'g'),mm,out=txt;
  while((mm=re.exec(txt))){
   if(/^בנות/.test(mm[0])&&/\d\s*$/.test(txt.slice(0,mm.index)))continue;
   var block=mm[1],nums=block.match(/\d{1,2}/g)||[],rest=txt.slice(mm.index+mm[0].length),pop=false;
   if(!/[,ו&+-]\s*$/.test(block)&&nums.length){
    if(new RegExp('^\\s*([./]\\s*\\d|-\\s*\\d|\\d{1,2}\\s*-?\\s*'+MR+'|עד\\s*(ה\\s*-?\\s*)?\\d{1,2}\\s*([./]\\d|'+MR+'))').test(rest))pop=true;
    else if(new RegExp('^\\s*'+MR).test(rest)&&kExp&&nums.length>kExp)pop=true;
   }
   var keep=mm[0];
   if(pop){var last=nums.pop();keep=mm[0].slice(0,mm[0].lastIndexOf(last));}
   if(collect)nums.forEach(function(x){if(+x<18)ages.push(+x);});
   if(nums.length)out=out.slice(0,mm.index)+keep.replace(/./g,' ')+out.slice(mm.index+keep.length);
  }
  return out;
 }
 var cutW=scan(tw,true),cutT=scan(t,false);
 function blank(x){return x.replace(/(זוג|מבוגרים|אני ואשתי|אני ובעלי|שנינו|הורים)\s*(\+|ועוד|ו|עם)\s*-?\s*\d(?![\d./])|\d\s*\+\s*\d(?![\d./])|(קבוצה של|אני ו-?)\s*\d{1,2}|\d{1,2}\s*(מבוגרים|מבוגר|אנשים|נוסעים|חברים|חברות|בנות|ילדים|ילדות|ילד|ילדה|תינוקות|זוגות)(?![א-ת])/g,function(z){return z.replace(/./g,' ');});}
 cutW=blank(cutW);cutT=blank(cutT);
 var pr=/(?:ילדים|ילדות|ילד|ילדה)\s*\(\s*((?:\d{1,2}(?:\s*(?:,|ו|and|&|\+|\/)\s*)?)+)\)/g;while((m=pr.exec(tw))){if(!ages.length)(m[1].match(/\d{1,2}/g)||[]).forEach(function(x){if(+x<18)ages.push(+x);});}
 // תינוקות בחודשים: "תינוק בן 8 חודשים"
 if(/(\d{1,2})\s*חודשים/.test(tw)&&/(תינוק|תינוקת|בן|בת)/.test(tw)){ages=ages.filter(function(x){return !(new RegExp('(בן|בת|בגיל)\\s*'+x+'\\s*חודש').test(tw));});}
 var inf=0;
 if((m=/(\d)\s*(תינוקות|תינוקים|פעוטות)/.exec(tw)))inf=+m[1];
 else if(/(תינוק|תינוקת|בייבי|פעוט|פעוטה|תינוקות|baby|infant)/.test(tw))inf=1;
 if((m=/קבוצה של\s*(\d{1,2})/.exec(tw)))a=+m[1];
 var me=a===null&&/אני ו\s?(\d{1,2})\s*(חברים|חברות|חבר׳ה|חברה|אנשים|בנות|בחורים)/.exec(tw);if(me)a=1+ +me[1];
 else if(a===null)if((m=/(\d{1,2})\s*(מבוגרים|מבוגר|בוגרים|אנשים|אדם|נוסעים|חברים|חברות|חבר׳ה|חברה|בנות|בחורים|בחורות|אנשי|adults?|people|friends|ppl)(?![א-ת])/.exec(tw)))a=+m[1];
 if(a===null&&/(לבד|סולו|(^|[^א-ת])רק אני|אני לבד|מטייל יחיד|solo|alone|(^|\s)אדם אחד)/.test(tw))a=1;
 if((m=/(\d{1,2})\s*זוגות/.exec(tw)))a=2*+m[1];
 else if(a===null&&/(^|[^א-ת])(ו|ב|ה|כ|ל)?(זוג|זוגי|זוגית|honeymoon|ירח דבש)(?![א-ת])/.test(tw))a=2;
 if(a===null&&/(אני ו|אני עם|שנינו|שתינו|עם אשתי|עם אישתי|עם בעלי|עם בת הזוג|עם בן הזוג|עם החבר|עם החברה|עם חבר|עם חברה|עם אחי|עם אחותי|עם אמא|עם אבא|אני והחבר|אני והחברה|me and)/.test(tw)){
  a=/(אני וההורים|עם ההורים שלי|אני והורי)/.test(tw)?3:2;if((m=/אני ו\s?(\d{1,2})\s*(חברים|חברות|חבר׳ה|אנשים)/.exec(tw)))a=1+ +m[1];
  if(/(אני ואשתי|אני ובעלי|אני ואישתי|אני ובת הזוג|אני ובן הזוג|ההורים|הורים)/.test(tw)&&/ילד|ילדים|ילדה|תינוק|משפחה/.test(tw))a=2;
 }
 if((m=/(\d{1,2})\s*(ילדים|ילדות|ילד|ילדה|נערים|בני נוער|kids|children|child|ילדי)(?![א-ת])/.exec(tw)))k=+m[1];
 else if(/(^|[^א-ת])(ו|ה|עם|ב|ל)?(ילד|ילדה|הילד|הילדה|בן שלי|הבת שלי|הבן|הבת|נער|נערה)(?![א-ת])/.test(tw)&&!/(ילדים|ילדות)/.test(tw))k=1;
 if(/(הורים|ההורים|אני ואשתי|אני ובעלי)/.test(tw)&&a===null)a=2;
 if(a===null&&/(אני ו|עם )ה?הורים שלי|אני וההורים/.test(tw))a=3;
 if(a===null&&/(אשתי|אישתי|בעלי|בת הזוג|בן הזוג|בת זוגי|בן זוגי|החבר שלי|החברה שלי|my wife|my husband|my partner)/.test(tw))a=2;
 var pl=/(?:^|[^\d./])(\d)\s*\+\s*(\d)(?![\d./])/.exec(tw);if(pl){if(a===null)a=+pl[1];if(k===null)k=+pl[2];}
 var cp=/(זוג|מבוגרים|אני ואשתי|אני ואישתי|אני ובעלי|שנינו|הורים|ההורים)\s*(?:\+|ועוד|ו|עם)\s*(\d)(?![\d./-])(?!\s*(?:מבוגר|חבר|אנשים|זוג|לילות|לילה|ימים|יום|שבוע|שעות|חודש|[./]|-\s*\d|עד\s*\d{1,2}(?!\d)))/.exec(tw);
 if(cp&&k===null){k=+cp[2];if(a===null)a=2;}
 var kidAges=ages.filter(function(x){return x>=2;}),infAges=ages.filter(function(x){return x<2;});
 if(infAges.length>inf)inf=infAges.length;
 if(k===null&&kidAges.length)k=kidAges.length;
 if(k===null&&/(ילדים|הילדים|ילדות|kids|children)/.test(tw))k=-1;
 if(k===null&&/(משפחה|משפחתי|משפחתית)/.test(tw))k=-1;
 if(a===null&&(k||inf))a=2,r.assumedAdults=true;
 if(k===-1){r.ask.push('kids');k=2;r.kidsAgeUnknown=2;}
 if(k){var list=kidAges.slice(0,k);r.kidsAgeUnknown=Math.max(r.kidsAgeUnknown,k-list.length);var dflt=/(קטנים|קטנות|קטן|קטנה|פעוטות)/.test(tw)?4:/(נוער|מתבגרים)/.test(tw)?14:8;while(list.length<k)list.push(dflt);r.kids=list;}
 if(a!==null)r.adults=Math.min(9,Math.max(1,a));
 r.infants=Math.min(inf,r.adults||1);
 if(r.adults===null)r.ask.push('pax');
 return {t:cutT,w:cutW};
}
function finalize(r,t0){
 if(r.oneway)r.ret=null;
 var ty=r.types[0]&&TYPES[r.types[0]];
 if(r.dep&&!r.ret&&!r.oneway){r.ret=iso(add(pd(r.dep),r.nights||(ty&&ty.nights)||7));if(!r.nights)r.retGuess=true;}
 if(r.dep&&r.ret&&r.ret<r.dep){var b=pd(r.ret);r.ret=iso(mk(b.getFullYear()+1,b.getMonth()+1,b.getDate()));}
 if(r.dep&&r.ret&&!r.nights)r.nights=diff(r.dep,r.ret);
 if(r.dep&&r.dep<iso(t0)){r.notes.push('past');}
 if(r.month&&!r.nights)r.nights=(ty&&ty.nights)||7;
 if(!r.dep&&!r.month)r.ask.push('when');
 if(!r.to&&!r.cands.length&&!r.anywhere&&!r.types.length&&!r.region)r.ask.push('where');
 if(r.weekend&&r.month&&r.nights>4)r.nights=3;
}


// ---------- אירועים: ספורט, הופעות, פסטיבלים ומסיבות
var EVT={s:'sport',m:'music',f:'fest',r:'run'};
function isEvType(t){return t==='sport'||t==='music'||t==='fest'||t==='run';}
var EVENTS=_EV.EVRAW.map(function(e){var span=e[3][1]==='~';return {id:e[2]+'-'+e[3][0]+'-'+e[1],k:EVT[e[0]],cat:e[1],c:e[2],days:span?[e[3][0]]:e[3],end:span?e[3][2]:null,he:e[4],en:e[5],v:e[6],dr:e[7],u:e[8],kw:(e[9]||'').split(' ').filter(Boolean),tbc:/t/.test(e[10]||''),sold:/x/.test(e[10]||'')};});
// מירוצי ריצה: אותו מבנה כמו שאר האירועים, ועוד פרטי הרשמה ב־e.run
_RN.RUNS.forEach(function(r){var tg=[];r.km.forEach(function(k){var t=k>42.5?'trail':k>40?'mar':k>20.9&&k<21.5?'half':k<=10?'r10':null;if(t&&tg.indexOf(t)<0)tg.push(t);});if(tg.indexOf(r.cat)<0)tg.unshift(r.cat);if(r.cat==='trail')tg=['trail'];
 var e={id:r.c+'-'+r.d[0]+'-'+r.cat,k:'run',cat:r.cat,c:r.c,days:[r.d[0]],end:r.d[1]||null,he:r.he,en:r.en,v:r.v,dr:r.dr,u:r.u,kw:tg.concat(/UTMB/.test(r.en)?['utmb']:[]),tbc:!!r.t,run:{km:r.km,fee:r.fee,est:r.est,st:r.st,at:r.at,tags:tg}};e.sold=runStat(e).s==='closed';e._n=r.n;EVENTS.push(e);});
// מצב ההרשמה היום. עובר לבד לפי התאריכים: הרשמה שנגמרה נסגרת, והרשמה שהגיע מועדה עוברת ל"לבדוק"
function runStat(e){var s=e.run.st,t=iso(today());
 if(s[0]==='o')return s[1]&&s[1]<t?{s:'closed'}:{s:'open',d:s[1]};
 if(s[0]==='f')return s[1]>t?{s:'opens',d:s[1]}:{s:'check'};
 if(s[0]==='b')return s[2]<t?{s:'closed'}:{s:'ballot',a:s[1],b:s[2]};
 return {s:s[0]==='r'?'closed':'check'};}
EVENTS.forEach(function(e){e.note=e._n||_EV.EVNOTE[e.id]||null;var d=DEST[e.c];if(d.t.indexOf(e.k)<0)d.t.push(e.k);});
function evById(id){for(var i=0;i<EVENTS.length;i++)if(EVENTS[i].id===id)return EVENTS[i];return null;}
var EVRE=[];
_EV.EVKEYS.r=_RN.RUNKEYS;
Object.keys(_EV.EVKEYS).forEach(function(k){var g=_EV.EVKEYS[k];Object.keys(g).forEach(function(key){g[key].slice().sort(function(a,b){return b.length-a.length;}).forEach(function(x){EVRE.push({k:EVT[k],key:key,s:norm(x),re:wre(x)});});});});
function evDetect(t){
 var keys=[],kinds=[];
 EVRE.forEach(function(x){if(t.indexOf(x.s)<0)return;var t2=t.replace(x.re,'$1 ');if(t2===t)return;t=t2;
  if(keys.indexOf(x.key)<0)keys.push(x.key);if(kinds.indexOf(x.k)<0)kinds.push(x.k);});
 if(keys.indexOf('f1')>=0&&/(מונקו|monaco|монако)/.test(t)){keys.push('monaco');t=t.replace(/[בל]?(מונקו|monaco|монако)/g,' ');}
 return {t:t.replace(/\s+/g,' '),keys:keys,kinds:kinds};
}
function evHits(e,keys){var n=0;keys.forEach(function(k){if(e.cat===k||e.kw.indexOf(k)>=0)n++;});return n;}
// טיסה סביב האירוע: מגיעים לפחות יום לפני וחוזרים לפחות יום אחרי
function evTrip(e,day,q){
 var far=hours(q.from||'TLV',e.c)>7,end=e.end||day,t0=add(today(),1);
 if(q.dep&&q.dep<day&&(q.oneway||(q.ret&&q.ret>end))&&!q.evAuto)return {dep:q.dep,ret:q.oneway?null:q.ret};
 var dep=add(pd(day),-(far||e.run?2:1)-(e.tbc?1:0)),long=e.end&&diff(day,e.end)>5;
 if(dep<t0)dep=t0;
 var ret=long?add(pd(day),4):add(pd(end),(far?3:e.end?1:2)+(e.tbc?1:0));
 if(q.nights&&!q.evAuto&&!q.dep){var r2=add(dep,q.nights);if(r2>pd(long?day:end))ret=r2;}
 return {dep:iso(dep),ret:q.oneway?null:iso(ret)};
}
// אירועים שמתאימים לחיפוש, לפי תאריך. רק אירועים שעוד אפשר להגיע אליהם
function events(q){
 var kinds=(q.types||[]).filter(isEvType),min=iso(add(today(),2)),keys=q.evk||[],best=0,out=[];
 EVENTS.forEach(function(e){
  if(kinds.length&&kinds.indexOf(e.k)<0)return;
  if(q.evCat&&e.cat!==q.evCat&&!(e.run&&e.run.tags.indexOf(q.evCat)>=0))return;
  if(e.c===q.from||q.to&&e.c!==q.to)return;
  if(q.cands&&q.cands.length&&q.cands.indexOf(e.c)<0)return;
  var d=DEST[e.c];if(q.region&&!(d.r===q.region||(q.region==='eu'&&d.r==='med')))return;
  if(q.maxH&&hours(q.from||'TLV',e.c)>q.maxH)return;
  var ds=e.days.filter(function(x){if(x<min)return false;
   if(q.dep&&!q.evAuto){var to=q.ret||iso(add(pd(q.dep),q.nights||7));return x>=q.dep&&x<=to;}
   if(q.month)return x.slice(0,7)===q.month||!!(e.end&&e.end.slice(0,7)===q.month);
   return true;});
  if(!ds.length)return;
  var h=keys.length?evHits(e,keys):0;if(keys.length&&!h)return;
  if(h>best)best=h;out.push({e:e,day:ds[0],days:ds,h:h});
 });
 return out.filter(function(x){return x.h===best;}).sort(function(a,b){return a.day<b.day?-1:a.day>b.day?1:a.e.id<b.e.id?-1:1;});
}
// אם אין תוצאה מדויקת: מרחיבים בהדרגה ואומרים למשתמש מה הורחב
// ---------- חיפוש אומן, עיר או אולם (מסך ההופעות). AL = כתיבים נוספים לפי cat. אומן חדש: להוסיף כאן כתיבים נפוצים
var AL={charli:['צרלי','צארלי','שרלי','צרלי אקס סי אקס','charlie xcx','charly','чарли'],gracie:['גרייסי אייברמס','גרייסי אברהמס','gracy','грейси абрамс'],u2:['יו טו','יו 2','בונו','bono','ю2'],
 celine:['סלין','צלין דיון','seline','selin','селин дион','سيلين ديون'],muse:['מיוס','מיוזז','ميوز','мьюз'],bonjovi:['גון בון גובי','jon bon jovi','бон джови','بون جوفي'],bruno:['ברונו מרס','бруно марс','برونو مارس'],
 harry:['הארי סטיילז','הרי סטיילס','הרי סטיילז','гарри стайлс','هاري ستايلز'],oasis:['אואסיס','אוואזיס','גלאגר','gallagher','оазис','أوايسيس'],skz:['סקיז','skz','kpop','k pop','קייפופ','קיי פופ','стрэй кидс','ستراي كيدز']};
var FW=/^(של|הופעה|הופעות|כרטיס|כרטיסים|מופע|סיבוב|להקת|הזמרת|הזמר|concerts?|tickets?|tour|live|the|show|in|20\d\d)$/;
function fkey(x){return String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7'"`´’‘“”׳״]/g,'').replace(/[ךםןףץ]/g,function(c){return {'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'}[c];}).replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function lev(a,b){var p=[],i,j,d,t;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){d=p[0];p[0]=i;for(j=1;j<=b.length;j++){t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=t;}}return p[b.length];}
function near(q,w){var n=q.length,m=n<4?0:n<7?1:2;if(!m||q[0]!==w[0])return false;for(var k=n-1;k<=n+1;k++)if(w.length>=k&&(k>=n||w.length===k)&&lev(q,w.slice(0,k))<=m)return true;return false;}
function findIn(list,text){var q=fkey(text),all=q.split(' '),tk=all.filter(function(w){return !FW.test(w);});if(!tk.length)tk=all;var full=tk.join('');
 if(!q)return list;
 var F=list.map(function(x){var e=x.e,D=DEST[e.c],nm=[e.he,e.en].concat(AL[e.cat]||[]).map(fkey),ct=[D.he,D.en,cname(e.c,'ru')||'',cname(e.c,'ar')||'',cname(e.c,'fr')||'',cname(e.c,'es')||'',cname(e.c,'zh')||''].map(fkey),v=fkey(e.v);
  return {x:x,joined:nm.concat(ct).map(function(s){return s.replace(/ /g,'');}),strong:nm.concat(ct).join(' ').split(' ').filter(Boolean),venue:v.split(' ')};});
 function run(fz){return F.filter(function(f){
  if(f.joined.some(function(s){return s.indexOf(full)===0||(fz&&full.length>3&&near(full,s));}))return true;
  return tk.every(function(w){var v=[w];if(/^[בל]/.test(w)&&w.length>3)v.push(w.slice(1));
   return v.some(function(u){return f.strong.some(function(s){return s.indexOf(u)===0||(fz&&near(u,s));})||(u.length>2&&f.venue.some(function(s){return s.indexOf(u)===0;}));});});
 }).map(function(f){return f.x;});}
 var r=run(false);return r.length?r:run(true);}
function eventsFor(q){
 var l=events(q);if(l.length)return {list:l,miss:null};
 function w(o){return events(Object.assign({},q,o));}
 if(q.to||(q.cands||[]).length||q.region){l=w({dep:null,ret:null,month:null});if(l.length)return {list:l,miss:'date'};
  l=w({to:null,cands:[],region:null});if(l.length)return {list:l,miss:'city'};
  l=w({to:null,cands:[],region:null,dep:null,ret:null,month:null});if(l.length)return {list:l,miss:'city'};}
 l=w({dep:null,ret:null,month:null});if(l.length)return {list:l,miss:'date'};
 return {list:w({to:null,cands:[],region:null,dep:null,ret:null,month:null,evk:[],evCat:null,maxH:null}),miss:'any'};
}
// מה קורה ביעד בתאריכי הטיול, מכל הסוגים
function eventsIn(c,dep,ret,skip){var min=iso(add(today(),2));return EVENTS.filter(function(e){return e.c===c&&e.id!==skip&&!e.sold;}).map(function(e){return {e:e,days:e.days.filter(function(x){return x>=min&&(e.end?x<=ret&&e.end>=dep:x>=dep&&x<=ret);})};}).filter(function(x){return x.days.length;}).map(function(x){x.day=x.days[0];return x;}).sort(function(a,b){return a.day<b.day?-1:1;});}
// ---- מלון לאירוע: האזור הנכון (לפי מקום האירוע ולא לפי העיר שנוחתים בה) ובתאריכי הטיסה
// STAY: רק כשהמקום רחוק משדה התעופה. {מזהה אירוע או סוף שם המקום: מה לחפש בבוקינג}
var STAY={'Zandvoort':'Zandvoort, Netherlands','Nijmegen':'Nijmegen, Netherlands','Rotterdam':'Rotterdam, Netherlands','Mannheim':'Mannheim, Germany','Boom':'Boom, Belgium','Werchter':'Leuven, Belgium','Novi Sad':'Novi Sad, Serbia','Idanha':'Idanha-a-Nova, Portugal','Ozora':'Siofok, Hungary','Eldena':'Ludwigslust, Germany','Roskilde':'Roskilde, Denmark','Montreux':'Montreux, Switzerland','Radda':'Radda in Chianti, Italy','Garmisch':'Garmisch-Partenkirchen, Germany','Chamonix':'Chamonix, France','Stubai':'Neustift im Stubaital, Austria','Limassol':'Limassol, Cyprus','Nicosia':'Nicosia, Cyprus','Paphos':'Paphos, Cyprus','Larnaca':'Larnaca, Cyprus','Chania':'Chania, Greece','Sliema':'Sliema, Malta','Monza':'Monza, Italy','Silverstone':'Northampton, United Kingdom','Spa-Franc':'Spa, Belgium','Zandv':'Zandvoort, Netherlands','Spielberg':'Spielberg, Austria','Indio':'Indio, California','Hoofddorp':'Hoofddorp, Netherlands','Haarlemmermeer':'Hoofddorp, Netherlands','Hilvarenbeek':'Tilburg, Netherlands','Biddinghuizen':'Harderwijk, Netherlands','Portimão':'Portimao, Portugal','Como':'Como, Italy','Intuit Dome':'Inglewood, California','Athens Riviera':'Paleo Faliro, Greece','Hungaroring':'Budapest','Petrovaradin':'Novi Sad, Serbia','Cascais':'Lisbon','Ivrea':'Ivrea, Italy'};
var CC={US:', USA',GB:', United Kingdom',ES:', Spain',IT:', Italy',FR:', France',DE:', Germany'};
function stay(e){for(var k in STAY)if(e.v.indexOf(k)>=0)return STAY[k];return DEST[e.c].en+(CC[DEST[e.c].iso]||'');}
// נוחתים ערב לפני ויוצאים אחרי; אירוע ארוך: לפי תאריכי הטיסה המוצעים
function stayURL(e,day,q){q=q||{};var t=q.dep&&q.ret?q:evTrip(e,day||e.days[0],{from:q.from||'TLV'});
 return bookingURL(e.c,{lang:q.lang,adults:q.adults||2,kids:q.kids,infants:q.infants,dep:t.dep,ret:t.ret,ss:stay(e)});}
function evURL(e){return e.u||'https://www.google.com/search?q='+encodeURIComponent(e.en+(e.k==='music'?' '+e.v+' '+DEST[e.c].en:'')+' '+e.days[0].slice(0,4)+(e.run?' official registration':' official tickets'));}

// אתרי סקי בקרבת כל שער (זמן נסיעה משוער מהשדה)
var SKI={
 GVA:{season:[12,1,2,3,4],peak:[1,2,3],r:[['שאמוני','1:15','מונבלאן, סקי אתגרי ונופים','Chamonix-Mont-Blanc ski'],['פורט דו סולי (מורזין, לה ז׳ה)','1:15','אזור ענק, מתאים למשפחות','Les Portes du Soleil Morzine'],['ורבייה','2:00','4 העמקים, חיי לילה','Verbier ski resort'],['פליין – גרנד מסיף','1:00','קרוב ונוח, שלג אמין','Flaine ski resort'],['לה קלוזה','1:00','כפר אלפיני קלאסי','La Clusaz ski resort']]},
 GNB:{season:[12,1,2,3,4],peak:[1,2,3],r:[['אלפ ד׳ואז','1:30','מסלולים שטופי שמש, לכל הרמות','Alpe d’Huez ski resort'],['לה דז׳ אלפ','1:30','קרחון וסקי גבוה','Les 2 Alpes ski resort'],['ואל טורנס – 3 העמקים','2:30','האתר הגבוה באירופה, אהוב על ישראלים','Val Thorens ski resort'],['טין / ואל דיזר','2:45','שלג אמין עד אפריל','Tignes ski resort'],['לה פלאן','2:15','פאראדיסקי, משפחתי','La Plagne ski resort']]},
 INN:{season:[12,1,2,3,4],peak:[1,2,3],r:[['קרחון שטובאי','0:45','סקי מאוקטובר עד יוני','Stubai Glacier'],['מאיירהופן – צילרטל','1:00','מסלולים מגוונים ואפרה־סקי','Mayrhofen ski'],['איצגל','1:15','שלג אמין וחיי לילה','Ischgl Silvretta Arena'],['סנט אנטון','1:15','סקי מתקדם, מהטובים באלפים','St. Anton am Arlberg ski'],['זולדן','1:15','קרחונים ושלג עד מאי','Sölden ski area']]},
 SZG:{season:[12,1,2,3,4],peak:[1,2,3],r:[['זלבאך – הינטרגלם','1:15','אזור גדול ומקושר','Skicircus Saalbach Hinterglemm'],['צל אם זה – קפרון','1:15','קרחון ונוף אגם','Kitzsteinhorn Kaprun'],['בד גשטיין','1:30','סקי ומעיינות חמים','Bad Gastein ski Stubnerkogel'],['אוברטאורן','1:00','שלג מוקדם ואמין','Obertauern ski'],['פלכאו – סקי אמאדה','1:00','משפחתי וגדול','Flachau ski amadé']]},
 VRN:{season:[12,1,2,3],peak:[1,2,3],r:[['מדונה די קמפיליו','2:30','דולומיטים יוקרתי','Madonna di Campiglio ski'],['ואל די סולה (פולגרידה־מרילווה)','2:30','משתלם ואהוב על ישראלים','Folgarida Marilleva ski'],['ואל די פאסה – קנאצ׳י','2:30','סלה רונדה בדולומיטים','Canazei Belvedere ski'],['ואל גרדנה','2:30','דולומיטי סופרסקי','Val Gardena ski']]},
 TRN:{season:[12,1,2,3],peak:[1,2,3],r:[['סאוזה ד׳אולקס','1:15','ויה לאטאה, חיי לילה','Sauze d’Oulx ski'],['ססטרייר','1:30','אתר אולימפי','Sestriere ski'],['ברדונקיה','1:15','קרוב ונוח','Bardonecchia ski'],['צ׳רביניה','1:45','מתחת למטרהורן, שלג גבוה','Breuil-Cervinia ski']]},
 MIL:{season:[12,1,2,3,4],peak:[1,2,3],r:[['צ׳רביניה','2:00','סקי גבוה עד שווייץ','Breuil-Cervinia ski'],['ליביניו','3:30','דיוטי פרי ושלג אמין','Livigno ski'],['בורמיו','3:00','מעיינות חמים','Bormio ski'],['קורמאיור','2:00','מונבלאן מהצד האיטלקי','Courmayeur Mont Blanc ski']]},
 MUC:{season:[12,1,2,3],peak:[1,2],r:[['גרמיש־פרטנקירכן','1:15','הר הצוגשפיצה','Garmisch Classic ski'],['קיצביהל','1:45','מסלול השטרייף המפורסם','KitzSki Kitzbühel'],['סקי וולט – וילדר קייזר','1:30','מהגדולים באוסטריה','SkiWelt Wilder Kaiser Brixental'],['צילרטל','1:45','מגוון ואפרה־סקי','Zillertal Arena']]},
 ZRH:{season:[12,1,2,3,4],peak:[1,2,3],r:[['לאקס','1:45','פארקי סנובורד','LAAX ski'],['אנגלברג','1:30','מתחת להר טיטליס','Engelberg Titlis'],['דאבוס־קלוסטרס','2:00','אזור עצום','Davos Klosters Parsenn'],['סנט מוריץ','3:00','יוקרה וזוהר','Corviglia St. Moritz']]},
 SOF:{season:[12,1,2,3],peak:[1,2],r:[['בנסקו','2:30','הכי פופולרי בבולגריה, משתלם','Bansko ski'],['בורובץ','1:15','קרוב לסופיה, למתחילים ומשפחות','Borovets ski'],['פמפורובו','3:30','שמשי ונוח למתחילים','Pamporovo ski']]},
 TBS:{season:[12,1,2,3,4],peak:[1,2,3],r:[['גודאורי','2:00','מחירים נמוכים, שלג טוב ופריירייד','Gudauri ski resort'],['בקוריאני','3:00','משפחתי ושקט','Bakuriani ski resort']]},
 DEN:{season:[11,12,1,2,3,4],peak:[1,2,3],r:[['ברקנרידג׳','1:45','עיירת כורים מקסימה','Breckenridge Ski Resort'],['קיסטון','1:30','סקי לילה','Keystone Resort ski'],['ווייל','2:00','מהגדולים בצפון אמריקה','Vail Mountain'],['אספן','3:45','יוקרה, אפשר גם לטוס ישירות','Aspen Snowmass']]}
};

// אזורי רכיבה ליד כל שער: [שם, זמן נסיעה מהשדה, שם לחיפוש בגוגל, חודשי עונה, תגיות]
var BIKE={
 GVA:{r:[['מורזין–לה ז׳ה (פורט דו סולי)','1:15','Les Gets Bike Park',[6,7,8,9],['bikepark','huge','family']],['אבוריאז – פורט דו סולי','1:30','Avoriaz Bike Park',[7,8],['bikepark','jumps']],['ורבייה','2:00','Verbier Bike Park',[7,8,9],['enduro','views']]]},
 GNB:{r:[['לה דז׳ אלפ','1:30','Les 2 Alpes Bike Park',[6,7,8],['bikepark','highalt']],['אלפ ד׳ואז','1:30','Alpe d’Huez Bike Park',[7,8],['enduro','huge']]]},
 SZG:{r:[['לאוגאנג (Epic Bikepark)','1:15','Epic Bikepark Leogang',[5,6,7,8,9,10],['bikepark','worldcup']],['זלבאך–הינטרגלם','1:15','Saalbach Hinterglemm Bike Circus',[6,7,8,9,10],['huge','flow']]]},
 INN:{r:[['זולדן (Bike Republic)','1:15','Bike Republic Sölden',[6,7,8,9],['bikepark','enduro']],['לאוגאנג','2:00','Epic Bikepark Leogang',[5,6,7,8,9,10],['bikepark','worldcup']]]},
 ZRH:{r:[['לנצרהייד (Bike Kingdom)','1:45','Bike Kingdom Lenzerheide',[6,7,8,9,10],['bikepark','family']],['פלימס לאקס','1:45','Flims Laax bike trails',[6,7,8,9,10],['flow','views']],['דאבוס קלוסטרס','2:00','Davos Klosters mountain bike',[6,7,8,9],['enduro','huge']]]},
 MIL:{r:[['ליביניו (Mottolino)','3:30','Mottolino Bike Park Livigno',[6,7,8,9],['bikepark','highalt']],['פינאלה ליגורה','2:30','Finale Ligure mountain bike',[3,4,5,9,10,11],['enduro','sea']]]},
 VRN:{r:[['אגם גארדה – ריבה וטורבולה','1:00','Riva del Garda mountain bike',[3,4,5,6,9,10],['enduro','lake','ebike']],['ואל די סולה','2:30','Bike Park Val di Sole',[6,7,8,9],['bikepark','worldcup']]]},
 NCE:{r:[['פינאלה ליגורה','2:30','Finale Ligure mountain bike',[3,4,5,9,10,11],['enduro','sea']],['קול דה לה מדון ועליות הריביירה','0:30','Col de la Madone',[3,4,5,6,9,10],['road','climbs']]]},
 PMI:{r:[['הרי הטרמונטנה וסה קאלוברה','1:00','Sa Calobra',[3,4,5,9,10],['road','climbs']],['אלקודיה ופויינסה','1:00','Port de Pollença cycling',[2,3,4,5,9,10,11],['road','flat']]]},
 TFS:{r:[['הר הטיידה','1:00','Mount Teide cycling',[11,12,1,2,3,4],['road','climbs','highalt']]]},
 BCN:{r:[['ג׳ירונה','1:30','Girona cycling',[3,4,5,6,9,10,11],['road','gravel']]]},
 SOF:{r:[['בנסקו','2:30','Bike Park Bansko',[6,7,8,9],['bikepark','value']]]},
 DEN:{r:[['טרסל – וינטר פארק','1:30','Trestle Bike Park',[6,7,8,9],['bikepark','huge']]]},
 VIE:{r:[['שביל הדנובה – עמק ואכאו','1:00','Danube Cycle Path Wachau',[5,6,7,8,9],['family','flat','wine']]]},
 AMS:{r:[['אמסטרדם ושדות הצבעונים','0:30','Amsterdam bike tour',[4,5,6,7,8,9],['city','flat','family']]]}
};
Object.keys(BIKE).forEach(function(c){if(DEST[c]&&DEST[c].t.indexOf('bike')<0)DEST[c].t.push('bike');var u=[];BIKE[c].r.forEach(function(r){r[3].forEach(function(m){if(u.indexOf(m)<0)u.push(m);});});BIKE[c].season=u.sort(function(a,b){return a-b;});});
// מלונות פופולריים ליעדי בטן גב: [שם, סגנון, אזור לחיפוש בבוקינג]
var HOTELS={
 ETM:{ss:'Eilat',h:[['Dan Eilat','יוקרה על הטיילת'],['Isrotel Royal Beach','יוקרה, קרוב לחוף'],['Herods Palace Eilat','מתחם מלונות ובריכות'],['Isrotel King Solomon','משפחתי, הרבה פעילויות לילדים']]},
 LCA:{ss:'Larnaca',h:[['Radisson Blu Hotel Larnaca','על החוף, קרוב לשדה'],['Golden Bay Beach Hotel','חוף פרטי, משפחתי'],['Lordos Beach Hotel','הכל כלול, ידידותי לישראלים']]},
 PFO:{ss:'Paphos',h:[['Annabelle Hotel Paphos','יוקרה ליד הנמל'],['Elysium Hotel Paphos','יוקרה וזוגות'],['Coral Beach Hotel & Resort','מפרץ פרטי, משפחות'],['Olympic Lagoon Resort Paphos','הכל כלול']]},
 RHO:{ss:'Rhodes',h:[['Lindos Blu','למבוגרים בלבד, נוף ללינדוס'],['Atrium Platinum Resort Rhodes','יוקרה וספא'],['Mitsis Grand Hotel Beach Hotel','בעיר רודוס, על החוף']]},
 HER:{ss:'Crete',h:[['Stella Island Luxury Resort','למבוגרים, וילות על המים'],['Aldemar Knossos Royal','משפחתי, הכל כלול'],['Creta Maris Resort','מתחם ענק ופארק מים'],['Abaton Island Resort','יוקרה וספא']]},
 JMK:{ss:'Mykonos',h:[['Cavo Tagoo Mykonos','איקוני, בריכת אינסוף'],['Santa Marina Resort Mykonos','יוקרה וחוף פרטי'],['Bill & Coo Suites','זוגות, נוף לשקיעה']]},
 JTR:{ss:'Santorini',h:[['Grace Hotel Santorini','קלדרה, זוגות'],['Canaves Oia','סוויטות על הצוק'],['Andronis Luxury Suites','ירח דבש באויה']]},
 CFU:{ss:'Corfu',h:[['Ikos Dassia','הכל כלול יוקרתי'],['MarBella Corfu','משפחות וזוגות'],['Grecotel Corfu Imperial','חצי אי פרטי']]},
 AYT:{ss:'Antalya',h:[['Maxx Royal Belek','הכל כלול יוקרתי'],['Rixos Premium Belek','משפחות, פארק ילדים'],['Delphin Imperial Lara','הכל כלול, לארה']]},
 BJV:{ss:'Bodrum',h:[['Mandarin Oriental Bodrum','יוקרה ושקט'],['Lujo Hotel Bodrum','הכל כלול יוקרתי'],['Rixos Premium Bodrum','חוף ומסיבות']]},
 TIV:{ss:'Budva',h:[['Regent Porto Montenegro','מרינה יוקרתית בטיבאט'],['Avala Resort & Villas','ליד העיר העתיקה בבודווה'],['Splendid Conference & Spa Resort','על חוף בצ׳יצ׳י']]},
 DBV:{ss:'Dubrovnik',h:[['Hotel Excelsior Dubrovnik','נוף לעיר העתיקה'],['Hotel Bellevue Dubrovnik','חוף פרטי במפרץ'],['Valamar Dubrovnik President','משפחות, חצי אי באבאק']]},
 SPU:{ss:'Split',h:[['Le Méridien Grand Hotel Lav','חוף פרטי וספא'],['Radisson Blu Resort & Spa Split','על החוף, קרוב לעיר']]},
 BOJ:{ss:'Sunny Beach',h:[['Barceló Royal Beach','הכל כלול, חוף השמש'],['Meliá Sunny Beach','משפחות, על החוף']]},
 VAR:{ss:'Golden Sands',h:[['International Hotel Casino & Tower Suites','יוקרה, גולדן סנדס'],['Admiral Hotel','הכל כלול על החוף']]},
 BUS:{ss:'Batumi',h:[['Sheraton Batumi Hotel','נוף לים השחור'],['Hilton Batumi','על הבולווארד'],['Radisson Blu Hotel Batumi','מרכזי']]},
 NAP:{ss:'Amalfi Coast',h:[['Hotel Santa Caterina','אמאלפי, מעלית לחוף'],['Le Sirenuse','פוזיטנו האיקונית'],['Grand Hotel Excelsior Vittoria','סורנטו, נוף לווזוב']]},
 BCN:{ss:'Barcelona',h:[['W Barcelona','על החוף'],['Hotel Arts Barcelona','יוקרה ליד המרינה']]},
 PMI:{ss:'Mallorca',h:[['Iberostar Selection Playa de Palma','על החוף בפלמה'],['Zafiro Palace Alcudia','משפחות, הכל כלול'],['Belmond La Residencia','בוטיק בדייה']]},
 TFS:{ss:'Tenerife',h:[['Bahía del Duque','יוקרה, קוסטה אדחה'],['The Ritz-Carlton Abama','מתחם עצום ונוף'],['Hard Rock Hotel Tenerife','משפחות ובריכות']]},
 MLA:{ss:'Malta',h:[['Hilton Malta','סנט ג׳וליאנס, מרינה'],['InterContinental Malta','בריכות וחוף פרטי'],['Radisson Blu Resort St. Julian’s','על הים']]},
 NCE:{ss:'Nice',h:[['Hotel Le Negresco','איקוני על הטיילת'],['Hyatt Regency Nice Palais de la Méditerranée','על הפרומנד'],['Hôtel du Cap-Eden-Roc','אנטיב, יוקרה']]},
 LIS:{ss:'Cascais',h:[['Hotel Albatroz','קשקאיש, על הים'],['Pestana Palace','ארמון בליסבון'],['Penha Longa Resort','סינטרה, גולף וספא']]},
 ATH:{ss:'Athens Riviera',h:[['Four Seasons Astir Palace','הריביירה האתונאית'],['Grand Resort Lagonissi','וילות וחופים פרטיים'],['Hotel Grande Bretagne','קלאסי בסינטגמה']]},
 SKG:{ss:'Halkidiki',h:[['Sani Resort','חלקידיקי, משפחות'],['Ikos Oceania','הכל כלול יוקרתי'],['Danai Beach Resort','יוקרה וזוגות']]},
 DXB:{ss:'Dubai',h:[['Atlantis The Palm','פארק מים, משפחות'],['Jumeirah Beach Hotel','חוף ופארק מים'],['Burj Al Arab','האיקון של דובאי'],['One&Only Royal Mirage','גני ענק וחוף']]},
 AUH:{ss:'Abu Dhabi',h:[['Emirates Palace Mandarin Oriental','ארמון וחוף פרטי'],['The St. Regis Saadiyat Island','חוף סעדיית'],['W Abu Dhabi – Yas Island','ליד פארקי יאס']]},
 HKT:{ss:'Phuket',h:[['Trisara','וילות עם בריכה'],['Kata Rocks','מבט לים, זוגות'],['Amanpuri','יוקרה שקטה']]},
 USM:{ss:'Koh Samui',h:[['Four Seasons Resort Koh Samui','וילות על הצוק'],['W Koh Samui','זוגות, חוף מאה־נם'],['Banyan Tree Samui','וילות ספא']]},
 DPS:{ss:'Bali',h:[['The Mulia','נוסה דואה, חוף'],['AYANA Resort Bali','ג׳ימבראן, בר הצוק'],['Four Seasons Resort Bali at Jimbaran Bay','וילות זוגיות']]},
 MLE:{ss:'Maldives',h:[['Kurumba Maldives','10 דקות מהשדה, משפחות'],['Sun Siyam Iru Fushi','משפחות וזוגות'],['Soneva Fushi','יוקרה יחפה'],['Conrad Maldives Rangali Island','מסעדה תת־ימית']]},
 SEZ:{ss:'Mahé',h:[['Four Seasons Resort Seychelles','וילות על הגבעה'],['Constance Ephelia','שני חופים, משפחות'],['Hilton Seychelles Labriz','האי סילואט']]},
 MRU:{ss:'Mauritius',h:[['LUX* Belle Mare','חוף לבן, משפחות'],['One&Only Le Saint Géran','יוקרה, חצי אי'],['Shangri-La Le Touessrok','איים פרטיים']]},
 ZNZ:{ss:'Zanzibar',h:[['The Residence Zanzibar','וילות עם בריכה'],['Zuri Zanzibar','קנדואה, חוף מושלם'],['Meliá Zanzibar','חוף פרטי']]},
 CUN:{ss:'Cancun',h:[['Le Blanc Spa Resort','למבוגרים, הכל כלול'],['Hyatt Ziva Cancun','משפחות, הכל כלול'],['NIZUC Resort & Spa','יוקרה וחופים']]},
 PUJ:{ss:'Punta Cana',h:[['Paradisus Palma Real','הכל כלול, משפחות'],['Hard Rock Hotel Punta Cana','פארק מים ומסיבות'],['Excellence Punta Cana','למבוגרים בלבד']]},
 MIA:{ss:'Miami Beach',h:[['Fontainebleau Miami Beach','איקוני ומסיבות'],['Faena Hotel Miami Beach','יוקרה ואמנות'],['The Setai Miami Beach','זוגות ושקט']]},
 LAX:{ss:'Santa Monica',h:[['Shutters on the Beach','סנטה מוניקה, על החוף'],['Hotel Casa del Mar','נוף לפסיפיק']]},
 GOI:{ss:'Goa',h:[['Taj Exotica Resort & Spa Goa','דרום גואה, שקט'],['The Leela Goa','לגונה וחוף'],['W Goa','צפון, חיי לילה']]},
 CMB:{ss:'Bentota',h:[['Cinnamon Bentota Beach','חוף מערבי'],['Anantara Peace Haven Tangalle','יוקרה בדרום'],['Jetwing Lighthouse','גאלה, בעיצוב באווה']]},
 MNL:{ss:'El Nido',h:[['El Nido Resorts Lagen Island','פלאוואן, לגונות'],['Shangri-La Boracay','בורקאי, חוף פרטי']]},
 RIO:{ss:'Copacabana',h:[['Belmond Copacabana Palace','קופקבנה האיקוני'],['Hotel Fasano Rio de Janeiro','איפנמה, בריכת גג']]},
 CPT:{ss:'Cape Town',h:[['One&Only Cape Town','ווטרפרונט'],['The Twelve Apostles Hotel','קמפס ביי, נוף לאוקיינוס'],['The Table Bay Hotel','נמל ונוף להר']]}
};
// אתרי סקי בקרבת כל שער (זמן נסיעה משוער מהשדה)
var SKI={
 GVA:{season:[12,1,2,3,4],peak:[1,2,3],r:[['שאמוני','1:15','מונבלאן, סקי אתגרי ונופים','Chamonix-Mont-Blanc ski'],['פורט דו סולי (מורזין, לה ז׳ה)','1:15','אזור ענק, מתאים למשפחות','Les Portes du Soleil Morzine'],['ורבייה','2:00','4 העמקים, חיי לילה','Verbier ski resort'],['פליין – גרנד מסיף','1:00','קרוב ונוח, שלג אמין','Flaine ski resort'],['לה קלוזה','1:00','כפר אלפיני קלאסי','La Clusaz ski resort']]},
 GNB:{season:[12,1,2,3,4],peak:[1,2,3],r:[['אלפ ד׳ואז','1:30','מסלולים שטופי שמש, לכל הרמות','Alpe d’Huez ski resort'],['לה דז׳ אלפ','1:30','קרחון וסקי גבוה','Les 2 Alpes ski resort'],['ואל טורנס – 3 העמקים','2:30','האתר הגבוה באירופה, אהוב על ישראלים','Val Thorens ski resort'],['טין / ואל דיזר','2:45','שלג אמין עד אפריל','Tignes ski resort'],['לה פלאן','2:15','פאראדיסקי, משפחתי','La Plagne ski resort']]},
 INN:{season:[12,1,2,3,4],peak:[1,2,3],r:[['קרחון שטובאי','0:45','סקי מאוקטובר עד יוני','Stubai Glacier'],['מאיירהופן – צילרטל','1:00','מסלולים מגוונים ואפרה־סקי','Mayrhofen ski'],['איצגל','1:15','שלג אמין וחיי לילה','Ischgl Silvretta Arena'],['סנט אנטון','1:15','סקי מתקדם, מהטובים באלפים','St. Anton am Arlberg ski'],['זולדן','1:15','קרחונים ושלג עד מאי','Sölden ski area']]},
 SZG:{season:[12,1,2,3,4],peak:[1,2,3],r:[['זלבאך – הינטרגלם','1:15','אזור גדול ומקושר','Skicircus Saalbach Hinterglemm'],['צל אם זה – קפרון','1:15','קרחון ונוף אגם','Kitzsteinhorn Kaprun'],['בד גשטיין','1:30','סקי ומעיינות חמים','Bad Gastein ski Stubnerkogel'],['אוברטאורן','1:00','שלג מוקדם ואמין','Obertauern ski'],['פלכאו – סקי אמאדה','1:00','משפחתי וגדול','Flachau ski amadé']]},
 VRN:{season:[12,1,2,3],peak:[1,2,3],r:[['מדונה די קמפיליו','2:30','דולומיטים יוקרתי','Madonna di Campiglio ski'],['ואל די סולה (פולגרידה־מרילווה)','2:30','משתלם ואהוב על ישראלים','Folgarida Marilleva ski'],['ואל די פאסה – קנאצ׳י','2:30','סלה רונדה בדולומיטים','Canazei Belvedere ski'],['ואל גרדנה','2:30','דולומיטי סופרסקי','Val Gardena ski']]},
 TRN:{season:[12,1,2,3],peak:[1,2,3],r:[['סאוזה ד׳אולקס','1:15','ויה לאטאה, חיי לילה','Sauze d’Oulx ski'],['ססטרייר','1:30','אתר אולימפי','Sestriere ski'],['ברדונקיה','1:15','קרוב ונוח','Bardonecchia ski'],['צ׳רביניה','1:45','מתחת למטרהורן, שלג גבוה','Breuil-Cervinia ski']]},
 MIL:{season:[12,1,2,3,4],peak:[1,2,3],r:[['צ׳רביניה','2:00','סקי גבוה עד שווייץ','Breuil-Cervinia ski'],['ליביניו','3:30','דיוטי פרי ושלג אמין','Livigno ski'],['בורמיו','3:00','מעיינות חמים','Bormio ski'],['קורמאיור','2:00','מונבלאן מהצד האיטלקי','Courmayeur Mont Blanc ski']]},
 MUC:{season:[12,1,2,3],peak:[1,2],r:[['גרמיש־פרטנקירכן','1:15','הר הצוגשפיצה','Garmisch Classic ski'],['קיצביהל','1:45','מסלול השטרייף המפורסם','KitzSki Kitzbühel'],['סקי וולט – וילדר קייזר','1:30','מהגדולים באוסטריה','SkiWelt Wilder Kaiser Brixental'],['צילרטל','1:45','מגוון ואפרה־סקי','Zillertal Arena']]},
 ZRH:{season:[12,1,2,3,4],peak:[1,2,3],r:[['לאקס','1:45','פארקי סנובורד','LAAX ski'],['אנגלברג','1:30','מתחת להר טיטליס','Engelberg Titlis'],['דאבוס־קלוסטרס','2:00','אזור עצום','Davos Klosters Parsenn'],['סנט מוריץ','3:00','יוקרה וזוהר','Corviglia St. Moritz']]},
 SOF:{season:[12,1,2,3],peak:[1,2],r:[['בנסקו','2:30','הכי פופולרי בבולגריה, משתלם','Bansko ski'],['בורובץ','1:15','קרוב לסופיה, למתחילים ומשפחות','Borovets ski'],['פמפורובו','3:30','שמשי ונוח למתחילים','Pamporovo ski']]},
 TBS:{season:[12,1,2,3,4],peak:[1,2,3],r:[['גודאורי','2:00','מחירים נמוכים, שלג טוב ופריירייד','Gudauri ski resort'],['בקוריאני','3:00','משפחתי ושקט','Bakuriani ski resort']]},
 DEN:{season:[11,12,1,2,3,4],peak:[1,2,3],r:[['ברקנרידג׳','1:45','עיירת כורים מקסימה','Breckenridge Ski Resort'],['קיסטון','1:30','סקי לילה','Keystone Resort ski'],['ווייל','2:00','מהגדולים בצפון אמריקה','Vail Mountain'],['אספן','3:45','יוקרה, אפשר גם לטוס ישירות','Aspen Snowmass']]}
};
// מלונות פופולריים ליעדי בטן גב: [שם, סגנון, אזור לחיפוש בבוקינג]
var HOTELS={
 ETM:{ss:'Eilat',h:[['Dan Eilat','יוקרה על הטיילת'],['Isrotel Royal Beach','יוקרה, קרוב לחוף'],['Herods Palace Eilat','מתחם מלונות ובריכות'],['Isrotel King Solomon','משפחתי, הרבה פעילויות לילדים']]},
 LCA:{ss:'Larnaca',h:[['Radisson Blu Hotel Larnaca','על החוף, קרוב לשדה'],['Golden Bay Beach Hotel','חוף פרטי, משפחתי'],['Lordos Beach Hotel','הכל כלול, ידידותי לישראלים']]},
 PFO:{ss:'Paphos',h:[['Annabelle Hotel Paphos','יוקרה ליד הנמל'],['Elysium Hotel Paphos','יוקרה וזוגות'],['Coral Beach Hotel & Resort','מפרץ פרטי, משפחות'],['Olympic Lagoon Resort Paphos','הכל כלול']]},
 RHO:{ss:'Rhodes',h:[['Lindos Blu','למבוגרים בלבד, נוף ללינדוס'],['Atrium Platinum Resort Rhodes','יוקרה וספא'],['Mitsis Grand Hotel Beach Hotel','בעיר רודוס, על החוף']]},
 HER:{ss:'Crete',h:[['Stella Island Luxury Resort','למבוגרים, וילות על המים'],['Aldemar Knossos Royal','משפחתי, הכל כלול'],['Creta Maris Resort','מתחם ענק ופארק מים'],['Abaton Island Resort','יוקרה וספא']]},
 JMK:{ss:'Mykonos',h:[['Cavo Tagoo Mykonos','איקוני, בריכת אינסוף'],['Santa Marina Resort Mykonos','יוקרה וחוף פרטי'],['Bill & Coo Suites','זוגות, נוף לשקיעה']]},
 JTR:{ss:'Santorini',h:[['Grace Hotel Santorini','קלדרה, זוגות'],['Canaves Oia','סוויטות על הצוק'],['Andronis Luxury Suites','ירח דבש באויה']]},
 CFU:{ss:'Corfu',h:[['Ikos Dassia','הכל כלול יוקרתי'],['MarBella Corfu','משפחות וזוגות'],['Grecotel Corfu Imperial','חצי אי פרטי']]},
 AYT:{ss:'Antalya',h:[['Maxx Royal Belek','הכל כלול יוקרתי'],['Rixos Premium Belek','משפחות, פארק ילדים'],['Delphin Imperial Lara','הכל כלול, לארה']]},
 BJV:{ss:'Bodrum',h:[['Mandarin Oriental Bodrum','יוקרה ושקט'],['Lujo Hotel Bodrum','הכל כלול יוקרתי'],['Rixos Premium Bodrum','חוף ומסיבות']]},
 TIV:{ss:'Budva',h:[['Regent Porto Montenegro','מרינה יוקרתית בטיבאט'],['Avala Resort & Villas','ליד העיר העתיקה בבודווה'],['Splendid Conference & Spa Resort','על חוף בצ׳יצ׳י']]},
 DBV:{ss:'Dubrovnik',h:[['Hotel Excelsior Dubrovnik','נוף לעיר העתיקה'],['Hotel Bellevue Dubrovnik','חוף פרטי במפרץ'],['Valamar Dubrovnik President','משפחות, חצי אי באבאק']]},
 SPU:{ss:'Split',h:[['Le Méridien Grand Hotel Lav','חוף פרטי וספא'],['Radisson Blu Resort & Spa Split','על החוף, קרוב לעיר']]},
 BOJ:{ss:'Sunny Beach',h:[['Barceló Royal Beach','הכל כלול, חוף השמש'],['Meliá Sunny Beach','משפחות, על החוף']]},
 VAR:{ss:'Golden Sands',h:[['International Hotel Casino & Tower Suites','יוקרה, גולדן סנדס'],['Admiral Hotel','הכל כלול על החוף']]},
 BUS:{ss:'Batumi',h:[['Sheraton Batumi Hotel','נוף לים השחור'],['Hilton Batumi','על הבולווארד'],['Radisson Blu Hotel Batumi','מרכזי']]},
 NAP:{ss:'Amalfi Coast',h:[['Hotel Santa Caterina','אמאלפי, מעלית לחוף'],['Le Sirenuse','פוזיטנו האיקונית'],['Grand Hotel Excelsior Vittoria','סורנטו, נוף לווזוב']]},
 BCN:{ss:'Barcelona',h:[['W Barcelona','על החוף'],['Hotel Arts Barcelona','יוקרה ליד המרינה']]},
 PMI:{ss:'Mallorca',h:[['Iberostar Selection Playa de Palma','על החוף בפלמה'],['Zafiro Palace Alcudia','משפחות, הכל כלול'],['Belmond La Residencia','בוטיק בדייה']]},
 TFS:{ss:'Tenerife',h:[['Bahía del Duque','יוקרה, קוסטה אדחה'],['The Ritz-Carlton Abama','מתחם עצום ונוף'],['Hard Rock Hotel Tenerife','משפחות ובריכות']]},
 MLA:{ss:'Malta',h:[['Hilton Malta','סנט ג׳וליאנס, מרינה'],['InterContinental Malta','בריכות וחוף פרטי'],['Radisson Blu Resort St. Julian’s','על הים']]},
 NCE:{ss:'Nice',h:[['Hotel Le Negresco','איקוני על הטיילת'],['Hyatt Regency Nice Palais de la Méditerranée','על הפרומנד'],['Hôtel du Cap-Eden-Roc','אנטיב, יוקרה']]},
 LIS:{ss:'Cascais',h:[['Hotel Albatroz','קשקאיש, על הים'],['Pestana Palace','ארמון בליסבון'],['Penha Longa Resort','סינטרה, גולף וספא']]},
 ATH:{ss:'Athens Riviera',h:[['Four Seasons Astir Palace','הריביירה האתונאית'],['Grand Resort Lagonissi','וילות וחופים פרטיים'],['Hotel Grande Bretagne','קלאסי בסינטגמה']]},
 SKG:{ss:'Halkidiki',h:[['Sani Resort','חלקידיקי, משפחות'],['Ikos Oceania','הכל כלול יוקרתי'],['Danai Beach Resort','יוקרה וזוגות']]},
 DXB:{ss:'Dubai',h:[['Atlantis The Palm','פארק מים, משפחות'],['Jumeirah Beach Hotel','חוף ופארק מים'],['Burj Al Arab','האיקון של דובאי'],['One&Only Royal Mirage','גני ענק וחוף']]},
 AUH:{ss:'Abu Dhabi',h:[['Emirates Palace Mandarin Oriental','ארמון וחוף פרטי'],['The St. Regis Saadiyat Island','חוף סעדיית'],['W Abu Dhabi – Yas Island','ליד פארקי יאס']]},
 HKT:{ss:'Phuket',h:[['Trisara','וילות עם בריכה'],['Kata Rocks','מבט לים, זוגות'],['Amanpuri','יוקרה שקטה']]},
 USM:{ss:'Koh Samui',h:[['Four Seasons Resort Koh Samui','וילות על הצוק'],['W Koh Samui','זוגות, חוף מאה־נם'],['Banyan Tree Samui','וילות ספא']]},
 DPS:{ss:'Bali',h:[['The Mulia','נוסה דואה, חוף'],['AYANA Resort Bali','ג׳ימבראן, בר הצוק'],['Four Seasons Resort Bali at Jimbaran Bay','וילות זוגיות']]},
 MLE:{ss:'Maldives',h:[['Kurumba Maldives','10 דקות מהשדה, משפחות'],['Sun Siyam Iru Fushi','משפחות וזוגות'],['Soneva Fushi','יוקרה יחפה'],['Conrad Maldives Rangali Island','מסעדה תת־ימית']]},
 SEZ:{ss:'Mahé',h:[['Four Seasons Resort Seychelles','וילות על הגבעה'],['Constance Ephelia','שני חופים, משפחות'],['Hilton Seychelles Labriz','האי סילואט']]},
 MRU:{ss:'Mauritius',h:[['LUX* Belle Mare','חוף לבן, משפחות'],['One&Only Le Saint Géran','יוקרה, חצי אי'],['Shangri-La Le Touessrok','איים פרטיים']]},
 ZNZ:{ss:'Zanzibar',h:[['The Residence Zanzibar','וילות עם בריכה'],['Zuri Zanzibar','קנדואה, חוף מושלם'],['Meliá Zanzibar','חוף פרטי']]},
 CUN:{ss:'Cancun',h:[['Le Blanc Spa Resort','למבוגרים, הכל כלול'],['Hyatt Ziva Cancun','משפחות, הכל כלול'],['NIZUC Resort & Spa','יוקרה וחופים']]},
 PUJ:{ss:'Punta Cana',h:[['Paradisus Palma Real','הכל כלול, משפחות'],['Hard Rock Hotel Punta Cana','פארק מים ומסיבות'],['Excellence Punta Cana','למבוגרים בלבד']]},
 MIA:{ss:'Miami Beach',h:[['Fontainebleau Miami Beach','איקוני ומסיבות'],['Faena Hotel Miami Beach','יוקרה ואמנות'],['The Setai Miami Beach','זוגות ושקט']]},
 LAX:{ss:'Santa Monica',h:[['Shutters on the Beach','סנטה מוניקה, על החוף'],['Hotel Casa del Mar','נוף לפסיפיק']]},
 GOI:{ss:'Goa',h:[['Taj Exotica Resort & Spa Goa','דרום גואה, שקט'],['The Leela Goa','לגונה וחוף'],['W Goa','צפון, חיי לילה']]},
 CMB:{ss:'Bentota',h:[['Cinnamon Bentota Beach','חוף מערבי'],['Anantara Peace Haven Tangalle','יוקרה בדרום'],['Jetwing Lighthouse','גאלה, בעיצוב באווה']]},
 MNL:{ss:'El Nido',h:[['El Nido Resorts Lagen Island','פלאוואן, לגונות'],['Shangri-La Boracay','בורקאי, חוף פרטי']]},
 RIO:{ss:'Copacabana',h:[['Belmond Copacabana Palace','קופקבנה האיקוני'],['Hotel Fasano Rio de Janeiro','איפנמה, בריכת גג']]},
 CPT:{ss:'Cape Town',h:[['One&Only Cape Town','ווטרפרונט'],['The Twelve Apostles Hotel','קמפס ביי, נוף לאוקיינוס'],['The Table Bay Hotel','נמל ונוף להר']]}
};
var GOODWHY={ski:'שיא עונת הסקי, שלג אמין',beach:'ים חם ושמש',city:'מזג אוויר נוח לטיול רגלי',safari:'עונה יבשה, הכי קל לראות חיות',nature:'תנאים טובים לטבע וטרקים',romantic:'מזג אוויר מושלם לחופשה זוגית',party:'העונה התוססת',family:'מזג אוויר נוח למשפחות',shopping:'עונה טובה לקניות'};
var ISL=['MLE','SEZ','MRU','ZNZ','JMK','JTR','CUN','PUJ'];
function qMonth(q){return q.month?+q.month.slice(5):q.dep?+q.dep.slice(5,7):0;}
function climate(code,mo){var d=DEST[code];if(!d||!mo)return null;var c=_DT.CLIM[d.cl];if(!c)return null;return {lo:c[0][mo-1],hi:c[1][mo-1],rain:(c[2]||[]).indexOf(mo)>=0};}
// האם כדאי לטוס: לפי טמפרטורות ממוצעות אמיתיות, עונת גשמים ועונת סקי
function verdict(code,q){
 var d=DEST[code];var mo=qMonth(q);if(!d||!mo)return null;
 var c=climate(code,mo);if(!c)return null;
 var types=q.types||[],lvl,why,notes=[];
 var ski=types.indexOf('ski')>=0&&SKI[code];
 var beachy=types.indexOf('beach')>=0||(types.indexOf('romantic')>=0&&d.t.indexOf('beach')>=0)||(!types.length&&d.t[0]==='beach');
 var bk=types.indexOf('bike')>=0&&BIKE[code];
 if(bk){lvl=BIKE[code].season.indexOf(mo)>=0?'good':'bad';why=lvl==='good'?'bike_good':'bike_closed';}
 else if(ski){var k=SKI[code];if(k.season.indexOf(mo)<0){lvl='bad';why='ski_closed';}else if(k.peak.indexOf(mo)>=0){lvl='good';why='ski_peak';}else{lvl='ok';why='ski_edge';}}
 else if(types.indexOf('safari')>=0||d.t[0]==='safari'){if(d.m.indexOf(mo)>=0){lvl='good';why='safari_dry';}else{lvl=c.rain?'bad':'ok';why='safari_wet';}}
 else if(beachy){if(c.rain){lvl=c.hi>=26?'ok':'bad';why='rain';}else if(c.hi>=26&&c.hi<=36){lvl='good';why='beach_hot';}else if(c.hi>36){lvl='ok';why='very_hot';}else if(c.hi>=23){lvl='ok';why='beach_warm';}else{lvl='bad';why='beach_cold';}}
 else{if(c.rain){lvl='ok';why='rain';}else if(c.hi>=36){lvl='bad';why='very_hot';}else if(c.hi>=32){lvl='ok';why='hot';}else if(c.hi>=16){lvl='good';why='pleasant';}else if(c.hi>=9){lvl='ok';why='cool';}
  else{var xmas=mo===12&&(d.r==='eu'||d.r==='usa')&&d.t.indexOf('city')>=0;lvl=xmas?'ok':'bad';why=xmas?'cold_xmas':'cold';}}
 if(q.holiday||mo===7||mo===8||mo===12)notes.push('peak_prices');
 if(ski&&mo===2)notes.push('eu_ski_holidays');
 var best=[];for(var m=1;m<=12;m++){var tq={types:types,month:'2027-'+pad(m)};var vv=m===mo?null:quick(code,tq,m);if(m===mo?lvl==='good':vv==='good')best.push(m);}
 return {lvl:lvl,why:why,lo:c.lo,hi:c.hi,mo:mo,notes:notes,best:best};
}
function quick(code,q,m){var d=DEST[code],c=climate(code,m),types=q.types||[];
 if(types.indexOf('bike')>=0&&BIKE[code])return BIKE[code].season.indexOf(m)>=0?'good':'x';
 if(types.indexOf('ski')>=0&&SKI[code])return SKI[code].peak.indexOf(m)>=0?'good':'x';
 if(types.indexOf('safari')>=0||d.t[0]==='safari')return d.m.indexOf(m)>=0?'good':'x';
 var beachy=types.indexOf('beach')>=0||(types.indexOf('romantic')>=0&&d.t.indexOf('beach')>=0)||(!types.length&&d.t[0]==='beach');
 if(beachy)return !c.rain&&c.hi>=26&&c.hi<=36?'good':'x';
 return !c.rain&&c.hi>=16&&c.hi<32?'good':'x';}
// ---------- הערכת מחיר בדולרים לכל הנוסעים (לא מחיר חי)
// מתל אביב: מחיר שנתי טיפוסי במסלול (src/prices.js) × עונתיות. ליעד בלי נתון: קו מגמה שכויל על המסלולים שיש להם נתון.
var _FR=(typeof FARES!=='undefined')?{FARES:FARES,FAREG:FAREG}:require('./prices.js');
// עונתיות מול הממוצע השנתי, ינואר–דצמבר. בלי השפעת החגים, שמתווספת לפי התאריך
var SEAS={eu:[.70,.67,.84,.97,.97,1.18,1.22,1.36,1.12,1.0,.72,.90],usa:[.76,.72,.88,.98,1.0,1.15,1.24,1.20,1.08,.97,.85,1.05],fe:[.86,.92,1.08,1.0,.90,.96,1.08,1.14,1.05,1.0,.92,1.08],me:[.74,.68,.88,1.0,.96,1.05,1.2,1.42,1.15,1.05,.85,1.0],af:[.95,.88,.92,1.0,.88,1.05,1.18,1.25,1.05,1.0,.88,1.15]};
SEAS.med=SEAS.eu;SEAS.sa=SEAS.usa;SEAS.oc=SEAS.fe;SEAS.il=SEAS.eu;
var RUSH=[['2027-04-15','2027-04-24'],['2027-06-08','2027-06-11'],['2027-09-27','2027-10-18'],['2026-12-20','2026-12-31'],['2027-12-19','2027-12-31']];
function fareBase(code,noOwn){var d=DEST[code],f=_FR.FARES[code];if(!noOwn){if(f)return f.a;if(_FR.FAREG[code])return _FR.FAREG[code];}
 var k=distKm('TLV',code);if(d.r==='usa')return 677+.0525*k;if(d.r==='sa')return 760+.056*k;if(d.r==='fe')return k<5500?300+.105*k:-370+.194*k;if(d.r==='oc')return 700+.075*k;if(d.r==='af')return 260+.115*k;if(d.r==='me')return 530;
 return k<2300?150+.105*k:60+.135*k;}
function fareSeason(code,mo,dep){var d=DEST[code],f=_FR.FARES[code],c=SEAS[d.r]||SEAS.eu,s=mo?c[mo-1]:1;
 // חודש שיש לו נתון אמיתי במסלול גובר. ספטמבר 2026 כלל את חגי תשרי, ולכן הוא לא מועתק ל־2027
 if(f&&mo&&mo!==9&&f.m[mo])s=f.m[mo]/f.a;
 else if(f&&mo){var r=0,n=0;Object.keys(f.m).forEach(function(m){if(m!=='9'){r+=f.m[m]/f.a/c[m-1];n++;}});if(n)s*=1+(r/n-1)*.5;}
 if(dep&&RUSH.some(function(w){return dep>=w[0]&&dep<=w[1];}))s*=(mo===12?1.15:1.28);
 return s;}
function price(q,code){
 code=code||q.to;if(!code)return null;var from=q.from||'TLV',dk=distKm(from,code),lo,hi,mo=qMonth(q),dd=q.dep||'',p1=place(from),p2=place(code);
 if(p1&&p2&&p1.iso===p2.iso&&p1.iso==='IL'){lo=50;hi=150;}
 else if((from==='TLV'||from==='HFA')&&DEST[code]){var mid=fareBase(code)*fareSeason(code,mo,dd);if(q.holiday&&!dd)mid*=1.2;lo=mid*.78;hi=mid*1.28;}
 else{lo=70+0.095*dk;hi=170+0.165*dk;if(ISL.indexOf(code)>=0){lo*=1.2;hi*=1.2;}
  if(q.holiday||mo===7||mo===8||/-12-(2[0-9]|3[01])$|-01-0[1-3]$/.test(dd)){lo*=1.25;hi*=1.35;}
  else if(mo&&DEST[code]&&DEST[code].m.indexOf(mo)<0){lo*=0.85;hi*=0.9;}}
 // הזמנה ברגע האחרון
 if(dd){var left=diff(iso(today()),dd);if(left<=14){lo*=1.12;hi*=1.3;}}
 var cab={economy:1,premiumeconomy:1.8,business:dk<4000?2.5:3.4,first:5}[q.cabin||'economy'];lo*=cab;hi*=cab;
 if(q.oneway){lo*=0.55;hi*=0.6;}
 var a=q.adults||1,k=(q.kids||[]).length,inf=q.infants||0,pax=a+k*(dk<5000?.92:.78)+inf*0.12;
 lo*=pax;hi*=pax;
 // מזוודה 23 ק״ג בטיסות קצרות: 30–65 דולר לכל כיוון
 if(q.bags&&dk<4500){var w=q.oneway?1:2;lo+=30*w*(a+k);hi+=65*w*(a+k);}
 function r10(x){return Math.round(x/10)*10;}
 return {lo:r10(lo),hi:r10(hi),cur:'USD'};
}
Object.keys(SKI).forEach(function(c){(_DT.SKITAG[c]||[]).forEach(function(t,i){if(SKI[c].r[i])SKI[c].r[i].tags=t;});});
Object.keys(HOTELS).forEach(function(c){(_DT.HOTTAG[c]||[]).forEach(function(t,i){if(HOTELS[c].h[i])HOTELS[c].h[i].tags=t;});});
// היעדים הרלוונטיים לסוג טיול: סקי = רק שערים עם המלצות אתרים; בטן גב = רק יעדים עם המלצות מלונות
function typePool(types,region){
 var core=(types||[]).filter(function(t){return t!=='family';});
 return Object.keys(DEST).filter(function(c){var d=DEST[c];
  if(core.indexOf('ski')>=0&&!SKI[c])return false;
  if(core.indexOf('beach')>=0&&!HOTELS[c])return false;
  if(core.indexOf('bike')>=0&&!BIKE[c])return false;
  if(!core.every(function(t){return d.t.indexOf(t)>=0;}))return false;
  if(region&&!(d.r===region||(region==='eu'&&d.r==='med')))return false;
  return true;});
}
function mapsURL(q){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);}
// איפה מחפשים מלון ליד אתר סקי או מסלול רכיבה: העיירה ולא השדה. סדר הרשימה חשוב
var SPOT=[['Chamonix','Chamonix, France'],['Morzine','Morzine, France'],['Verbier','Verbier, Switzerland'],['Flaine','Flaine, France'],['Clusaz','La Clusaz, France'],['Huez',"Alpe d'Huez, France"],['Les 2 Alpes','Les Deux Alpes, France'],['Val Thorens','Val Thorens, France'],['Tignes','Tignes, France'],['La Plagne','La Plagne, France'],
 ['Stubai','Neustift im Stubaital, Austria'],['Mayrhofen','Mayrhofen, Austria'],['Ischgl','Ischgl, Austria'],['St. Anton','St. Anton am Arlberg, Austria'],['Sölden','Sölden, Austria'],['Saalbach','Saalbach, Austria'],['Kaprun','Kaprun, Austria'],['Gastein','Bad Gastein, Austria'],['Obertauern','Obertauern, Austria'],['Flachau','Flachau, Austria'],
 ['Campiglio','Madonna di Campiglio, Italy'],['Folgarida','Folgarida, Italy'],['Val di Sole','Folgarida, Italy'],['Canazei','Canazei, Italy'],['Val Gardena','Selva di Val Gardena, Italy'],['Sauze','Sauze d\'Oulx, Italy'],['Sestriere','Sestriere, Italy'],['Bardonecchia','Bardonecchia, Italy'],['Cervinia','Breuil-Cervinia, Italy'],['Livigno','Livigno, Italy'],['Bormio','Bormio, Italy'],['Courmayeur','Courmayeur, Italy'],
 ['Garmisch','Garmisch-Partenkirchen, Germany'],['Kitzbühel','Kitzbühel, Austria'],['Wilder Kaiser','Brixen im Thale, Austria'],['Zillertal','Zell am Ziller, Austria'],['Flims','Flims, Switzerland'],['LAAX','Laax, Switzerland'],['Engelberg','Engelberg, Switzerland'],['Davos','Davos, Switzerland'],['Moritz','St. Moritz, Switzerland'],['Lenzerheide','Lenzerheide, Switzerland'],
 ['Bansko','Bansko, Bulgaria'],['Borovets','Borovets, Bulgaria'],['Pamporovo','Pamporovo, Bulgaria'],['Gudauri','Gudauri, Georgia'],['Bakuriani','Bakuriani, Georgia'],['Breckenridge','Breckenridge, Colorado, USA'],['Keystone','Keystone, Colorado, USA'],['Vail','Vail, Colorado, USA'],['Aspen','Aspen, Colorado, USA'],['Trestle','Winter Park, Colorado, USA'],
 ['Les Gets','Les Gets, France'],['Avoriaz','Avoriaz, France'],['Leogang','Leogang, Austria'],['Finale Ligure','Finale Ligure, Italy'],['Riva del Garda','Riva del Garda, Italy'],['Madone','Menton, France'],['Sa Calobra','Soller, Mallorca, Spain'],['Pollença','Port de Pollenca, Mallorca, Spain'],['Teide','Vilaflor, Tenerife, Spain'],['Girona','Girona, Spain'],['Wachau','Krems an der Donau, Austria'],['Amsterdam','Amsterdam, Netherlands']];
function spot(n){for(var i=0;i<SPOT.length;i++)if(n.indexOf(SPOT[i][0])>=0)return SPOT[i][1];return '';}
// n = השם באנגלית של אתר הסקי או המסלול (לא חובה)
function hotelURL(c,q,n){return bookingURL(c,Object.assign({},q,{ss:n&&spot(n)||undefined}));}
function bookingURL(c,q){var H=HOTELS[c];var d=dates(q);var kids=(q.kids||[]).concat(Array(q.infants||0).fill(0));
 var to=d.ret||iso(add(pd(d.dep),q.nights||7)),ss=q.ss||(H?H.ss:DEST[c].en),he=(q.lang||'he')==='he';
 // Stay22: רק כפרמטרים נפרדים. עם link= התאריכים הולכים לאיבוד (נבדק 28/12/2026)
 if(AFF.booking.stay22){if(ss.indexOf(',')<0)try{var cy=new Intl.DisplayNames(['en'],{type:'region'}).of(DEST[c].iso);if(cy.indexOf(ss)<0)ss+=', '+cy;}catch(e){}
  return 'https://www.stay22.com/allez/booking?aid='+AFF.booking.stay22+'&campaign=hotel&address='+encodeURIComponent(ss)+'&checkin='+d.dep+'&checkout='+to+'&adults='+(q.adults||2)+(kids.length?'&children='+kids.length+'&childrenAges='+kids.join(','):'')+'&currency='+(he?'ILS':'USD')+'&lang='+(q.lang||'he');}
 var u='https://www.booking.com/searchresults.'+BKL[q.lang||'he']+'.html?ss='+encodeURIComponent(q.ss||(H?H.ss:DEST[c].en))+'&checkin='+d.dep+'&checkout='+(d.ret||iso(add(pd(d.dep),q.nights||7)))+'&group_adults='+(q.adults||2)+'&group_children='+kids.length+'&no_rooms=1&selected_currency='+((q.lang||'he')==='he'?'ILS':'USD');
 kids.forEach(function(a){u+='&age='+a;});return aff('booking',u);}
// ---------- המלצות יעדים
function suggest(q,n){
 var mo=q.month?+q.month.slice(5):q.dep?+q.dep.slice(5,7):0,fam=(q.kids&&q.kids.length)||q.infants;
 var pool=q.cands&&q.cands.length?q.cands.map(function(c){return DEST[c];}):Object.keys(DEST).map(function(c){return DEST[c];});
 pool=pool.filter(Boolean);
 if(!(q.cands&&q.cands.length)){
  var allowed=typePool(q.types,q.region);
  if(allowed.length)pool=allowed.map(function(c){return DEST[c];});
  if(q.maxH){var f4=pool.filter(function(d){return hours(q.from||'TLV',d.c)<=q.maxH;});if(f4.length)pool=f4;}
 }
 var res=pool.filter(Boolean).map(function(d){
  var s=0,why=[];
  (q.types||[]).forEach(function(t){if(d.t.indexOf(t)>=0)s+=4;else if(!(q.cands&&q.cands.length))s-=6;});
  if(q.region){if(d.r===q.region||(q.region==='eu'&&d.r==='med'))s+=3;else s-=20;}
  if(mo){var vv=verdict(d.c,q);if(vv){if(vv.lvl==='good')s+=3;else if(vv.lvl==='bad')s-=4;}else if(d.m.indexOf(mo)>=0)s+=3;}
  var hh=hours(q.from||'TLV',d.c);if(q.maxH){if(hh<=q.maxH)s+=2;else s-=10;}
  if(d.dir&&(q.from||'TLV')==='TLV'){s+=1;}
  if(fam&&hh<=5)s+=1;
  if(q.bikeKind&&BIKE[d.c]){var want=q.bikeKind==='road'?['road','gravel']:['bikepark','enduro','flow'];if(BIKE[d.c].r.some(function(r){return r[4].some(function(x){return want.indexOf(x)>=0;});}))s+=5;}
  if(fam&&d.t.indexOf('family')>=0)s+=1.5;
  if(q.direct&&!d.dir&&(q.from||'TLV')==='TLV')s-=4;
  if(d.c==='ETM'&&(q.types||[]).indexOf('beach')<0)s-=5;
  var v2=mo?verdict(d.c,q):null;return {d:d,s:s,season:v2?v2.lvl==='good':null};
 }).filter(function(x){return x.d.c!==q.from;}).sort(function(a,b){return b.s-a.s||hours(q.from||'TLV',a.d.c)-hours(q.from||'TLV',b.d.c);});
 return res.slice(0,n||8);
}

// ---------- בניית קישורים לאתרי ההשוואה
function yymmdd(s){return s.slice(2,4)+s.slice(5,7)+s.slice(8,10);}
function lastDay(ym){var y=+ym.slice(0,4),m=+ym.slice(5);return iso(mk(y,m+1,0));}
function monthWindow(q){ // לאתרים שלא תומכים בחודש שלם: תאריך באמצע החלק המבוקש
 var y=+q.month.slice(0,4),m=+q.month.slice(5),d=q.part==='start'?5:q.part==='end'?22:12;
 var dep=mk(y,m,d);var now=today();if(dep<add(now,2))dep=add(now,3);
 return {dep:iso(dep),ret:iso(add(dep,q.nights||7))};
}
function dates(q){
 if(q.dep)return {dep:q.dep,ret:q.oneway?null:q.ret,exact:true};
 if(q.month){var w=monthWindow(q);return {dep:w.dep,ret:q.oneway?null:w.ret,exact:false};}
 var d=add(today(),30);return {dep:iso(d),ret:q.oneway?null:iso(add(d,q.nights||7)),exact:false,none:true};
}
function paxAll(q){return (q.adults||1)+(q.kids||[]).length+(q.infants||0);}
var LOC={he:'he-IL',en:'en-GB',fr:'fr-FR',es:'es-ES',ru:'ru-RU',ar:'ar-AE',zh:'zh-CN'},GHL={he:'iw',en:'en',fr:'fr',es:'es',ru:'ru',ar:'ar',zh:'zh-CN'},BKL={he:'he',en:'en-gb',fr:'fr',es:'es',ru:'ru',ar:'ar',zh:'zh-cn'};
var CAB={economy:['economy','',"y",'economy'],premiumeconomy:['premiumeconomy','premium','s','premium_economy'],business:['business','business','c','business'],first:['first','first','f','first']};
var PROV=[
 {id:'sky',name:'Skyscanner',any:true,best:'מחפש ב־1,000+ חברות וסוכנויות. הכי חזק בחודש גמיש וב״לכל מקום״',tags:['month','anywhere','family'],
  url:function(q){
   var c=q.cabin||'economy',kids=(q.kids||[]).concat(Array(q.infants||0).fill(1));
   var L=q.lang||'he',SD=L==='he'?'https://www.skyscanner.co.il':'https://www.skyscanner.net',mk=(place(q.from)||{}).iso||'IL';
   var qs='?adultsv2='+(q.adults||1)+(kids.length?'&childrenv2='+kids.join('%7C'):'')+'&cabinclass='+CAB[c][0]+'&rtn='+(q.oneway?0:1)+(q.direct?'&preferdirects=true':'')+'&currency='+(L==='he'?'ILS':'USD')+'&locale='+LOC[L]+'&market='+mk;
   var o=q.from.toLowerCase();
   if(!q.to){var x=dates(q);if(q.month)return SD+'/transport/flights-from/'+o+'/'+q.month.slice(2,4)+q.month.slice(5)+'/'+(q.oneway?'':q.month.slice(2,4)+q.month.slice(5)+'/')+qs;return SD+'/transport/flights-from/'+o+'/'+yymmdd(x.dep)+'/'+(x.ret?yymmdd(x.ret)+'/':'')+qs;}
   var dst=q.to.toLowerCase();
   if(q.month&&!q.dep){var ym=q.month.slice(2,4)+q.month.slice(5);return SD+'/transport/flights/'+o+'/'+dst+'/'+ym+'/'+(q.oneway?'':ym+'/')+qs;}
   var d=dates(q);return SD+'/transport/flights/'+o+'/'+dst+'/'+yymmdd(d.dep)+'/'+(d.ret?yymmdd(d.ret)+'/':'')+qs;
  }},
 {id:'gf',name:'Google Flights',any:true,best:'מחירי כל חברות התעופה מהר, לוח מחירים לפי תאריך והתראות מחיר',tags:['direct','calendar'],
  url:function(q){
   if(!q.to)return 'https://www.google.com/travel/explore?hl='+GHL[q.lang||'he']+'&curr='+((q.lang||'he')==='he'?'ILS':'USD');
   return 'https://www.google.com/travel/flights/search?tfs='+gTfs(q)+'&hl='+GHL[q.lang||'he']+'&curr='+((q.lang||'he')==='he'?'ILS':'USD');
  }},
 {id:'kayak',name:'Kayak',best:'משווה מאות אתרים, מסננים מתקדמים וחיפוש ±3 ימים',tags:['flex','direct'],
  url:function(q){return kmURL('https://www.kayak.com/flights/',q);}},
 {id:'momo',name:'Momondo',best:'מוצא לעתים קרובות סוכנויות זולות שלא מופיעות במקומות אחרים',tags:['cheap'],
  url:function(q){return kmURL('https://www.momondo.com/flight-search/',q);}},
 {id:'exp',name:'Expedia',best:'מחירים לסוכנות גדולה, לפעמים זול יותר כשמזמינים גם מלון',tags:['package'],
  url:function(q){
   var d=dates(q);function f(s){return (+s.slice(5,7))+'/'+(+s.slice(8,10))+'/'+s.slice(0,4);}
   var kids=(q.kids||[]).concat(Array(q.infants||0).fill(1));
   var s='https://www.expedia.com/Flights-Search?trip='+(q.oneway?'oneway':'roundtrip')+'&leg1=from:'+q.from+',to:'+q.to+',departure:'+f(d.dep)+'TANYT';
   if(!q.oneway)s+='&leg2=from:'+q.to+',to:'+q.from+',departure:'+f(d.ret)+'TANYT';
   s+='&passengers=adults:'+(q.adults||1)+',children:'+kids.length+(kids.length?'['+kids.join(';')+']':'')+',infantinlap:'+(q.infants?'Y':'N');
   s+='&options=cabinclass:'+({economy:'economy',premiumeconomy:'premium',business:'business',first:'first'}[q.cabin||'economy'])+(q.direct?',maxhops:0':'')+'&mode=search';
   return s;
  }},
 // Aviasales (Travelpayouts): פורמט רשמי /search/ORIGddmmDESTddmm[c]AKI. ילדים 2–11, תינוקות מתחת ל־2, גיל 12+ נספר כמבוגר
 {id:'avia',name:'Aviasales',best:'טיסות ישראליות, לואו־קוסט וסוכנויות במקום אחד',tags:['cheap'],
  url:function(q){
   var d=dates(q);function dm(s){return s.slice(8,10)+s.slice(5,7);}
   var k=(q.kids||[]),ch=k.filter(function(a){return a<12;}).length,ad=(q.adults||1)+k.length-ch;
   var s=q.from+dm(d.dep)+q.to+(d.ret?dm(d.ret):'')+((q.cabin==='business')?'c':'')+Math.min(ad,9)+(ch||q.infants?Math.min(ch,9)+''+(q.infants?Math.min(q.infants,9):''):'');
   return 'https://www.aviasales.com/search/'+s;
  }}
];
// ---------- שותפים (affiliate) – המקום היחיד שמגדירים בו מזהים
// ריק = קישור רגיל בלי עמלה. המזהים האלה גלויים בקישור ולכן מותר שיהיו כאן; סיסמאות ו־API tokens אסור.
// add  = פרמטר שמתווסף לסוף הקישור, למשל 'marker=123456' (Travelpayouts → Aviasales)
// wrap = קישור מעקב של הרשת, עם {url} במקום כתובת היעד, למשל 'https://example.com/click?id=123&u={url}'
// LEAD = השותף שמופיע ראשון בתוצאות, תמיד עם התווית „שותף" (partnerT). שאר הסדר וההמלצה לא מושפעים מעמלות.
// שינוי כאן מחייב עדכון של הגילוי הנאות: a4 ב־i18n.js ו־affiliate ב־legal.py. ריק = בלי קידום
var LEAD='avia';
var AFF={
 avia:{add:'marker=826133',wrap:''},   // Travelpayouts (מזהה שותף 826133, פרויקט 624096)
 exp:{add:'',wrap:''},    // Travelpayouts (Expedia) או תוכנית ישירה
 booking:{add:'',wrap:'',stay22:'flyvo'},// Stay22, מזהה flyvo. bookingURL בונה איתו קישור (בלי הסקריפט שלהם). ריק = קישור ישיר ל־Booking
 kayak:{add:'',wrap:''},  // KAYAK Affiliate Network
 momo:{add:'',wrap:''},   // KAYAK Affiliate Network (כולל Momondo)
 sky:{add:'',wrap:''}     // Skyscanner Partners (Impact)
 // Google Flights: אין תוכנית שותפים
};
function affOn(id){var a=AFF[id];return !!(a&&(a.add||a.wrap||a.stay22));}
function aff(id,u){var a=AFF[id];if(!a)return u;
 if(a.add)u+=(u.indexOf('?')<0?'?':'&')+a.add;
 if(/^https:\/\/.*\{url\}/.test(a.wrap||''))u=a.wrap.split('{url}').join(encodeURIComponent(u));
 return u;}
PROV.forEach(function(p){var raw=p.url;p.url=function(q){return aff(p.id,raw(q));};});

// Google Flights: פרמטר tfs (Protobuf ב-Base64), באותו מבנה שגוגל עצמה משתמשת בו
var GAIR={MOW:'SVO',BJS:'PEK',SHA:'PVG',LON:'LHR',PAR:'CDG',ROM:'FCO',MIL:'MXP',NYC:'JFK',STO:'ARN',BUH:'OTP',TYO:'HND',SEL:'ICN',CHI:'ORD',WAS:'IAD',YTO:'YYZ',BUE:'EZE',RIO:'GIG',ORL:'MCO',BUS:'BUS'};
function vint(n){var b=[];while(n>127){b.push((n&127)|128);n=Math.floor(n/128);}b.push(n);return b;}
function fld(f,t){return vint(f*8+t);}
function pv(f,v){return fld(f,0).concat(vint(v));}
function pbytes(f,arr){return fld(f,2).concat(vint(arr.length),arr);}
function pstr(f,str){var a=[];for(var i=0;i<str.length;i++)a.push(str.charCodeAt(i));return pbytes(f,a);}
function gAir(c){return GAIR[c]||c;}
function gLeg(date,from,to,direct){var m=pstr(2,date);if(direct)m=m.concat(pv(5,0));m=m.concat(pbytes(13,pv(1,1).concat(pstr(2,gAir(from)))),pbytes(14,pv(1,1).concat(pstr(2,gAir(to)))));return m;}
function gTfs(q){
 var d=dates(q),b=pv(1,28).concat(pv(2,2),pbytes(3,gLeg(d.dep,q.from,q.to,q.direct)));
 if(d.ret)b=b.concat(pbytes(3,gLeg(d.ret,q.to,q.from,q.direct)));
 var i;for(i=0;i<(q.adults||1);i++)b=b.concat(pv(8,1));
 for(i=0;i<(q.kids||[]).length;i++)b=b.concat(pv(8,2));
 for(i=0;i<(q.infants||0);i++)b=b.concat(pv(8,4));
 b=b.concat(pv(9,{economy:1,premiumeconomy:2,business:3,first:4}[q.cabin||'economy']),pv(14,1),[0x82,0x01,0x0b,0x08,255,255,255,255,255,255,255,255,255,1],pv(19,d.ret?1:2));
 var bin='';b.forEach(function(x){bin+=String.fromCharCode(x);});
 var b64=(typeof btoa!=='undefined'?btoa(bin):Buffer.from(b).toString('base64'));
 return b64.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function kmURL(base,q){
 var d=dates(q),flex=(q.flex||(q.month&&!q.dep))?'-flexible-3days':'';
 var s=base+q.from+'-'+q.to+'/'+d.dep+flex+(d.ret?'/'+d.ret+flex:'');
 if(q.cabin&&q.cabin!=='economy')s+='/'+CAB[q.cabin][1];
 s+='/'+(q.adults||1)+'adults';
 var ch=[];for(var i=0;i<(q.infants||0);i++)ch.push('1L');(q.kids||[]).forEach(function(a){ch.push(a);});
 if(ch.length)s+='/children-'+ch.join('-');
 s+='?sort=price_a'+(q.direct?'&fs=stops=0':'');
 return s;
}
// סדר מומלץ של אתרים לפי סוג החיפוש
function rank(q){
 var sc={sky:10,gf:9,kayak:8,momo:7,exp:6,avia:5};
 if(q.month&&!q.dep){sc.sky+=6;sc.gf+=1;}
 if(q.flex){sc.kayak+=4;sc.momo+=3;}
 if(q.direct){sc.gf+=4;sc.kayak+=2;}
 if((q.kids||[]).length||q.infants){sc.sky+=2;sc.kayak+=2;}
 return PROV.filter(function(p){return (q.to||p.any)&&!(p.id==='avia'&&q.cabin&&q.cabin!=='economy'&&q.cabin!=='business');}).sort(function(a,b){return (b.id===LEAD)-(a.id===LEAD)||sc[b.id]-sc[a.id];});
}
function validate(q){
 var e=[];var tot=paxAll(q);
 if(tot>9)e.push('רוב אתרי ההשוואה מאפשרים עד 9 נוסעים בהזמנה אחת. לקבוצה גדולה כדאי לפצל לשתי הזמנות.');
 if((q.infants||0)>(q.adults||1))e.push('כל תינוק צריך מבוגר שיחזיק אותו. הוסיפו מבוגר או הורידו תינוק.');
 if(q.dep&&q.ret&&q.ret<q.dep)e.push('תאריך החזרה לפני תאריך היציאה.');
 if(q.dep&&q.dep<iso(today()))e.push('תאריך היציאה כבר עבר.');
 return e;
}
function plusMonths(n,now){var t=today(now),d=mk(t.getFullYear(),t.getMonth()+1+n,1);return d.getFullYear()+'-'+pad(d.getMonth()+1);}
return {spot:spot,hotelURL:hotelURL,findIn:findIn,stay:stay,stayURL:stayURL,runStat:runStat,EVENTS:EVENTS,events:events,eventsFor:eventsFor,eventsIn:eventsIn,evTrip:evTrip,evById:evById,evURL:evURL,isEvType:isEvType,AFF:AFF,LEAD:LEAD,aff:aff,affOn:affOn,BIKE:BIKE,plusMonths:plusMonths,ORIG:ORIG,place:place,cname:cname,hours:hours,distKm:distKm,price:price,fareBase:fareBase,FARES:_FR.FARES,climate:climate,LANGS:LANGS,xlate:xlate,HOTELS:HOTELS,typePool:typePool,mapsURL:mapsURL,bookingURL:bookingURL,SKI:SKI,verdict:verdict,gTfs:gTfs,DEST:DEST,REG:REG,TYPES:TYPES,HOL:HOL,MN:MNAMES,parse:parse,suggest:suggest,PROV:PROV,rank:rank,dates:dates,validate:validate,iso:iso,pd:pd,add:add,diff:diff,today:today,norm:norm};
})();
if(typeof module!=='undefined')module.exports=Maof;
