# חיפוש אומן במסך ההופעות, בדפדפן: python3 tests/find_ui.py [תיקייה לצילומים]
import asyncio,sys,os
from playwright.async_api import async_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '';R='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/index.html';bad=[];n=0
def ck(c,m):
    global n;n+=1
    if not c:bad.append(m)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w in (360,390,1280):
            g=await b.new_page(viewport={'width':w,'height':900},locale='he-IL');g.on('pageerror',lambda e:bad.append(str(e)));await g.route('https://**',lambda r:r.abort())
            async def shot(k):
                if OUT and w==390:await g.screenshot(path=f'{OUT}/{k}.png')
            await g.goto(R);await g.click('[data-type=music]');await g.wait_for_timeout(300);ck(await g.locator('#evL .dc').count()==6,'רשימה רגילה');await shot('f0')
            ck(await g.evaluate('document.documentElement.scrollWidth<=innerWidth'),f'גלישה {w}')
            await g.locator('#evQ').press_sequentially('ברונו מרס',delay=5)
            ck(await g.evaluate("document.activeElement.id")=='evQ','הפוקוס אבד');c=await g.locator('#evR .dc h3').all_inner_texts();ck(len(c)==10 and set(c)=={'ברונו מארס'},'ברונו '+str(c));ck(await g.locator('#evL').is_hidden(),'רשימה ישנה נשארה');await shot('f1')
            await g.select_option('#evMon','2027-08');ck(await g.locator('#evR .dc').count()==3,'סינון חודש '+str(await g.locator('#evR .dc').count()));ck(await g.input_value('#evQ')=='ברונו מרס','הטקסט נעלם');await g.select_option('#evMon','')
            await g.fill('#evQ','קולדפליי');ck(await g.locator('#evR .dc').count()==0 and await g.locator('.mno a').count()==1,'אין תוצאה');await shot('f2')
            await g.fill('#evQ','<img src=x onerror=alert(1)>');ck(await g.locator('#evR img').count()==0,'הזרקת קוד')
            await g.fill('#evQ','טומורולנד');ck(await g.locator('#evR .dc').count()>0,'טומורולנד בפסטיבלים');await shot('f3')
            await g.fill('#evQ','');ck(await g.locator('#evL .dc').count()==6 and await g.locator('#evL').is_visible(),'חזרה לרשימה')
            await g.fill('#evQ','u2 לונדון');await g.click('#evR .ebt.fl');await g.wait_for_timeout(400);ck(await g.locator('.pt').count()==6,'מעבר לטיסות')
            for k in ('sport','fest','run'):
                await g.goto('about:blank');await g.goto(R);await g.click(f'[data-type={k}]');await g.wait_for_timeout(200);ck(await g.locator('#evQ').count()==0 and await g.locator('.evf #evMon').count()==1,k+' השתנה')
            await g.close()
    print(f'חיפוש אומן בדפדפן: {n} בדיקות · {len(bad)} תקלות',*bad[:8],sep='\n')
    sys.exit(1 if bad else 0)
asyncio.run(main())
