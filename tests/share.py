# בדיקת שיתוף בדפדפן אמיתי: באתר ובעמודי האירועים, בכל השפות
import asyncio,http.server,threading,functools,os,sys,urllib.parse as U
from playwright.async_api import async_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));H=type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None})
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=S.serve_forever,daemon=True).start();B=f'http://127.0.0.1:{S.server_port}/'
bad=[];OUT=os.environ.get('SHOTS')
def ck(c,m):
    if not c:bad.append(m)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},locale='he-IL',permissions=['clipboard-read','clipboard-write'],device_scale_factor=2)
    async def new():
        g=await c.new_page();g.on('pageerror',lambda e:bad.append('js '+str(e)));g.on('console',lambda m:bad.append(m.text[:140]) if m.type=='error' and 'flyvo-count' not in m.text and 'Failed to load' not in m.text else None);await g.route('https://**',lambda r:r.abort());return g
    heb='הקישור הועתק'
    async def tap(g,loc,where,has,msg=heb):
        await g.evaluate("navigator.clipboard.writeText('x')");await loc.click();await g.wait_for_timeout(120)
        u=await g.evaluate('navigator.clipboard.readText()');ck(has in u and u.startswith('https://flyvo.co.il/'),where+' קישור '+u)
        ck(await g.locator('#shToast:visible').count()==1 and msg in await g.inner_text('#shToast'),where+' הודעה');return u
    g=await new();n=0;links=set()
    for k in ['sport','music','run','fest']:
        await g.goto('about:blank');await g.goto(B+'index.html');await g.click(f'[data-type={k}]');await g.wait_for_timeout(150);before=await g.inner_text('#sumt')
        ck(await g.locator('.dc').count()==await g.locator('.dc .shb').count(),k+': חסר כפתור בכרטיס')
        await tap(g,g.locator('.dc .shb').first,k,'/events/');n+=1
        if OUT and k=='fest':await g.screenshot(path=OUT+'/a.png')
        ck(await g.locator('.dc').count()>0 and await g.inner_text('#sumt')==before,k+': השיתוף הפעיל בחירה')
    await g.wait_for_timeout(2400);ck(await g.locator('#shToast:visible').count()==0,'ההודעה לא נעלמה')
    await g.goto('about:blank');await g.goto(B+'index.html#e=AMS-2027-06-24-trance');await g.wait_for_timeout(200);await g.click('[data-pax-done]');await g.wait_for_timeout(200)
    w='/events/trance/#AMS-2027-06-24-trance';await tap(g,g.locator('.evt .shb'),'תוצאות',w);await g.locator('.evt [data-ev]').click();await g.wait_for_timeout(150);await tap(g,g.locator('#infoBox .shb'),'חלון פרטים',w);n+=2
    if OUT:await g.screenshot(path=OUT+'/b.png')
    for l,m in {'en':'Link copied','fr':'Lien','es':'Enlace','ru':'Ссылка','ar':'الرابط','zh':'链接'}.items():
        await g.goto('about:blank');await g.goto(B+'index.html');await g.select_option('#lang',l);await g.click('[data-type=sport]');await g.wait_for_timeout(100);u=await tap(g,g.locator('.dc .shb').first,l,'/#c=',m)
        await g.goto('about:blank');await g.goto(B+'index.html'+u.split('.co.il/')[1]);await g.wait_for_timeout(200);ck(await g.locator('.dc').count()>0,l+' הקישור לא פותח רשימה');n+=1
    g=await new()
    for u,x in [('events/luminosity-beach-festival/',w),('events/u2-tour/','/events/concerts/#'),('events/trance/','/events/trance/'),('events/','/events/'),('events/sport/','/events/sport/'),('flights/amsterdam/','/events/'),('events/nba/','/events/nba/'),('events/festivals/','/events/festivals/'),('events/concerts/','/events/concerts/')]:
        await g.goto(B+u);await tap(g,g.locator('[data-sh]').first,u,x);n+=1
        im=await g.get_attribute('meta[property="og:image"]','content');f=R+im.replace('https://flyvo.co.il','');ck(os.path.exists(f) and os.path.getsize(f)<290000,'תמונה '+im)
    # כל אירוע: הקישור שלו מגיע לעמוד שבו הוא באמת מופיע
    import subprocess,json
    for u in json.loads(subprocess.run(['node','-e',"const M=require('./src/engine.js'),S=require('./src/share.js'),t=M.iso(M.today());console.log(JSON.stringify(M.EVENTS.filter(e=>(e.end||e.days[e.days.length-1])>=t).map(e=>S.link(e,'he'))))"],cwd=R,capture_output=True,text=True,check=True).stdout):
        a,h=u.replace('https://flyvo.co.il','').split('#');links.add(u);ck(f'id="{h}"' in open(R+a+'index.html').read(),'לא נמצא בעמוד: '+u)
    if OUT:await g.goto(B+w[1:]);await g.wait_for_timeout(300);await g.screenshot(path=OUT+'/c.png')
    await b.close();print(f'שיתוף: {n} מקומות ו־{len(links)} קישורי אירועים נבדקו · {len(bad)} תקלות');[print(' ✗',x) for x in bad[:15]];sys.exit(1 if bad else 0)
asyncio.run(main())
