# בדיקת עמודי התוכן: קישורים פנימיים, כותרות כפולות, נתונים מובנים תקינים, עמוד הבית קריא בלי קוד
import re,os,json,glob,sys,html
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));bad=[];T={};D={};n=0
P=[f for d in('flights','events','trips','when','guides') for f in glob.glob(d+'/**/index.html',recursive=True)]
ids=set(re.findall(r'"([A-Z]{3}-\d{4}-\d\d-\d\d-[a-z0-9]+)":',open('stats/events.json').read()))
sm=set(re.findall(r'<loc>https://flyvo\.co\.il([^<]*)',open('sitemap.xml').read()))
for f in P+['index.html']:
    h=open(f).read();u='/'+f[:-10];t=re.search('<title>(.*?)</title>',h)[1];d=re.search('name="description" content="(.*?)"',h)[1]
    for M,x,k in((T,t,'title'),(D,d,'desc')):
        if x in M:bad.append(f'{k} כפול: {u} {M[x]}')
        M[x]=u
    if len(html.unescape(t))>72:bad.append(f'כותרת ארוכה {u}')
    if u not in sm:bad.append('לא ב־sitemap '+u)
    if h.count('<h1')!=1:bad.append('h1 '+u)
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>',h,re.S):
        try:json.loads(j)
        except Exception as e:bad.append(f'json {u} {e}')
    body=re.sub(r'<script.*?</script>','',h,flags=re.S)
    for a in re.findall(r'href="(/[^"]*)"',body):
        n+=1
        if a.startswith('/#e='):
            if a[4:] not in ids:bad.append(f'אירוע חסר {u} {a}')
        elif a.startswith('/#') or a=='/':pass
        else:
            p=a[1:].split('#')[0]
            if not os.path.exists(p+('index.html' if p.endswith('/') else '')):bad.append(f'קישור שבור {u} {a}')
    if re.search(r'undefined|NaN|\[object',body):bad.append('ערך חסר '+u)
h=re.sub(r'<script.*?</script>','',open('index.html').read(),flags=re.S)
if 'חיפוש אחד' not in h or '<details>' not in h:bad.append('עמוד הבית ריק בלי קוד')
print(f'{len(P)+1} עמודים · {n} קישורים · {len(bad)} תקלות');[print(' ✗',b) for b in bad[:20]];sys.exit(1 if bad else 0)
