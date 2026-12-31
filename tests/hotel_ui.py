# „מלון באזור" בכל מקום שיש בו טיסות: python3 tests/hotel_ui.py [תיקייה לצילומים]
import asyncio,sys,os,urllib.parse as U
from playwright.async_api import async_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '';D=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'));R='file://'+D;bad=[];n=0
def ck(c,m):
    global n;n+=1
    if not c:bad.append(m)
Q=lambda h:{k:v[0] for k,v in U.parse_qs(U.urlparse(h).query).items()}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        async def new(w=390):
            g=await b.new_page(viewport={'width':w,'height':1100},locale='he-IL');g.on('pageerror',lambda e:bad.append(str(e)));await g.route('https://**',lambda r:r.abort());return g
        for w in (360,1280):
          for t,ad in (('beach',None),('ski',None),('bike',None)):
            g=await new(w);await g.goto(R+'/index.html');await g.click(f'[data-type={t}]');await g.wait_for_timeout(150);await g.click('[data-qw^="m:"] >> nth=1')
            for _ in range(3):
                await g.wait_for_timeout(200)
                if await g.locator('[data-pre="2,0"]').count():await g.click('[data-pre="2,0"]')
            c=await g.locator('.dc').count();ck(c>0 and await g.locator('.dc a.hd').count()==c,f'{t} כרטיסי יעד')
            ck(await g.evaluate('document.documentElement.scrollWidth<=innerWidth'),f'{t} גלישה {w}')
            if OUT and w==360:await g.screenshot(path=f'{OUT}/k-{t}.png')
            h=Q(await g.locator('.dc a.hd').first.get_attribute('href'));ck(h['aid']=='flyvo' and h['checkin']<h['checkout'] and h['adults']=='2',t+str(h))
            async with g.expect_popup() as pop:await g.locator('.dc a.hd').first.click()
            await (await pop.value).close();ck(await g.locator('.dc').count()==c,t+' לחיצה על מלון בחרה יעד')
            await g.locator('.dc .pick').first.click();await g.wait_for_timeout(300);ck(await g.locator('.hbar').count()==1,t+' תוצאות');h2=Q(await g.locator('.hbar').get_attribute('href'));ck(h2==h,f'{t} {h} {h2}')
            if OUT and w==360:await g.screenshot(path=f'{OUT}/r-{t}.png')
            await g.close()
        g=await new();await g.goto(R+'/index.html');await g.fill('#q','טיסה לרומא מ-10/5/2027 עד 15/5/2027 זוג עם שני ילדים בני 4 ו-7');await g.press('#q','Enter');await g.wait_for_timeout(400)
        h=Q(await g.locator('.hbar').get_attribute('href'));ck((h['checkin'],h['checkout'],h['adults'],h.get('children'),h.get('childrenAges'),h['address'])==('2027-05-10','2027-05-15','2','2','4,7','Rome, Italy'),str(h))
        if OUT:await g.screenshot(path=f'{OUT}/r-q.png')
        await g.goto('about:blank');await g.goto(R+'/index.html#e=BUD-2027-07-30-f1');await g.wait_for_timeout(300);ck(await g.locator('.hbar').count()==0 and await g.locator('.evt a[data-out=booking]').count()==1,'אירוע: כפתור אחד')
        for f in ('flights/rome','trips/ski','trips/cycling','trips/beach'):
            await g.goto(R+'/'+f+'/index.html');l=await g.locator('a:has-text("מלון באזור")').all();ck(len(l)>0,f)
            for a in l:
                h=Q(await a.get_attribute('href'));ck(h['aid']=='flyvo' and h['checkin']<h['checkout'] and h['address'],f+str(h))
            if OUT:await g.screenshot(path=f'{OUT}/s-{f.replace("/","_")}.png')
    print(f'מלון באזור: {n} בדיקות · {len(bad)} תקלות',*bad[:8],sep='\n');sys.exit(1 if bad else 0)
asyncio.run(main())
