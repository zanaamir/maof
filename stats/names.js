const M=require('../src/engine.js');
const d={};Object.values(M.DEST).forEach(x=>d[x.c]=x.he);const e={};M.EVENTS.forEach(x=>e[x.id]=x.he+' · '+M.DEST[x.c].he);
console.log('// נוצר אוטומטית מהאתר (node stats/names.js). לא לערוך ביד\nconst DEST='+JSON.stringify(d)+';\nconst EVENTS='+JSON.stringify(e)+';');
require('fs').writeFileSync(__dirname+'/events.json',JSON.stringify(e));
