window.SE_APP.registerTopic({
  id: 't10-testing-selenium',
  order: 10,
  icon: '🧪',
  title: 'בדיקות תוכנה (Testing) ואוטומציה עם Selenium & XPath',
  subtitle: '4 רמות בדיקה, Big Bang vs Incremental, תהליך ISTQB, 4 סוגי בדיקות, Static vs Dynamic, בדיקה עצמאית, Smoke vs Sanity, Selenium WebDriver, XPath 1-based vs select_by_index 0-based',
  lectureRef: 'הרצאה 11 + הרצאה 12 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (2–4 שאלות בכל מבחן!)',
  whyCritical: 'בכל בחינה יש שאלות תיאורטיות על בדיקות תוכנה (רמות בדיקה, Integration, Smoke, בדיקה עצמאית, Black Box) ושאלת קוד אמיתית של HTML + Selenium/XPath (שבה מלכודת האינדקס 1 מול 0 או בחירת @id מול @name מכריעה!).',
  concepts: [
    {
      id: 'c10-testing-levels',
      title: '4 רמות הבדיקה (Unit, Integration, System, Acceptance) ואסטרטגיות אינטגרציה',
      titleEn: 'Software Testing Levels & Integration Strategies',
      priority: 'critical',
      examTags: ['תשפ"ג', 'תשפ"ה'],
      summary: 'היררכיית 4 הרמות, מי מבצע כל רמה, אסטרטגיות אינטגרציה (בשלבים מול המפץ הגדול) וגישת Black Box.',
      explanation: `
        <p><strong>בדיקות תוכנה</strong> מוודאות 3 קריטריונים: <strong>נכונות (Verification)</strong>, <strong>שלמות (Validation)</strong> ו<strong>איכות (Defect free)</strong>. ככל שמגלים באג מוקדם יותר — עלות התיקון נמוכה משמעותית!</p>
        <table class="data-table">
          <thead><tr><th>רמת בדיקה</th><th>מטרה ומה בודקים</th><th>מי מבצע וגישה</th><th>כלים ודגשים</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Unit Testing</strong></td><td>בדיקת יחידה בודדת (Class ב-Java / פונקציה ב-JS) בבידוד עם <strong>Mocks / Stubs</strong>.</td><td>מפתחים (בעיקר <strong>White Box / Structural</strong>)</td><td>JUnit, Pytest, Jest. מצבים פשוטים, מצבי קצה, <strong>Oracle + מחולל רנדומלי</strong> (כמו מיון), ו-<strong>Side Effects</strong> בין מתודות אובייקט.</td></tr>
            <tr><td><strong>2. Integration Testing 🔥</strong></td><td>בדיקת <strong>האינטראקציה, ממשקים וזרימת נתונים בין מודולים שונים</strong> (Component או System integration).</td><td>Developer / QA Automation</td><td>Postman, Testcontainers. <strong>2 אסטרטגיות (תשפ"ג q14):</strong> <strong>בדיקות בשלבים (Incremental)</strong> [קל לבודד תקלות] מול <strong>המפץ הגדול (Big Bang)</strong> [מסוכן, קשה לאתר גורם].</td></tr>
            <tr><td><strong>3. System Testing 🔥</strong></td><td>בדיקת המערכת השלמה כמקשה אחת מול דרישות (פונקציונלי + לא-פונקציונלי). תסריטים קלאסיים + <strong>Monkey Test</strong>.</td><td>צוות QA — גישת <strong>Black Box</strong>!</td><td><strong>Selenium</strong>, Playwright (בסביבת Staging).</td></tr>
            <tr><td><strong>4. Acceptance Testing (UAT) 🔥</strong></td><td>מתבצעת <strong>מיד לפני הפריסה (Deployment)</strong> — האם המערכת פותרת את הבעיה העסקית ומוכנה לשחרור?</td><td>משתמשי קצה, לקוחות, PO</td><td><strong>Alpha:</strong> צוות פנימי בסביבת בדיקות. <strong>Beta:</strong> לקוחות אמיתיים בסביבת אמת.</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ה שאלה 16: "באיזה שלב נבחנת האינטראקציה בין מודולים שונים?" → <strong>Integration Test</strong>.',
        'תשפ"ג שאלה 8: "איזה סוג בדיקה מתבצע מיד לפני הפריסה (Deployment)?" → <strong>Acceptance Testing</strong>.',
        'תשפ"ג שאלה 14: "בדיקות בשלבים או המפץ הגדול הן אסטרטגיות של:" → <strong>Integration tests</strong>.',
        'תשפ"ג שאלה 16: "באיזו בדיקה אפשר להשתמש בטכניקת Black Box?" (לפי ההדגשה הישירה במצגת 11) → <strong>System tests</strong>!',
      ],
      traps: [
        '🔥 ב-JUnit עבור <code>double</code>, פונקציית <code>assertEquals(expected, actual, delta)</code> דורשת <strong>3 ארגומנטים</strong> (השלישי הוא דיוק/טולרנס)!',
        '🔥 <strong>Interoperability Testing</strong> (בדיקת התממשקויות) מקבילה לרמת <strong>Integration Test</strong>.',
      ],
    },
    {
      id: 'c10-testing-types-istqb',
      title: 'תהליך ISTQB, 4 סוגי בדיקות, Static vs Dynamic, בדיקה עצמאית ו-Smoke vs Sanity',
      titleEn: 'ISTQB Process, Independent, Smoke, Sanity & Regression',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ד'],
      summary: 'הבחנה חדה בין בדיקת עשן לשפיות, בין Re-testing ל-Regression, בין Static ל-Dynamic, והגדרת בדיקה עצמאית.',
      explanation: `
        <p><strong>5 שלבי תהליך הבדיקות הקלאסי (ISTQB):</strong> (1) <strong>Planning &amp; Control</strong> (מסמך <strong>STP</strong> לפי IEEE + Entry/Exit criteria), (2) <strong>Analysis &amp; Design</strong> (תבנית Test Case: <code>ID, Precondition, Input, Steps, Expected, Actual</code>; ב-Azure DevOps: <code>Tests</code> / <code>Tested By</code>), (3) <strong>Implementation &amp; Execution</strong> (Test Suites, הרצה אחרי Smoke; 4 סטטוסים: עבר / נכשל / לא הושלם / לא רץ), (4) <strong>Exit Criteria &amp; Reporting</strong> (דו"ח סיכום <strong>STR</strong>), (5) <strong>Closure</strong> (שמירת <code>testware</code> והפקת לקחים).</p>
        <p><strong>4 סוגי בדיקות (ניתנים לביצוע בכל 4 הרמות!):</strong> (1) <strong>Functional</strong> (מה), (2) <strong>Non-Functional</strong> (איך: Load [עומס משתמשים], Stress [מציאת נקודת קריסה], Volume [DB מלא 80%+], Usability, Portability, Maintainability, Reliability [עבודה רצופה], Recoverability [שחזור מאסון], Security, Documentation, Interoperability), (3) <strong>Structural / White-Box</strong> (מבנה קוד, Code Coverage), (4) <strong>Change-Related</strong>: <strong>Confirmation / Re-testing</strong> (וידוא שהבאג שתוקן נפתר) מול <strong>Regression Testing</strong> (וידוא שלא הרסנו קוד שעבד קודם!).</p>
        <table class="data-table">
          <thead><tr><th>השוואה</th><th>מושג א׳</th><th>מושג ב׳</th></tr></thead>
          <tbody>
            <tr><td><strong>Smoke מול Sanity 🔥</strong></td><td><strong>בדיקת עשן (Smoke — תשפ"ב q4):</strong> אחרי כתיבת/בניית כל המערכת, לבדוק ש<strong>הפונקציונליות הקריטית</strong> עובדת ("יציבות" / "בריאות כללית" מקצה לקצה).</td><td><strong>בדיקת שפיות (Sanity):</strong> בודקת ש<strong>פיצ'ר חדש או באג שתוקן</strong> עובד ("רציונליות" / "בריאות מיוחדת" למרכיב ספציפי).</td></tr>
            <tr><td><strong>Static מול Dynamic</strong></td><td><strong>סטטית:</strong> <strong>ללא</strong> הרצת קוד; מטרה: <strong>מניעת</strong> פגמים (קריאת קוד ותיעוד).</td><td><strong>דינמית:</strong> <strong>ע"י</strong> הרצת קוד; מטרה: <strong>מציאת ותיקון</strong> פגמים.</td></tr>
            <tr><td><strong>פיתוח מול עצמאית 🔥</strong></td><td><strong>בדיקת פיתוח:</strong> ע"י המפתחים עצמם (חשש ל-<strong>Author Bias / הטיית סופר</strong>).</td><td><strong>בדיקה עצמאית (תשפ"ד q19):</strong> ע"י <strong>גורם כלשהו שלא פיתח את המערכת</strong> (<em>לא מחליפה QA, אלא משבחת!</em>).</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ב שאלה 4: "מהן בדיקות עשן?" → <strong>בדיקות שמבצעים אחרי כתיבת כל המערכת כדי לוודא שהפונקציונליות הקריטית של המערכת עובדת</strong> (ולא רגרסיה — שהיא רק אחרי שינוי לוודא שלא פגענו בקוד קודם!).',
        'תשפ"ד שאלה 19: "מהי בדיקה עצמאית?" → <strong>בדיקה שמבצע גורם כלשהו שלא פיתח את המערכת</strong> (לא ראש הצוות שפיתח ולא המתכנת עצמו).',
      ],
      traps: [
        '🔥 <strong>Smoke ≠ Regression!</strong> עשן = בדיקה ראשונית שהפונקציונליות הקריטית עובדת; רגרסיה = בדיקה אחרי שינוי שלא שברנו מה שעבד קודם.',
        '🔥 <strong>בדיקה עצמאית ≠ רק הארגון המזמין</strong> (זו הגדרה צרה מדי) — אלא <em>כל גורם שלא פיתח את המערכת</em> (4 רמות: בודק צמוד, צוות פנימי בארגון, ארגון אחר, מיקור חוץ).',
        '🔥 <strong>Volume Testing</strong> = זמני תגובה כשה-<strong>DB מלא (80%+)</strong>; <strong>Stress Testing</strong> = דחיפה עד <strong>גבולות הקריסה</strong>.',
      ],
    },
    {
      id: 'c10-selenium-xpath',
      title: 'בדיקות Web עם Selenium WebDriver ו-XPath (מלכודות קוד אמיתיות!)',
      titleEn: 'Selenium WebDriver & XPath',
      priority: 'critical',
      examTags: ['תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'פתיחת דפדפן, find_element, Relative מול Absolute XPath, ספירה מ-1 ב-XPath מול ספירה מ-0 ב-Select, ו-send_keys.',
      explanation: `
        <p><strong>Selenium WebDriver</strong> (תקן W3C מ-2016) הוא <code>interface</code> שכל דפדפן מממש (ChromeDriver, FirefoxDriver) → כותבים קוד בדיקה פעם אחת (Python / Java / C#) ומריצים על כל דפדפן (בדיקות פונקציונליות ברמת <strong>System Testing</strong>).</p>
        <p><strong>כללי קוד חובה למבחן:</strong></p>
        <ul>
          <li><strong>פתיחה וטעינה:</strong> <code>wd = webdriver.Chrome()</code> (שימו לב ל-<code>C</code> גדולה!). ב-<code>wd.get("https://...")</code> <strong>חובה</strong> <code>http://</code> או <code>https://</code> (לקובץ מקומי מכפילים סלשים).</li>
          <li><strong><code>find_element</code> מול <code>find_elements</code>:</strong> חובה לייבא <code>from selenium.webdriver.common.by import By</code>. ב-<code>find_element</code>: (1) אם לא נמצא → <strong><code>NoSuchElementException</code></strong>; (2) אם יש כמה התאמות → <strong>מוחזר האלמנט הראשון בדף!</strong> (תשפ"ד שאלה 18!).</li>
          <li><strong><code>send_keys("1984")</code>:</strong> <strong>מוסיף/משרשר</strong> את הטקסט לאלמנט (<em>לא</em> דורס — לניקוי צריך <code>clear()</code>; ובוודאי <em>לא</em> מחפש אלמנט עם value="1984"!).</li>
          <li><strong><code>.text</code>:</strong> מחזיר את הטקסט כ-<strong>string</strong> (ללא סוגריים! לדוגמה <code>assert tip_res == "7.50"</code>).</li>
          <li><strong>XPath — Relative (<code>//</code>) מול Absolute (<code>/</code>):</strong>
            <ul>
              <li><strong>Absolute (<code>/html/body/form/input[3]</code>):</strong> מהיר יותר, אך <strong>שביר מאוד</strong> לכל שינוי ב-HTML. <em>מלכודת מתשפ"ה q18:</em> <code>&lt;body&gt;</code> נמצא <strong>לצד</strong> <code>&lt;head&gt;</code> ולא בתוכו! לכן <code>/html/head/body/...</code> הוא נתיב <strong>שגוי תחבירית לחלוטין!</strong></li>
              <li><strong>Relative (<code>//tag[@attr='val']</code>):</strong> עמיד לשינויים ונפוץ מאוד (למשל <code>//select[@id='tip-type']/option[@value='standard']</code>).</li>
            </ul>
          </li>
          <li><strong>🔥 מלכודת האינדקס (תשפ"ג שאלה 17!):</strong>
            <ul>
              <li><strong>ב-XPath הספירה מתחילה מ-1 (1-based):</strong> <code>option[1]</code>=ראשון, <code>option[2]</code>=שני, <strong><code>option[3]</code>=שלישי</strong>!</li>
              <li><strong>ב-<code>Select.select_by_index()</code> הספירה מתחילה מ-0 (0-based):</strong> <code>index(0)</code>=ראשון, <code>index(1)</code>=שני, <strong><code>index(2)</code>=שלישי</strong>!</li>
              <li>לכן <code>option[3]</code> ו-<code>select_by_index(2)</code> מפנים <strong>לאותו פריט בדיוק (השלישי ברשימה)!</strong></li>
            </ul>
          </li>
        </ul>
      `,
      code: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select

wd = webdriver.Chrome()
wd.get("https://www.python.org")
wd.find_element(By.XPATH, "//input").send_keys("1984")  # מוסיף "1984" ל-input הראשון בדף!

# בחירת "standard" מתוך <select id="tip-type" name="tip">:
wd.find_element(By.XPATH, "//select[@id='tip-type']/option[@value='standard']").click()

# השוואת אינדקסים (כאשר option ראשון הוא disabled placeholder):
# XPath (מתחיל מ-1): option[3]  ===  Select (מתחיל מ-0): select_by_index(2)`,
      examples: [
        'תשפ"ה שאלה 18: ל-<code>&lt;select id="tip-type" name="tip"&gt;</code>, הנתיב הנכון ל-standard הוא <code>//select[@id=\'tip-type\']/option[@value=\'standard\']</code> — כי ה-<code>@name</code> הוא <code>"tip"</code> ולא <code>"tip-type"</code>, והנתיבים <code>/html/head/body/...</code> שגויים כי body אינו ילד של head!',
        'תשפ"ג שאלה 17: ב-<code>&lt;select id="colornum"&gt;</code> עם <code>0:Choose, 1:green, 2:red, 3:blue</code> → <code>option[3]</code> (השלישי, מ-1) הוא <strong>"red"</strong>, וגם <code>select_by_index(2)</code> (השלישי, מ-0) הוא <strong>"red"</strong>!',
      ],
      traps: [
        '🔥 <strong>בדוק היטב את ה-HTML בשאלות XPath!</strong> המרצים שמים בכוונה <code>id="tip-type" name="tip"</code> ומציעים מסיח עם <code>@name="tip-type"</code>, או מסיח עם <code>/html/head/body</code> (body לא בתוך head)!',
        '🔥 <strong>XPath = 1-based</strong> לעומת <strong>Python / <code>select_by_index</code> = 0-based</strong>!',
        '🔥 <strong>הערת סתירה במצגת 12 (שקף 16):</strong> במציאות ב-Selenium, <code>close()</code> סוגר טאב אחד ו-<code>quit()</code> סוגר את כל הדפדפן — אך בשקף 16 של המצגת נפלה טעות והם הוחלפו ביניהם. כדאי להכיר את שני הדברים!',
      ],
      video: {
        title: 'Selenium WebDriver Python & XPath Locators Tutorial',
        searchQuery: 'Selenium Python XPath relative vs absolute Select dropdown tutorial',
        reason: 'היכרות מעשית עם DOM ו-XPath מונעת טעויות קוד במבחן.',
        url: '',
      },
    },
  ],
});
