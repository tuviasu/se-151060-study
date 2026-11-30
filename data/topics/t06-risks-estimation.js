window.SE_APP.registerTopic({
  id: 't06-risks-estimation',
  order: 6,
  icon: '💰',
  title: 'ניהול סיכונים (7 משפחות + RMMM) והערכת עלויות (COCOMO, FP, T-Shirt)',
  subtitle: 'PS/BU/CU/PR/DE/TE/ST, סיווג חומרה וקו חיתוך, נוסחאות COCOMO ו-15 Cost Drivers, Function Points (EI/EO/EQ/ILF/EIF + CAF) ו-T-Shirt Sizing',
  lectureRef: 'הרצאה 6 (סיכונים) + הרצאה 7 + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (2–3 שאלות חישוב והבנה בכל מבחן!)',
  whyCritical: 'שאלות חישוב ב-COCOMO, שאלות הבנה על EAF ו-Function Points (כולל חישוב הפוך של ILF או זיהוי EI), וסיווג סיכונים חוזרים בכל מבחן! חשוב להיעזר גם במחשבונים האינטראקטיביים בלשונית "מחשבוני בחינה".',
  concepts: [
    {
      id: 'c06-risk-management',
      title: 'ניהול סיכונים: 7 משפחות סיכון, חומרה, מיון ו-RMMM',
      titleEn: 'Risk Management & 7 Risk Categories',
      priority: 'critical',
      examTags: ['תשפ"ג'],
      summary: 'שני מרכיבי הסיכון, 7 קטגוריות הסיכון המדויקות (PS, BU, CU, PR, DE, TE, ST), סדר המיון ותוכנית RMMM.',
      explanation: `
        <p><strong>סיכון</strong> = <strong>אי-ודאות</strong> (הסתברות) + <strong>הפסד</strong> (תוצאות לא רצויות). 4 תחומי השפעה: Performance, Cost, Support, Schedule.</p>
        <table class="data-table">
          <thead><tr><th>קוד</th><th>שם המשפחה</th><th>שאלות / דוגמאות מהמצגת ומבחן תשפ"ג</th></tr></thead>
          <tbody>
            <tr><td><strong>PS</strong></td><td>Product Size (גודל המוצר)</td><td>הערכה שגויה של KLOC / מספר משתמשים, Reuse נמוך, <strong>שינוי דרישות ע"י הלקוח</strong>.</td></tr>
            <tr><td><strong>BU</strong></td><td>Business Impact (השפעות עסקיות)</td><td><strong>עיכוב בשחרור התוכנה / האם תאריך מסירת המוצר הגיוני?</strong>, איבוד מימון, אילוצי ממשלה.</td></tr>
            <tr><td><strong>CU</strong></td><td>Customer Characteristics (מאפייני משתמשים)</td><td>לקוח חדש, חוסר זמינות של הלקוח לפגישות, לקוח לא מבין את שיטת הפיתוח.</td></tr>
            <tr><td><strong>PR</strong></td><td>Process Definition (הגדרת תהליך פיתוח)</td><td><strong>האם תהליך הפיתוח היה בשימוש בפרויקטים קודמים?</strong> הגדרת תקנים ונהלי תהליך.</td></tr>
            <tr><td><strong>DE</strong></td><td>Development Environment (סביבת פיתוח)</td><td><strong>האם כל צוות הפרויקט נמצא באתר אחד או מפוזר במספר אתרים?</strong> איכות/זמינות כלי פיתוח.</td></tr>
            <tr><td><strong>TE</strong></td><td>Technology to be Built (טכנולוגיה מפותחת)</td><td><strong>האם התוכנה מתממשקת עם חומרה חדשה או ישנה?</strong> שימוש בטכנולוגיה חדשה/לא מוכרת.</td></tr>
            <tr><td><strong>ST</strong></td><td>Staff Size &amp; Experience (גודל צוות וניסיונו)</td><td>מחסור בבודקים/מפתחים מנוסים, תחלופת עובדים.</td></tr>
          </tbody>
        </table>
        <p><strong>4 רמות חומרה (Impact):</strong> (1) <strong>Catastrophic:</strong> כישלון משימה / $500K+, (2) <strong>Critical:</strong> קרוב לכישלון / $100K–$500K, (3) <strong>Marginal:</strong> ירידה בביצועים / $1K–$100K, (4) <strong>Negligible:</strong> אי נוחות / &lt;$1K.</p>
        <p><strong>בניית טבלת סיכונים ו-RMMM:</strong> מיון <strong>ראשי לפי הסתברות, משני לפי השפעה</strong> → הצבת <strong>קו חיתוך (Cut-Off Line)</strong> (מטפלים רק במה שמעליו) → הכנת תוכנית <strong>RMMM</strong>: <strong>M</strong>itigation (צמצום/מניעה), <strong>M</strong>onitoring (בקרה), <strong>M</strong>anagement (ניהול + <strong>Contingency Plan</strong> — תוכנית מגירה).</p>
      `,
      examples: [
        'תשפ"ג פתוחה A: (1) תהליך פיתוח מפרויקטים קודמים → <strong>PR</strong>; (2) התממשקות עם חומרה חדשה/ישנה → <strong>TE</strong>; (3) צוות מפוזר באתרים שונים → <strong>DE</strong>; (4) תאריך מסירה הגיוני → <strong>BU</strong>!',
        'תשפ"ג שאלה 6: דוגמה לסיכון השפעה עסקית (BU) → <strong>עיכוב בשחרור התוכנה</strong> (בעוד טכנולוגיה חדשה = TE, מחסור בבודקים = ST).',
      ],
      traps: [
        '🔥 <strong>מוקש פיזור צוות באתרים שונים:</strong> זה שייך ל-<strong>DE (סביבת הפיתוח)</strong> ולא ל-ST (גודל צוות וניסיונו)!',
        '🔥 <strong>שינוי דרישות ע"י הלקוח</strong> מופיע במצגת תחת <strong>PS (גודל המוצר)</strong>, לא CU!',
        '🔥 <strong>סדר המיון בטבלת סיכונים:</strong> קודם לפי <strong>הסתברות</strong>, ואז משנית לפי <strong>השפעה</strong>.',
      ],
    },
    {
      id: 'c06-cocomo',
      title: 'מודל COCOMO: נוסחאות, 3 סוגי מערכות, 15 Cost Drivers ומוקשי EAF',
      titleEn: 'COCOMO Cost Estimation Model',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'הערכת מאמץ (חודשי אדם), זמן פיתוח וכוח אדם לפי KLOC ו-EAF — עם מוקש הקבוצות ההפוכות ו-SCED!',
      explanation: `
        <p><strong>COCOMO (Constructive Cost Model)</strong> מספק הערכת חסם עליון לפי גודל קוד ב-<strong>KLOC</strong> (אלפי שורות קוד; LOC / DSI / DSL). הנוסחאות וטבלאות הפרמטרים <strong>מצורפות לשאלון המבחן</strong>, אבל חייבים לדעת להשתמש בהן בלי ליפול במלכודות:</p>
        <div class="code-block">Effort (חודשי אדם / MM) = a × EAF × (KLOC)^b
TDEV (זמן פיתוח בחודשים) = c × (Effort)^d
Staff (אנשים ממוצע בצוות) = Effort / TDEV
עלות כוללת = Effort × (שכר חודשי לאדם)   [או: Staff × TDEV × שכר]</div>
        <table class="data-table">
          <thead><tr><th>סוג פרויקט</th><th>מאפיינים ודוגמאות</th><th>a</th><th>b</th><th>c</th><th>d</th></tr></thead>
          <tbody>
            <tr><td><strong>Organic</strong></td><td>פשוט, צוות קטן ומנוסה, בעיה מוכרת, לא זמן אמת (מלאי, Batch, ניתוח log בסוף יום).</td><td>2.4</td><td>1.05</td><td>2.5</td><td>0.38</td></tr>
            <tr><td><strong>Semidetached</strong></td><td>ביניים — מורכבות בינונית, צוות מעורב (מערכות הפעלה אינטראקטיביות, פיקוח ייצור).</td><td>3.0</td><td>1.12</td><td>2.5</td><td>0.35</td></tr>
            <tr><td><strong>Embedded</strong></td><td>משובץ מחשב, זמן אמת, אילוצי חומרה/אמינות קשיחים (אוויוניקה, פיקוח רפואי בניתוח).</td><td>3.6</td><td>1.20</td><td>2.5</td><td>0.32</td></tr>
          </tbody>
        </table>
        <p><strong>🔥 חוק ההתנהגות של 15 כופלי המאמץ (EAF — מכפלת כל הכופלים):</strong></p>
        <ul>
          <li><strong>מוצר (RELY, DATA, CPLX) וחומרה (TIME, STOR, VIRT, TURN):</strong> ככל שהדירוג עולה (גבוה/גבוה מאוד) → הכופל <strong>עולה מעל 1</strong> (המאמץ גדל).</li>
          <li><strong>אנוש (ACAP, AEXP, PCAP, VEXP, LEXP) ופרויקט (MODP, TOOL):</strong> ככל שהניסיון/יכולת/כלים גבוהים יותר → הכופל <strong>יורד מתחת ל-1</strong> (המאמץ קטן!).</li>
          <li><strong>SCED (אילוצי לוח זמנים) — החריג:</strong> עולה מעל 1 <strong>לשני הכיוונים!</strong> גם כשלוח הזמנים לחוץ (VH=1.10) וגם כשנותנים יותר מדי זמן (VL=1.23, כי "שואבים" משאבים או מורחים זמן).</li>
          <li><strong>התאמת COCOMO ל-AI (הרצאה 7):</strong> <code>TOOL = Extra High (~0.78)</code> מקטין מאמץ, ואילו חוסר ניסיון ב-Prompt Engineering מעלה את <code>LTEX</code>.</li>
        </ul>
      `,
      examples: [
        'תשפ"ד שאלה 3: Embedded, 500,000 שורות (=<code>500 KLOC</code>), VEXP גבוה (0.90), LEXP גבוה (0.95) → <code>EAF = 0.855</code> → <code>Effort = 3.6×0.855×500^1.2 = 5333.75</code> → <code>TDEV = 2.5×5333.75^0.32 = 38.94</code> → <code>Staff = 5333.75/38.94 ≈ 137</code>!',
        'תשפ"ד שאלה 14: אם נתון <code>EAF > 1</code>, אז שינוי <strong>כל</strong> הכופלים ל"ממוצע" (1.00) <strong>בוודאות יוריד את המאמץ</strong> (כי EAF ירד ל-1)! לעומת זאת, שינוי "חלק" ל"נמוך מאוד" או "גבוה מאוד" תלוי <em>אילו</em> כופלים שינינו!',
        'תשפ"ה שאלה 12: אם רק שלב הדרישות לוקח 180 ח"א ושכר חודשי 11,000 ₪ → כבר שלב הדרישות עולה <code>180 × 11,000 = 1,980,000 ₪</code>, ולכן עלות הפרויקט לא תהיה פחות מ-1,900,000 ₪!',
      ],
      traps: [
        '🔥 <strong>שכחת המרה ל-KLOC!</strong> אם כתוב 3,000 שורות → KLOC=3; אם 500,000 → KLOC=500!',
        '🔥 <strong>מלכודת "כיפת ברזל" מהמצגת:</strong> אם שואלים על מודול ניתוח קבצי log בסוף יום (לא מקוון) ששייך למערכת צבאית — המודול עצמו הוא <strong>Organic</strong>, לא Embedded!',
        '🔥 <strong>אי אפשר לדעת אם העלות תעלה או תרד</strong> משינוי כופלים ל"גבוה מאוד"/"נמוך מאוד" בלי לדעת <em>איזה</em> Cost Driver שונה (תשפ"ד q14 + תרגיל 1 במצגת)!',
      ],
      video: {
        title: 'COCOMO Model Explained with Numerical Examples',
        searchQuery: 'COCOMO Model software cost estimation Effort TDEV EAF example',
        reason: 'הבנת הנוסחאות והטבלאות מבטיחה 5–10 נקודות ודאיות במבחן.',
        url: '',
      },
    },
    {
      id: 'c06-fp-tshirt',
      title: 'מודל Function Points (FP: EI, EO, EQ, ILF, EIF + CAF) ו-T-Shirt Sizing',
      titleEn: 'Function Points & T-Shirt Sizing',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג'],
      summary: 'מדידת גודל תוכנה בלתי תלויה בשפת תכנות, 5 התהליכים האלמנטריים, חישוב UFP ו-CAF, והערכת T-Shirt ל-Agile.',
      explanation: `
        <p><strong>Function Points (Albrecht / IFPUG / ISO 20926)</strong> מודד את גודל הדרישות הפונקציונליות <strong>ללא תלות בשפת תכנות, מערכת הפעלה או טכנולוגיה</strong>.</p>
        <table class="data-table">
          <thead><tr><th>מרכיב</th><th>משמעות והבחנה מדויקת</th><th>Low</th><th>Avg</th><th>High</th></tr></thead>
          <tbody>
            <tr><td><strong>EI</strong> (External Inputs)</td><td>קלט חיצוני ש<strong>מעדכן/משנה נתונים פנימיים (ILF) או מצב מערכת</strong> (למשל Password, Panic button, הוספת הזמנה).</td><td>3</td><td>4</td><td>6</td></tr>
            <tr><td><strong>EO</strong> (External Outputs)</td><td>פלט חיצוני שעבר <strong>עיבוד/חישוב או מידע נגזר</strong> (דוחות, הודעות סטטוס).</td><td>4</td><td>5</td><td>7</td></tr>
            <tr><td><strong>EQ</strong> (External Inquiries)</td><td><strong>שאילתה</strong> — הצגת מידע מ-ILF/EIF <strong>ללא שינוי נתונים וללא חישוב מורכב</strong> (Zone inquiry, הצגת מוצרים).</td><td>3</td><td>4</td><td>6</td></tr>
            <tr><td><strong>ILF</strong> (Internal Logical Files)</td><td>קבצים/טבלאות פנימיים ש<strong>המערכת עצמה מתחזקת</strong> (System configuration data).</td><td>7</td><td>10</td><td>15</td></tr>
            <tr><td><strong>EIF</strong> (External Interface Files)</td><td>מידע/ממשקים חיצוניים שהמערכת משתמשת בהם (לקריאה בלבד / חצים לתתי-מערכות חיצוניות).</td><td>5</td><td>7</td><td>10</td></tr>
          </tbody>
        </table>
        <div class="code-block">UFP = Σ (Count × Weight)
CAF = 0.65 + 0.01 × Σfᵢ   (כאשר 14 גורמים, כל אחד 0–5 ⇒ Σfᵢ ∈ [0, 70] ⇒ CAF ∈ [0.65, 1.35])
FP  = UFP × CAF</div>
        <p><strong>T-Shirt Sizing (הרצאה 7 — הערכה אג'ילית איכותית):</strong></p>
        <ul>
          <li>מידות <code>XS, S, M, L, XL, XXL</code> להערכה גסה ומהירה בתחילת הפרויקט כשיש <strong>אי-ודאות גבוהה</strong>.</li>
          <li><strong>לסט קטן (20–30 פריטים):</strong> כיול מהיר → הצבעה שקטה → דיון רק על <strong>Outliers</strong> (פערים גדולים כמו XS מול XL). <strong>ל-Backlog ענק:</strong> <code>Affinity Wall</code> + <code>Light Buckets</code>.</li>
          <li><strong>השוואה מול Story Points:</strong> T-Shirt = איכותי, גס, מהיר, לשלב התחלתי ו-Roadmap; Story Points = מספרי, כשיש מידע מספק, ל<strong>התחייבות לספרינט (Sprint Commitment) וחישוב Velocity</strong>.</li>
        </ul>
      `,
      examples: [
        '<strong>SafeHome (תשפ"ב שאלה 20 + מצגת 7):</strong> מתוך 5 החצים שנכנסים מה-User, רק <strong>3 הם EI</strong> (<code>Password, Panic button, Activate/deactivate</code>), כי <code>Zone inquiry</code> ו-<code>Sensor inquiry</code> הם <strong>EQ (שאילתות)</strong>! בנוסף: EO=2, ILF=1, EIF=4 (4 החצים לחיישנים ותת-המערכת החיצונית).',
        '<strong>חישוב הפוך של ILF (תשפ"ג שאלה 4):</strong> נתון <code>FP=189</code>, <code>CAF=1.08</code>, הכל High → מחלצים <code>UFP = 189 / 1.08 = 175</code>, מחסירים את הניקוד של כל ה-EI, EO, EQ, EIF מהתרשים, ומחלקים ב-15 (משקל High של ILF) → מקבלים <strong>ILF = 5</strong>!',
      ],
      traps: [
        '🔥 <strong>מלכודת SafeHome (תשפ"ב q20):</strong> אל תספור חצים עם המילה <code>inquiry</code> בתוך EI! שאילתות (<code>Zone inquiry</code>, <code>Sensor inquiry</code>) הן <strong>EQ</strong>, לכן יש רק <strong>3 EI</strong> ולא 5!',
        '🔥 <strong>טווח CAF</strong> הוא תמיד <strong>0.65 עד 1.35</strong>.',
      ],
    },
  ],
});
