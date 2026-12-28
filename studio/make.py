#!/usr/bin/env python3
"""סרטון יומי של Flyvo מתוך day.json.
  python3 make.py check   → תזמון, בדיקות ותמונות לבדיקה (work/sheet.jpg)
  python3 make.py render  → הסרטון המלא, ואז כתיבה לתיקייה ../daily
"""
import asyncio,json,sys,os,re,subprocess,hashlib,html
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('work',exist_ok=True);os.makedirs('shots',exist_ok=True)
from playwright.async_api import async_playwright
SITE='https://flyvo.co.il'
# python3 make.py check|render [קובץ] [תיקיית יעד בתוך הריפו]  ← לחבילת סרטונים. בלי שני האחרונים: הסרטון היומי
SRC=sys.argv[2] if len(sys.argv)>2 else 'day.json';PACK=sys.argv[3] if len(sys.argv)>3 else ''
W='work/'+(os.path.splitext(os.path.basename(SRC))[0] if PACK else 'day');DATA='data.js'
day=json.load(open(SRC));SC=day['scenes'];mode=sys.argv[1] if len(sys.argv)>1 else 'check'
def die(m):print('✗',m);sys.exit(1)
# ---- בדיקות תוכן
for k in('date','slug','title','caption','hashtags','scenes'):
    if not day.get(k):die('חסר '+k)
if not re.fullmatch(r'[a-z0-9-]{3,40}',day['slug']):die('slug באנגלית, אותיות קטנות ומקפים')
if SC[-1]['type']!='end' or SC[0]['type']!='hook':die('סצנה ראשונה hook, אחרונה end')
if not any(s['type'] in('six','demo') for s in SC):die('חסרה סצנת six או demo')
for a,b in zip(SC,SC[1:]):
    if a['type']=='demo'==b['type']:b['cont']=1
for s in SC:
    if not s.get('say'):die('לכל סצנה צריך say')
ids=[]
for s in SC:
    e=s.get('ev');ids+=e if isinstance(e,list) else [e] if e else []
ids=list(dict.fromkeys(ids))
r=subprocess.run(['node','ev.js',*ids],capture_output=True,text=True)
if r.returncode:die(r.stderr)
EV=json.loads(r.stdout);auto=EV.pop('_short');okl=EV.pop('_all')
# הקישור של הסרטון: עמוד כל האירועים מאותו סוג. אפשר לקבוע ידנית ב־"link"
LINK=day.get('link') or auto
if LINK not in okl:die('חסר link בקובץ. אפשרויות: '+', '.join(okl))
LURL='flyvo.co.il/'+LINK;day['link']=LINK;CAP=day['caption'].replace('הקישור בביו',LURL)
if LURL not in CAP:CAP+='\n'+LURL
for e in EV.values():
    if e['sold']:die('הכרטיסים ל־'+e['name']+' אזלו. לא מפרסמים אירוע שאזל')
# ---- תזמון לפי טקסט הקריינות
t=0;tl=[]
for i,s in enumerate(SC):
    l=s['say'];w=len(l.replace('־',' ').split());vd=max(1.6,w/2.25+.12*sum(l.count(c) for c in ',.:?!')-.1);last=i==len(SC)-1
    st=t+(.3 if i else .25);tl.append([round(t,3),round(st,3),round(vd,3)]);t=st+vd+(1.1 if last else .32)
dur=round(t*30)/30
if dur>25:die(f'ארוך מדי: {dur:.1f} שניות. לקצר את הטקסט (עד 25)')
print(f'אורך {dur:.1f} שניות')
async def panels(b):
    need={s['ev'] for s in SC if s['type']=='panel'}
    for id in need:
        pg=await b.new_page(viewport={'width':390,'height':1200},device_scale_factor=3,locale='he-IL')
        await pg.route('https://**',lambda r:r.abort());await pg.goto('file://'+os.path.abspath('../index.html'))
        await pg.add_style_tag(content='.stick{display:none!important}*{transition:none!important;animation:none!important}')
        await pg.click('[data-type=%s]'%'sport');await pg.evaluate('id=>openEv(id)',id);await pg.wait_for_timeout(400)
        R=await pg.evaluate("""()=>{const b=document.querySelector('#infoBox').getBoundingClientRect(),r=s=>[...document.querySelectorAll('#infoBox '+s)].map(e=>{const x=e.getBoundingClientRect();return[x.x-b.x,x.y-b.y,x.width,x.height]});return{b:[b.x,b.y,b.width,b.height],er:r('.er'),ef:r('.ef'),a:r('.evl a')}}""")
        h=R['a'][-1][1]+R['a'][-1][3]+12;await pg.screenshot(path=f'shots/{id}.png',clip={'x':R['b'][0],'y':R['b'][1],'width':390,'height':h})
        EV[id].update(shot=id,shotH=h,rings=[[x-4,y,w+8,hh] for x,y,w,hh in R['er'][:2]+R['ef'][:1]]);await pg.close()
        if h>470:die('חלון האירוע גבוה מדי לסצנת panel, השתמשו ב־facts')
