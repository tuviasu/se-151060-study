window.SE_APP.registerTopic({
  id: 't01-intro-sdlc',
  order: 1,
  icon: '🏗️',
  title: 'מבוא להנדסת תוכנה, משבר התוכנה, SDLC וסוגי מערכות',
  subtitle: 'הגדרות IEEE, משבר התוכנה, Standish, Healthcare.gov מול Spotify, שלבי SDLC, ייזום, ERP/CRM/B2B/B2C ו-IDE',
  lectureRef: 'הרצאה 1 + סיכום + שאלות מבחן',
  examPriority: 'high',
  examFrequency: 'הופיע בתשפ"ב ובתשפ"ד (שאלות הגדרה ומיון)',
  whyCritical: 'שאלות הפתיחה במבחנים בודקות הבנה מדויקת של מטרות הנדסת תוכנה, הבדלים בין סוגי מערכות (ERP, CRM, Billing, B2B/B2C), סביבות פיתוח (IDE) ומבנה מחזור החיים (SDLC). אלו "נקודות בטוחות" אם מכירים את ההגדרות המדויקות של הקורס.',
  concepts: [
    {
      id: 'c01-se-def',
      title: 'הנדסת תוכנה ומטרתה (הגדרת IEEE)',
      titleEn: 'Software Engineering Definition',
      priority: 'high',
      examTags: ['תשפ"ב'],
      summary: 'גישה שיטתית, מיוסדת על כללים וברת-כימות לפיתוח, תפעול ותחזוקה של תוכנה — כדי להפוך את הפיתוח ליעיל ומקצועי.',
      explanation: `
        <p><strong>מטרת תחום הנדסת התוכנה</strong> (כפי שהופיע ישירות במבחן תשפ"ב): להפוך את תחום פיתוח התוכנה ל<strong>יעיל ומקצועי</strong> — פיתוח מוצר תוכנה תעשייתי איכותי ובעל ערך משלב הרעיון ועד לשלב הפרישה.</p>
        <p><strong>הגדרת IEEE הרשמית</strong> (לזכור את 3 מילות המפתח באנגלית):</p>
        <ol>
          <li>יישום גישה <strong>שיטתית (Systematic)</strong>, <strong>מיוסדת על כללים (Disciplined)</strong> ו<strong>ברת-כימות (Quantifiable)</strong> עבור <strong>פיתוח, תפעול ותחזוקה</strong> של תוכנה.</li>
          <li>מחקר של גישות אלו.</li>
        </ol>
        <p><strong>4 מרכיבי פרויקט תוכנה:</strong> (1) מוצר התוכנה (שמספק את צרכי המשתמש), (2) מאפיינים (Features / דרישות), (3) משאבים — זמן (לו"ז), אנשים (מהנדסים), טכנולוגיה (חומרה/סביבות) ותהליכים/נהלים, (4) <strong>איכות המוצר</strong> (מעטפת קריטית בגלל התחרות).</p>
      `,
      examples: [
        'שימוש בשיטות (Methods), כלים (Tools) ונהלים (Procedures) מבטיח איכות תוכנה עקבית — בניגוד לתכנות חובבני או אקראי.',
      ],
      traps: [
        'מטרת הנדסת תוכנה אינה "לכתוב מסמכי תיעוד" או רק "לאגור נתונים לחיזוי זמנים" — אלא להפוך את כל תחום פיתוח התוכנה ליעיל ומקצועי (תשפ"ב שאלה 3).',
      ],
    },
    {
      id: 'c01-software-crisis',
      title: 'משבר התוכנה, Standish Group ו-Case Studies',
      titleEn: 'Software Crisis & Chaos Report',
      priority: 'medium',
      examTags: [],
      summary: 'פרויקטי תוכנה נכשלים בחריגה מלו"ז, תקציב או איכות ירודה — בעיקר בגלל גורמים אנושיים (Human Factors).',
      explanation: `
        <p><strong>במה פרויקט תוכנה נכשל?</strong> (1) חריגה מלוח הזמנים, (2) עלות גבוהה בהרבה מהמתוכנן, (3) מוצר באיכות ירודה. <strong>הסיבה המרכזית:</strong> גורמים אנושיים (Human Factors).</p>
        <p><strong>מחקר המבקר הכללי של ארה"ב (1979):</strong> רק 2% עבדו במסירה, 3% אחרי כמה תיקונים, 20% אחרי שינוי משמעותי, 30% שולמו ולא הושלמו, ו-<strong>45% סופקו אך מעולם לא נעשה בהם שימוש מוצלח</strong>.</p>
        <p><strong>סיווג Standish Group (Chaos Report, הוקמה 1985):</strong></p>
        <ul>
          <li><strong>Type 1 – Project Success (מוצלח):</strong> הושלם בזמן, בתקציב, ועם <strong>כל</strong> המאפיינים שהוגדרו מראש (39% ב-2012).</li>
          <li><strong>Type 2 – Project Challenged (מאתגר):</strong> הושלם ותפעולי, אך חרג מתקציב/זמן ו/או בעל פחות מאפיינים (43%).</li>
          <li><strong>Type 3 – Project Impaired / Failed (נכשל):</strong> בוטל במהלך הפיתוח או שלא נעשה בו שימוש (18%).</li>
        </ul>
        <p><strong>למה גשרים לא קורסים ותוכנות כן?</strong> בגשרים התכנון מוקפא (Design is frozen) וכל כשל נחקר בדו"ח פומבי; בתוכנה כשלים מכוסים ומתעלמים מהם, ולכן חוזרים על אותן טעויות.</p>
        <table class="data-table">
          <thead><tr><th>היבט</th><th>Healthcare.gov (כישלון, 2013)</th><th>Spotify (הצלחה, 2008)</th></tr></thead>
          <tbody>
            <tr><td>מתודולוגיה</td><td>Waterfall קשיח ללא משוב לפני השקה</td><td>Agile איטרטיבי מונע אב-טיפוס</td></tr>
            <tr><td>דרישות</td><td>ענקיות וקבועות שנים מראש</td><td>MVP ליבתי: ניגון מיידי (Speed, Library, Simplicity)</td></tr>
            <tr><td>ארכיטקטורה וניהול</td><td>Complex Monolith + 55 קבלנים ללא בעלות מרכזית</td><td>רשת P2P + שרתים, צוות קטן וממוקד</td></tr>
            <tr><td>בדיקות והשקה</td><td>בסוף בלבד + "המפץ הגדול" (6 הרשמות ביום ה-1)</td><td>בדיקות רציפות + בטא בהזמנה + השקה מדורגת (Freemium)</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'ב-Spotify האב-טיפוס שימש גם במו"מ עסקי מול חברות התקליטים — הוכחה ש-Business SDLC קריטי לא פחות מ-Technical SDLC.',
      ],
      traps: [
        'פרויקט Challenged (Type 2) כן הושלם ונמצא בשימוש — אך חרג מזמן/תקציב/פונקציונליות. פרויקט שבוטל הוא Type 3 (Failed).',
      ],
    },
    {
      id: 'c01-sdlc-initiation',
      title: 'מחזור חיי התוכנה (SDLC), שערים ושלב הייזום',
      titleEn: 'SDLC & Project Initiation',
      priority: 'high',
      examTags: [],
      summary: 'מרגע זיהוי הצורך עד הפסקת השימוש; כולל שערי החלטה (GO/NO GO), מסמך ייזום ומטרות SMART.',
      explanation: `
        <p><strong>מחזור חיי התוכנה (SDLC)</strong> מתחיל כשמתברר ליזם שיש צורך בתוכנה ומסתיים כשמפסיקים להשתמש בה.</p>
        <p><strong>שלבי הפרויקט והמערכת (נוהל מפת"ח):</strong></p>
        <p><code>ייזום</code> ← [שער כניסה לפרויקט] ← <code>תכנון</code> ← [שער העברה לביצוע] ← <code>ביצוע</code> ← [שער עלייה לאוויר] ← <code>ייצוב</code> ← [שער העברה לתחזוקה] ← <code>מערכת (תחזוקה, תפעול, תמיכה, שו"ש)</code> ← [שער הורדת מערכת].</p>
        <p><strong>שלב הייזום (Initiation):</strong></p>
        <ul>
          <li>איתור ראשוני של הבעיות והצורך, עד אישור הנהלה פורמלי — החלטת <strong>GO / NO GO</strong>.</li>
          <li><strong>תוצר:</strong> מסמך ייזום העונה על 8 שאלות: <code>Why, For Whom, What, How, How Much, When, Who, Where</code>.</li>
          <li><strong>יעד מול מטרה:</strong> יעד = חזון כללי; מטרה = <strong>SMART</strong> (<strong>S</strong>pecific, <strong>M</strong>easurable, <strong>A</strong>chievable, <strong>R</strong>elevant, <strong>T</strong>ime-bound).</li>
        </ul>
        <p><strong>6 שלבי Classic SDLC (Waterfall):</strong> Requirement Analysis → System Design → Implementation → Testing → Deployment → Maintenance.</p>
      `,
      examples: [
        'שלב הייצוב (Stabilization) משמש גשר בין הפרויקט למערכת הקבועה: בדיקת מוכנות לעלייה לאוויר ותמיכה ראשונית לפני מעבר לתחזוקה שוטפת.',
      ],
      traps: [
        'החלטת GO/NO GO הראשונה מתקבלת על בסיס מסמך הייזום — לפני שמתחילים בתכנון ובפיתוח המלא.',
      ],
    },
    {
      id: 'c01-systems-types',
      title: 'סוגי מערכות מידע ועסקים (ERP, CRM, Billing, B2B, B2C) ו-IDE',
      titleEn: 'Enterprise Systems & IDE',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ד', 'תשפ"ה'],
      summary: 'הבחנה מדויקת בין ERP, CRM, מערכות חיוב/גבייה, B2B מול B2C, והגדרת IDE מול SDK/Framework.',
      explanation: `
        <p>מושגים אלו חזרו כשאלות אמריקאיות ישירות במבחני תשפ"ב, תשפ"ד ותשפ"ה:</p>
        <table class="data-table">
          <thead><tr><th>מונח</th><th>הגדרה מדויקת לפי הקורס</th><th>דוגמה</th></tr></thead>
          <tbody>
            <tr><td><strong>ERP</strong><br><small>Enterprise Resource Planning</small></td><td>מערכת תוכנה המשמשת ל<strong>עיבוד נתונים מנהלי</strong>, המטפלת ב<strong>כל צורכי עיבוד הנתונים בארגון</strong> (פיננסים, מלאי, רכש, משאבי אנוש, ייצור).</td><td>SAP, Priority, Oracle ERP</td></tr>
            <tr><td><strong>CRM</strong><br><small>Customer Relationship Mgmt</small></td><td>מערכת תוכנה העוסקת ב<strong>שירות לקוחות</strong> ובהבנה וניתוח של צורכיהם באמצעות כלי IT (ניהול לידים, מכירות, תמיכה). <em>שימו לב: CRM הוא סוג מערכת, לא ארכיטקטורת תוכנה!</em></td><td>Salesforce, HubSpot, Zoho</td></tr>
            <tr><td><strong>Billing / מערכת תשלומים</strong></td><td>מערכת המסייעת בתהליכי <strong>חיוב וגבייה</strong> ללקוחות: חשבוניות מס, גבייה דרך שב"א (שירותי בנק אוטומטי) ומס"ב (מרכז סליקה בנקאי), והפקת קבלות אוטומטית.</td><td>חשבונית ירוקה, מערכות גבייה</td></tr>
            <tr><td><strong>B2B</strong><br><small>Business to Business</small></td><td>מכירות / מסחר / שירותים <strong>בין עסקים</strong> (עסק מוכר לעסק אחר).</td><td>ספק חומרי גלם שמוכר למפעל; AWS</td></tr>
            <tr><td><strong>B2C</strong><br><small>Business to Consumer</small></td><td>מכירות / שירותים של עסק ישירות <strong>לצרכן הסופי</strong>.</td><td>חנות אונליין ללקוחות פרטיים, נטפליקס</td></tr>
            <tr><td><strong>IDE</strong><br><small>Integrated Dev Environment</small></td><td><strong>סט כלים רחב המאוגד בסביבה אחת</strong> — לכתיבה (עורך קוד), הרצה (קומפיילר/אינטרפרטר), ומעקב/דיבאגינג, המיועד לכתיבת תוכנה.</td><td>PyCharm, IntelliJ, VS Code, Visual Studio</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'בתשפ"ד (שאלה 17) הוצגו בדיוק 4 ההגדרות של ERP, CRM, Billing ו-B2C כמסיחים זו לזו — חשוב להכיר כל אחת מהן במדויק!',
        'בתשפ"ב (שאלה 9) הבחינו בין IDE ("סט כלים מאוגד בסביבה אחת לכתיבה, הרצה ומעקב") לבין SDK ("כלים להעשרת יכולות תוכנה לפלטפורמה מסוימת") ו-Framework ("חבילת קבצים, מושגים ופרקטיקות המקלות על התכנות").',
      ],
      traps: [
        'אל תתבלבל בין B2B/B2C לבין "עסקים קטנים מול גדולים" או "אונליין מול חנות פיזית" — ההבדל היחיד הוא <strong>מי הקונה</strong>: עסק אחר (B2B) או הצרכן הסופי (B2C)!',
        'CRM אינו סגנון ארכיטקטוני (הופיע כמסיח בתשפ"ה שאלה 13 מול 3-Layers / Microservices / SOA).',
      ],
    },
  ],
});
