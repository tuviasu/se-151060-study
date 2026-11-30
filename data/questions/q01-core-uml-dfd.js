window.SE_APP.registerQuestions([
  // ==================== מבוא, דרישות ואיכות ====================
  {
    id: 'q01-se-goal',
    topicId: 't01-intro-sdlc',
    type: 'mcq',
    priority: 'high',
    source: 'בסגנון מבחן תשפ"ב (שאלה 3)',
    question: 'מהי מטרתו המרכזית של תחום הנדסת התוכנה?',
    keyTakeaway: 'הנדסת תוכנה (IEEE) היא גישה שיטתית, מיוסדת על כללים וברת-כימות שמטרתה להפוך את פיתוח התוכנה ליעיל ומקצועי.',
    conceptRef: 'c01-se-def',
    options: [
      { text: 'להפוך את תחום פיתוח התוכנה ליעיל ומקצועי', isCorrect: true, why: 'זוהי ההגדרה המדויקת של מטרת התחום — שיטות, כלים ונהלים המבטיחים פיתוח תוכנה איכותית, יעילה ומקצועית.' },
      { text: 'לפתח מהנדסים המתמחים בעבודת צוות בלבד', isCorrect: false, why: 'עבודת צוות היא אמצעי חשוב בפרויקטים, אך אינה המטרה הכוללת של תחום הנדסת התוכנה.' },
      { text: 'לקבוע כיצד ליצור מסמכי תיעוד לכל פרויקט', isCorrect: false, why: 'תיעוד הוא רק מרכיב אחד בחלק מהמתודולוגיות (ב-Agile אף מפחיתים ממנו לטובת תוכנה עובדת).' },
      { text: 'לאגור נתונים על פרויקטים לצורך חישוב זמני פיתוח עתידיים בלבד', isCorrect: false, why: 'אגירת נתונים משמשת להערכת עלויות (כמו FP/COCOMO), אך זו רק תת-משימה בתוך הנדסת תוכנה.' }
    ]
  },
  {
    id: 'q01-erp-crm',
    topicId: 't01-intro-sdlc',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 17)',
    question: 'איזו מההגדרות הבאות מתארת במדויק מערכת ERP?',
    keyTakeaway: 'ERP = מערכת לניהול ועיבוד כלל נתוני הארגון (פיננסים, מלאי, רכש, משאבי אנוש); CRM = שירות לקוחות; Billing = גבייה; B2C = מכירה לצרכן הסופי.',
    conceptRef: 'c01-systems-types',
    options: [
      { text: 'מערכת תוכנה המשמשת לעיבוד נתונים מנהלי, המטפלת בכל צורכי עיבוד הנתונים בארגון', isCorrect: true, why: 'ERP (Enterprise Resource Planning) היא אכן המערכת המרכזית המטפלת בכלל התהליכים והנתונים המנהליים בארגון.' },
      { text: 'מערכת תוכנה העוסקת בשירות לקוחות ובהבנה וניתוח של צורכיהם באמצעות כלי IT', isCorrect: false, why: 'זוהי ההגדרה המדויקת של מערכת CRM (Customer Relationship Management), לא של ERP.' },
      { text: 'מערכת תשלומים המסייעת בתהליכי חיוב וגבייה כולל שב"א, מס"ב והפקת קבלות אוטומטית', isCorrect: false, why: 'זוהי הגדרת מערכת Billing (חיוב וגבייה), לא מערכת ERP כוללת.' },
      { text: 'מערכת לעסק שנותן שירות או מוכר מוצר ישירות לצרכן הקצה', isCorrect: false, why: 'זהו תיאור של מודל עסקי מסוג B2C (Business to Consumer), לא של ERP.' }
    ]
  },
  {
    id: 'q01-quality-error',
    topicId: 't02-requirements-quality',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 1)',
    question: 'באיור של מאפייני איכות תוכנה הופיעו:\n• תחת External Characteristics:‏ Correctness, Usability, Efficiency, Reusability, Robustness, Integrity\n• תחת Internal Characteristics:‏ Maintainability, Flexibility, Portability, Reliability\n\nנפלה טעות באיור! ציין את 2 המאפיינים שלא נמצאים בסוג המאפיין המתאים:',
    keyTakeaway: '6 חיצוניים (משתמש): Correctness, Usability, Efficiency, Reliability, Integrity, Robustness. 4 פנימיים (מפתח/מנהל): Maintainability, Flexibility, Portability, Reusability.',
    conceptRef: 'c02-quality-attributes',
    options: [
      { text: 'Reusability, Reliability', isCorrect: true, why: 'Reusability (שימוש חוזר בקוד) מעניין את המפתחים ולכן הוא מאפיין פנימי (Internal), ואילו Reliability (אמינות — המשך עבודה למרות כשלים מעטים) מורגשת ע"י המשתמש ולכן היא חיצונית (External)!' },
      { text: 'Efficiency, Maintainability', isCorrect: false, why: 'מלכודת קלאסית! בקורס מדגישים ש-Efficiency (יעילות) היא מאפיין חיצוני (כי המשתמש מרגיש את זמן התגובה), ו-Maintainability נמצאת במקום הנכון (פנימי).' },
      { text: 'Integrity, Maintainability', isCorrect: false, why: 'שני המאפיינים הללו נמצאים במקומם הנכון: Integrity הוא חיצוני (מניעת שימוש בלתי מורשה) ו-Maintainability הוא פנימי.' },
      { text: 'Flexibility, Robustness', isCorrect: false, why: 'שניהם במקומם הנכון: Flexibility (גמישות להרחבה) הוא פנימי, ו-Robustness (עמידות לקלטים לא חוקיים) הוא חיצוני.' }
    ]
  },
  {
    id: 'q01-nonfunc-req',
    topicId: 't02-requirements-quality',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 20)',
    question: 'איזו מבין הדרישות הבאות נחשבת דרישה לא-פונקציונלית (Non-Functional Requirement)?',
    keyTakeaway: 'דרישה פונקציונלית מתארת "מה" המערכת עושה; דרישה לא-פונקציונלית מתארת "איך" (ביצועים, אילוצים, איכות).',
    conceptRef: 'c02-func-nonfunc',
    options: [
      { text: 'המערכת צריכה להגיב לשאילתות משתמש תוך פחות מ-2 שניות', isCorrect: true, why: 'זוהי דרישת ביצועים (PR – Performance Requirement) המתארת מדד לאיכות/מהירות הפעולה ולא פונקציה עסקית — ולכן היא לא-פונקציונלית.' },
      { text: 'המערכת צריכה לאפשר למשתמש להוסיף לקוחות חדשים', isCorrect: false, why: 'הוספת לקוח היא פעולה עסקית ("מה" המערכת עושה) — זוהי דרישה פונקציונלית.' },
      { text: 'המערכת צריכה לשלוח התראות ללקוחות על הזמנות חדשות', isCorrect: false, why: 'שליחת התראה היא התנהגות/משימה עסקית של התוכנה — דרישה פונקציונלית.' },
      { text: 'המערכת צריכה לחשב את סך ההכנסות החודשיות', isCorrect: false, why: 'חישוב עסקי מוגדר במפורש במצגת כדרישה פונקציונלית.' }
    ]
  },
  {
    id: 'q01-epics-false',
    topicId: 't02-requirements-quality',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 7)',
    question: 'איזה משפט מבין המשפטים הבאים איננו נכון בנושא ה-Epics?',
    keyTakeaway: 'Epic הוא נושא/דרישה גדולה המתפצלת ל-Features ונמשכת לרוב על פני מספר איטרציות/ספרינטים (בניגוד ל-User Story שחייב להיכנס בספרינט אחד).',
    conceptRef: 'c02-agile-req-tools',
    options: [
      { text: 'כל Epic חייב להסתיים באיטרציה (iteration) אחת', isCorrect: true, why: 'משפט זה שגוי ולכן הוא התשובה המבוקשת! Epic מייצג דרישה רחבה שמטבעה מתפרסת על פני מספר ספרינטים/איטרציות (רק User Story צריך להסתיים באיטרציה אחת).' },
      { text: 'כל Epic מייצג נושא שמתחתיו נאגדות כמה דרישות', isCorrect: false, why: 'משפט זה נכון (השאלה מבקשת את המשפט שאיננו נכון) — Epic הוא רמת ה-L1 שמאגדת קבוצת דרישות תחת נושא אחד.' },
      { text: 'כל Epic מתפצל ל-Features', isCorrect: false, why: 'משפט זה נכון — בהיררכיית Agile/Azure DevOps, כל Epic מתפצל ל-Features, וכל Feature ל-User Stories.' },
      { text: 'החלוקה ל-Epics נועדה לנוחות ניהול הדרישות', isCorrect: false, why: 'משפט זה נכון — ארגון ה-Backlog ב-Epics מאפשר תמונה רחבה וניהול מסודר של הפורטפוליו.' }
    ]
  },
  {
    id: 'q01-moscow-invest',
    topicId: 't02-requirements-quality',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלות 3 ו-14)',
    question: 'איזו התאמה מבין הבאות נכונה במדויק עבור כלי הניהול ב-Agile/Scrum?',
    keyTakeaway: 'MoSCoW = תיעדוף משימות; INVEST = איכות User Story; Story Points = הערכת מורכבות; Velocity = קצב עבודה בפועל.',
    conceptRef: 'c02-agile-req-tools',
    options: [
      { text: 'MoSCoW משמשת לתיעדוף משימות, ו-Story Points משמשים להערכת מורכבות של User Story', isCorrect: true, why: 'מדויק לחלוטין! MoSCoW מחלקת ל-Must/Should/Could/Won\'t have (תיעדוף), ו-Story Points מעריכים מורכבות/מאמץ יחסי.' },
      { text: 'INVEST משמשת לתיעדוף משימות, ו-Velocity משמש להערכת מורכבות של User Story', isCorrect: false, why: 'שגוי בשני החלקים: INVEST בודקת איכות כתיבה של User Story (ולא תיעדוף), ו-Velocity מודד את קצב העבודה שהצוות השלים בפועל בספרינט.' },
      { text: 'Backlog היא שיטה לתיעדוף משימות, ו-Story Priority הוא המדד למורכבות User Story', isCorrect: false, why: 'Backlog הוא הרשימה עצמה ולא שיטת תיעדוף; Story Priority מבטא עדיפות עסקית ולא מורכבות טכנית.' },
      { text: 'Capacity מודד כמה Story Points הושלמו בפועל בספרינט, ו-MoSCoW בודקת איכות סיפור', isCorrect: false, why: 'הפוך! Velocity הוא סכום ה-Story Points שהושלמו בפועל (ואילו Capacity הוא אומדן צופה פני עתיד), ו-INVEST היא שבודקת איכות סיפור.' }
    ]
  },

  // ==================== UML ====================
  {
    id: 'q01-uml-usecase-actors',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 1)',
    question: 'להלן דיאגרמת Use Case. אילו מהשחקנים יכולים לגרום להפעלת מקרה השימוש F2?',
    keyTakeaway: 'חץ <<extend>> מ-C2 אל E2 אומר שהפעלת E2 יכולה (אופציונלית) להפעיל את C2. חץ <<include>> מ-C2 אל F2 אומר ש-C2 תמיד מפעיל את F2. שימו לב גם לכיוון ירושת השחקנים!',
    conceptRef: 'c03-use-case',
    svg: `<svg viewBox="0 0 560 220" width="540" height="212" xmlns="http://www.w3.org/2000/svg" dir="ltr">
      <rect x="115" y="12" width="330" height="196" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/>
      <text x="435" y="28" text-anchor="end" font-size="11" font-weight="700" fill="#854d0e">System</text>
      <!-- B2 (top left) -->
      <circle cx="48" cy="40" r="9" fill="none" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="49" x2="48" y2="70" stroke="#991b1b" stroke-width="1.8"/><line x1="35" y1="57" x2="61" y2="57" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="70" x2="38" y2="84" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="70" x2="58" y2="84" stroke="#991b1b" stroke-width="1.8"/><text x="48" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">B2</text>
      <!-- A2 (bottom left) -> inherits from B2 -->
      <circle cx="48" cy="142" r="9" fill="none" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="151" x2="48" y2="172" stroke="#991b1b" stroke-width="1.8"/><line x1="35" y1="159" x2="61" y2="159" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="172" x2="38" y2="186" stroke="#991b1b" stroke-width="1.8"/><line x1="48" y1="172" x2="58" y2="186" stroke="#991b1b" stroke-width="1.8"/><text x="48" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">A2</text>
      <line x1="48" y1="130" x2="48" y2="112" stroke="#991b1b" stroke-width="1.8"/><polygon points="48,102 42,113 54,113" fill="#fff" stroke="#991b1b" stroke-width="1.8"/>
      <!-- G2 (top right) -->
      <circle cx="510" cy="48" r="9" fill="none" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="57" x2="510" y2="78" stroke="#991b1b" stroke-width="1.8"/><line x1="497" y1="65" x2="523" y2="65" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="78" x2="500" y2="92" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="78" x2="520" y2="92" stroke="#991b1b" stroke-width="1.8"/><text x="510" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">G2</text>
      <!-- H2 (bottom right) -->
      <circle cx="510" cy="142" r="9" fill="none" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="151" x2="510" y2="172" stroke="#991b1b" stroke-width="1.8"/><line x1="497" y1="159" x2="523" y2="159" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="172" x2="500" y2="186" stroke="#991b1b" stroke-width="1.8"/><line x1="510" y1="172" x2="520" y2="186" stroke="#991b1b" stroke-width="1.8"/><text x="510" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">H2</text>
      <!-- Use Cases -->
      <ellipse cx="195" cy="58" rx="44" ry="20" fill="#fff" stroke="#991b1b" stroke-width="1.6"/><text x="195" y="62" text-anchor="middle" font-size="12" font-weight="800">D2</text>
      <ellipse cx="335" cy="58" rx="44" ry="20" fill="#fff" stroke="#991b1b" stroke-width="1.6"/><text x="335" y="62" text-anchor="middle" font-size="12" font-weight="800">E2</text>
      <ellipse cx="195" cy="172" rx="44" ry="20" fill="#fff" stroke="#991b1b" stroke-width="1.6"/><text x="195" y="176" text-anchor="middle" font-size="12" font-weight="800">C2</text>
      <ellipse cx="355" cy="172" rx="44" ry="20" fill="#fff" stroke="#991b1b" stroke-width="1.6"/><text x="355" y="176" text-anchor="middle" font-size="12" font-weight="800">F2</text>
      <!-- Lines -->
      <line x1="68" y1="55" x2="151" y2="58" stroke="#991b1b" stroke-width="1.5"/>
      <line x1="68" y1="162" x2="151" y2="172" stroke="#991b1b" stroke-width="1.5"/>
      <line x1="490" y1="68" x2="379" y2="58" stroke="#991b1b" stroke-width="1.5"/>
      <line x1="490" y1="162" x2="399" y2="172" stroke="#991b1b" stroke-width="1.5"/>
      <!-- C2 extend E2 -->
      <line x1="215" y1="154" x2="316" y2="76" stroke="#15803d" stroke-width="1.6" stroke-dasharray="4,3"/>
      <polyline points="306,77 317,75 312,85" fill="none" stroke="#15803d" stroke-width="1.6"/>
      <text x="236" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">&lt;&lt;extend&gt;&gt;</text>
      <!-- C2 include F2 -->
      <line x1="239" y1="172" x2="309" y2="172" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <polyline points="301,167 310,172 301,177" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="274" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">&lt;&lt;include&gt;&gt;</text>
    </svg>`,
    options: [
      { text: 'H2, A2 ו-G2', isCorrect: true, why: 'H2 מקושר ישירות ל-F2; A2 מפעיל את C2 שמכיל (<<include>>) את F2; ו-G2 מפעיל את E2 ש-C2 מרחיב (<<extend>>) אותו ולכן יכול לגרום להפעלת C2 ומשם ל-F2! B2 הוא האב של A2 ולכן אינו יורש ממנו.' },
      { text: 'H2 בלבד', isCorrect: false, why: 'מתעלם מהקשרים בתוך המערכת: A2 מפעיל את F2 דרך <<include>> מ-C2, ו-G2 יכול לגרום לכך דרך <<extend>> של C2 על E2.' },
      { text: 'H2 ו-A2 בלבד', isCorrect: false, why: 'מפסיד את G2! בגלל ש-C2 מרחיב את E2 (<<extend>>), כאשר G2 מפעיל את E2 ומתקיים תנאי ההרחבה, מופעל C2 ואיתו F2.' },
      { text: 'כל השחקנים המתוארים בתרשים (כולל B2)', isCorrect: false, why: 'שגוי! חץ הירושה מצביע מ-A2 אל B2 — כלומר A2 הוא הבן ו-B2 הוא האב. האב אינו יורש את מקרי השימוש של הבן, ולכן B2 יכול להפעיל רק את D2!' }
    ]
  },
  {
    id: 'q01-uml-extend-doc',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 17)',
    question: 'נתון חלק מתרשים Use Case שבו חץ <<extend>> יוצא מ-Use Case B ומצביע אל Use Case A:\n[ Use Case B ] ----<<extend>>----> [ Use Case A ]\nהיכן יבוא לידי ביטוי קשר זה בתיעוד (Documentation) של תרשים ה-Use Case?',
    keyTakeaway: 'חץ <<extend>> מצביע מהמרחיב (B) אל הבסיסי (A). הוא מתאר זרימה חלופית, ולכן מתועד ב-Alternate Flow של הבסיסי (A) + בטבלת תיעוד נפרדת של B.',
    conceptRef: 'c03-use-case',
    options: [
      { text: 'בטבלת התיעוד של A בחלק Alternate Flow, וגם בטבלת תיעוד נפרדת משלו (Use Case B)', isCorrect: true, why: 'מדויק! A הוא המקרה הבסיסי ולכן ההרחבה האופציונלית נרשמת ב-Alternate Flow של A, ולמקרה המרחיב B יש גם טבלת תיעוד עצמאית משלו.' },
      { text: 'בטבלת התיעוד של A בחלק Main Flow, וגם בטבלת תיעוד נפרדת משלו (Use Case B)', isCorrect: false, why: 'ב-Main Flow מתועד רק קשר <<include>> (שתמיד קורה). <<extend>> קורה רק בתנאים מסוימים ולכן שייך ל-Alternate Flow.' },
      { text: 'בטבלת התיעוד של B בחלק Alternate Flow, וגם בטבלת תיעוד נפרדת משלו (Use Case A)', isCorrect: false, why: 'הפוך! החץ מצביע אל A, כלומר A הוא הבסיסי ו-B הוא המרחיב — לא מתעדים את ההרחבה כזרימה חלופית של B.' },
      { text: 'בטבלת התיעוד של B בחלק Main Flow, וגם בטבלת תיעוד נפרדת משלו (Use Case A)', isCorrect: false, why: 'שגוי כפליים: גם טעות בזהות הבסיסי (A ולא B) וגם טעות בין Main Flow ל-Alternate Flow.' }
    ]
  },
  {
    id: 'q01-uml-activity-fork',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 5) ותשפ"ד (שאלה 6)',
    question: 'במערכת הזמנות למסעדה יש לתאר ב-Activity Diagram תהליך שבו שלושה טבחים מכינים במקביל מנות שונות עבור אותה הזמנה, וכל המנות חייבות להיות מוכנות לפני תחילת ההגשה. מהו השימוש הנכון ביותר באלמנטים?',
    keyTakeaway: 'FORK מתחיל פעילויות במקביל; JOIN מסנכרן ביחס AND (מחכה שכולן יסתיימו לפני ההמשך).',
    conceptRef: 'c03-activity-diagram',
    options: [
      { text: 'לפני שלוש הפעילויות: FORK; אחרי שלוש הפעילויות: JOIN', isCorrect: true, why: 'FORK מפצל לזרימות מקבילות המתחילות בו-זמנית, ו-JOIN מאחד אותן ביחס AND כך שההגשה תתחיל רק אחרי שכל שלוש המנות מוכנות.' },
      { text: 'שימוש ב-Swim Lanes כשכל הכנת מנה במסלול נפרד, ללא צורך ב-FORK ו-JOIN', isCorrect: false, why: 'Swim Lanes מפרידים אחריות בין מבצעים שונים, אך אינם מייצגים מקביליות או סנכרון!' },
      { text: 'לפני שלוש הפעילויות: Decision Node; אחריהן: Merge Node', isCorrect: false, why: 'Decision/Merge משמשים לפיצול תנאי (בחירה של מסלול אחד בלבד — OR), ולא לביצוע מקבילי של כל המנות יחד.' },
      { text: 'לפני שלוש הפעילויות: Merge Node; אחריהן: Flow Final State', isCorrect: false, why: 'Merge אינו מפצל (הוא מאחד), ו-Flow Final מסיים ענף בודד ואינו מאחד לפעולת ההגשה.' }
    ]
  },
  {
    id: 'q01-uml-flow-final',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 11)',
    question: 'ב-Activity Diagram קיים פיצול FORK לשני ענפים מקבילים: ענף א׳ (Fill Order → משלוח) וענף ב׳ (Send Invoice → Receive Payment), שבמקור אוחדו ב-JOIN ואז Activity Final (◉). אם מסירים את ה-JOIN ושמים צומת סיום בסוף כל ענף, באיזה מצב מובטח שכל הפעילויות בשני הענפים יתבצעו?',
    keyTakeaway: 'Activity Final (◉) עוצר את כל הדיאגרמה ברגע שענף אחד מגיע אליו! Flow Final (⊗) עוצר רק את הענף שלו ומאפשר לשני להמשיך.',
    conceptRef: 'c03-activity-diagram',
    options: [
      { text: 'כאשר שני הענפים מסתיימים ב-Flow Final Node (עיגול עם X)', isCorrect: true, why: 'Flow Final מסיים רק את הזרימה הספציפית שמגיעה אליו, כך שגם אם ענף אחד סיים מהר יותר — הענף השני ממשיך עד לסיומו המלא!' },
      { text: 'כאשר שני הענפים מסתיימים ב-Activity Final Node (עיגול מלא מוקף טבעת)', isCorrect: false, why: 'שגוי! ברגע שהענף המהיר יותר יגיע ל-Activity Final (◉), כל התהליך כולו ייעצר מיד והענף השני ייגדע באמצע.' },
      { text: 'כאשר ענף א׳ מסתיים ב-Activity Final (◉) וענף ב׳ ב-Flow Final (⊗)', isCorrect: false, why: 'אם ענף א׳ יסתיים לפני ענף ב׳, ה-Activity Final יעצור מיד את כל התהליך וענף התשלום לא יושלם.' },
      { text: 'כאשר ענף א׳ מסתיים ב-Flow Final (⊗) וענף ב׳ ב-Activity Final (◉)', isCorrect: false, why: 'אותה בעיה מהצד ההפוך: אם התשלום יסתיים לפני המשלוח, ה-Activity Final יעצור את המשלוח באמצע.' }
    ]
  },
  {
    id: 'q01-uml-class-weakest',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 15)',
    question: 'איזה קשר מהקשרים הבאים ב-UML Class Diagram הוא הקשר החלש ביותר בין שתי מחלקות?',
    keyTakeaway: 'סדר החוזק העולה: Dependency (הכי חלש — שימוש זמני) < Association < Aggregation < Composition / Generalization.',
    conceptRef: 'c03-class-sequence',
    options: [
      { text: 'Dependency (תלות)', isCorrect: true, why: 'Dependency מייצג קשר זמני בלבד (למשל פרמטר לפונקציה, ערך מוחזר או קריאה סטטית) ללא שדה קבוע במחלקה — ולכן הוא החלש ביותר.' },
      { text: 'Association (שיוך)', isCorrect: false, why: 'Association מייצג קשר מבני קבוע (שדה/מצביע במחלקה) ולכן הוא חזק מ-Dependency.' },
      { text: 'Composition (הרכבה)', isCorrect: false, why: 'Composition הוא קשר חזק מאוד של הכלה עם תלות חיים (מחיקת השלם מוחקת את החלק).' },
      { text: 'Generalization (הורשה)', isCorrect: false, why: 'Generalization הוא קשר ירושה הדוק ("is-a") בין מחלקת בן למחלקת אב.' }
    ]
  },
  {
    id: 'q01-uml-sequence-methods',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 13)',
    question: 'נתון Sequence Diagram עם שלושת האובייקטים a1:Account, a2:Account ו-john:Person.\n1. אל a1 נכנסת הודעה xfer(m:Money, a2)\n2. מ-a1 יוצא חץ רציף check() אל john\n3. מ-john חוזר חץ מקווקו evaluation אל a1\n4. a1 קורא לעצמו (self-call) עם [OK] minus(m)\n5. מ-a1 יוצא חץ רציף plus(m) אל a2\n\nאילו מתודות חייבות להימצא במחלקה Account?',
    keyTakeaway: 'ב-Sequence Diagram, רק חצים רציפים הנכנסים אל אובייקט ממחלקה X הם מתודות של X! חץ מקווקו = ערך מוחזר; [OK] = Guard.',
    conceptRef: 'c03-class-sequence',
    options: [
      { text: 'xfer(), plus(), minus()', isCorrect: true, why: 'xfer() ו-minus() נכנסים אל a1:Account, ו-plus() נכנס אל a2:Account — שלושתם חצים רציפים שנכנסים לאובייקטים מטיפוס Account!' },
      { text: 'check(), plus(), minus()', isCorrect: false, why: 'check() יוצא מ-a1 ונכנס אל john:Person — לכן check() היא מתודה של Person, לא של Account! וגם חסרה xfer().' },
      { text: 'xfer(), evaluation(), plus(), minus()', isCorrect: false, why: 'evaluation נמצא על חץ מקווקו חוזר — זהו ערך מוחזר (Return value) מהמתודה check(), לא מתודה של Account!' },
      { text: 'xfer(), OK()', isCorrect: false, why: '[OK] בסוגריים מרובעים הוא Guard (תנאי ביצוע), לא שם של מתודה; וחסרות minus() ו-plus().' }
    ]
  },
  {
    id: 'q01-uml-behavior-not',
    topicId: 't03-uml-diagrams',
    type: 'mcq',
    priority: 'high',
    source: 'בסגנון מבחן תשפ"ד (שאלה 9)',
    question: 'איזו דיאגרמה איננה כלולה בדיאגרמות מהסוג UML Behavior Diagram?',
    keyTakeaway: 'Structure (Static): Class, Object, Component, Deployment, Package. Behavior (Dynamic): Use Case, Activity, State Machine, Sequence.',
    conceptRef: 'c03-uml-overview',
    options: [
      { text: 'Class Diagram', isCorrect: true, why: 'Class Diagram מתארת את המבנה הסטטי של המחלקות והקשרים ביניהן ולכן שייכת לקבוצת Structure Diagrams, לא Behavior!' },
      { text: 'Use Case Diagram', isCorrect: false, why: 'Use Case Diagram היא חלק מ-Behavior Diagrams (מתארת אינטראקציה והתנהגות פונקציונלית).' },
      { text: 'Activity Diagram', isCorrect: false, why: 'Activity Diagram היא דיאגרמה דינמית מובהקת בקבוצת Behavior Diagrams.' },
      { text: 'Sequence Diagram', isCorrect: false, why: 'Sequence Diagram היא דיאגרמת Interaction שהיא תת-קבוצה בתוך Behavior Diagrams.' }
    ]
  },

  // ==================== DFD ====================
  {
    id: 'q01-dfd-tr-position',
    topicId: 't07-dfd',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 11)',
    question: 'בתרשים DFD (בגישת De-Marco הנלמדת בקורס), מה נכון לגבי מיקום הישויות: ישות זמן אמת (R) וישות זמן (T)?',
    keyTakeaway: 'ישות זמן (T — טריגר Batch) מופיעה תמיד בצד שמאל בלבד (קלט). ישות זמן אמת (R — חיישן/מכשיר) יכולה להופיע גם בשמאל (קלט) וגם בימין (פלט)!',
    conceptRef: 'c07-dfd-symbols-rules',
    options: [
      { text: 'ישות זמן (T) מופיעה בצד שמאל בלבד, וישות זמן אמת (R) יכולה להופיע גם בצד ימין וגם בצד שמאל', isCorrect: true, why: 'מדויק! T מייצגת מועד הפעלה (קלט בלבד -> שמאל), ואילו R מייצגת מכשירים/חיישנים שיכולים גם להזין מידע (מד לחות משמאל) וגם לקבל הוראות הפעלה (מערכת השקיה מימין).' },
      { text: 'ישות זמן אמת (R) מופיעה בצד ימין בלבד, וישות זמן (T) יכולה להופיע גם בצד ימין וגם בצד שמאל', isCorrect: false, why: 'הפוך לחלוטין מהכלל! T לעולם אינה מופיעה בצד ימין כי המערכת אינה "מוציאה פלט לזמן".' },
      { text: 'שתי הישויות (T ו-R) יכולות להופיע גם בצד ימין וגם בצד שמאל', isCorrect: false, why: 'שגוי עבור T — ישות זמן (T) מופיעה אך ורק בצד הקלט (שמאל).' },
      { text: 'ישות זמן (T) רק בצד שמאל, וישות זמן אמת (R) רק בצד ימין', isCorrect: false, why: 'שגוי עבור R — חיישן זמן אמת כמו גלאי אש או חיישן חמצן מזין נתונים למערכת ולכן מופיע גם בצד שמאל!' }
    ]
  },
  {
    id: 'q01-dfd-not-error',
    topicId: 't07-dfd',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 1)',
    question: 'בתרשים-בן DFD-4 של מערכת מידע קיימות מספר שגיאות. איזה מהמשפטים הבאים אינו מתאר שגיאה?',
    keyTakeaway: 'אסור: Connector↔ישות, חץ דו-ראשי מול פונקציה יסודית, מאגר↔ישות. מותר: שבתרשים-בן מסוים למאגר משותף יהיה רק חץ נכנס (כי תרשים אחר במערכת קורא ממנו).',
    conceptRef: 'c07-dfd-balancing-connectors',
    options: [
      { text: 'למאגר D1 יש חץ נכנס בלבד ואין לו חץ יוצא בתוך תרשים-הבן DFD-4', isCorrect: true, why: 'זו אינה שגיאה! מאגר D1 הוא מאגר גלובלי של המערכת — ייתכן שפונקציות בתרשימי DFD אחרים (כגון DFD-1 או DFD-2) קוראות ממנו, ולכן ב-DFD-4 הוא רק מתעדכן.' },
      { text: 'קיים חץ ישיר מהקונקטור (Connector) 3.2 אל הישות החיצונית E2', isCorrect: false, why: 'זו אכן שגיאה חמורה! Connector מחבר בין פונקציות בלבד — אסור לחבר אותו ישירות לישות חיצונית.' },
      { text: 'החץ מפונקציה יסודית 4.1 למאגר D3 הוא חץ דו-צדדי', isCorrect: false, why: 'זו אכן שגיאה! לפי מוסכמות הקורס, חץ דו-ראשי מותר אך ורק מול פונקציה מורכבת (עיגול כפול), ואסור מול פונקציה יסודית!' },
      { text: 'החץ ממאגר D6 מכוון ישירות לישות החיצונית E2', isCorrect: false, why: 'זו אכן שגיאה חמורה! כלל הברזל ב-DFD: אסור קשר ישיר בין מאגר נתונים לישות חיצונית (חייבת להיות פונקציה באמצע).' }
    ]
  },
  {
    id: 'q01-dfd-balancing',
    topicId: 't07-dfd',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 7)',
    question: 'נתון תרשים DFD-0 תקין שבו פונקציה 3 מחוברת בצד הקלט ל-E1 ו-T1 ובצד הפלט ל-E1 בלבד.\nבתרשים הבן DFD-3 מופיעה פונקציה 3.3 ששולחת חץ פלט לישות החיצונית E2 (אשר אינה מופיעה כלל ב-DFD-0). מהי המסקנה?',
    keyTakeaway: 'חוק שימור המידע (Balancing): לא תופיע ישות חיצונית בתרשים-בן אם לא הייתה קשורה לפונקציה הכללית ב-DFD-0 (אלא אם היא תת-ישות ממוספרת E1.1 של E1).',
    conceptRef: 'c07-dfd-balancing-connectors',
    options: [
      { text: 'תרשים DFD-3 שגוי משום שהוא מפר את חוק שימור המידע (הופיעה ישות E2 שלא קיימת ב-DFD-0)', isCorrect: true, why: 'מדויק! לפי כללי האיזון של De-Marco, אסור להוסיף ישות חיצונית חדשה בתרשים-בן שלא הייתה קשורה לפונקציית האב ב-DFD-0.' },
      { text: 'תרשים DFD-3 תקין כי מותר להוסיף ישויות חיצוניות חדשות ברמות הפירוט הנמוכות', isCorrect: false, why: 'שגוי! מותר להוסיף ברמת הבן רק מאגר נתונים פנימי חדש (אם הוא משותף ל-2 פונקציות) או לפרק ישות קיימת (E1.1), לא להמציא ישות E2 חדשה.' },
      { text: 'תרשים DFD-3 תקין כי פונקציה 3.3 היא פונקציה מורכבת (עיגול כפול)', isCorrect: false, why: 'חוק שימור המידע חל על כל תרשים-בן ללא קשר לשאלה אם תתי-הפונקציות שלו יסודיות או מורכבות.' },
      { text: 'לא ניתן לקבוע בלי לראות את מילון הנתונים', isCorrect: false, why: 'הפרת איזון ישויות בין DFD-0 ל-DFD-3 היא שגיאה מבנית ודאית שניתן לזהות מיידית מהתרשימים.' }
    ]
  },
  {
    id: 'q01-dfd-tree',
    topicId: 't07-dfd',
    type: 'mcq',
    priority: 'high',
    source: 'בסגנון מבחן תשפ"ב (שאלה 16)',
    question: 'נתון עץ תרשימי DFD של מערכת X:\n• תחת DFD-0 יש 3 תרשימים: DFD-1, DFD-3, DFD-4 (שימו לב: אין DFD-2!).\n• תחת DFD-1 יש: DFD-1.3 ו-DFD-1.4.\n• תחת DFD-3 יש: DFD-3.3.\n\nאילו מהפונקציות הבאות הן בוודאות פונקציות יסודיות (בהנחה שהן קיימות בתרשימים)?',
    keyTakeaway: 'בעץ ה-DFD מופיעות רק פונקציות מורכבות שפורקו. כל פונקציה שאין לה תרשים-בן בעץ היא בהכרח יסודית!',
    conceptRef: 'c07-dfd-balancing-connectors',
    options: [
      { text: 'כל הפונקציות בשאר התשובות (2, 1.1, 1.2, 3.1, 3.2, 4.1, 4.2, 1.3.1, 1.3.2, 1.4.1, 1.4.2)', isCorrect: true, why: 'לכולן אין תרשים פירוק מתחתן בעץ: ל-2 אין DFD-2, ל-1.1/1.2 אין DFD-1.1/1.2, ל-4.1/4.2 אין בנים תחת DFD-4, ולעלים 1.3.x ו-1.4.x אין בנים — לכן כולן בוודאות יסודיות!' },
      { text: 'רק 1.3.1, 1.3.2, 1.4.1, 1.4.2 (כי הן ברמה הנמוכה ביותר בעץ)', isCorrect: false, why: 'מלכודת! עץ DFD לא חייב להיות מאוזן — גם פונקציה 2 (ברמת DFD-0) ו-4.1/4.2 (תחת DFD-4) הן יסודיות כי אין להן בנים.' },
      { text: 'רק 4.1 ו-4.2 (כי ל-DFD-4 אין בנים)', isCorrect: false, why: 'חלקי בלבד — גם 2, 1.1, 1.2, 3.1, 3.2, 1.3.1 וכו׳ הן חסרות פירוק נוסף ולכן יסודיות.' },
      { text: 'רק 1.1, 1.2, 2, 3.1, 3.2', isCorrect: false, why: 'חלקי בלבד — מתעלם מ-4.1, 4.2 ומהעלים שמתחת ל-DFD-1.3 ו-DFD-1.4.' }
    ]
  },
  {
    id: 'q01-dfd-and-or',
    topicId: 't07-dfd',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 8 (שקפים 54–56)',
    question: 'בתרשים DFD (ללא סימון מפורש של AND או OR על הזרמים):\n1. מפונקציה 1 יוצאים שני חצים אל פונקציה 2 ואל פונקציה 3.\n2. אל פונקציה 4 נכנסים שני חצים מפונקציה 2 ומפונקציה 3.\nמהן ברירות המחדל הלוגיות?',
    keyTakeaway: 'כלל זיכרון: יציאה (פיצול) ללא סימון = AND (כולן מופעלות); כניסה (מיזוג) ללא סימון = OR (כל זרם בנפרד מפעיל)!',
    conceptRef: 'c07-dfd-balancing-connectors',
    options: [
      { text: 'ביציאה מפונקציה 1 ברירת המחדל היא AND (שתיהן יופעלו), ובכניסה לפונקציה 4 ברירת המחדל היא OR (כל אחת בנפרד מפעילה)', isCorrect: true, why: 'מדויק! לפי שקפים 55–56 בהרצאה 8, ביציאה ברירת המחדל היא AND ורק ל-OR צריך לסמן; בכניסה ברירת המחדל היא OR ורק ל-AND צריך לסמן!' },
      { text: 'ביציאה ברירת המחדל היא OR, ובכניסה ברירת המחדל היא AND', isCorrect: false, why: 'הפוך בדיוק ממוסכמות הקורס!' },
      { text: 'בשני המקרים ברירת המחדל היא AND', isCorrect: false, why: 'שגוי עבור כניסה — בכניסה לפונקציה, ללא קשת AND, כל זרם נכנס יכול להפעיל את הפונקציה בפני עצמו (OR).' },
      { text: 'בשני המקרים ברירת המחדל היא OR', isCorrect: false, why: 'שגוי עבור יציאה — ביציאה מפונקציה, ללא סימון OR, הפונקציה מוציאה את שני הזרמים יחד (AND).' }
    ]
  }
]);