# סרטון הדגמה: עוברים באתר האמיתי כמו משתמש, מצלמים כל מסך ושומרים איפה נמצא כל חלק
async def demos(b):
    J="""(m)=>{const o={};for(const[k,[root,sel]] of Object.entries(m)){const R=root?document.querySelector(root):document;if(!R)continue;const L=[...R.querySelectorAll(sel)].filter(e=>e.offsetWidth);if(!L.length)continue;const a=(k==='sites'||k==='event')?L:[L[0]],B=a.map(e=>{if(k==='price'||k==='fee'){const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()}return e.getBoundingClientRect()}),x=Math.min(...B.map(r=>r.left)),y=Math.min(...B.map(r=>r.top)),X=Math.max(...B.map(r=>r.right)),Y=Math.max(...B.map(r=>r.bottom)),p=(k==='tix'||k==='fl'||k==='hotel'||k==='tile'||k==='share')?0:6;o[k]=[x-p,y+scrollY-p,X-x+2*p,Y-y+2*p]}return{r:o,h:document.documentElement.scrollHeight}}"""
    for id in {s['ev'] for s in SC if s['type']=='demo'}:
        pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=3,locale='he-IL',reduced_motion='reduce')
        await pg.route('https://**',lambda r:r.abort());await pg.goto('file://'+os.path.abspath('../index.html'))
        await pg.add_style_tag(content='.stick,.toast{display:none!important}*{transition:none!important;animation:none!important}')
        async def shot(v,m):
            await pg.evaluate('scrollTo(0,0)');await pg.wait_for_timeout(250);r=await pg.evaluate(J,m);n=f'demo-{id}-{v}';await pg.screenshot(path=f'shots/{n}.png',full_page=True);r['img']=n;EV[id].setdefault('demo',{})[v]=r
        k,cat=EV[id]['k'],EV[id]['cat'];t=f'.tile[data-type={k}]'
        await shot('home',{'tile':['',t]});await pg.click(t);await pg.wait_for_timeout(200)
        if await pg.query_selector(f'[data-cat={cat}]'):await pg.click(f'[data-cat={cat}]')
        c=f'.dc[data-pev^="{id}|"]'
        if not await pg.query_selector(c) and await pg.query_selector('[data-more]'):await pg.click('[data-more]')
        if not await pg.query_selector(c):die('האירוע לא מופיע ברשימה באתר: '+id)
        await shot('card',{'event':[c,'h3,h3+.meta,.bdg'],'badges':[c,'.bdg'],'dates':[c,'.ego'],'price':[c,'.pp'],'fee':[c,'.rf'],'tix':[c,'a.ebt'],'fl':[c,'.ebt.fl'],'hotel':[c,'.ht'],'share':[c,'.lkr .shb:not(.ht)']})
        await pg.click(c+' .ebt.fl');await pg.wait_for_timeout(300)
        await shot('flights',{'event':['.evt','h3,.bdg'],'dates':['.evt','.ego'],'pax':['','.pax1'],'sites':['','.pt'],'est':['','.pt'],'hotel':['.evt','.ebt.h'],'weather':['','.v-good,.v']})
        await pg.close()
        for s in SC:
            if s['type']=='demo' and s['ev']==id:
                for n in s.get('show',[])+([s['tap']] if s.get('tap') else []):
                    if n not in EV[id]['demo'][s['view']]['r']:die(f"אין {n} במסך {s['view']}")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();await panels(b);await demos(b)
        js=('const DATA='+json.dumps({'day':{'tl':tl,'dur':dur}})+',DAY='+json.dumps(day,ensure_ascii=False)+',EVD='+json.dumps(EV,ensure_ascii=False)+';')
        if not PACK:open('data.js','w').write(js)
        errs=[];pg=await b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:errs.append(str(e)))
        open(W+'.html','w').write(open('stage.html').read().replace('<script src="data.js"></script>','<script>'+js+'</script>').replace('<head>','<head><base href="file://'+os.getcwd()+'/">',1));await pg.goto('file://'+os.path.abspath(W+'.html'));await pg.evaluate("Promise.all(['900','800','700','600'].flatMap(w=>[document.fonts.load(w+' 20px Rubik','א'),document.fonts.load(w+' 20px Rubik','a')]))")
        await pg.evaluate("async()=>{buildDay(DAY,EVD);load('day');await Promise.all([...document.images].map(i=>i.decode()))}")
        if errs:die(errs)
        if mode=='check':
            from PIL import Image
            ims=[]
            for i,x in enumerate(tl):
                e=tl[i+1][0] if i+1<len(tl) else dur
                for q in((x[0]+(e-x[0])*.45),e-.15):
                    await pg.evaluate('t=>seek(t)',q);await pg.screenshot(path=W+'.png');ims.append(Image.open(W+'.png').convert('RGB').resize((405,720),1))
                # טקסט שיוצא מהמסך או מהכרטיס
                bad=await pg.evaluate("""()=>{const o=[];document.querySelectorAll('.sc').forEach(s=>{if(s.style.display=='none')return;s.querySelectorAll('b,span,div').forEach(e=>{if(e.children.length||!e.textContent.trim())return;const r=document.createRange();r.selectNodeContents(e);const x=r.getBoundingClientRect();if(x.width&&getComputedStyle(e).opacity!=='0'&&(x.left<20||x.right>1060)&&!e.closest('.ph,.cs'))o.push(e.textContent.slice(0,30)+' '+Math.round(x.left)+'-'+Math.round(x.right))})});return[...new Set(o)]}""")
                if bad:print('! יוצא מהמסך בסצנה',i+1,bad)
            n=(len(ims)+1)//2;c=Image.new('RGB',(n*410,1450),'#888');[c.paste(m,(k//2*0+(k%n)*410,k//n*725)) for k,m in enumerate(ims)];c.save((W+'-sheet.jpg' if PACK else 'work/sheet.jpg'),quality=88);print(W+'-sheet.jpg' if PACK else 'work/sheet.jpg')
        else:
            music();N=round(dur*30);ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-i',W+'.wav','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','20','-preset','fast','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart','-shortest',W+'.mp4'],stdin=subprocess.PIPE)
            for i in range(N):
                await pg.evaluate('t=>seek(t)',i/30);ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close()
            if ff.wait():die('ffmpeg')
            await pg.evaluate('t=>seek(t)',min(tl[1][0]-.1,1.6));await pg.screenshot(path=(f"../{PACK}/{day['slug']}.jpg" if PACK else '../daily/cover.jpg'),type='jpeg',quality=85)
            os.replace(W+'.mp4',f"../{PACK}/{day['slug']}.mp4" if PACK else '../daily/video.mp4');publish()
        await b.close()
