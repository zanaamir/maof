# מעוף — חיפוש טיסות חכם בעברית

כותבים לאן, מתי ועם מי במילים חופשיות, ומעוף פותחת חיפוש מוכן באתרי ההשוואה המובילים: Skyscanner, Google Flights, Kayak, Momondo ו־Expedia.

## מבנה
- `index.html` — האתר המלא, קובץ אחד (נבנה אוטומטית)
- `src/engine.js` — מנוע הבנת העברית, יעדים, אתרי סקי, מלונות וקישורים
- `src/page.html` — העיצוב והממשק
- `build.py` — מאחד את השניים ל־index.html
- `tests/` — מחולל 10,000 שאילתות ובדיקות: `node tests/run.js 101 10000`

## פרסום
GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
