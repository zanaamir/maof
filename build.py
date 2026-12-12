# בונה את index.html מתוך src/page.html + src/engine.js
p=open('src/page.html').read();e=open('src/engine.js').read()
open('index.html','w').write(p.replace('/*ENGINE*/',e))
