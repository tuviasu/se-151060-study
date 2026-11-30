window.SE_APP.registerQuestions([
  // ==================== טענות נכון / לא נכון — מלכודות מבחן ממוקדות ====================
  {
    id: 'q05-tf-efficiency',
    topicId: 't02-requirements-quality',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — מאפייני איכות (הרצאה 2 + תשפ"ד)',
    question: 'נכון או לא נכון:\n"יעילות (Efficiency) היא מאפיין איכות פנימי (Internal Characteristic), משום שהיא מתייחסת לשימוש מינימלי במשאבי זיכרון ומעבד."',
    keyTakeaway: 'לפי הקורס (הרצאה 2 ותשפ"ד שאלה 1), Efficiency היא מאפיין חיצוני (External) — כי המשתמש הסופי מרגיש אותה בזמני התגובה!',
    conceptRef: 'c02-quality-attributes',
    options: [
      { text: 'נכון', isCorrect: false, why: 'מלכודת קלאסית! למרות שהמילים "זיכרון ומעבד" נשמעות טכניות, בקורס מודגש ש-Efficiency היא מאפיין חיצוני כי המשתמש מרגיש את הביצועים.' },
      { text: 'לא נכון', isCorrect: true, why: 'נכון שהטענה שגויה! Efficiency (וגם Reliability) הם מאפיינים חיצוניים (External). 4 המאפיינים הפנימיים בלבד הם: Maintainability, Flexibility, Portability, Reusability.' }
    ]
  },
  {
    id: 'q05-tf-usecase-extend-arrow',
    topicId: 't03-uml-diagrams',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — UML Use Case (הרצאה 3 + תשפ"ד/תשפ"ה)',
    question: 'נכון או לא נכון:\n"בתרשים Use Case, בקשר <<extend>> החץ המקווקו מצביע מהמקרה הבסיסי אל המקרה המרחיב (האופציונלי), והקשר מתועד ב-Main Flow של המקרה הבסיסי."',
    keyTakeaway: 'שתי טעויות בטענה אחת! ב-<<extend>> החץ מצביע מהמרחיב אל הבסיסי, והקשר מתועד ב-Alternate Flow של הבסיסי (לא Main Flow)!',
    conceptRef: 'c03-use-case',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! התיאור בטענה (חץ מהבסיסי אל השני + תיעוד ב-Main Flow) מתאר את קשר <<include>>, לא את <<extend>>!' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! בקשר <<extend>> החץ מצביע מהמקרה המרחיב אל הבסיסי (Extension → Base), והוא מתועד ב-Alternate Flow של הבסיסי (+ טבלת תיעוד נפרדת למרחיב).' }
    ]
  },
  {
    id: 'q05-tf-actor-inheritance',
    topicId: 't03-uml-diagrams',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — ירושת שחקנים (תשפ"ב–תשפ"ה)',
    question: 'נכון או לא נכון:\n"אם בתרשים Use Case יש חץ ירושה (משולש ריק) המצביע משחקן A אל שחקן B, אז שחקן B יורש את כל מקרי השימוש של שחקן A."',
    keyTakeaway: 'המשולש הריק תמיד מצביע מהבן אל האב! לכן A הוא הבן ו-B הוא האב — A יורש מ-B, ולא להיפך!',
    conceptRef: 'c03-use-case',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! כיוון החץ A ──▷ B אומר ש-A הוא הבן (הספציפי) ו-B הוא האב (הכללי). האב לעולם אינו יורש מהבן.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! A הוא הבן של B, ולכן A יורש את כל מקרי השימוש של B, אך B אינו יכול להפעיל את מקרי השימוש הייחודיים של A.' }
    ]
  },
  {
    id: 'q05-tf-activity-sync-bar',
    topicId: 't03-uml-diagrams',
    type: 'tf',
    priority: 'high',
    source: 'מלכודת מבחן — Activity Diagram (תשפ"ג שאלה 3)',
    question: 'נכון או לא נכון:\n"קו סנכרון (Synchronization Bar) ב-Activity Diagram שאליו נכנס חץ אחד וממנו יוצא חץ אחד מוסיף בקרה (Control) וקריאות לתרשים."',
    keyTakeaway: 'קו סנכרון משמש רק ל-FORK (1 נכנס → 2+ יוצאים) או ל-JOIN (2+ נכנסים → 1 יוצא). ל-1 נכנס ו-1 יוצא אין שום משמעות!',
    conceptRef: 'c03-activity-diagram',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! זהו בדיוק המסיח מתשפ"ג שאלה 3 — לקו סנכרון עם כניסה אחת ויציאה אחת אין שום משמעות פונקציונלית או של בקרה.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! כפי שנקבע במבחן תשפ"ג (שאלה 3), אין שום משמעות לקו סנכרון בין פעילות אחת לאחת (הוא מיותר לחלוטין).' }
    ]
  },
  {
    id: 'q05-tf-dfd-double-arrow',
    topicId: 't07-dfd',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — DFD (הרצאה 8 + תשפ"ב)',
    question: 'נכון או לא נכון:\n"בתרשים DFD (גישת De-Marco), מותר לצייר חץ דו-ראשי בין פונקציה יסודית (עיגול יחיד) לבין מאגר נתונים אם הפונקציה גם קוראת ממנו וגם מעדכנת אותו."',
    keyTakeaway: 'חץ דו-ראשי מותר אך ורק מול פונקציה מורכבת (עיגול כפול)! מול פונקציה יסודית חובה לפצל לשני חצים נפרדים.',
    conceptRef: 'c07-dfd-symbols-rules',
    options: [
      { text: 'נכון', isCorrect: false, why: 'מלכודת קלאסית! לפי מוסכמות הקורס (שקף 48 בהרצאה 8 ותשפ"ב שאלה 1), חץ דו-ראשי מול פונקציה יסודית הוא שגיאה!' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! חץ דו-ראשי מותר רק מול פונקציה מורכבת (עיגול כפול); מול פונקציה יסודית חובה לצייר שני חצים נפרדים (קריאה וכתיבה).' }
    ]
  },
  {
    id: 'q05-tf-dfd-time-entity',
    topicId: 't07-dfd',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — DFD ישות זמן T (הרצאה 8 + תשפ"ה)',
    question: 'נכון או לא נכון:\n"בתרשים DFD-0, כאשר ישות זמן (T) מחוברת לפונקציה מורכבת (כללית), יש למספר אותה (למשל T1) ולרשום על החץ את המועד המדויק (למשל סוף כל יום)."',
    keyTakeaway: 'מול פונקציה כללית: T ללא מספר + "מועד הפעלה". מול פונקציה יסודית: ממספרים (T1) + מועד מדויק!',
    conceptRef: 'c07-dfd-symbols-rules',
    options: [
      { text: 'נכון', isCorrect: false, why: 'הפוך! מספור (T1) ומועד מדויק נרשמים רק מול פונקציה יסודית (עיגול יחיד), לא מול פונקציה כללית.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! מול פונקציה כללית (עיגול כפול) כותבים T בלבד (ללא מספר!) ועל החץ את המחרוזת הקבועה "מועד הפעלה" (שקף 43 בהרצאה 8).' }
    ]
  },
  {
    id: 'q05-tf-cocomo-sced',
    topicId: 't06-risks-estimation',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — COCOMO SCED (הרצאה 7)',
    question: 'נכון או לא נכון:\n"בטבלת כופלי המאמץ של COCOMO, עבור הכופל SCED (אילוצי לוח זמנים), ככל שנותנים לפרויקט יותר זמן פיתוח (דירוג נמוך / נמוך מאוד), כך המאמץ והעלות יורדים מתחת ל-1.00."',
    keyTakeaway: 'SCED הוא החריג המפורסם בטבלת COCOMO — הוא עולה מעל 1.00 לשני הכיוונים (גם לחץ זמן VH=1.10 וגם מריחת זמן VL=1.23)!',
    conceptRef: 'c06-cocomo',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! SCED הוא החריג היחיד בטבלה — גם ב"נמוך מאוד" (1.23) וגם ב"נמוך" (1.08) הערך גבוה מ-1, כי פרויקט עם עודף זמן מאבד כוח אדם לפרויקטים אחרים או מורח עבודה.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! הערך הנמוך ביותר של SCED הוא 1.00 (ממוצע), ומשני צדדיו (גם בלחץ זמן וגם בעודף זמן) הכופל עולה מעל 1.00!' }
    ]
  },
  {
    id: 'q05-tf-mvc-layered',
    topicId: 't04-architecture-cloud',
    type: 'tf',
    priority: 'high',
    source: 'מלכודת מבחן — MVC ו-Layered (הרצאה 4)',
    question: 'נכון או לא נכון:\n"דפוס MVC הוא סוג של ארכיטקטורה שכבתית (Layered), שבה ה-Model מרענן ישירות את ה-View בכל שינוי נתונים."',
    keyTakeaway: 'שתי טעויות! (1) MVC אינה ארכיטקטורה שכבתית (התקשורת בה מעגלית/משולשת ולא רק כלפי מטה, והיא עובדת בתוך ה-Presentation Layer); (2) ה-Model מעדכן את ה-View דרך Observer Pattern ולא ישירות!',
    conceptRef: 'c04-mvc',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי בשני חלקי המשפט! MVC עובדת לצד Layered (אינה סוג של Layered), ו-Model שמכיר ישירות את ה-View הוא Anti-Pattern.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! MVC מיושמת בשכבת התצוגה בתקשורת משולשת, וה-Model לעולם אינו מחזיק הפניה ישירה ל-View אלא מעדכן אותו באמצעות Observer Pattern.' }
    ]
  },
  {
    id: 'q05-tf-vmodel-system-test',
    topicId: 't05-dev-models-agile',
    type: 'tf',
    priority: 'high',
    source: 'מלכודת מבחן — V-Model (הרצאה 6)',
    question: 'נכון או לא נכון:\n"במודל V (V-Model), שלב ה-Verification בצד שמאל מבוסס על ניתוח סטטי ללא הרצת קוד, ואילו תוכניות ה-System Testing נכתבות על ידי הצוות העסקי של הלקוח."',
    keyTakeaway: 'נכון במדויק לפי הרצאה 6! Verification = סטטי ללא הרצת קוד; Validation = בהרצת קוד; ותוכניות System Testing נכתבות ע"י הצוות העסקי של הלקוח.',
    conceptRef: 'c05-linear-models',
    options: [
      { text: 'נכון', isCorrect: true, why: 'מדויק לשקפים 14–16 בהרצאה 6! צד שמאל (Verification) הוא ניתוח סטטי ללא הרצת קוד, ובניגוד ל-Unit/Integration, תוכניות System Testing נכתבות ע"י ה-client\'s business team.' },
      { text: 'לא נכון', isCorrect: false, why: 'הטענה דווקא נכונה לגמרי — חשוב לזכור במיוחד את הפרט המפתיע שתוכניות ה-System Test נכתבות ע"י הצוות העסקי של הלקוח!' }
    ]
  },
  {
    id: 'q05-tf-brooks-law',
    topicId: 't08-scheduling-pert',
    type: 'tf',
    priority: 'high',
    source: 'מלכודת מבחן — ניהול פרויקט (הרצאה 9)',
    question: 'נכון או לא נכון:\n"לפי חוק ברוקס (Brooks\' Law), הוספת מפתחים לפרויקט תוכנה שכבר מאחר בלו"ז תקצר משמעותית את זמן הסיום שלו."',
    keyTakeaway: 'חוק ברוקס קובע בדיוק את ההפך: הוספת אנשים לפרויקט מאחר מעכבת אותו עוד יותר בגלל תקורת תקשורת והכשרה!',
    conceptRef: 'c08-wbs-gantt',
    options: [
      { text: 'נכון', isCorrect: false, why: 'הפוך מחוק ברוקס! פרודוקטיביות אינה ליניארית למספר האנשים, והוספת כוח אדם לפרויקט מאחר מגדילה תקורות תקשורת (Communication Overheads) ומעכבת אותו.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! חוק ברוקס: "Adding manpower to a late software project makes it later" — עקב תקורת תקשורת וחפיפה.' }
    ]
  },
  {
    id: 'q05-tf-selenium-sendkeys-overwrite',
    topicId: 't10-testing-selenium',
    type: 'tf',
    priority: 'critical',
    source: 'מלכודת מבחן — Selenium (הרצאה 12)',
    question: 'נכון או לא נכון:\n"ב-Selenium, קריאה ל-element.send_keys(\\"100\\") על שדה טקסט שכבר מכיל \\"50\\" תדרוס אוטומטית את הערך הישן ותשאיר בו רק \\"100\\"."',
    keyTakeaway: 'send_keys() משרשרת לטקסט הקיים (התוצאה תהיה "50100")! כדי לדרוס יש לקרוא קודם ל-element.clear().',
    conceptRef: 'c10-selenium-xpath',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! send_keys() משרשרת (appends) לטקסט הקיים בשדה ואינה מנקה אותו — לכן בשדה יהיה "50100".' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! לפי שקף 41 בהרצאה 12, send_keys() משרשרת לטקסט הקיים וחובה לקרוא ל-element.clear() לפני כן אם רוצים להחליף את התוכן.' }
    ]
  },
  {
    id: 'q05-tf-testing-qa-replace',
    topicId: 't10-testing-selenium',
    type: 'tf',
    priority: 'high',
    source: 'מלכודת מבחן — בדיקות תוכנה (הרצאה 11)',
    question: 'נכון או לא נכון:\n"בדיקות פיתוח (ע"י המפתחים) ובדיקות עצמאיות נועדו להחליף את צוות ה-QA ולחסוך את הצורך בו."',
    keyTakeaway: 'שקף 69 בהרצאה 11 מדגיש: בדיקות פיתוח ובדיקות עצמאיות לא באות להחליף את ה-QA, אלא רק לשבח ולהגדיל את איכות המערכת!',
    conceptRef: 'c10-testing-types-istqb',
    options: [
      { text: 'נכון', isCorrect: false, why: 'שגוי! בהרצאה 11 (שקף 69) מודגש במפורש שהן אינן מחליפות QA אלא משלימות ומשבחות את האיכות.' },
      { text: 'לא נכון', isCorrect: true, why: 'מדויק! בדיקות פיתוח ובדיקות עצמאיות אינן מחליפות את צוות ה-QA אלא משבחות ומגדילות את איכות המערכת.' }
    ]
  }
]);
