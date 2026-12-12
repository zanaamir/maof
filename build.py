# בונה index.html אחד מתוך src/
p=open('src/page.html').read()
b='\n'.join(open('src/'+f).read() for f in ['data.js','engine.js','i18n.js'])
open('index.html','w').write(p.replace('/*BUNDLE*/',b))
print('index.html built')
