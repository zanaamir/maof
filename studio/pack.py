#!/usr/bin/env python3
"""עמוד אחד עם כל סרטוני החבילה: videos/index.html (לאנשים) ו־videos/videos.json (לכלים אוטומטיים כמו Muse)"""
import json,glob,os,html
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));e=html.escape
V=[json.load(open(f)) for f in sorted(glob.glob('videos/[0-9]*.json'))]
json.dump({'site':'https://flyvo.co.il','language':'he','note':'Videos have background music only, no voice. Add a Hebrew voice-over using narration (start/end seconds).','videos':[{'n':i+1,**v} for i,v in enumerate(V)]},open('videos/videos.json','w'),ensure_ascii=False,indent=1)
def card(i,v):
    rows=''.join(f"<tr><td dir=ltr>{l['start']:.1f} – {l['end']:.1f}</td><td>{e(l['text'])}</td></tr>" for l in v['narration']);f=os.path.basename(v['video']);c=os.path.basename(v['cover'])
    return f"""<section id="v{i}"><h2>{i}. {e(v['title'])}</h2><div class="g"><div><video src="{f}" poster="{c}" controls playsinline preload="none"></video><a class="d" href="{f}" download>הורדת הסרטון</a><p class="s">{v['duration']} שניות · 1080×1920</p></div><div><h3>טקסט לקריינות</h3><table>{rows}</table><h3>כיתוב לאינסטגרם</h3><pre>{e(v['caption'])}

{e(' '.join(v['hashtags']))}</pre></div></div></section>"""
open('videos/index.html','w').write(f"""<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>{len(V)} סרטוני אירועים של Flyvo</title><style>body{{font:17px/1.5 system-ui,sans-serif;max-width:900px;margin:0 auto;padding:20px 16px 60px;color:#0d1b2e}}h1{{font-size:30px;margin:0 0 4px}}h2{{font-size:23px;margin:0 0 12px}}h3{{font-size:17px;margin:14px 0 4px}}section{{border-top:2px solid #dce4ee;padding:22px 0}}.g{{display:grid;gap:18px}}@media(min-width:700px){{.g{{grid-template-columns:270px 1fr}}}}video{{width:100%;max-width:270px;aspect-ratio:9/16;display:block;border-radius:18px;background:#0d2b4e}}.d{{display:inline-block;margin-top:10px;background:#0b6bde;color:#fff;font-weight:700;text-decoration:none;border-radius:99px;padding:11px 22px}}.s{{color:#5a6779;margin:6px 0}}td{{padding:5px 0 5px 14px;vertical-align:top;border-top:1px solid #e6ecf3}}td:first-child{{white-space:nowrap;color:#5a6779}}pre{{white-space:pre-wrap;font:inherit;background:#eef5ff;padding:14px;border-radius:14px;margin:0}}</style></head><body>
<h1>{len(V)} סרטוני אירועים של Flyvo</h1><p>מוזיקה בלבד, בלי קריינות. ליד כל סרטון: הטקסט לקריינית עם זמנים, וכיתוב מוכן. לכלים אוטומטיים: <a href="videos.json">videos.json</a></p>
{''.join(card(i+1,v) for i,v in enumerate(V))}</body></html>""");print('עמוד מוכן:',len(V),'סרטונים')
