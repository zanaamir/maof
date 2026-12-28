#!/usr/bin/env python3
"""תמונת תצוגה מקדימה לכל אירוע (וואטסאפ, פייסבוק): assets/og/<slug>.jpg. מצייר רק מה שחדש או השתנה."""
import asyncio,json,os,subprocess,hashlib,sys,html
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('assets/og',exist_ok=True)
D=json.loads(subprocess.run(['node','-e',r"""
const M=require('./src/engine.js'),S=require('./src/share.js'),t=M.iso(M.today()),G={};
M.EVENTS.filter(e=>(e.end||e.days[e.days.length-1])>=t).sort((a,b)=>a.days[0]<b.days[0]?-1:1).forEach(e=>{const s=S.page(e).split('/')[2];(G[s]=G[s]||[]).push(e);});
const f=(d,y)=>{const x=d.split('-');return x[2]+'/'+x[1]+(y?'/'+x[0]:'')};
const o=Object.entries(G).map(([s,l])=>{const e=l[0],mu=e.k==='music',ci=[...new Set(l.map(x=>M.DEST[x.c].he))];
 return {s,k:e.k,cat:e.cat,n:mu?e.he:l.length>1?e.he.split(/[,:]/)[0].trim():e.he.replace(/ \(.*?\)/,''),d:mu?(l.length>1||e.days.length>1?'סיבוב הופעות '+e.days[0].slice(0,4):f(e.days[0],1)):e.end?f(e.days[0])+' – '+f(e.end,1):f(e.days[0],1),p:mu&&ci.length>1?ci.slice(0,3).join(', ')+(ci.length>3?' ועוד':''):M.DEST[e.c].he}});
const c=(s,k,cat,n,d,p)=>o.push({s,k,cat,n,d,p});
c('cat-sport','sport','ucl','ספורט בחו״ל','כל המשחקים והמירוצים של 2027','לאן טסים?');c('cat-running','run','mar','ריצה בחו״ל','מרתון, חצי, 10 ק״מ ושטח','2027');c('cat-nba','sport','nba','דני אבדיה ב־NBA','לוח משחקים וטיסות','לאן טסים?');c('cat-champions-league','sport','ucl','ליגת האלופות','תאריכים וטיסות','לאן טסים?');c('cat-formula-1','sport','f1','פורמולה 1','כל המירוצים של 2027','לאן טסים?');c('cat-tennis','sport','ten','טניס בעולם','הטורנירים של 2027','לאן טסים?');c('cat-football','sport','foot','כדורגל אירופי','תאריכים וטיסות','לאן טסים?');c('cat-concerts','music','u2','הופעות בחו״ל','תאריכים, ערים וטיסות','2027');c('cat-festivals','fest','edm','פסטיבלים בחו״ל','תאריכים וטיסות','2027');c('cat-trance','fest','trance','טראנס בחו״ל','כל הפסטיבלים','2027');
console.log(JSON.stringify(o));"""],capture_output=True,text=True,check=True).stdout)
COL={'run':('#1f7a4c','#ffc233'),'trail':('#24503f','#ffc233'),'sport':('#0b6bde','#ffc233'),'f1':('#0d2b4e','#e9633f'),'ten':('#1f7a4c','#d4e84a'),'nba':('#0d2b4e','#e9633f'),'euro':('#0d2b4e','#e9633f'),'music':('#5b2d9a','#ffc233'),'fest':('#b3264a','#ffc233'),'trance':('#0d2b4e','#ffc233'),'techno':('#141a2c','#4c8fe6'),'edm':('#4b2a86','#ffc233'),'street':('#c2572b','#ffc233'),'pop':('#b3264a','#ffc233')}
def art(k,cat,b,a):
    dk='#081a31'
    if cat in('nba','euro'):return f'<circle r="190" fill="{a}"/><path d="M-190 0H190M0-190V190M-137-132Q-34 0-137 132M137-132Q34 0 137 132" stroke="{dk}" stroke-width="13" fill="none"/>'
    if cat in('ucl','foot'):return f'<circle r="190" fill="#fff"/><path d="M0-82L78-25 48 66H-48L-78-25Z" fill="{dk}"/><path d="M0-82V-188M78-25L178-60M48 66L108 154M-48 66L-108 154M-78-25L-178-60" stroke="{dk}" stroke-width="13"/><path d="M-60-180L0-150 60-180M150-116L178-60 188 5M108 154L40 185M-108 154L-40 185M-150-116L-178-60-188 5" stroke="{dk}" stroke-width="13" fill="none"/>'
    if cat=='ten':return f'<circle r="190" fill="{a}"/><path d="M-140-128Q0 0-140 128M140-128Q0 0 140 128" stroke="#fff" stroke-width="18" fill="none"/>'
    if cat=='f1':return '<g transform="rotate(-8)">'+''.join(f'<rect x="{-200+x*50}" y="{-150+y*50}" width="50.5" height="50.5" fill="{"#fff" if (x+y)%2 else dk}"/>' for x in range(8) for y in range(6))+f'<path d="M-205-165V210" stroke="{a}" stroke-width="22" stroke-linecap="round"/></g>'
    if k=='run':
        hill='<path d="M-330 330L-150 40-40 170 90-20 330 330Z" fill="#fff" opacity=".16"/>' if cat=='trail' else ''
        return hill+f'<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="44"><path d="M-128-70L-52-116 34-78-24 26 62 78 34 196" stroke="#fff"/><path d="M-24 26L-88 104-196 112" stroke="#fff"/><path d="M34-78L92-20 164-46" stroke="#fff"/></g><circle cx="70" cy="-172" r="50" fill="{a}"/><g stroke="{a}" stroke-width="16" stroke-linecap="round"><path d="M-250-30H-190M-280 40H-200M-240-100H-180"/></g>'
    if k=='music':return f'<g transform="rotate(28)"><rect x="-82" y="-205" width="164" height="230" rx="82" fill="{a}"/><path d="M-82-120H82M-82-75H82M-82-30H82" stroke="{b}" stroke-width="12"/><path d="M-128-60V-15A128 128 0 0 0 128-15V-60" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M0 115V200M-70 205H70" stroke="#fff" stroke-width="24" stroke-linecap="round"/></g>'
    if cat=='street':
        import random;r=random.Random(4);return f'<path d="M-150 200L-40-60 90 70Z" fill="{a}"/><path d="M-118 122L-10 168M-90 58L52 108" stroke="{b}" stroke-width="20"/>'+''.join(f'<rect x="{r.randint(-60,200)}" y="{r.randint(-215,20)}" width="26" height="40" rx="7" fill="{r.choice(["#fff",a,"#8fbdf5","#ffd9c9"])}" transform="rotate({r.randint(0,90)} {r.randint(-20,120)} {r.randint(-160,0)})"/>' for _ in range(16))
    # במה: אלומות, אקולייזר וקהל
    return ''.join(f'<path d="M{x} -330L{x-110+i*30} 260H{x+20+i*30}Z" fill="{c}" opacity=".32"/>' for i,(x,c) in enumerate([(-190,a),(-40,'#fff'),(110,a),(230,'#fff')]))+''.join(f'<rect x="{-215+i*44}" y="{130-h}" width="30" height="{h}" rx="8" fill="{a if i%3==0 else "#fff"}"/>' for i,h in enumerate([90,170,240,140,280,200,310,180,250,120]))
