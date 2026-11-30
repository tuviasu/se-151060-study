window.SE_APP.registerTopic({
  id: 't05-dev-models-agile',
  order: 5,
  icon: '🔄',
  title: 'מודלי פיתוח תוכנה (Waterfall, V, Prototype, Spiral) ו-Agile / Scrum / XP',
  subtitle: 'בנה ותקן, מפל המים, V-Model (סדר תכנון בדיקות!), אב-טיפוס ו"זחילה" (נוהל מפת"ח), תוספתי/איטרטיבי/ספירלי, מנשר Agile, Scrum (4 ישיבות!) ו-XP/Refactoring',
  lectureRef: 'הרצאה 1 + הרצאה 6 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (3–5 שאלות בכל מבחן!)',
  whyCritical: 'אחד הנושאים הבטוחים ביותר בבחינה: בכל שנה נשאלות מספר שאלות על בחירת מודל (בעיקר Spiral, Waterfall, V-Model), גלישה מאב-טיפוס לבנה ותקן, סדר תכנון בדיקות ב-V מול Waterfall, ערכי Agile, משתתפי ישיבות Scrum ו-Refactoring ב-XP.',
  concepts: [
    {
      id: 'c05-linear-models',
      title: 'מודלים קוויים: בנה ותקן, מפל המים (Waterfall) ומודל V (V-Model)',
      titleEn: 'Build-and-Fix, Waterfall & V-Model',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'השוואת המודלים הקוויים, וההבדל הקריטי בסדר תכנון הבדיקות בין Waterfall ל-V-Model!',
      explanation: `
        <ul>
          <li><strong>בנה ותקן (Build &amp; Fix / Code &amp; Fix / Try &amp; Error):</strong> קידוד מיידי ללא אפיון/תיעוד, התעלמות מתחזוקתיות ואיכות פנימית. עלות תיקון תקלות עולה בחדות עם הזמן. מתאים רק למערכות קטנות ולא קריטיות.</li>
          <li><strong>מפל המים (Waterfall — Royce 1970):</strong> 5 שלבים סדרתיים (דרישות→<strong>SRS</strong>, תכנון→<strong>SDD</strong>, יישום+Unit, אינטגרציה+System+UAT, תפעול+תחזוקה). <strong>מוצר עובד ובדיקות תוכנה מתקבלים רק בסוף התהליך!</strong> לא גמיש לשינויים; מתאים רק כשדרישות ברורות וקבועות מראש.</li>
          <li><strong>מודל V (Verification &amp; Validation Model):</strong>
            <ul>
              <li><strong>צד שמאל יורד — Verification (סטטי, ללא הרצת קוד):</strong> דרישות עסקיות ← עיצוב מערכת ← עיצוב ארכיטקטוני (High-Level) ← עיצוב מודולים (Low-Level) ← קידוד (בתחתית ה-V).</li>
              <li><strong>צד ימין עולה — Validation (דינמי, בהרצת קוד):</strong> Unit ← Integration ← System ← Acceptance.</li>
              <li><strong>🔥 מלכודת תכנון מול ביצוע הבדיקות (תשפ"ה שאלה 10 + תשפ"ב שאלה 17):</strong>
                <ul>
                  <li><strong>ב-V-Model:</strong> <em>תכנון</em> הבדיקות נעשה מוקדם ובמקביל לשלבי הפיתוח (<strong>מלמעלה למטה</strong>): קודם Acceptance, אח"כ System (ע"י <strong>הצוות העסקי של הלקוח</strong>!), אח"כ <strong>Integration</strong> (בארכיטקטורה), ורק בסוף <strong>Unit</strong> (ב-Module Design)! ורק ה<em>ביצוע</em> הוא מלמטה למעלה (Unit → Integration → System → Acceptance).</li>
                  <li><strong>ב-Waterfall:</strong> גם התכנון וגם הביצוע של הבדיקות קורים בסוף הפיתוח — <strong>מהקטן לגדול</strong> (קודם Unit ואח"כ Integration).</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      `,
      diagramSvg: `
        <svg viewBox="0 0 600 220" width="580" height="212" xmlns="http://www.w3.org/2000/svg" dir="ltr">
          <text x="150" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">Verification (תכנון בדיקות ↓)</text>
          <text x="450" y="18" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">Validation (ביצוע בדיקות ↑)</text>
          <!-- Left side -->
          <rect x="25" y="30" width="165" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><text x="107" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">1. Requirements</text>
          <rect x="65" y="74" width="165" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><text x="147" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">2. System Design</text>
          <rect x="105" y="118" width="165" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><text x="187" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">3. Architecture (HLD)</text>
          <rect x="145" y="162" width="145" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><text x="217" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">4. Module Design (LLD)</text>
          <!-- Bottom Coding -->
          <rect x="265" y="198" width="70" height="20" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="300" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Coding</text>
          <!-- Right side -->
          <rect x="410" y="30" width="165" height="32" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><text x="492" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Acceptance Test (4)</text>
          <rect x="370" y="74" width="165" height="32" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><text x="452" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">System Test (3)</text>
          <rect x="330" y="118" width="165" height="32" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><text x="412" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Integration Test (2)</text>
          <rect x="310" y="162" width="145" height="32" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><text x="382" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Unit Test (1)</text>
          <!-- Dashed parallels -->
          <line x1="190" y1="46" x2="410" y2="46" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
          <line x1="230" y1="90" x2="370" y2="90" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
          <line x1="270" y1="134" x2="330" y2="134" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
          <line x1="290" y1="178" x2="310" y2="178" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
        </svg>`,
      examples: [
        'תשפ"ה שאלה 10: "במודל מפל המים נתכנן Unit Test ואח"כ Integration Test; במודל V נתכנן קודם Integration Test ובשלב מאוחר יותר Unit Test."',
        'תשפ"ג שאלה 9: מודל V = "בדיקות תוכנה לאורך כל מחזור הפיתוח" (ולא מונחה סיכונים — שזה Spiral!).',
      ],
      traps: [
        '🔥 <strong>V-Model ≠ מונחה סיכונים!</strong> מונחה סיכונים הוא המודל הספירלי (Spiral).',
        '🔥 ב-V-Model, תוכניות ה-<strong>System Test</strong> נכתבות ע"י <strong>הצוות העסקי של הלקוח</strong> (ולא המפתחים)!',
      ],
    },
    {
      id: 'c05-proto-iterative-spiral',
      title: 'אב-טיפוס ו"זחילה" (נוהל מפת"ח), תוספתי (Incremental), איטרטיבי וספירלי (Spiral)',
      titleEn: 'Prototyping, Incremental, Iterative & Spiral',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ה'],
      summary: 'גלישה מאב-טיפוס לבנה ותקן, 5 כללי נוהל מפת"ח, הבדל בין תוספתי לאיטרטיבי, ו-4 רביעי המודל הספירלי.',
      explanation: `
        <p><strong>1. אב-טיפוס (Prototyping):</strong> אינו עומד בפני עצמו אלא כתוספת למודל אחר. <strong>3 סוגים:</strong> (1) <strong>Mock-up</strong> (מערכת דמה — מסכים בלבד, לשכנוע הנהלה/RFP), (2) <strong>Throw-away</strong> (לזריקה — Quick &amp; Dirty לאפיון ואז נזרק), (3) <strong>Evolutionary</strong> (מתפתח למערכת הסופית).</p>
        <p><strong>🔥 "זחילה" / גלישה (תשפ"ב שאלה 18):</strong> מעבר בלתי מבוקר מ<strong>אב-טיפוס (לזריקה)</strong> אל <strong>בנה ותקן</strong> / אבולוציוני (מצב לא אידיאלי!). <strong>5 כללי נוהל מפת"ח למניעת זחילה:</strong> (1) רק <code>Single-user mode</code>, (2) הגבלת כמות רשומות ב-DB, (3) פיתוח על מחשבים אישיים, (4) לא לטפל בביצועים/גיבוי/התאוששות/תקשורת/Housekeeping, (5) ציון ב-RFP ודרישת כלי הסבה.</p>
        <p><strong>2. מודל תוספתי (Incremental) מול איטרטיבי (Iterative):</strong></p>
        <ul>
          <li><strong>Incremental (תוספתי):</strong> חלוקה מראש למספר חלקים ידוע (Builds); כל חלק בנוי במלואו ומתווסף. דרישות ארכיטקטוניות וסיכונים גבוהים נכנסים לחלק הראשון. דורש ממשקים מוגדרים מראש; אינטגרציה מייקרת את התהליך. (<em>מטאפורת המונה ליזה:</em> מציירים חלק-חלק מושלם).</li>
          <li><strong>Iterative (איטרטיבי):</strong> איטרציות בזמן קבוע; בכל סבב מעמיקים ומדייקים את כל המערכת (<em>סקיצה → צביעה → ציור מלא</em>). פחות תיעוד ויותר עיצוב; חיסרון: אין תאריך סיום מוגדר מראש.</li>
        </ul>
        <p><strong>3. המודל הספירלי (Spiral — Boehm 1988):</strong></p>
        <ul>
          <li><strong>מונחה סיכונים (Risk-driven)!</strong> בכל סבב (0.5–2 שנים) מבצעים 4 רביעים: (1) הגדרת מטרות ואילוצים, (2) <strong>ניתוח סיכונים ואב-טיפוס</strong>, (3) <strong>פיתוח לפי מפל המים</strong>, (4) שחרור גרסה ותכנון הסבב הבא.</li>
          <li><strong>צירים:</strong> ציר <strong>X = Go/NoGo</strong> (נחצה <strong>פעמיים בכל סבב</strong>: אחרי ניתוח סיכונים ואחרי הערכת המשתמשים!); ציר <strong>Y = עלות מצטברת (Cumulative Cost)</strong>.</li>
          <li><strong>מתי לבחור בו (תשפ"ה שאלה 19):</strong> פרויקט רחב היקף/יקר (למשל AI / חומרה+תוכנה / ביטחון), <strong>דרישות לא ברורות במלואן</strong>, ו<strong>סיכונים טכנולוגיים משמעותיים</strong>! חיסרון: דורש מומחי ניהול סיכונים ויוצר קושי חוזי.</li>
        </ul>
      `,
      examples: [
        'תשפ"ה שאלה 19: מערכת AI רחבת היקף, דרישות לא הוגדרו במלואן, סיכונים טכנולוגיים משמעותיים → <strong>מודל ספירלי (Spiral)</strong>!',
        'תשפ"ב שאלה 18: "בין אילו שני מודלים עלולה להיות גלישה מאחד לשני?" → <strong>מודל אב-טיפוס עלול להגיע לבנה ותקן</strong>.',
      ],
      traps: [
        '🔥 המילה <strong>"ניתוח סיכונים"</strong> או <strong>"סיכונים טכנולוגיים משמעותיים + דרישות לא ברורות"</strong> בשאלה מצביעה כמעט תמיד על <strong>המודל הספירלי (Spiral)</strong>!',
        'ציר X בספירלי (Go/NoGo) נחצה <strong>פעמיים</strong> בכל סבב, לא פעם אחת.',
      ],
      video: {
        title: 'SDLC Models: Waterfall vs V-Model vs Incremental vs Iterative vs Spiral',
        searchQuery: 'Waterfall vs V-Model vs Spiral vs Incremental Iterative SDLC explained',
        reason: 'השוואה ויזואלית מקלה לזכור מתי בוחרים בכל מודל במבחן.',
        url: '',
      },
    },
    {
      id: 'c05-agile-scrum-xp',
      title: 'Agile Manifesto, מתודולוגיית Scrum (תפקידים ו-4 ישיבות) ו-XP (קידוד בזוגות ו-Refactoring)',
      titleEn: 'Agile Manifesto, Scrum & Extreme Programming (XP)',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד'],
      summary: '4 ערכי המנשר של Agile, תפקידי וישיבות Scrum (ומי חייב להשתתף בכל אחת!), וההבדלים מול XP כולל הגדרת Refactoring.',
      explanation: `
        <p><strong>4 ערכי מנשר Agile (ה-Agile Manifesto — לשנן מה מעדיפים על פני מה!):</strong></p>
        <ol>
          <li><strong>אנשים ויחסי גומלין</strong> על פני תהליכים וכלים.</li>
          <li><strong>תוכנה עובדת</strong> על פני תיעוד מקיף.</li>
          <li><strong>שיתוף פעולה עם הלקוחות</strong> על פני משא ומתן חוזי.</li>
          <li><strong>תגובה לשינויים</strong> על פני <s>מעקב אחרי תוכנית</s>!</li>
        </ol>
        <p><strong>3 תפקידים ב-Scrum:</strong> <strong>Product Owner</strong> (מגדיר פיצ'רים, מתעדף Backlog, נקודת החלטה יחידה, אחראי על ROI), <strong>Scrum Master</strong> (Servant Leader, מסיר חסמים, אוכף תהליך), <strong>Development Team</strong> (5–10 אנשים, Self-organizing, Cross-functional).</p>
        <table class="data-table">
          <thead><tr><th>ישיבת Scrum</th><th>מתי וכמה זמן</th><th>מטרה ותוצר</th><th>משתתפי חובה (🔥 מוקש מבחן!)</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Sprint Planning</strong></td><td>תחילת ספרינט (~שעתיים לשבוע ספרינט)</td><td>בחירת Sprint Backlog + <strong>Task Breakout</strong> (ארכיטקטורה, רכיבים, משימות).</td><td>PO, Scrum Master, Dev Team (+לקוחות/הנהלה)</td></tr>
            <tr><td><strong>2. Daily Scrum</strong></td><td>כל יום בעמידה (<strong>15 דק' מקס'</strong>)</td><td>3 שאלות: אתמול, היום, חסמים. ללא דיונים!</td><td>Dev Team + Scrum Master (<strong>לא חובה ל-PO!</strong> הנהלה רק צופים)</td></tr>
            <tr><td><strong>3. Sprint Review</strong></td><td>יום אחרון <em>לפני</em> Retrospective</td><td>הצגת תוכנה עובדת, פידבק, עדכון Product Backlog.</td><td><strong>Dev Team, Scrum Master, PO ו-Stakeholders</strong></td></tr>
            <tr><td><strong>4. Sprint Retrospective</strong></td><td>יום אחרון <em>אחרי</em> Review</td><td>שיפור תהליך העבודה (מרחב בטוח!).</td><td><strong>Dev Team + Scrum Master בלבד!</strong> 🔥</td></tr>
          </tbody>
        </table>
        <p><strong>Scrum מול XP (Extreme Programming — תשפ"ב שאלות 2, 8):</strong></p>
        <ul>
          <li><strong>משותף ל-Scrum ו-XP:</strong> שחרור גרסאות קטנות, פגישה יומית בעמידה, תקשורת שוטפת בין מתכנת/לקוח/משתמש.</li>
          <li><strong>ייחודי ל-XP (לא חלק מ-Scrum):</strong> <strong>קידוד בזוגות (Pair Programming)</strong>, TDD, Continuous Integration, Refactoring אינטנסיבי.</li>
          <li><strong>🔥 Refactoring (ארגון מחדש של קוד):</strong> שיפור מבנה וקריאות הקוד הפנימי <strong>בלי לשנות את ההתנהגות החיצונית שלו</strong> (למשל: חלוקה לפונקציות, מתן שמות ברורים למשתנים, שינוי סדר פרמטרים). <strong>אופטימיזציה של פעולות הקוד (ביצועים) אינה מהווה Refactoring!</strong> (תשפ"ב שאלה 2).</li>
        </ul>
      `,
      examples: [
        'תשפ"ד שאלה 15: "מי חייב להשתתף בישיבת Retrospective ב-SCRUM?" → <strong>Development team, Scrum Master</strong> (בלי PO ו-Stakeholders כדי לשמור על מרחב בטוח!).',
        'תשפ"ב שאלה 15: "איזה מהבאים אינו אחד מ-4 ערכי Agile?" → <strong>מעקב אחרי תכנית</strong> (הערך הוא תגובה לשינויים על פני מעקב אחרי תוכנית!).',
        'תשפ"ב שאלה 8: "מה לא משותף ל-Scrum ו-XP?" → <strong>קידוד בזוגות (Pair Programming)</strong>.',
      ],
      traps: [
        '🔥 <strong>Retrospective:</strong> חובה רק <strong>Development Team + Scrum Master</strong>! (ב-Sprint Review חובה גם PO ו-Stakeholders).',
        '🔥 <strong>Refactoring ≠ אופטימיזציה של ביצועים!</strong> אופטימיזציה משנה לוגיקה/אלגוריתם למהירות; Refactoring משפר מבנה, שמות וקריאות.',
      ],
    },
  ],
});
