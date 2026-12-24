# בונה index.html אחד מתוך src/, כולל מדיניות אבטחה (CSP) עם חתימה לכל סקריפט
import re,hashlib,base64
p=open('src/page.html').read()
b='\n'.join(open('src/'+f).read() for f in ['data.js','events.js','engine.js','i18n.js'])
p=p.replace('/*BUNDLE*/',b)
assert not re.search(r'<[a-z][^>]* on[a-z]+="',re.sub(r'<script.*?</script>','',p,flags=re.S)),'inline event handler: blocked by CSP'
h=' '.join("'sha256-"+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode()+"'" for s in re.findall(r'<script>(.*?)</script>',p,flags=re.S))
maps=bool(re.search(r"const GKEY='[^']+'",p))   # מפות גוגל נפתחות רק אם הוגדר מפתח
g=' https://maps.googleapis.com' if maps else ''
csp=["default-src 'none'","script-src "+h+g,"style-src 'unsafe-inline' https://fonts.googleapis.com","font-src https://fonts.gstatic.com","img-src 'self' data:"+(' https://maps.gstatic.com' if maps else ''),"connect-src "+('https://maps.googleapis.com https://places.googleapis.com' if maps else "'none'"),"base-uri 'none'","form-action 'none'","upgrade-insecure-requests"]
p=p.replace('<!--CSP-->','<meta http-equiv="Content-Security-Policy" content="'+'; '.join(csp)+'">')
open('index.html','w',newline='\n').write(p)
print('index.html built, CSP on, maps',maps)
