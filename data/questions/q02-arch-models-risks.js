window.SE_APP.registerQuestions([
  // ==================== ארכיטקטורה וענן ====================
  {
    id: 'q02-arch-3tier',
    topicId: 't04-architecture-cloud',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 13)',
    question: '"מערכת לניהול ספרייה שבה הנתונים מנוהלים במאגר מרכזי, ממשק המשתמש מציג אותם בצורה ידידותית, והלוגיקה העסקית פועלת כמתווך שמנהל את הפעולות בין הנתונים לתצוגה." באיזו ארכיטקטורה מדובר?',
    keyTakeaway: 'הפרדה אופקית ל-3 שכבות: Presentation (תצוגה) ← Business Logic (מתווך) ← Data (מאגר נתונים) היא מודל 3 השכבות (Layered / 3-Tier).',
    conceptRef: 'c04-arch-modular-layered',
    options: [
      { text: 'מודל 3 השכבות (Layers / 3-Tier)', isCorrect: true, why: 'התיאור מתאים 1-ל-1 לשלוש השכבות: תצוגה (Presentation), לוגיקה עסקית (Business Logic) ונתונים (Data).' },
      { text: 'CRM', isCorrect: false, why: 'CRM היא סוג של מערכת עסקית לניהול קשרי לקוחות, ולא סגנון ארכיטקטורת תוכנה.' },
      { text: 'Microservices', isCorrect: false, why: 'Microservices מבוססת על אוסף שירותים קטנים ועצמאיים (שלכל אחד DB משלו), לא מאגר מרכזי יחיד עם 3 שכבות.' },
      { text: 'SOA', isCorrect: false, why: 'SOA היא ארכיטקטורה מוכוונת שירותים מבוזרים בצימוד רפוי, שונה ממודל השכבות המתואר.' }
    ]
  },
  {
    id: 'q02-arch-consumer-client',
    topicId: 't04-architecture-cloud',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 5)',
    question: 'באיזו ארכיטקטורה השתמשנו במונח צרכן (Consumer) ובאיזו במונח לקוח (Client)?',
    keyTakeaway: 'Consumer (צרכן שירות) = SOA; Client (לקוח) = Client-Server (שרת-לקוח).',
    conceptRef: 'c04-cs-soa-microservices',
    options: [
      { text: 'צרכן (Consumer) עבור SOA, ולקוח (Client) עבור שרת/לקוח', isCorrect: true, why: 'ב-SOA יש ספק שירות (Service Provider) וצרכן שירות (Service Consumer); בארכיטקטורת Client-Server המונח הוא לקוח (Client).' },
      { text: 'לקוח (Client) עבור SOA, וצרכן (Consumer) עבור שרת/לקוח', isCorrect: false, why: 'הפוך! בשרת-לקוח המונח הוא Client וב-SOA המונח הוא Consumer.' },
      { text: 'צרכן עבור MVC ולקוח עבור SOA', isCorrect: false, why: 'ב-MVC החלקים הם Model, View, Controller (ולא Consumer), וב-SOA משתמשים ב-Consumer.' },
      { text: 'אין שום הבדל בין המונחים ושניהם משמשים באותן ארכיטקטורות', isCorrect: false, why: 'למרות הדמיון הרעיוני, בקורס מבחינים במפורש בין המינוח של SOA (Consumer) לבין המינוח של Client-Server (Client).' }
    ]
  },
  {
    id: 'q02-arch-mvc-antipattern',
    topicId: 't04-architecture-cloud',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 4 (שקפים 17–31)',
    question: 'ביישום תבנית MVC, מפתח כתב בתוך ה-Controller שאילתת SQL ישירה למסד הנתונים ובתוך ה-View חישוב הנחה של 10%. מהי הקביעה הנכונה?',
    keyTakeaway: 'ב-MVC: ה-Model מטפל ב-DB, ולידציה ולוגיקה עסקית; ה-View רק מציג; ה-Controller רק מתווך ומתעל תנועה.',
    conceptRef: 'c04-mvc',
    options: [
      { text: 'מדובר בשני Anti-Patterns קלאסיים של MVC — גם גישה ל-DB וגם חישוב ההנחה צריכים להיות ב-Model', isCorrect: true, why: 'נכון! Controller שמדבר ישירות עם SQL/DB ו-View שמכיל לוגיקה עסקית (חישוב הנחה) הם שניים מ-4 ה-Anti-Patterns המודגשים בהרצאה 4.' },
      { text: 'הגישה ל-DB ב-Controller תקינה, אך חישוב ההנחה צריך לעבור ל-Controller', isCorrect: false, why: 'שגוי בשני הסעיפים — ה-Controller אינו פונה ישירות ל-DB ואינו מבצע לוגיקה עסקית (זה תפקיד ה-Model).' },
      { text: 'חישוב ההנחה ב-View תקין כי הוא משפיע על מה שמוצג למשתמש', isCorrect: false, why: 'ה-View אחראי להצגה בלבד ("display prettily") ואסור לו לקבל החלטות עסקיות או לחשב הנחות.' },
      { text: 'שתי הפעולות תקינות כי MVC היא ארכיטקטורת שכבות שבה כל שכבה מדברת עם ה-DB', isCorrect: false, why: 'MVC אינה ארכיטקטורה שכבתית וגם ב-Layered רק שכבת ה-Data Access מדברת עם ה-DB!' }
    ]
  },
  {
    id: 'q02-arch-saas',
    topicId: 't04-architecture-cloud',
    type: 'mcq',
    priority: 'high',
    source: 'בסגנון מבחן תשפ"ג (שאלה 2)',
    question: 'חברה קטנה בוחרת בשירות SaaS מקוון לניהול מסד הנתונים שלה במקום להקים ולהפעיל שרתי DB בעצמה. מהו יתרון מרכזי של בחירה זו?',
    keyTakeaway: 'ב-SaaS הספק מפעיל, מארח ומתחזק את התוכנה והתשתית בענן, כך שהלקוח חוסך הקמה, שרתים ותחזוקה.',
    conceptRef: 'c04-cloud-saas',
    options: [
      { text: 'החברה לא תצטרך לשכור איש מקצוע כדי לבנות ולתחזק את מסד הנתונים והשרתים', isCorrect: true, why: 'במודל SaaS הספק אחראי לבנייה, עדכונים, תחזוקה ואירוח התשתית — יתרון עצום לחברה קטנה.' },
      { text: 'לחברה תהיה גישה לא מקוונת (Offline) מלאה למסד הנתונים שלה', isCorrect: false, why: 'להפך! שירות SaaS פועל בענן ומצריך חיבור אינטרנט — תלות במהירות וזמינות הרשת היא דווקא אחד החסרונות של SaaS.' },
      { text: 'החברה תצטרך לשלם כדי לשכן את שרתי מסד הנתונים במשרד שלה', isCorrect: false, why: 'ב-SaaS אין צורך בשרתים פיזיים במשרד (On-premises); השרתים נמצאים בענן של הספק.' },
      { text: 'לחברה תהיה שליטה מלאה מתי להתקין כל עדכון תוכנה ומניעת Service Lock-in', isCorrect: false, why: 'ב-SaaS הספק שולט בעדכונים וכולם על אותה גרסה; אובדן שליטה על עדכונים ו-Service Lock-in הם דווקא חסרונות ללקוח.' }
    ]
  },
  {
    id: 'q02-arch-rest-crud',
    topicId: 't04-architecture-cloud',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 5 (שקף 45)',
    question: 'לפי עקרונות RESTful Services שנלמדו בקורס (Sommerville), איזה מהמשפטים הבאים נכון לגבי מיפוי CRUD לפעולות HTTP?',
    keyTakeaway: 'POST = Create (שגיאה אם כבר קיים), GET = Read (לעולם לא משנה), PUT = Update (לא ליצירה!), DELETE = Delete (לא נגיש ב-URI).',
    conceptRef: 'c04-cs-soa-microservices',
    options: [
      { text: 'GET לעולם אינו משנה משאב, POST יוצר משאב (ומחזיר שגיאה אם קיים), ו-PUT משמש לעדכון בלבד ולא ליצירה', isCorrect: true, why: 'מדויק מילה במילה לשקף 45 בהרצאה 5! (שימו לב להדגשה הספציפית בקורס שאין להשתמש ב-PUT ליצירת משאב).' },
      { text: 'PUT משמש ליצירת משאב חדש, ו-POST משמש לקריאת נתונים בלבד', isCorrect: false, why: 'הפוך! POST = Create, GET = Read, PUT = Update.' },
      { text: 'שירות REST שומר Session ומצב פנימי (Stateful) בשרת עבור כל לקוח', isCorrect: false, why: 'אחד מ-4 עקרונות היסוד של REST הוא Statelessness — השירות לעולם אינו שומר מצב פנימי.' },
      { text: 'DELETE מחייב מחיקה פיזית מיידית של הנתונים ממסד הנתונים', isCorrect: false, why: 'בשקף 45 מודגש ש-DELETE הופך את המשאב ללא נגיש ב-URI, אך אינו מחייב מחיקה פיזית.' }
    ]
  },

  // ==================== מודלי פיתוח, Agile, Scrum, XP ====================
  {
    id: 'q02-models-v-vs-waterfall',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 10)',
    question: 'מהו סדר תכנון הבדיקות הנכון בהשוואה בין מודל מפל המים (Waterfall) למודל V (V-Model)?',
    keyTakeaway: 'ב-Waterfall מתכננים בדיקות בסוף מהקטן לגדול (Unit → Integration). ב-V-Model מתכננים במקביל לפיתוח מלמעלה למטה (Acceptance → System → Integration → Unit)!',
    conceptRef: 'c05-linear-models',
    options: [
      { text: 'במפל המים נתכנן קודם Unit Test ואח"כ Integration Test; ב-V-Model נתכנן קודם Integration Test ובשלב מאוחר יותר Unit Test', isCorrect: true, why: 'מדויק! ב-V-Model תכנון ה-Integration נעשה בשלב Architecture Design (למעלה), ורק אח"כ ב-Module Design מתכננים את ה-Unit Test!' },
      { text: 'בכל המודלים נתכנן תמיד קודם Integration Test ורק אח"כ Unit Test', isCorrect: false, why: 'שגוי עבור Waterfall, שבו הבדיקות מתוכננות בסוף מהיחידה הקטנה אל האינטגרציה.' },
      { text: 'במפל המים נתכנן Acceptance Test ואח"כ Integration Test; ב-V-Model נתכנן Integration ואח"כ Acceptance', isCorrect: false, why: 'הפוך לחלוטין! ב-V-Model ה-Acceptance מתוכנן ראשון (בשלב הדרישות), הרבה לפני Integration.' },
      { text: 'במודל V אין כלל תכנון בדיקות לפני שלב הקידוד — רק אחריו', isCorrect: false, why: 'כל המהות של V-Model היא שתיאום ותכנון הבדיקות מתבצעים במקביל לשלבי הפיתוח המוקדמים (עוד לפני כתיבת הקוד!).' }
    ]
  },
  {
    id: 'q02-models-spiral',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 19)',
    question: 'חברת הייטק קיבלה פרויקט רחב היקף לפיתוח מערכת לניהול מודלי AI. דרישות המערכת לא הוגדרו במלואן (כי לא ניתן לדעת הכל מראש), וקיימים סיכונים טכנולוגיים משמעותיים. איזה מודל פיתוח הוא המתאים ביותר?',
    keyTakeaway: 'פרויקט גדול + דרישות לא ברורות במלואן + סיכונים טכנולוגיים גבוהים → המודל הספירלי (Spiral — Risk-driven)!',
    conceptRef: 'c05-proto-iterative-spiral',
    options: [
      { text: 'מודל ספירלי (Spiral Model)', isCorrect: true, why: 'המודל הספירלי מונחה סיכונים (Risk Analysis + אב-טיפוס בכל סבב) ותוכנן בדיוק לפרויקטים רחבי היקף עם אי-ודאות בדרישות וסיכונים טכנולוגיים גבוהים.' },
      { text: 'מודל תוספתי (Incremental Model)', isCorrect: false, why: 'מודל תוספתי דורש דרישות עיקריות וממשקים מוגדרים וברורים מראש ואינו מונחה-סיכונים כמו הספירלי.' },
      { text: 'מודל וי (V-Model)', isCorrect: false, why: 'מודל V דורש דרישות ברורות וקבועות וטכנולוגיה מוכרת ומובנת.' },
      { text: 'מודל מפל המים (Waterfall)', isCorrect: false, why: 'Waterfall לא מתאים למצב של אי-ודאות בדרישות או סיכונים גבוהים, כי הבדיקות והמשוב קורים רק בסוף.' }
    ]
  },
  {
    id: 'q02-models-prototype-creep',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 18)',
    question: 'בין אילו שני מודלי פיתוח עלולה להתרחש "גלישה" ("זחילה") בלתי רצויה מאחד לשני?',
    keyTakeaway: 'אב-טיפוס (בפרט Throw-away) שנבנה מהר ובלי תיעוד עלול "לגלוש" להפוך למערכת הסופית — כלומר למודל "בנה ותקן" (Code and Fix).',
    conceptRef: 'c05-proto-iterative-spiral',
    options: [
      { text: 'מודל אב-טיפוס (Prototyping) עלול לגלוש למודל בנה ותקן (Build and Fix)', isCorrect: true, why: 'נכון! כאשר אב-טיפוס לזריקה ("quick and dirty") מורחב בלחץ הלקוח למערכת סופית בלי להשליכו, זו "זחילה" לבנה ותקן (שמונעים באמצעות 5 כללי נוהל מפת"ח).' },
      { text: 'מודל ספירלי עלול לגלוש למודל מפל המים', isCorrect: false, why: 'המודל הספירלי מבצע בתוך רביע 3 פיתוח דמוי מפל המים באופן מתוכנן — זו לא "גלישה" לא רצויה.' },
      { text: 'מודל V עלול לגלוש למודל מפל המים', isCorrect: false, why: 'מודל V הוא הרחבה מובנית של מפל המים ולא תופעת ה"זחילה" המפורסמת.' },
      { text: 'מודל Scrum עלול לגלוש למודל Spiral', isCorrect: false, why: 'אין קשר למושג הגלישה/זחילה שנלמד בהרצאה 6.' }
    ]
  },
  {
    id: 'q02-scrum-retro',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 15)',
    question: 'מי חייב להשתתף בישיבת Retrospective הנערכת בסוף ספרינט בשיטת SCRUM?',
    keyTakeaway: 'Sprint Retrospective = מרחב בטוח לשיפור תהליך → משתתפי חובה: Development Team + Scrum Master בלבד! (ב-Sprint Review חובה גם PO ו-Stakeholders).',
    conceptRef: 'c05-agile-scrum-xp',
    options: [
      { text: 'Development Team, Scrum Master', isCorrect: true, why: 'לפי המצגת והסיכום, ב-Retrospective חייבים להשתתף רק צוות הפיתוח וה-Scrum Master, ונזהרים מהזמנת גורמים חיצוניים כדי לשמור על פתיחות ומרחב בטוח.' },
      { text: 'Scrum Master, Stakeholders, Development Team, Product Owner', isCorrect: false, why: 'זוהי רשימת משתתפי החובה של ישיבת Sprint Review (לא Retrospective!).' },
      { text: 'Product Owner, Scrum Master בלבד', isCorrect: false, why: 'ללא ה-Development Team אי אפשר לשקף ולשפר את תהליך הפיתוח של הצוות.' },
      { text: 'Product Owner, Development Team, Scrum Master', isCorrect: false, why: 'ה-Product Owner אינו מוגדר כמשתתף חובה ב-Retrospective בחומר הקורס (רק Dev Team + Scrum Master).' }
    ]
  },
  {
    id: 'q02-xp-refactoring',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 2)',
    question: 'מה מבין הפעולות הבאות אינו מהווה Refactoring?',
    keyTakeaway: 'Refactoring משפר מבנה, סדר וקריאות הקוד בלי לשנות התנהגות. אופטימיזציה של פעולות הקוד (ביצועים) אינה Refactoring!',
    conceptRef: 'c05-agile-scrum-xp',
    options: [
      { text: 'אופטימיזציה של פעולות הקוד (לשיפור ביצועים)', isCorrect: true, why: 'נכון! אופטימיזציית ביצועים משנה אלגוריתם/לוגיקת פעולה ולעיתים אף פוגעת בקריאות — ולכן לפי הקורס היא אינה נחשבת Refactoring.' },
      { text: 'חלוקת קוד ארוך לפונקציות קטנות וברורות', isCorrect: false, why: 'Extract Method (חלוקה לפונקציות) היא אחת מפעולות ה-Refactoring הקלאסיות ביותר.' },
      { text: 'קביעת שמות חדשים ומובנים למשתנים', isCorrect: false, why: 'Rename Variable משפר קריאות ותחזוקתיות בלי לשנות התנהגות — זהו Refactoring מובהק.' },
      { text: 'שינוי סדר הפרמטרים הנשלחים לפונקציות לצורך אחידות', isCorrect: false, why: 'שינוי חתימה/סדר פרמטרים לשיפור עקביות וקריאות הקוד הוא פעולת Refactoring.' }
    ]
  },
  {
    id: 'q02-scrum-vs-xp',
    topicId: 't05-dev-models-agile',
    type: 'mcq',
    priority: 'high',
    source: 'בסגנון מבחן תשפ"ב (שאלה 8)',
    question: 'מה מהבאים אינו משותף לשיטות Scrum ו-XP?',
    keyTakeaway: 'Pair Programming (קידוד בזוגות) הוא פרקטיקה ייחודית ל-XP ואינו חלק מ-Scrum.',
    conceptRef: 'c05-agile-scrum-xp',
    options: [
      { text: 'קידוד בזוגות (Pair Programming)', isCorrect: true, why: 'קידוד בזוגות (שני מפתחים מול מחשב אחד) הוא פרקטיקה הנדסית ייחודית ל-XP (Extreme Programming) ואינו חלק ממסגרת Scrum.' },
      { text: 'שחרור גרסאות קטנות', isCorrect: false, why: 'גם Scrum (בסוף כל ספרינט) וגם XP משחררים גרסאות קטנות ותכופות.' },
      { text: 'פגישה יומית בעמידה (Daily Stand-up)', isCorrect: false, why: 'פגישה יומית קצרה בעמידה משותפת לשתי השיטות.' },
      { text: 'יצירת תקשורת שוטפת בין המתכנת, הלקוח ומשתמש הקצה', isCorrect: false, why: 'זהו ערך יסוד משותף לכל מתודולוגיות Agile כולל Scrum ו-XP.' }
    ]
  },

  // ==================== ניהול סיכונים ====================
  {
    id: 'q02-risk-categories',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ג (שאלה פתוחה A + שאלה 6)',
    question: 'מהו הסיווג המדויק של 3 שאלות הסיכון הבאות לפי טבלת 7 משפחות הסיכון בקורס?\n1. "האם כל צוות הפרויקט נמצא באתר אחד או מפוזר במספר אתרים?"\n2. "האם תאריך מסירת המוצר הוא הגיוני?"\n3. "האם התוכנה מתממשקת עם חומרה חדשה או ישנה?"',
    keyTakeaway: 'פיזור צוות באתרים = DE (סביבת פיתוח!); תאריך מסירה/עיכוב שחרור = BU (השפעות עסקיות); חומרה/טכנולוגיה חדשה = TE (טכנולוגיה מפותחת).',
    conceptRef: 'c06-risk-management',
    options: [
      { text: '1 → DE (סביבת פיתוח), 2 → BU (השפעות עסקיות), 3 → TE (טכנולוגיה מפותחת)', isCorrect: true, why: 'מדויק לפתרון הרשמי של תשפ"ג! פיזור פיזי של צוות הוא מאפיין של סביבת הפיתוח (DE), עמידה בתאריך מסירה היא השפעה עסקית (BU), וחומרה חדשה היא סיכון טכנולוגי (TE).' },
      { text: '1 → ST (גודל צוות וניסיונו), 2 → BU (השפעות עסקיות), 3 → TE (טכנולוגיה מפותחת)', isCorrect: false, why: 'מלכודת קלאסית! שאלה 1 מדברת על אתרי העבודה (סביבת הפיתוח — DE), לא על כמות הניסיון של הצוות (ST).' },
      { text: '1 → DE (סביבת פיתוח), 2 → PR (הגדרת תהליך), 3 → PS (גודל המוצר)', isCorrect: false, why: 'תאריך מסירה הוא סיכון עסקי (BU), לא תהליך (PR); והתממשקות לחומרה היא סיכון טכנולוגי (TE), לא גודל מוצר (PS).' },
      { text: '1 → CU (מאפייני משתמשים), 2 → BU (השפעות עסקיות), 3 → DE (סביבת פיתוח)', isCorrect: false, why: 'צוות הפיתוח אינו המשתמשים/לקוחות (CU), והתממשקות התוכנה לחומרה חדשה היא TE.' }
    ]
  }
]);
