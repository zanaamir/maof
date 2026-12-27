# Flyvo — smart flight search in 7 languages

עברית · English · Français · Español · Русский · العربية · 中文

כותבים טיול במילים חופשיות, או בוחרים סגנון חופשה. Flyvo מבינה יעד, תאריכים ונוסעים, ומציגה:
- המלצה כנה האם זו עונה טובה, עם טמפרטורות ממוצעות אמיתיות
- טווח מחיר משוער בדולרים
- אתרי סקי, אזורי רכיבת אופניים ומלונות מומלצים
- חיפוש מוכן ב־Skyscanner, Google Flights, Kayak, Momondo ו־Expedia

## מבנה
| קובץ | מה יש בו |
|---|---|
| `index.html` | האתר המלא, קובץ אחד (נבנה עם `python3 build.py`) |
| `src/engine.js` | הבנת שפה, יעדים, מחירים משוערים, המלצות עונה, קישורים |
| `src/data.js` | שמות ערים ב־7 שפות, קואורדינטות, ממוצעי אקלים |
| `src/i18n.js` | כל טקסטי הממשק ב־7 שפות |
| `src/page.html` | העיצוב והממשק |
| `brand/` | הלוגו (רגיל, כהה, favicon) |
| `marketing/` | סוכן האינסטגרם |
| `tests/` | 10,000 שאילתות לכל סבב: `node tests/run.js 101 10000` |

## פרסום באתר
Settings → Pages → Deploy from a branch → `main` / root.

## דירוג כוכבים מגוגל (לא חובה)
1. ב־Google Cloud Console: מפעילים **Maps JavaScript API** ו־**Places API (New)**.
2. יוצרים API key ומגבילים אותו ל־HTTP referrer של הדומיין שלכם.
3. ב־`src/page.html` מכניסים את המפתח ל־`const GKEY=''`, ומריצים `python3 build.py`.
הכוכבים נטענים חי מגוגל ולא נשמרים (כך דורשים התנאים של גוגל). יש עלות לפי שימוש, עם קרדיט חודשי.

## סוכן האינסטגרם (פוסט יומי אוטומטי)
כל בוקר ב־08:17 הסוכן בוחר יעד שנמצא בעונה, יוצר תמונה ממותגת וכיתוב, ומפרסם.
1. הופכים את חשבון האינסטגרם ל־**Professional** (Business או Creator).
2. ב־developers.facebook.com: יוצרים App, מוסיפים את המוצר **Instagram** → "API setup with Instagram login", מחברים את החשבון ומפיקים **Access token** עם ההרשאות `instagram_business_basic` ו־`instagram_business_content_publish`. מעתיקים גם את ה־**Instagram user ID**.
3. בריפו: Settings → Secrets and variables → Actions:
   - Secrets: `IG_USER_ID`, `IG_TOKEN`
   - Variables (רשות): `DRY_RUN=1` לבדיקה בלי פרסום, `SITE_URL` לדומיין שלכם, `ORIGIN` (ברירת מחדל TLV)
4. Actions → "Instagram daily campaign" → Run workflow לבדיקה ראשונה.
הטוקן תקף כ־60 יום. צריך לחדש אותו ולעדכן את ה־Secret.

## הכנסות: תוכניות שותפים
Travelpayouts, Skyscanner (דרך Impact), Expedia Group Travel Creator Program, Booking.com (דרך CJ). אחרי האישור מכניסים את מזהי השותף לקישורים ב־`src/engine.js`.

## אבטחה
- `build.py` מוסיף ל-index.html מדיניות CSP עם חתימה לכל סקריפט. עורכים רק את `src/` ואז מריצים `python3 build.py`; עריכה ידנית של סקריפט ב-index.html תגרום לדפדפן לחסום אותו.
- פרסום אוטומטי לאינסטגרם כבוי עד שמגדירים את משתנה המאגר `INSTAGRAM_ON=1` (Settings → Secrets and variables → Actions → Variables).
- סודות נשמרים רק ב-GitHub Secrets, לעולם לא בקוד.

## עדכון יומי
משימה מתוזמנת מעדכנת אירועים ומחירים ומכינה סרטון לעמוד `/daily/`. ההוראות המלאות: `studio/DAILY.md`.
