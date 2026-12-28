# בונה index.html אחד מתוך src/, כולל מדיניות אבטחה (CSP) עם חתימה לכל סקריפט
import re,hashlib,base64,sys
sys.path.insert(0,'src');sys.dont_write_bytecode=True
import legal
# כתובת המונה (Cloudflare Worker, תיקיית stats/). ריק = לא נספר דבר
STATS='https://flyvo-count.flyvo-app.workers.dev'
# קוד אימות של Google Search Console (ציבורי)
GSC=''
assert re.fullmatch(r'(https://[a-z0-9.-]+)?',STATS)
p=open('src/page.html').read()
b='\n'.join(open('src/'+f).read() for f in ['data.js','events.js','runs.js','prices.js','engine.js','i18n.js','share.js'])+'\n'+open('assets/share.js').read()
p=p.replace('<!--GSC-->',f'<meta name="google-site-verification" content="{GSC}">' if GSC else '').replace('/*BUNDLE*/',b).replace('/*STATS*/',STATS)
assert not re.search(r'<[a-z][^>]* on[a-z]+="',re.sub(r'<script.*?</script>','',p,flags=re.S)),'inline event handler: blocked by CSP'
h=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'" for s in re.findall(r'<script>(.*?)</script>',p,flags=re.S))
maps=bool(re.search(r"const GKEY='[^']+'",p))   # מפות גוגל נפתחות רק אם הוגדר מפתח
g=' https://maps.googleapis.com' if maps else ''
csp=["default-src 'none'","script-src "+h+g,"style-src 'unsafe-inline'","font-src 'self'","img-src 'self' data:"+(' https://maps.gstatic.com' if maps else ''),"connect-src "+('https://maps.googleapis.com https://places.googleapis.com' if maps else (STATS or "'none'")),"base-uri 'none'","form-action 'none'","upgrade-insecure-requests"]
p=p.replace('<!--CSP-->','<meta http-equiv="Content-Security-Policy" content="'+'; '.join(csp)+'">')
# הטקסט העברי נכתב כבר בקובץ עצמו, כדי שגוגל ומנועים אחרים יקראו אותו בלי להריץ קוד
import subprocess,json,html
I=json.loads(subprocess.run(['node','-e',"const I=require('./src/i18n.js').I18N,o={};for(const k in I)if(Array.isArray(I[k]))o[k]=I[k][0];console.log(JSON.stringify(o))"],capture_output=True,text=True,check=True).stdout)
e=lambda k:html.escape(I[k],quote=False)
def fill(tag,id,x):
    global p
    n=re.sub(r'(<%s[^>]*id="%s"[^>]*>)(</%s>)'%(tag,id,tag),lambda m:m[1]+x+m[2],p,count=1);assert n!=p,id;p=n
for tag,id,k in [('div','eye','eye'),('h1','h1','h1'),('p','sub','sub'),('h2','howT','howT'),('h2','faqT','faq'),('button','goBtn','go'),('b','orpick','orpick'),('span','foot','footer')]:fill(tag,id,e(k))
fill('div','hw','<div class="hw3">'+''.join(f'<div><i>{i}</i><b>{e("how%d"%i)}</b><p>{e("how%dt"%i)}</p></div>' for i in(1,2,3))+'</div>')
p=p.replace('<input id="q" maxlength','<input id="q" placeholder="'+e('ph')+'" maxlength',1).replace('aria-label="search"','aria-label="'+e('ph')+'"',1)
fill('div','faqs',''.join(f'<details><summary>{e("q%d"%i)}</summary><p>{e("a%d"%i)}</p></details>' for i in(1,2,3,4)))
open('index.html','w',newline='\n').write(p)
print('index.html built, CSP on, maps',maps)
for l,f in (('he','legal.html'),('en','legal-en.html')):open(f,'w',newline='\n').write(legal.page(l))
