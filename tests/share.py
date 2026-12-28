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
    async def dialog(g,where,url):
        ck(await g.locator('.shx:not([hidden])').count()==1,where+': החלון לא נפתח')
        h=await g.get_attribute('.shx .shx-w','href');t=U.parse_qs(U.urlparse(h).query)['text'][0]
        ck(h.startswith('https://wa.me/?text='),where+' wa');ck(url in t,where+' קישור: '+t[-90:]);ck('undefined' not in t and 'NaN' not in t,where+' ערך חסר')
        await g.click('.shx .shx-b button:nth-of-type(1)');ck(await g.evaluate('navigator.clipboard.readText()')==t,where+' העתקת הודעה')
        await g.click('.shx .shx-b button:nth-of-type(2)');x=await g.evaluate('navigator.clipboard.readText()');ck(x.startswith('https://flyvo.co.il/') and x in t,where+' העתקת קישור '+x)
        ck(await g.evaluate("(()=>{const w=document.querySelector('.shx>div');return w.scrollWidth<=w.clientWidth})()"),where+' גלישה');return t
    g=await new();n=0
    for k in ['sport','music','fest']:
        await g.goto('about:blank');await g.goto(B+'index.html');await g.click(f'[data-type={k}]');await g.wait_for_timeout(150);before=await g.inner_text('#sumt')
        ck(await g.locator('.dc').count()==await g.locator('.dc .shb').count(),k+': חסר כפתור בכרטיס')
        await g.locator('.dc .shb').first.click();await g.wait_for_timeout(150);await dialog(g,k,'https://flyvo.co.il/events/');n+=1
        if OUT and k=='fest':await g.wait_for_timeout(300);await g.screenshot(path=OUT+'/a.png')
        await g.keyboard.press('Escape');ck(await g.locator('.shx:not([hidden])').count()==0,'Escape');ck(await g.locator('.dc').count()>0 and await g.inner_text('#sumt')==before,k+': השיתוף הפעיל בחירה')
        if OUT and k=='fest':await g.screenshot(path=OUT+'/b.png')
    await g.goto('about:blank');await g.goto(B+'index.html#e=AMS-2027-06-24-trance');await g.wait_for_timeout(200);await g.click('[data-pax-done]');await g.wait_for_timeout(200)
    if OUT:await g.screenshot(path=OUT+'/c.png')
    await g.locator('.evt .shb').click();await dialog(g,'תוצאות','luminosity-beach-festival');await g.keyboard.press('Escape');await g.locator('.evt [data-ev]').click();await g.wait_for_timeout(150);await g.locator('#infoBox .shb').click();await dialog(g,'חלון פרטים','luminosity-beach-festival');n+=2
    for l in ['en','fr','es','ru','ar','zh']:
        await g.goto('about:blank');await g.goto(B+'index.html');await g.select_option('#lang',l);await g.click('[data-type=sport]');await g.wait_for_timeout(100);await g.locator('.dc .shb').first.click();t=await dialog(g,l,'https://flyvo.co.il/#e=');ck(not any('\u0590'<=x<='\u05ff' for x in t),l+' עברית בטקסט');n+=1
    await c.clear_cookies();g=await new()
    for u,x in [('events/luminosity-beach-festival/','luminosity'),('events/u2-tour/','u2-tour'),('events/trance/','events/trance/'),('events/','events/'),('events/sport/','events/sport/'),('flights/amsterdam/','events/'),('events/nba/','events/nba/')]:
        await g.goto(B+u);await g.locator('a[data-sh]').first.click();await g.wait_for_timeout(100);await dialog(g,u,x);n+=1
        if OUT and 'lumin' in u:await g.keyboard.press('Escape');await g.screenshot(path=OUT+'/d.png')
        if OUT and u=='events/trance/':await g.keyboard.press('Escape');await g.screenshot(path=OUT+'/e.png')
        im=await g.get_attribute('meta[property="og:image"]','content');ck(os.path.exists(R+im.replace('https://flyvo.co.il','')),'תמונה '+im);ck(os.path.getsize(R+im.replace('https://flyvo.co.il',''))<290000,'תמונה כבדה '+im)
    await b.close();print(f'שיתוף: {n} מקומות נבדקו · {len(bad)} תקלות');[print(' ✗',x) for x in bad[:15]];sys.exit(1 if bad else 0)
asyncio.run(main())