def music():
    import music as m
    seed=int(hashlib.md5((day['slug'] if PACK else day['date']).encode()).hexdigest(),16);m.make(tl,dur,(int(day['slug'][:2])-1 if PACK and day['slug'][:2].isdigit() else seed)%10,W+'.wav')
def publish():
    lines=[{'start':x[1],'end':round(x[1]+x[2],2),'text':s['say']} for x,s in zip(tl,SC)]
    if PACK:
        base=f"{SITE}/{PACK}/{day['slug']}";json.dump({'title':day['title'],'video':base+'.mp4','cover':base+'.jpg','duration':round(dur,1),'link':'https://'+LURL,'narration':lines,'narration_full':' '.join(s['say'] for s in SC),'caption':CAP,'hashtags':day['hashtags'],'events':ids},open(f"../{PACK}/{day['slug']}.json",'w'),ensure_ascii=False,indent=1);print('✓',day['slug'],f'{dur:.1f}s',os.path.getsize(f"../{PACK}/{day['slug']}.mp4")//1024,'KB');return
    out={'date':day['date'],'title':day['title'],'video':f"{SITE}/daily/video.mp4?d={day['date']}",'cover':f'{SITE}/daily/cover.jpg','duration':round(dur,1),'link':'https://'+LURL,'narration':lines,'narration_full':' '.join(s['say'] for s in SC),'caption':CAP,'hashtags':day['hashtags']}
    json.dump(out,open('../daily/today.json','w'),ensure_ascii=False,indent=1)
    e=html.escape;rows=''.join(f"<tr><td dir=ltr>{l['start']:.1f} – {l['end']:.1f}</td><td>{e(l['text'])}</td></tr>" for l in lines)
    open('../daily/index.html','w').write(f"""<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>הסרטון היומי של Flyvo</title><style>body{{font:17px/1.55 system-ui,sans-serif;max-width:640px;margin:0 auto;padding:20px 16px 60px;color:#0d1b2e}}video{{width:100%;max-width:300px;display:block;border-radius:18px;background:#0d2b4e}}h1{{font-size:28px}}h2{{font-size:20px;margin-top:28px}}td{{padding:6px 0 6px 14px;vertical-align:top;border-top:1px solid #dce4ee}}pre{{white-space:pre-wrap;font:inherit;background:#eef5ff;padding:14px;border-radius:14px}}</style></head><body>
<h1>{e(day['title'])}</h1><p>תאריך: <span id="date">{day['date']}</span> · אורך: {dur:.1f} שניות</p>
<video src="video.mp4?d={day['date']}" poster="cover.jpg?d={day['date']}" controls playsinline></video><p><a href="video.mp4?d={day['date']}" download>הורדת הסרטון</a></p>
<h2>הקישור של הסרטון</h2><p><a href="https://{LURL}">{LURL}</a></p><h2>טקסט לקריינות</h2><table>{rows}</table>
<h2>כיתוב לאינסטגרם</h2><pre>{e(CAP)}

{e(' '.join(day['hashtags']))}</pre></body></html>""")
    log=json.load(open('log.json')) if os.path.exists('log.json') else []
    log=[x for x in log if x['date']!=day['date']]+[{'date':day['date'],'slug':day['slug'],'title':day['title'],'events':ids,'hook':SC[0].get('art'),'types':[s['type'] for s in SC]}]
    json.dump(log[-120:],open('log.json','w'),ensure_ascii=False,indent=0);print('✓ ../daily מוכן:',os.path.getsize('../daily/video.mp4')//1024,'KB')
asyncio.run(main())
