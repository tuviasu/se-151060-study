window.SE_APP.registerTopic({
  id: 't03-uml-diagrams',
  order: 3,
  icon: '📐',
  title: 'תרשימי UML (Use Case, Activity, Class, Sequence)',
  subtitle: 'הגדרת UML, Structure vs Behavior, כיווני include/extend, ירושת שחקנים, Fork/Join, Flow Final vs Activity Final, חוזק קשרים ומתודות ב-Sequence',
  lectureRef: 'הרצאה 3 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (3–5 שאלות בכל מבחן!)',
  whyCritical: 'הנושא בעל המשקל הכבד ביותר בבחינות (לעיתים עד 25 נקודות במבחן אחד!). השאלות כוללות ניתוח תרשימים גרפיים, זיהוי שחקנים שמפעילים Use Case, הבנת Flow Final מול Activity Final, קשרי מחלקות וקריאת Sequence Diagrams.',
  concepts: [
    {
      id: 'c03-uml-overview',
      title: 'הגדרת UML וחלוקת 14 התרשימים (Structure מול Behavior)',
      titleEn: 'UML Definition & Diagram Taxonomy',
      priority: 'critical',
      examTags: ['תשפ"ד', 'תשפ"ה'],
      summary: 'שפת מידול סטנדרטית (לא מתודולוגיית פיתוח!) המחולקת לתרשימי מבנה סטטיים (Structure) ותרשימי התנהגות דינמיים (Behavior).',
      explanation: `
        <p><strong>מהו UML (Unified Modeling Language)?</strong> שפה סטנדרטית למידול גרפי או מילולי של מערכות תוכנה מונחות עצמים (OOP), המגדירה כללים וסטנדרטים לשרטוט דיאגרמות. פותחה ע"י <strong>Grady Booch, James Rumbaugh, Ivar Jacobson</strong> ומתוקננת ע"י <strong>OMG</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Structure Diagrams (מבנה — Static, 7 תרשימים)</th><th>Behavior Diagrams (התנהגות — Dynamic, 7 תרשימים)</th></tr></thead>
          <tbody>
            <tr>
              <td>
                <strong>Class Diagram</strong>, Object, Component, Composite Structure, Deployment, Package, Profile.
              </td>
              <td>
                <strong>ישירים (3):</strong> <strong>Use Case</strong>, <strong>Activity</strong>, State Machine.<br/>
                <strong>Interaction (תת-קבוצה של Behavior, 4):</strong> <strong>Sequence</strong>, Communication, Interaction Overview, Timing.
              </td>
            </tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ד שאלה 9: "איזו דיאגרמה איננה כלולה ב-UML Behavior Diagram?" → <strong>Class Diagram</strong> (היא Structure Diagram!).',
        'תשפ"ה שאלה 4: UML הוא <strong>שפה סטנדרטית למידול</strong> — לא מתודולוגיית פיתוח, לא מוגבל רק למחלקות, ולא "שם כולל לכל הדיאגרמות כולל DFD" (DFD בכלל אינו חלק מ-UML!).',
      ],
      traps: [
        '🔥 <strong>DFD ו-Context Diagram אינם חלק מ-UML!</strong> זה היה מסיח מובהק בתשפ"ה שאלה 4 שסטודנטים רבים נפלו בו.',
        '<strong>Sequence Diagram</strong> היא תת-סוג (Interaction) של <strong>Behavior Diagram</strong>, לא Structure.',
      ],
    },
    {
      id: 'c03-use-case',
      title: 'Use Case Diagram: שחקנים, ירושה, <<include>>, <<extend>> ותיעוד',
      titleEn: 'Use Case Diagrams & Documentation',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'החוקים הקריטיים ביותר ב-UML: כיווני החצים ההפוכים בין include ל-extend, ירושת שחקנים, ומקום התיעוד בטבלה.',
      explanation: `
        <p><strong>Use Case Diagram</strong> מתאר את הדרישות הפונקציונליות העיקריות של המערכת. כל Use Case הוא <strong>יחידה עסקית שלמה העומדת בזכות עצמה</strong> (למשל "משיכת כסף"), ולא תת-צעד טכני ("הכנסת כרטיס").</p>
        <table class="data-table">
          <thead><tr><th>קשר</th><th>כיוון החץ וצורתו</th><th>משמעות עסקית</th><th>איפה מתועד בטבלת התיעוד?</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>&lt;&lt;include&gt;&gt;</strong><br>(הכלה — חובה/תמיד)</td>
              <td>חץ מקווקו <strong>מהבסיסי אל המוכל</strong>:<br><code>Base ---&lt;&lt;include&gt;&gt;---&gt; Included</code></td>
              <td>הפעלת Base <strong>תמיד</strong> גוררת הפעלת Included. כל שחקן שמפעיל Base מפעיל בהכרח גם את Included!</td>
              <td>ב-<strong>Main Flow</strong> של המקרה הבסיסי (Base).</td>
            </tr>
            <tr>
              <td><strong>&lt;&lt;extend&gt;&gt;</strong><br>(הרחבה — אופציונלי)</td>
              <td>חץ מקווקו <strong>מהמרחיב אל הבסיסי</strong> (הפוך!):<br><code>Extension ---&lt;&lt;extend&gt;&gt;---&gt; Base</code></td>
              <td>הפעלת Base <strong>יכולה (בנסיבות מסוימות)</strong> לגרור את Extension. שחקן שמפעיל Base יכול לגרום להפעלת Extension!</td>
              <td>ב-<strong>Alternate Flow</strong> של המקרה הבסיסי (Base) <strong>וגם בטבלת תיעוד נפרדת משלו</strong> (Extension)!</td>
            </tr>
            <tr>
              <td><strong>ירושת שחקנים</strong><br>(Actor Generalization)</td>
              <td>קו רציף + משולש ריק <strong>מהבן אל האב</strong>:<br><code>בן ───▷ אב</code></td>
              <td>הבן יורש את <strong>כל</strong> ה-Use Cases של האב. <strong>האב לא יורש מהבן!</strong></td>
              <td>שדה Actors בתיעוד.</td>
            </tr>
            <tr>
              <td><strong>ירושת Use Cases</strong></td>
              <td>קו רציף + משולש ריק <strong>מהבן אל האב</strong>:<br><code>בן ───▷ אב</code></td>
              <td>הבן הוא סוג ספציפי של האב. שחקן שמקושר לאב יכול להפעיל גם את הבנים.</td>
              <td>טבלאות תיעוד נפרדות.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>שדות טבלת תיעוד מלאה (Full Use Case):</strong> Name, Short Description, Pre-Conditions, Post-Conditions, <strong>Main Flow</strong>, <strong>Alternate Flows</strong> (חלופות תקינות), <strong>Exception Flows</strong> (שגיאות/חריגות).</p>
      `,
      diagramSvg: `
        <svg viewBox="0 0 620 215" width="600" height="205" xmlns="http://www.w3.org/2000/svg" dir="ltr">
          <rect x="135" y="10" width="465" height="195" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="585" y="28" text-anchor="end" font-size="12" font-weight="700" fill="#854d0e">System</text>
          <!-- Parent Actor -->
          <circle cx="55" cy="40" r="10" fill="none" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="50" x2="55" y2="75" stroke="#991b1b" stroke-width="2"/>
          <line x1="40" y1="60" x2="70" y2="60" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="75" x2="43" y2="92" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="75" x2="67" y2="92" stroke="#991b1b" stroke-width="2"/>
          <text x="55" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">לקוח (אב)</text>
          <!-- Child Actor -->
          <circle cx="55" cy="145" r="10" fill="none" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="155" x2="55" y2="177" stroke="#991b1b" stroke-width="2"/>
          <line x1="40" y1="164" x2="70" y2="164" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="177" x2="43" y2="192" stroke="#991b1b" stroke-width="2"/>
          <line x1="55" y1="177" x2="67" y2="192" stroke="#991b1b" stroke-width="2"/>
          <text x="55" y="207" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">חבר מועדון (בן)</text>
          <!-- Generalization Arrow Child -> Parent -->
          <line x1="55" y1="133" x2="55" y2="119" stroke="#991b1b" stroke-width="2"/>
          <polygon points="55,109 49,120 61,120" fill="#ffffff" stroke="#991b1b" stroke-width="1.8"/>
          <!-- Use Cases -->
          <ellipse cx="260" cy="68" rx="82" ry="26" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>
          <text x="260" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">קניית מוצרים (Base)</text>
          <ellipse cx="495" cy="68" rx="80" ry="26" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="495" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">צפייה במוצרים</text>
          <ellipse cx="320" cy="162" rx="84" ry="26" fill="#eff6ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="320" y="166" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">שימוש בקופונים</text>
          <!-- Associations -->
          <line x1="75" y1="62" x2="178" y2="68" stroke="#334155" stroke-width="1.6"/>
          <line x1="75" y1="164" x2="236" y2="162" stroke="#334155" stroke-width="1.6"/>
          <!-- Include: Base -> Included -->
          <line x1="342" y1="68" x2="412" y2="68" stroke="#059669" stroke-width="1.8" stroke-dasharray="5,4"/>
          <polyline points="404,63 414,68 404,73" fill="none" stroke="#059669" stroke-width="1.8"/>
          <text x="378" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">&lt;&lt;include&gt;&gt;</text>
          <!-- Extend: Extension -> Base -->
          <line x1="300" y1="136" x2="274" y2="96" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5,4"/>
          <polyline points="272,106 273,95 282,101" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
          <text x="342" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">&lt;&lt;extend&gt;&gt;</text>
        </svg>`,
      examples: [
        'תשפ"ה שאלה 1: אם <code>C2 ---&lt;&lt;extend&gt;&gt;---&gt; E2</code> ו-<code>C2 ---&lt;&lt;include&gt;&gt;---&gt; F2</code>, אז שחקן G2 שמפעיל את E2 עלול לגרום להרחבה C2 שכוללת תמיד את F2 — לכן גם G2 וגם A2 וגם H2 יכולים לגרום להפעלת F2!',
        'תשפ"ד שאלה 8 ו-תשפ"ב שאלה 11: שחקן B עם חץ ירושה <code>B ──▷ C</code> הוא הבן של C, ולכן B יורש את F של C. אבל אם <code>L ──▷ C</code> אז L הוא הבן ו-B (אם החץ מ-C ל-B) הוא האב ולכן B לא יורש מ-C! תמיד לבדוק לאן מצביע המשולש הריק!',
      ],
      traps: [
        '🔥 <strong>מוקש #1 — כיוון extend:</strong> החץ ב-<code>&lt;&lt;extend&gt;&gt;</code> תמיד מהאופציונלי אל הבסיסי! אם כתוב "ניתן להשתמש בקופונים בזמן קנייה", החץ הוא מ"שימוש בקופונים" אל "קניית מוצרים" (תשפ"ד שאלה 10).',
        '🔥 <strong>מוקש #2 — חצי ירושת שחקנים:</strong> המשולש הריק מצביע אל <strong>האב</strong>. הבן יורש מהאב, לא האב מהבן!',
        '🔥 <strong>מוקש #3 — תיעוד extend:</strong> אם <code>B ---&lt;&lt;extend&gt;&gt;---&gt; A</code>, אז B מתועד ב-<strong>Alternate Flow של A</strong> + טבלת תיעוד נפרדת של B (תשפ"ה שאלה 17).',
      ],
      video: {
        title: 'UML Use Case Diagram — Include vs Extend & Actor Generalization',
        searchQuery: 'UML Use Case Diagram include vs extend arrow direction explained',
        reason: 'הבחנה ויזואלית של כיווני החצים ב-include, extend וירושה מונעת טעויות של 10–15 נקודות במבחן.',
        url: '',
      },
    },
    {
      id: 'c03-activity-diagram',
      title: 'Activity Diagram: Fork/Join, Decision/Merge, Swimlanes ו-Flow Final vs Activity Final',
      titleEn: 'UML Activity Diagram',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'תרשים דינמי לתיאור Workflow ולוגיקה של מקרה שימוש, כולל מקביליות, סנכרון והבדל קריטי בין שני צמתי סיום.',
      explanation: `
        <p><strong>מרכיבי Activity Diagram וכללי הברזל:</strong></p>
        <table class="data-table">
          <thead><tr><th>אלמנט</th><th>צורה</th><th>כלל התנהגות מדויק</th></tr></thead>
          <tbody>
            <tr><td><strong>Initial Node</strong></td><td>עיגול שחור מלא (●)</td><td>נקודת התחלה — <strong>אחת בלבד בתרשים!</strong></td></tr>
            <tr><td><strong>Activity Final Node</strong></td><td>עיגול מלא מוקף טבעת (◉)</td><td>יכולים להיות כמה. <strong>ברגע שזרימה אחת מגיעה אליו — כל התהליך כולו נעצר מיד</strong> (כולל זרועות מקבילות שעוד לא סיימו!).</td></tr>
            <tr><td><strong>Flow Final Node</strong></td><td>עיגול עם X בתוכו (⊗)</td><td><strong>מסיים את הזרוע (Flow) הספציפית בלבד</strong>, בלי לעצור זרועות מקבילות אחרות! התהליך נגמר רק כשכל הזרועות מסתיימות.</td></tr>
            <tr><td><strong>Decision Node</strong></td><td>מעוין (1 נכנס → 2+ יוצאים)</td><td>פיצול תנאי (IF/ELSE) עם <strong>Guards</strong> בסוגריים מרובעים <code>[rush order]</code>.</td></tr>
            <tr><td><strong>Merge Node</strong></td><td>מעוין (2+ נכנסים → 1 יוצא)</td><td>איחוד חלופות ביחס <strong>OR</strong> (מספיק זרם אחד נכנס כדי להמשיך).</td></tr>
            <tr><td><strong>Fork Node</strong></td><td>קו סנכרון עבה (1 נכנס → 2+ יוצאים)</td><td>פיצול לפעילויות <strong>מקבילות</strong> המתחילות בו-זמנית.</td></tr>
            <tr><td><strong>Join Node</strong></td><td>קו סנכרון עבה (2+ נכנסים → 1 יוצא)</td><td>סנכרון ביחס <strong>AND</strong> — מחכה ש<strong>כל</strong> הפעילויות המקבילות יסתיימו לפני המשך!</td></tr>
            <tr><td><strong>Swimlanes</strong></td><td>עמודות/שורות מופרדות</td><td>הפרדת <strong>אחריות</strong> בין מבצעים/רכיבים — <strong>לא</strong> מציין מקביליות!</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ה שאלה 5: שלושה טבחים מכינים מנות במקביל וכולן חייבות להיות מוכנות לפני ההגשה → לפני 3 הפעילויות <strong>FORK</strong>, אחריהן <strong>JOIN</strong>.',
        'תשפ"ד שאלה 11 (שאלת המבחן המפורסמת!): בתרשים עם FORK לשני מסלולים מקבילים ו-JOIN בסוף, אם מחליפים את ה-JOIN בצמתי סיום: רק כאשר <strong>שני המסלולים מסתיימים ב-Flow Final (⊗)</strong> מובטח שכל הפעילויות יתבצעו! אם אחד מהם מסתיים ב-Activity Final (◉), המסלול המהיר יותר יפיל את השני לפני שיסתיים!',
        'תשפ"ג שאלה 3: קו סנכרון עבה עם חץ 1 נכנס וחץ 1 יוצא (<code>NewActivity1 → | → NewActivity2</code>) — <strong>אין לו שום משמעות!</strong> (לא Fork ולא Join).',
        'תשפ"ב שאלה 6: ספירת תסריטים (תרחישים): ב-Fork שתי הזרועות תמיד מתבצעות יחד, ורק Decision אחד עם 2 ענפים (<code>[rush]</code> / <code>[else]</code>) יוצר <strong>2 תסריטים</strong>.',
      ],
      traps: [
        '🔥 <strong>Flow Final (⊗) vs Activity Final (◉):</strong> זהו ההבדל שפתר את שאלה 11 בתשפ"ד! ◉ עוצר את כל הדיאגרמה מיד; ⊗ עוצר רק את הזרם שלו.',
        '🔥 <strong>Swimlanes ≠ מקביליות:</strong> Swimlanes משמשים לחלוקת אחריות בלבד; למקביליות חובה FORK/JOIN.',
        '🔥 <strong>שגיאות נפוצות בתרשים:</strong> פיצול מ-Activity בלי Decision/Fork, איחוד לתוך Activity בלי Merge/Join, או פעילות סופית ללא חץ לסיום.',
      ],
      video: {
        title: 'Activity Diagram — Fork vs Decision & Flow Final vs Activity Final',
        searchQuery: 'UML Activity Diagram Fork Join vs Decision Merge Flow Final',
        reason: 'הבנת ההתנהגות של טוקנים במקביליות וב-Flow Final פותרת שאלות מורכבות בקלות.',
        url: '',
      },
    },
    {
      id: 'c03-class-sequence',
      title: 'Class Diagram (נראות, חוזק קשרים, ריבוי) ו-Sequence Diagram',
      titleEn: 'Class Diagram & Sequence Diagram',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ה'],
      summary: 'סדר חוזק הקשרים בין מחלקות (Dependency הכי חלש!), סימוני נראות וריבוי, והסקת מתודות מחלקה מתוך Sequence Diagram.',
      explanation: `
        <p><strong>1. Class Diagram (תרשים מחלקות — Structure/Static):</strong></p>
        <ul>
          <li><strong>סימוני נראות ומאפיינים:</strong> <code>+</code> Public, <code>-</code> Private (מחלקה חיצונית <strong>לא</strong> יכולה לגשת ישירות!), <code>#</code> Protected, <code>~</code> Package, <code>/</code> Derived (מחושב), <u>קו תחתון</u> = Static, <em>נטוי (Italic)</em> = Abstract.</li>
          <li><strong>סדר חוזק הקשרים (מהחלש לחזק — קריטי למבחן!):</strong>
            <ol>
              <li><strong>Dependency (תלות — הכי חלש! 🔥):</strong> חץ מקווקו (<code>---&gt;</code>). קשר זמני (פרמטר, ערך מוחזר, משתנה מקומי, קריאה סטטית). אין שדה קבוע.</li>
              <li><strong>Association (שיוך):</strong> קו רציף (חד/דו-כיווני). קשר קבוע (מצביע/שדה במחלקה) + <strong>Multiplicity</strong> (למשל <code>1..*</code> = אחד או יותר, כלומר חייב לפחות מופע אחד!).</li>
              <li><strong>Aggregation (צבירה — "has-a" חלש):</strong> מעוין ריק. הכלה ללא תלות חיים.</li>
              <li><strong>Composition (הרכבה — "part-of" חזק):</strong> מעוין מלא. הכלה עם <strong>תלות חיים</strong> (אם האב נמחק, החלק נמחק).</li>
              <li><strong>Generalization / Realization (ירושה / מימוש ממשק):</strong> משולש ריק (קו רציף לירושה, מקווקו למימוש ממשק).</li>
            </ol>
          </li>
        </ul>
        <p><strong>2. Sequence Diagram (תרשים רצף — Behavior / Interaction):</strong></p>
        <ul>
          <li>מציג אינטראקציה בין <strong>אובייקטים (Lifelines)</strong> לאורך ציר הזמן (מלמעלה למטה).</li>
          <li><strong>כלל הזהב להסקת מתודות (תשפ"ב שאלה 13!):</strong> כל <strong>חץ קריאה (קו רציף מלא)</strong> ש<strong>נכנס אל אובייקט</strong> מטיפוס מחלקה <code>X</code> (כולל קריאה עצמית — self-call!) מעיד שמתודה זו <strong>חייבת להימצא במחלקה <code>X</code></strong>!</li>
          <li><strong>חץ מקווקו חוזר</strong> הוא <em>ערך מוחזר (Return)</em> — <strong>לא מתודה</strong> (למשל <code>evaluation</code> בחץ מקווקו אינה מתודה של Account!).</li>
          <li><strong>תנאי בסוגריים מרובעים</strong> (כמו <code>[OK]</code>) הוא <strong>Guard</strong> — לא שם מתודה!</li>
          <li>חץ עם <code>&lt;&lt;create&gt;&gt;</code> מסמל יצירת אובייקט חדש (Constructor).</li>
        </ul>
      `,
      examples: [
        'תשפ"ה שאלה 15: "איזה קשר ב-UML הוא החלש ביותר בין שתי מחלקות?" → <strong>Dependency</strong> (קשר זמני).',
        'תשפ"ב שאלה 10 (Class Diagram): אם ב-Librarian השדה <code>-name</code> הוא Private → Transaction לא יכול לגשת אליו ישירות; אם הריבוי בצד Book הוא <code>1..*</code> → ל-Librarian חייב להיות לפחות Book אחד (לא יכול 0); אם אין קשר מ-Student אל Book → Student לא יכול להפעיל <code>Book.updateStatus()</code> → התשובה: "אף תשובה אינה נכונה"!',
        'תשפ"ב שאלה 13 (Sequence Diagram): אם אל <code>a1:Account</code> נכנסים <code>xfer()</code> ו-<code>[OK] minus()</code> ואל <code>a2:Account</code> נכנס <code>plus()</code>, בעוד <code>check()</code> נכנס אל <code>john:Person</code> ו-<code>evaluation</code> הוא חץ מקווקו חוזר → המתודות שחייבות להיות ב-<code>Account</code> הן <strong>xfer(), plus(), minus()</strong> בלבד!',
      ],
      traps: [
        '🔥 <strong>ב-Sequence Diagram:</strong> רק חצים רציפים <em>הנכנסים</em> לאובייקט הם מתודות של המחלקה שלו! חץ יוצא הוא מתודה של מחלקת היעד; חץ מקווקו הוא ערך מוחזר; <code>[OK]</code> הוא Guard!',
        '🔥 <strong>ב-Class Diagram:</strong> בדוק תמיד 3 פרטים קטנים: סימן <code>-</code> (Private), כיוון החץ (חד-כיווני), והריבוי <code>1..*</code> (לפחות 1) מול <code>0..*</code> (מותר 0)!',
      ],
      video: {
        title: 'Class Diagram Relationships & Sequence Diagram Tutorial',
        searchQuery: 'UML Class Diagram Association Aggregation Composition Dependency Sequence Diagram',
        reason: 'הבנת ההבדלים בין הקשרים ואיך לקרוא Lifelines ב-Sequence Diagram.',
        url: '',
      },
    },
  ],
});