def page(e):
    b,a=COL.get(e['cat']) or COL[e['k']];n=html.escape(e['n']);L=len(e['n']);fs=104 if L<=12 else 84 if L<=22 else 68 if L<=36 else 56
    crowd='' if e['k'] in('sport','run') or e['cat']=='street' else '<svg style="position:absolute;left:0;bottom:0" width="1200" height="150" viewBox="0 0 1200 150">'+''.join(f'<g transform="translate({i*78} {70+i%2*16})" fill="#050f1f"><circle cy="-22" r="26"/><path d="M-42 90V28Q-42 0 0 0T42 28V90Z"/><path d="M-32 14L{-44-i%3*6}-58M32 14L{40+i%2*10}-{62+i%4*6}" stroke="#050f1f" stroke-width="16" stroke-linecap="round"/></g>' for i in range(17))+'</svg>'
    q={'music':'מי בא להופעה?','fest':'מי בא?','run':'מי רץ איתי?'}.get(e['k'],'מי בא?' if e['cat']in('f1','ten') else 'מי טס למשחק?')
    d=html.escape(e['d']);
    return f'<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:{b};color:#fff;font-family:Rubik"><svg style="position:absolute;left:0;top:0" width="1200" height="630"><circle cx="265" cy="300" r="300" fill="#fff" opacity=".07"/><g transform="translate(265 {300 if e["k"] in("sport","run") else 270})">{art(e["k"],e["cat"],b,a)}</g></svg>{crowd}<div style="position:absolute;right:60px;top:46px;width:640px;height:{430 if crowd else 500}px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start"><div style="background:{a};color:#0d1b2e;font-weight:800;font-size:40px;border-radius:99px;padding:6px 30px;margin-bottom:22px">{q}</div><div style="font-weight:900;font-size:{fs}px;line-height:1.08;letter-spacing:-.02em">{n}</div><div style="font-weight:700;font-size:44px;margin-top:24px">{d}</div><div style="font-weight:600;font-size:40px;opacity:.92">{html.escape(e["p"])}</div></div><div style="position:absolute;left:40px;{"bottom:30px" if not crowd else "top:30px"};direction:ltr;font-weight:800;font-size:44px;letter-spacing:-.03em">flyvo</div></div>'
async def main():
    from playwright.async_api import async_playwright
    P='assets/og/index.json';old=json.load(open(P)) if os.path.exists(P) else {};new={};todo=[]
    for e in D:
        h=page(e);k=hashlib.md5(h.encode()).hexdigest();new[e['s']]=k
        if old.get(e['s'])!=k or not os.path.exists(f"assets/og/{e['s']}.jpg"):todo.append((e['s'],h))
    if todo:
        async with async_playwright() as p:
            b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':630});open('/tmp/og.html','w').write('<html lang="he" dir="rtl"><meta charset="utf-8"><style>@font-face{font-family:Rubik;src:url(file://%s/assets/rubik-hebrew-wght-normal.woff2);font-weight:300 900;unicode-range:U+0590-05FF,U+200C-2010}@font-face{font-family:Rubik;src:url(file://%s/assets/rubik-latin-wght-normal.woff2);font-weight:300 900;unicode-range:U+0000-00FF,U+2011-206F}*{box-sizing:border-box}body{margin:0}</style><body></body>'%(os.getcwd(),os.getcwd()))
            await pg.goto('file:///tmp/og.html')
            for s,h in todo:
                await pg.evaluate("async h=>{document.body.innerHTML=h;await document.fonts.ready}",h);await pg.screenshot(path=f'assets/og/{s}.jpg',type='jpeg',quality=82)
            await b.close()
    # תמונות של אירועים שעברו נשארות, כדי שקישורים ישנים לא יישברו בתצוגה
    json.dump({**{k:v for k,v in old.items() if os.path.exists(f'assets/og/{k}.jpg')},**new},open(P,'w'),indent=0,sort_keys=True);print('תמונות שיתוף:',len(D),'· חדשות:',len(todo))
asyncio.run(main())
