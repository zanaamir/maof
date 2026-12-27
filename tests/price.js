// דיוק מודל המחיר מול הנתונים ב־src/prices.js, ומול המודל הישן (מרחק בלבד)
const M=require('../src/engine.js'),F=M.FARES;let bad=0,E=[],O=[],inR=0,n=0,B=[];
const old=(k,mo,g)=>{let lo=60+.085*k,hi=140+.15*k;if(mo===7||mo===8){lo*=1.25;hi*=1.35;}else if(M.DEST[g].m.indexOf(mo)<0){lo*=.85;hi*=.9;}return[lo,hi]};
let oin=0;for(const c in F){B.push(Math.abs(M.fareBase(c,true)/F[c].a-1));for(const m in F[c].m){if(m==='9')continue;n++;const v=F[c].m[m],p=M.price({from:'TLV',to:c,adults:1,kids:[],month:'2027-'+m.padStart(2,'0')}),o=old(M.distKm('TLV',c),+m,c);
 E.push(Math.abs((p.lo+p.hi)/2/v-1));O.push(Math.abs((o[0]+o[1])/2/v-1));if(v>=p.lo&&v<=p.hi)inR++;if(v>=o[0]&&v<=o[1])oin++;}}
const avg=a=>(100*a.reduce((x,y)=>x+y,0)/a.length).toFixed(1)+'%';
console.log(`מסלולים ${Object.keys(F).length} · חודשים ${n} · סטייה ממוצעת ${avg(E)} (ישן ${avg(O)}) · בתוך הטווח ${inR}/${n} (ישן ${oin}/${n}) · יעד בלי נתון: סטייה ${avg(B)}`);
for(const c in M.DEST)for(let m=1;m<=12;m++){const p=M.price({from:'TLV',to:c,adults:1,kids:[],month:'2027-'+String(m).padStart(2,'0')});if(!(p.lo>=50&&p.hi>p.lo&&p.hi<4000)){bad++;console.log('✗',c,m,p)}}
for(const c in F){const x=F[c];if(!(x.a>60&&x.a<4000&&/^\d{4}-\d\d-\d\d$/.test(x.at)&&Object.values(x.m).every(v=>v>x.a*.4&&v<x.a*2))){bad++;console.log('✗ נתון חשוד',c,x)}}
process.exit(bad||inR<n*.9?1:0);
