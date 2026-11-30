window.SE_APP.registerTopic({
  id: 't02-requirements-quality',
  order: 2,
  icon: '📋',
  title: 'הגדרת דרישות, מאפייני איכות (פנימי/חיצוני) ו-Agile Requirements',
  subtitle: 'פונקציונליות מול לא-פונקציונליות, HC/IC/MC/PR, איכות חיצונית מול פנימית, Personas, Epics/Features/User Stories, INVEST, MoSCoW, Story Points',
  lectureRef: 'הרצאה 2 + סיכום + מבחני תשפ"ג–תשפ"ה',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (2–4 שאלות בכל מבחן!)',
  whyCritical: 'אחד הנושאים הרווחיים והחוזרים ביותר במבחנים: כמעט בכל מבחן מופיעה שאלה על דרישה פונקציונלית מול לא-פונקציונלית, שאלת מלכודת על מאפייני איכות חיצוניים/פנימיים, ושאלות על Epics, MoSCoW, INVEST ו-Story Points.',
  concepts: [
    {
      id: 'c02-func-nonfunc',
      title: 'דרישות פונקציונליות מול לא-פונקציונליות (Constraints, PR, QA)',
      titleEn: 'Functional vs Non-Functional Requirements',
      priority: 'critical',
      examTags: ['תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'פונקציונליות = "מה" המערכת עושה; לא-פונקציונליות = "איך" ובאילו אילוצים/ביצועים/איכות היא פועלת.',
      explanation: `
        <p><strong>מערכת איכותית</strong> נמדדת ביכולתה לתת מענה ל<strong>דרישות מפורשות ומשתמעות</strong> של בעלי העניין (משתמשים, לקוחות, מנתחי שוק, גורמי חקיקה, מהנדסים ומנהלים).</p>
        <ul>
          <li><strong>דרישות פונקציונליות (Functional):</strong> מגדירות את <strong>המשימות שעל התוכנה להשלים</strong> — <em>מה</em> המערכת עושה: חישובים, מניפולציות מידע, תהליכים עסקיים, הוספת לקוח, שליחת התראה, חישוב הכנסות.</li>
          <li><strong>דרישות לא-פונקציונליות (Non-Functional):</strong> קריטריונים השופטים את <em>אופן הפעלת</em> המערכת. נחלקות ל-3 קטגוריות:
            <ol>
              <li><strong>אילוצים (Constraints)</strong> — מגבילים את חופש בחירת הפתרון:
                <ul>
                  <li><code>HC (Hardware Constraint)</code> — אילוץ חומרה / מבנה חומרה שנקבע מראש (למשל: בקר עצמאי לכל מעלית).</li>
                  <li><code>IC (Implementation Constraint)</code> — אילוץ מימוש שנקבע מראש: אלגוריתם, שפה, מבנה נתונים או שימוש חוזר (למשל: אלגוריתם הדרך הקצרה תוך מניעת הרעבה).</li>
                  <li><code>MC (Management Constraint)</code> — אילוץ ניהולי: תקציב, לו"ז, משאבים, תקנים ורגולציה (למשל: בדיקה כל 6 חודשים לפי תקנות משרד העבודה).</li>
                </ul>
              </li>
              <li><strong>דרישות ביצועים (PR – Performance Requirements):</strong> פרמטרים מדידים — זמן תגובה ("תוך פחות מ-2 שניות"), נפח אחסון, ניצולת CPU.</li>
              <li><strong>מאפייני איכות (QA – Quality Attributes):</strong> חיצוניים ופנימיים (ראו מושג נפרד מיד בהמשך!).</li>
            </ol>
          </li>
        </ul>
        <p><strong>הערת מבחן (תשפ"ד שאלה 16 — סיווג ארגוני ישן של דרישות):</strong></p>
        <ul>
          <li><strong>דרישת תע"ש (תוכנית עבודה שנתית):</strong> דרישה מהותית/פרויקטאלית המתוכננת מראש במסגרת תוכנית שנתית (למשל: "בתוכנית שנתית עלתה דרישה לשדרג את האבטחה של המערכת לתקן IEEE").</li>
          <li><strong>דרישת מערכת:</strong> דרישה בסיסית הנובעת מאפיון המערכת עצמה.</li>
          <li><strong>דרישה שוטפת:</strong> בקשת שינוי/תחזוקה שוטפת העולה במהלך העבודה היומיומית.</li>
        </ul>
      `,
      examples: [
        'לא-פונקציונלית (תשפ"ה q20): "המערכת צריכה להגיב לשאילתות משתמש תוך פחות מ-2 שניות" (PR — ביצועים).',
        'פונקציונליות (תשפ"ה q20): "לאפשר להוסיף לקוחות חדשים", "לשלוח התראות על הזמנות", "לחשב סך הכנסות חודשיות".',
      ],
      traps: [
        'שאלה קלאסית בתשפ"ג (q7): אילוץ חומרה (HC) ומאפייני איכות פנימיים הם דרישות <strong>לא-פונקציונליות</strong> — לא פונקציונליות!',
        'שימו לב לניסוח "בתוכנית שנתית עלתה דרישה..." → זוהי <strong>דרישת תע"ש</strong> (תוכנית עבודה שנתית)!',
      ],
    },
    {
      id: 'c02-quality-attributes',
      title: 'מאפייני איכות תוכנה: חיצוניים (External) מול פנימיים (Internal)',
      titleEn: 'External vs Internal Quality Characteristics',
      priority: 'critical',
      examTags: ['תשפ"ד'],
      summary: '6 מאפיינים חיצוניים (מורגשים ע"י המשתמש) מול 4 מאפיינים פנימיים (מעניינים את המפתחים והמנהלים).',
      explanation: `
        <p>זו אחת השאלות הכי "מוקשיות" במבחן (בתשפ"ד שאלה 1 נתנו איור עם שני מאפיינים שהוחלפו ביניהם!). חייבים לשנן את החלוקה המדויקת של הקורס:</p>
        <table class="data-table">
          <thead><tr><th>מאפיינים חיצוניים — External (6)<br><small>מעניינים את המשתמש הסופי</small></th><th>מאפיינים פנימיים — Internal (4)<br><small>מעניינים את המתכנתים והמנהלים</small></th></tr></thead>
          <tbody>
            <tr>
              <td>
                <ol style="margin:0;padding-right:18px">
                  <li><strong>Correctness (נכונות):</strong> ללא אי-הבנות במפרט, עיצוב ויישום.</li>
                  <li><strong>Usability (שמישות):</strong> קלות למידה ושימוש.</li>
                  <li><strong>Efficiency (יעילות) 🔥:</strong> שימוש מינימלי במשאבים (זיכרון/זמן). <em>חיצוני כי המשתמש מרגיש את זמן התגובה!</em></li>
                  <li><strong>Reliability (אמינות) 🔥:</strong> יכולת להמשיך לעבוד גם אם יש <em>כשלים מעטים</em>.</li>
                  <li><strong>Integrity (שלמות):</strong> מניעת שימוש בלתי מורשה או לא תקין.</li>
                  <li><strong>Robustness (יציבות):</strong> תפקוד תקין בנוכחות <em>קלטים לא חוקיים</em>.</li>
                </ol>
              </td>
              <td>
                <ol style="margin:0;padding-right:18px">
                  <li><strong>Maintainability (תחזוקה):</strong> קלות שינוי או הוספת תכונות.</li>
                  <li><strong>Flexibility (גמישות):</strong> הרחבה/שינוי לשימושים או סביבות אחרות.</li>
                  <li><strong>Portability (ניידות):</strong> קלות העברה לסביבה אחרת.</li>
                  <li><strong>Reusability (שימוש חוזר) 🔥:</strong> שימוש בחלקי המערכת במערכות אחרות.</li>
                </ol>
              </td>
            </tr>
          </tbody>
        </table>
        <p><strong>קטגוריות שאלות QA נוספות:</strong> <code>Who</code>=Security, <code>Where</code>=Location, <code>When</code>=Timing, <code>How Fast</code>=Performance, <code>How Easy</code>=Usability, <code>How Many</code>=Scalability, <code>How Often</code>=Frequency, <code>How Legal</code>=Legal/Regulatory.</p>
      `,
      examples: [
        'שיטת זיכרון מהירה ל-4 הפנימיים ("פ-ת-ג-נ-ש" / 4 ה-bility של מפתחים): <strong>M</strong>aintainability, <strong>F</strong>lexibility, <strong>P</strong>ortability, <strong>R</strong>eusability — כולם קשורים לעבודת הפיתוח והקוד.',
        'במבחן תשפ"ד שאלה 1: שמו את <code>Reusability</code> בתוך External ואת <code>Reliability</code> בתוך Internal — ואלו בדיוק שני המאפיינים השגויים!',
      ],
      traps: [
        '🔥 <strong>מוקש #1: Efficiency (יעילות) היא חיצונית!</strong> סטודנטים רבים חושבים שזיכרון/CPU זה "פנימי", אבל בקורס מדגישים שזה חיצוני כי המשתמש מרגיש את הביצועים.',
        '🔥 <strong>מוקש #2: Reliability (אמינות) היא חיצונית, ואילו Reusability (שימוש חוזר) היא פנימית!</strong>',
        '🔥 <strong>מוקש #3:</strong> הבדל בין <code>Reliability</code> (התמודדות עם כשלים/תקלות מעטים) לבין <code>Robustness</code> (התמודדות עם קלטים לא חוקיים).',
      ],
      video: {
        title: 'מאפייני איכות תוכנה — Functional & Non-Functional Quality Attributes',
        searchQuery: 'Software Quality Attributes Internal vs External Functional Non Functional',
        reason: 'עוזר להמחיש את ההבדל בין אמינות, יציבות, יעילות ותחזוקתיות.',
        url: '',
      },
    },
    {
      id: 'c02-user-understanding',
      title: 'הבנת המשתמש (Personas, Scenarios, User Stories), Context Diagram ו-Feature Creep',
      titleEn: 'Personas, Scenarios, Traceability & Feature Creep',
      priority: 'high',
      examTags: [],
      summary: 'מה-Persona אל ה-Scenario אל ה-User Story וה-Feature, ניהול שינויים מבוקר ומניעת זחילת פיצ׳רים.',
      explanation: `
        <p><strong>שרשרת הבנת המשתמש (Sommerville):</strong> <code>Personas</code> (מעוררים השראה ל-) → <code>Scenarios</code> (מפותחים ל-) → <code>User Stories</code> (מגדירים את) → <code>Features</code> (שעשויים להצית Scenarios חדשים).</p>
        <ul>
          <li><strong>Context Diagram:</strong> מציגה את <strong>גבולות המערכת</strong> ואת הישויות/מערכות החיצוניות המתקשרות איתה.</li>
          <li><strong>Requirement (Waterfall) מול Feature (Agile):</strong> Requirement = אמירה פורמלית מפורטת ב-<strong>SRS</strong> בתחילת הפרויקט (<em>מה</em> המערכת עושה); Feature = קבוצת User Stories איטרטיבית ב-Backlog המתמקדת ב<strong>ערך למשתמש</strong>.</li>
          <li><strong>Personas (פרסונות):</strong> דמויות משתמשים מדומיינות (Personalization, Job, Education, Relevance) — עוזרות לצוות <strong>להזדהות (Empathize)</strong>, למנוע פיצ'רים מיותרים ולמנוע הנחות לא מבוססות.</li>
          <li><strong>תבנית User Story הקלאסית בקורס:</strong> <code>As a &lt;user role&gt;, I want &lt;goal/desire&gt; so that &lt;benefit&gt;.</code></li>
          <li><strong>Traceability (עקיבות):</strong> קישור כל דרישה ליעד עסקי, אלמנט עיצובי ומקרה בדיקה.</li>
          <li><strong>תהליך מבוקר לשינוי דרישה:</strong> בקשת שינוי → ניתוח השפעות (טכנית, תקציבית, לו"ז, עסקית) → החלטה (Accept / Reject / Postpone) → יישום ע"י <strong>אחראי מוגדר</strong>.</li>
          <li><strong>Feature Creep (זחילת תכונות):</strong> הוספת פיצ'רים לפי בקשות בלי לבחון פגיעה בפשטות ובשימושיות. <strong>3 סיבות עיקריות:</strong> (1) מנהלי מוצר חוששים לומר "לא", (2) ניסיון להשתוות למתחרים, (3) ניסיון לרצות במקביל משתמשים מתחילים ומנוסים.</li>
        </ul>
      `,
      examples: [
        'דוגמת User Story: "As a student, I want to filter questions by topic so that I can focus on my weak areas before the exam."',
      ],
      traps: [
        'Scenario הוא תיאור בשפה טבעית של שימוש במערכת — הוא <strong>אינו</strong> System Specification מפורט!',
        'מחקר משתמשים ו-Scenarios מראים איך עובדים כיום, ולכן לבדם כמעט אינם מובילים לחדשנות (נדרשת חשיבה יצירתית).',
      ],
    },
    {
      id: 'c02-agile-req-tools',
      title: 'היררכיית Agile (Epics → Features → User Stories), INVEST, MoSCoW ו-Story Points',
      titleEn: 'Epics, INVEST, MoSCoW, Story Points & Planning Poker',
      priority: 'critical',
      examTags: ['תשפ"ה'],
      summary: 'המבנה ההיררכי של דרישות ב-Agile וכל כלי האיכות, התיעדוף וההערכה שחזרו 3 פעמים במבחן תשפ"ה!',
      explanation: `
        <p><strong>היררכיית עץ הדרישות (Agile / Azure DevOps):</strong></p>
        <ol>
          <li><strong>L1 – Epic:</strong> נושא/דרישה גדולה שמתחתיה נאגדות כמה דרישות, מתפצלת ל-<strong>Features</strong>, נועדה לנוחות ניהול הדרישות, ו<strong>בדרך כלל נמשכת על פני מספר איטרציות/ספרינטים</strong> (לא חייבת להסתיים באיטרציה אחת!).</li>
          <li><strong>L2 – Feature:</strong> חלק פונקציונלי מוגדר ובר-השגה מתוך ה-Epic.</li>
          <li><strong>L3 – User Story:</strong> דרישה ספציפית ממוקדת משתמש ש<strong>חייבת להיות קטנה מספיק לספרינט אחד</strong>, ומתפצלת ל-<strong>Tasks</strong>.</li>
        </ol>
        <table class="data-table">
          <thead><tr><th>מונח / כלי</th><th>תפקיד מדויק (למנוע בלבול במבחן!)</th><th>פירוט</th></tr></thead>
          <tbody>
            <tr><td><strong>MoSCoW</strong></td><td>שיטה ל<strong>תיעדוף משימות/דרישות</strong></td><td><strong>M</strong>ust have (MVP), <strong>S</strong>hould have (תחרותי), <strong>C</strong>ould have (משמח לקוח), <strong>W</strong>on't have (<strong>~65% מהסיפורים!</strong>).</td></tr>
            <tr><td><strong>INVEST</strong><br><small>(Bill Wake)</small></td><td>כלי להערכת <strong>איכות User Story</strong></td><td><strong>I</strong>ndependent, <strong>N</strong>egotiable, <strong>V</strong>aluable, <strong>E</strong>stimable, <strong>S</strong>mall, <strong>T</strong>estable.</td></tr>
            <tr><td><strong>Story Points</strong></td><td>מדד להערכת <strong>מורכבות/מאמץ יחסי</strong> של User Story</td><td>משקלל מורכבות, כמות עבודה ואי-ודאות. משתמש בסדרת <strong>פיבונאצ'י</strong> (1,2,3,5,8,13...) מול סיפור ייחוס.</td></tr>
            <tr><td><strong>Planning Poker</strong></td><td>טכניקת הערכה קבוצתית מבוססת קונצנזוס</td><td>מונעת הטיה הדדית. אם אין קונצנזוס אחרי <strong>3 סבבים</strong> → הסיפור עובר להשהיה (on hold).</td></tr>
            <tr><td><strong>Backlog</strong></td><td>רשימת המשימות/דרישות עצמה</td><td>אינו שיטת תיעדוף אלא הרשימה המתועדפת (Product Backlog / Sprint Backlog).</td></tr>
            <tr><td><strong>Velocity vs Capacity</strong></td><td>מדדי קצב ותכולה ב-Scrum</td><td><strong>Velocity:</strong> סכום Story Points של סיפורים ש<em>הושלמו במלואם</em> בספרינט. <strong>Capacity:</strong> אומדן כמה User Stories הצוות יכול לעשות.</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ה שאלה 3: המדד להערכת מורכבות User Story ב-Scrum הוא <strong>Story points</strong> (ולא Story risk / priority / classification).',
        'תשפ"ה שאלה 7: הטענה השגויה על Epics היא "כל Epic חייב להסתיים באיטרציה אחת" — להפך, Epic נמשך לרוב על פני מספר איטרציות!',
        'תשפ"ה שאלה 14: שיטת תיעדוף משימות היא <strong>MoSCoW</strong> (ולא INVEST, Backlog או Velocity).',
      ],
      traps: [
        'אל תתבלבל בין <strong>MoSCoW</strong> (תיעדוף) לבין <strong>INVEST</strong> (בדיקת איכות כתיבת User Story)!',
        'למה Story Points עדיפים על שעות/תאריכים? כי שעות מתעלמות מפגישות/מיילים, תאריכים יוצרים חיבור רגשי, ו-Story Points מתגמלים על ערך ופתרון בעיות ולא על שריפת זמן.',
        'ב-Velocity סופרים רק User Stories שהושלמו 100% — סיפור שהושלם ב-90% תורם 0 ל-Velocity!',
      ],
    },
  ],
});
