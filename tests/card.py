# כרטיס האירוע: כרטיסים, טיסות ומלון, בלי שאלת "מי טס", בכל השפות
import asyncio,os,sys,urllib.parse as U
from playwright.async_api import async_playwright
R='file://'+os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';bad=[];OUT=os.environ.get('SHOTS')
def ck(c,m):
    if not c:bad.append(m)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,locale='he-IL');g=await c.new_page();g.on('pageerror',lambda e:bad.append('js '+str(e)));await c.route('https://**',lambda r:r.abort());n=0
    async def op(u):await g.goto('about:blank');await g.goto(R+u);await g.wait_for_timeout(250)
    for ev in ['AMS-2027-06-24-trance','MIA-2027-01-19-nba','LCA-2027-04-03-half','MIL-2027-07-05-u2']:
        await op('index.html#e='+ev);n+=1
        ck(await g.locator('.pt').count()==6,ev+': אין מיד 6 אתרי טיסות');ck('1 ' in await g.inner_text('#sumt'),ev+': לא נוסע אחד')
        ck(await g.locator('.evt .ebt').count()==2,ev+': חסרים כפתורים');h=await g.locator('.evt a[data-out=booking]').get_attribute('href');q=U.parse_qs(U.urlparse(h).query)
        ck(q['aid']==['flyvo'] and ',' in q['address'][0]+(',' if q['address'][0] in('Singapore','Hong Kong') else '') and q['adults']==['1'] and q['checkin'][0]<q['checkout'][0],ev+' מלון '+h)
        await g.click('.pax1 [data-d="1"]');ck('2 ' in await g.inner_text('#sumt') and 'adults=2' in await g.locator('.evt a[data-out=booking]').get_attribute('href'),ev+': שינוי נוסעים')
        if OUT and n==1:await op('index.html#e='+ev);await g.screenshot(path=OUT+'/1.png')
    for k in ['sport','music','run','fest']:
        await op('index.html');await g.click(f'[data-type={k}]');await g.wait_for_timeout(200);d=await g.locator('.dc').count();ck(d and await g.locator('.dc .ebt').count()==2*d and await g.locator('.dc a[data-out=booking]').count()==d,k+': כפתורים בכרטיס');n+=1
        s=await g.inner_text('#sumt')
        async with c.expect_page() as pp:await g.locator('.dc a[data-out=tickets]').first.click()
        await (await pp.value).close();ck(await g.inner_text('#sumt')==s and await g.locator('.dc').count()==d,k+': לחיצה על כרטיסים פתחה גם טיסות')
        if OUT and k=='fest':await g.locator('.dc').first.scroll_into_view_if_needed();await g.screenshot(path=OUT+'/2.png')
        await g.locator('.dc .ebt.fl').first.click();await g.wait_for_timeout(150);ck(await g.locator('.pt').count()==6,k+': טיסות לא נפתחו מיד')
    for l in ['en','fr','es','ru','ar','zh']:
        await op('index.html');await g.select_option('#lang',l);await g.click('[data-type=fest]');await g.wait_for_timeout(150);ck(await g.evaluate('document.documentElement.scrollWidth')<=390,l+' גלישה');await g.locator('.dc .ebt.fl').first.click();await g.wait_for_timeout(100);x=await g.inner_text('#planIn');ck(not any('\u05d0'<=c<='\u05ea' for c in x),l+' עברית');n+=1
        if OUT and l=='ru':await g.screenshot(path=OUT+'/5.png')
    await op('index.html')
    for i,u in enumerate(['events/trance/index.html','events/luminosity-beach-festival/index.html','events/u2-tour/index.html','events/running/index.html']):
        await op(u);n+=1;ck(await g.locator('.ebt.fl').count()==await g.locator('.ebt:not(.fl)').count()>0,u+': כפתורים');ck(await g.evaluate('document.documentElement.scrollWidth')<=390,u+' גלישה')
        if OUT and i<2:await g.screenshot(path=OUT+f'/{3+i}.png')
    await b.close();print(f'כרטיס אירוע: {n} בדיקות · {len(bad)} תקלות');[print(' ✗',x) for x in bad[:15]];sys.exit(bool(bad))
asyncio.run(main())
