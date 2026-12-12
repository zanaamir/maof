# מפרסם תמונה לאינסטגרם דרך Instagram API (Content Publishing): יצירת מכל ואז פרסום
import json,os,sys,time,urllib.request,urllib.parse
API=os.environ.get('IG_API','https://graph.instagram.com/v21.0')
UID=os.environ['IG_USER_ID'];TOKEN=os.environ['IG_TOKEN']
img_url,cap_file=sys.argv[1],sys.argv[2]
caption=json.load(open(cap_file))['caption']
def post(path,data):
  req=urllib.request.Request(f"{API}/{path}",data=urllib.parse.urlencode(data).encode(),method='POST')
  return json.load(urllib.request.urlopen(req,timeout=60))
def get(path,params):
  return json.load(urllib.request.urlopen(f"{API}/{path}?"+urllib.parse.urlencode(params),timeout=60))
if os.environ.get('DRY_RUN')=='1':
  print('DRY RUN — would publish',img_url);print(caption);sys.exit(0)
c=post(f"{UID}/media",{'image_url':img_url,'caption':caption,'access_token':TOKEN})
cid=c['id'];print('container',cid)
for i in range(30):
  st=get(cid,{'fields':'status_code','access_token':TOKEN}).get('status_code')
  print('status',st)
  if st=='FINISHED':break
  if st=='ERROR':sys.exit('container error')
  time.sleep(10)
r=post(f"{UID}/media_publish",{'creation_id':cid,'access_token':TOKEN})
print('published',r)
