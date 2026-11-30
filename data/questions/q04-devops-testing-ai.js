window.SE_APP.registerQuestions([
  // ==================== DevOps, Azure DevOps, Docker & K8s ====================
  {
    id: 'q04-devops-vs-agile',
    topicId: 't09-devops-docker',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ג (שאלה 15)',
    question: 'מהי נקודת החולשה של Agile שאותה DevOps בא לשפר?',
    keyTakeaway: 'Agile גישר על הפער מול הלקוח, אך השאיר פער ("חומת הבלבול") בין צוות הפיתוח והבדיקות (Dev/QA) לבין צוות התפעול והתשתיות (Ops/Infra) — DevOps פותר בדיוק את זה!',
    conceptRef: 'c09-devops-cicd',
    options: [
      { text: 'ב-Agile יש צוות עבור הפיתוח והבדיקות וצוות אחר עבור הביצועים והתשתיות, והמעבר ביניהם לוקח זמן וגורם תקלות', isCorrect: true, why: 'מדויק! DevOps מאחד את הפיתוח והתפעול (Dev + Ops) באמצעות תרבות משותפת ואוטומציית CI/CD כדי לבטל את ה-handoff האיטי ביניהם.' },
      { text: 'ב-Agile אין חשיבות לאנשים אלא רק לתהליכים וכלים', isCorrect: false, why: 'הפוך לחלוטין! הערך הראשון במנשר Agile הוא "אנשים ויחסי גומלין על פני תהליכים וכלים".' },
      { text: 'ב-Agile הזמנת תוכנה דומה להזמנת כל סחורה, מה שיוצר בעיות לו"ז ועלות', isCorrect: false, why: 'זוהי ביקורת על חוזים קשיחים (Waterfall), לא על Agile (שמקדש שיתוף פעולה עם הלקוח על פני מו"מ חוזי).' },
      { text: 'ב-Agile אין אינטראקציה מתמידה בין הלקוח למבצע', isCorrect: false, why: 'הפוך — אינטראקציה מתמידה עם הלקוח היא בדיוק החוזקה של Agile.' }
    ]
  },
  {
    id: 'q04-azure-devops-chart',
    topicId: 't09-devops-docker',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 2)',
    question: 'בתוכנת Azure DevOps, אילו פעולות יש לבצע כדי לייצר תרשים (Chart) מעקב של הפרויקט?',
    keyTakeaway: 'סינון Work Items נעשה ב-Queries ← תצוגת תרשימים וויזואליזציות נעשית ב-Dashboard (Wiki = תיעוד; Board = לוח משימות).',
    conceptRef: 'c09-azure-devops',
    options: [
      { text: 'להגדיר סינון על ה-Work Items ב-Queries, ולאחר מכן להגדיר ב-Dashboard את התרשים הרצוי לפי החיתוך', isCorrect: true, why: 'Queries משמש לסינון ושאילתות על Work Items (וכן יש בו לשונית Charts), ו-Dashboard משמש להצגת התרשימים והמדדים של הפרויקט.' },
      { text: 'להגדיר סינון על ה-Work Items ב-Wiki, ולאחר מכן להגדיר ב-Dashboard את התרשים הרצוי', isCorrect: false, why: 'Wiki משמש לתיעוד פרויקט בלבד, לא להרצת שאילתות סינון על Work Items.' },
      { text: 'להגדיר סינון ב-Queries, ולאחר מכן להגדיר ב-Board את התרשים הרצוי', isCorrect: false, why: 'Board (לוח Kanban/Scrum) משמש לניהול ומעקב אחרי כרטיסי המשימות, לא להצגת תרשימי מעקב.' },
      { text: 'להגדיר סינון ב-Wiki, ולאחר מכן להגדיר ב-Board את התרשים הרצוי', isCorrect: false, why: 'שגוי בשני השלבים — גם Wiki וגם Board אינם הכלים לסינון והצגת תרשימים.' }
    ]
  },
  {
    id: 'q04-cicd-acronym',
    topicId: 't09-devops-docker',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 6)',
    question: 'מהי המשמעות הנכונה של ראשי התיבות CI/CD בעולם ה-DevOps?',
    keyTakeaway: 'CI = Continuous Integration (אינטגרציה רציפה); CD = Continuous Deployment / Delivery (פריסה/אספקה רציפה).',
    conceptRef: 'c09-devops-cicd',
    options: [
      { text: 'Continuous Integration / Continuous Deployment', isCorrect: true, why: 'CI/CD מתייחסים לאוטומציה של אינטגרציה רציפה (בנייה ובדיקות) ופריסה/אספקה רציפה.' },
      { text: 'Continuous Implementation / Continuous Delivery', isCorrect: false, why: 'מסיח מטעה! ה-CI אינו Implementation אלא Integration.' },
      { text: 'Continuous Interface / Continuous Design', isCorrect: false, why: 'מונחים לא קיימים בהקשר של CI/CD.' },
      { text: 'Computer Interface / Computer Development', isCorrect: false, why: 'לא קשור ל-DevOps ול-CI/CD.' }
    ]
  },
  {
    id: 'q04-docker-vm-diff',
    topicId: 't09-devops-docker',
    type: 'mcq',
    priority: 'critical',
    source: 'הרצאה 13 (שקפים 5–12, 18, 30)',
    question: 'איזו מבין הטענות הבאות נכונה לגבי Docker לעומת מכונה וירטואלית (VM)?',
    keyTakeaway: 'Docker חולק OS Kernel עם המארח (מהיר פי 10, חוסך עד 90% זיכרון), אך ל-VM יש בידוד חזק יותר (Guest OS נפרדת). ב-Prod הקוד נאפה ל-Image עם COPY ולא Volume Mounting!',
    conceptRef: 'c09-docker-k8s',
    options: [
      { text: 'מיכלי Docker חולקים את ה-OS Kernel של המארח ולכן עולים תוך שניות, אך ל-VM יש בידוד (Isolation) חזק יותר כי לכל VM מערכת הפעלה שלמה משלה', isCorrect: true, why: 'מדויק לשקפים 7–9 בהרצאה 13! Docker מצטיין במשאבים ובמהירות, בעוד VM מספקת בידוד חזק יותר (למשל ל-Legacy או הפרדת מערכות הפעלה שונות).' },
      { text: 'ל-Docker יש בידוד חזק יותר מאשר ל-VM כי כל קונטיינר מריץ Guest OS שלמה מעל Hypervisor', isCorrect: false, why: 'הפוך! התיאור של Guest OS מעל Hypervisor שייך ל-VM, לא ל-Docker.' },
      { text: 'בסביבת Production מומלץ להשתמש ב-Volume Mounting לקוד המקור במקום בפקודת COPY ב-Dockerfile', isCorrect: false, why: 'הפוך! Volume Mounting לקוד מתאים ל-Development; ב-Production חובה לאפות את הקוד ל-Image בעזרת COPY ליציבות ועצמאות.' },
      { text: 'פקודת RUN ב-Dockerfile רצה בזמן הפעלת הקונטיינר (docker run), ופקודת CMD רצה בזמן בניית ה-Image', isCorrect: false, why: 'הפוך! RUN מתבצעת בזמן הבנייה (docker build), ו-CMD קובעת מה ירוץ כשהקונטיינר עולה (docker run).' }
    ]
  },
  {
    id: 'q04-docker-compose-ports',
    topicId: 't09-devops-docker',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 13 (שקפים 38–47)',
    question: 'בקובץ docker-compose.yml מוגדר שירות web עם ports: ["8080:80"] ועם Named Volume בשם db_data. מה יקרה אם נפתח בדפדפן את localhost:8080, ומה יקרה אם נריץ docker compose down?',
    keyTakeaway: 'סדר הפורטים הוא תמיד HostPort:ContainerPort (8080 בחוץ → 80 במיכל). פקודת docker compose down מוחקת מיכלים ורשתות אך שומרת על Named Volumes!',
    conceptRef: 'c09-docker-k8s',
    options: [
      { text: 'הבקשה ל-localhost:8080 תועבר לפורט 80 בתוך המיכל; ו-docker compose down תעצור ותמחק מיכלים ורשתות אך תשמור על db_data', isCorrect: true, why: 'מדויק! פורט המארח (Host) תמיד משמאל (8080) ופורט המיכל מימין (80); ו-Named Volumes אינם נמחקים אוטומטית ב-docker compose down כדי לשמור על נתוני ה-DB.' },
      { text: 'הבקשה ל-8080 תיכשל כי פורט המארח הוא 80; ו-down תמחק גם את db_data', isCorrect: false, why: 'שגוי בשני החלקים — הסדר הוא Host:Container (8080 הוא המארח), ו-down אינה מוחקת Named Volumes כברירת מחדל.' },
      { text: 'הבקשה תועבר לפורט 80 במיכל, אך docker compose down תמחק אוטומטית את כל הנתונים ב-db_data', isCorrect: false, why: 'החלק הראשון נכון, אך החלק השני שגוי — אחת הסיבות המרכזיות לשימוש ב-Named Volume היא שהנתונים שורדים מחיקת מיכלים ו-compose down!' },
      { text: 'לא ניתן לחשוף פורטים ב-Docker Compose אלא רק ב-Kubernetes', isCorrect: false, why: 'שגוי — חשיפת פורטים באמצעות ports היא תכונה בסיסית ויומיומית ב-Docker Compose.' }
    ]
  },

  // ==================== Software Testing & Selenium ====================
  {
    id: 'q04-test-levels-integration',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 16) ותשפ"ג (שאלה 14)',
    question: 'באיזה שלב של בדיקות תוכנה נבחנת האינטראקציה בין מודולים שונים, ואילו אסטרטגיות שייכות לשלב זה?',
    keyTakeaway: 'Integration Testing בודקת אינטראקציה וממשקים בין מודולים; האסטרטגיות שלה הן בדיקות בשלבים (Incremental) מול המפץ הגדול (Big Bang).',
    conceptRef: 'c10-testing-levels',
    options: [
      { text: 'Integration Testing — והאסטרטגיות הן בדיקות בשלבים (Incremental) או המפץ הגדול (Big Bang)', isCorrect: true, why: 'Integration Testing נועדה לבדיקת תקשורת וזרימת נתונים בין מודולים; ניתן לבצע אותה בהדרגה (Incremental — קל לבודד תקלות) או הכל יחד בסוף (Big Bang — מסוכן יותר).' },
      { text: 'Unit Testing — והאסטרטגיות הן Alpha ו-Beta', isCorrect: false, why: 'Unit Testing בודק יחידה בודדת בבידוד (ללא אינטראקציה אמיתית, עם Mocks/Stubs), ו-Alpha/Beta שייכות ל-Acceptance Testing.' },
      { text: 'System Testing — והאסטרטגיות הן Incremental ו-Big Bang', isCorrect: false, why: 'System Testing בודק את המערכת השלמה כמקשה אחת (Black Box); Incremental ו-Big Bang הן אסטרטגיות של Integration Tests.' },
      { text: 'Acceptance Testing — והאסטרטגיות הן Smoke ו-Sanity', isCorrect: false, why: 'Acceptance Testing בודקת עמידה בדרישות העסקיות מול המשתמש מיד לפני Deployment.' }
    ]
  },
  {
    id: 'q04-test-smoke-vs-regression',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 4) והרצאה 11',
    question: 'מהן בדיקות עשן (Smoke Testing) ומה מבדיל אותן מבדיקות רגרסיה (Regression Testing)?',
    keyTakeaway: 'Smoke = בדיקת "בריאות כללית" אחרי כתיבת/בניית המערכת לוודא שהפונקציונליות הקריטית עובדת. Regression = בדיקה אחרי שינוי קוד לוודא שלא שברנו מה שעבד קודם.',
    conceptRef: 'c10-testing-types-istqb',
    options: [
      { text: 'בדיקות עשן מתבצעות אחרי בניית המערכת לוודא שהפונקציונליות הקריטית עובדת; רגרסיה מתבצעת אחרי שינוי לוודא שלא פגענו בקוד קיים שעבד', isCorrect: true, why: 'מדויק! Smoke בודקת יציבות ופונקציונליות קריטית מקצה לקצה לפני בדיקות עומק; Regression מוודאת ששינויים לא הכניסו תקלות חדשות לאזורים תקינים.' },
      { text: 'בדיקות עשן מתבצעות לפני כתיבת המערכת לבדוק היתכנות, ורגרסיה בודקת רק מודול בודד', isCorrect: false, why: 'בדיקת היתכנות לפני כתיבה היא POC/ייזום, לא בדיקת עשן; ורגרסיה מתבצעת בכל הרמות.' },
      { text: 'בדיקות עשן בודקות רק תיקון באג ספציפי (בדיקת בריאות מיוחדת), ורגרסיה בודקת עומסים', isCorrect: false, why: 'בדיקה ממוקדת של תיקון באג/פיצ׳ר חדש היא Sanity Testing (או Confirmation/Re-testing), לא Smoke; ובדיקת עומסים היא Load/Stress Testing.' },
      { text: 'אין הבדל בין בדיקות עשן, בדיקות שפיות ובדיקות רגרסיה', isCorrect: false, why: 'אלו שלושה מושגים שונים ומובחנים שנבחנים עליהם במפורש במבחני הקורס.' }
    ]
  },
  {
    id: 'q04-test-independent',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 19)',
    question: 'בבדיקות תוכנה, מהי ההגדרה המדויקת של "בדיקה עצמאית" (Independent Testing)?',
    keyTakeaway: 'בדיקה עצמאית = בדיקה שמבצע גורם כלשהו שלא פיתח את המערכת (למניעת Author Bias). שימו לב: היא משבחת את האיכות אך לא מחליפה QA!',
    conceptRef: 'c10-testing-types-istqb',
    options: [
      { text: 'בדיקה שמבצע גורם כלשהו שלא פיתח את המערכת (כדי להימנע מהטיית מפתחים)', isCorrect: true, why: 'זוהי ההגדרה המדויקת מהרצאה 11 ומתשפ"ד שאלה 19 — יכול להיות בודק צמוד, צוות פנימי אחר, ארגון אחר או מיקור חוץ, כל עוד לא פיתח את המערכת.' },
      { text: 'בדיקה שעושה ראש צוות על הקוד שהוא והצוות שלו כתבו', isCorrect: false, why: 'ראש הצוות שפיתח את הקוד שייך לצוות הפיתוח וחשוף להטיית סופר (Author Bias) — זו בדיקת פיתוח.' },
      { text: 'בדיקה שהארגון שעבורו מיועדת התוכנה עושה בעצמו בלבד', isCorrect: false, why: 'זוהי הגדרה של Acceptance Testing (UAT) ולא ההגדרה הכללית של בדיקה עצמאית.' },
      { text: 'בדיקה שעושה כל מתכנת בנפרד על הקוד שהוא עצמו כתב', isCorrect: false, why: 'זוהי בדיקת פיתוח (Unit Test של המפתח) — ההפך הגמור מבדיקה עצמאית!' }
    ]
  },
  {
    id: 'q04-selenium-xpath-5785',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ה (שאלה 18)',
    question: 'נתון קטע ה-HTML הבא מתוך דף Tip Calculator. בכדי לגשת לאלמנט עם הערך "standard" ברשימה הנפתחת בעזרת XPath, איזה נתיב נכון?',
    code: `<!DOCTYPE html>
<html lang="he">
<head><title>Tip Calculator</title></head>
<body>
  <label for="tip">Tip Percentage:</label>
  <input type="text" id="tip" name="tip">
  <label for="tip-type">Select Tip Type:</label>
  <select id="tip-type" name="tip">
    <option value="default">Select</option>
    <option value="standard">Standard</option>
    <option value="generous">Generous</option>
  </select>
</body>
</html>`,
    keyTakeaway: 'תמיד בדקו בקוד HTML מה באמת כתוב ב-id לעומת name! כאן id="tip-type" ואילו name="tip". בנוסף, body אינו נמצא בתוך head!',
    conceptRef: 'c10-selenium-xpath',
    options: [
      { text: "//select[@id='tip-type']/option[@value='standard']", isCorrect: true, why: 'מדויק! התגית היא select עם id=\'tip-type\', ובתוכה option עם value=\'standard\'.' },
      { text: "//select[@name='tip-type']/option[@value='standard']", isCorrect: false, why: 'מלכודת קריאת HTML! בקוד כתוב name="tip" (ולא name="tip-type"), ולכן הנתיב הזה לא ימצא כלום (NoSuchElementException)!' },
      { text: '/html/head/body/select/option[1]', isCorrect: false, why: 'שגוי כפליים: (1) התגית <body> היא אחות של <head> ולא ילד שלה! (2) ב-XPath אינדקס 1 הוא "default", לא "standard" (שהוא 2).' },
      { text: '/html/head/body/select/option[2]', isCorrect: false, why: 'שגוי! גם כאן נכתב /html/head/body — אבל ב-HTML תגית <body> נמצאת ישירות תחת <html> ולא בתוך <head>!' }
    ]
  },
  {
    id: 'q04-selenium-index-5783',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ג (שאלה 17)',
    question: 'נתון קוד ה-HTML ושני קטעי קוד ב-Python עם Selenium. לאילו ערכים מפנים קטע קוד א׳ וקטע קוד ב׳?',
    code: `<select id="colornum">
  <option disabled selected value="0">Choose a color</option>
  <option value="1">green</option>
  <option value="2">red</option>
  <option value="3">blue</option>
</select>

# קטע קוד א':
driver.find_element(By.XPATH, '//*[@id="colornum"]/option[3]').click()

# קטע קוד ב':
sel = Select(driver.find_element(By.ID, "colornum"))
sel.select_by_index(2)`,
    keyTakeaway: 'ב-XPath הספירה מתחילה מ-1 (option[1]=Choose, option[2]=green, option[3]=red). ב-Select.select_by_index הספירה מתחילה מ-0 (0=Choose, 1=green, 2=red). שניהם מפנים ל-"red"!',
    conceptRef: 'c10-selenium-xpath',
    options: [
      { text: 'שני קטעי הקוד א׳ וב׳ מפנים לאותו ערך — "red"', isCorrect: true, why: 'ב-XPath אינדקס 1-based → option[3] היא האופציה השלישית ("red"). ב-select_by_index אינדקס 0-based → index(2) היא גם האופציה השלישית ("red")!' },
      { text: 'שני קטעי הקוד א׳ וב׳ מפנים לאותו ערך — "blue"', isCorrect: false, why: 'טעות קלאסית: שכחת לספור את ה-<option> הראשון ("Choose a color")! ה-option ה-disabled עדיין נספר באינדקס.' },
      { text: 'קטע קוד א׳ מפנה ל-"red" וקטע קוד ב׳ מפנה ל-"green"', isCorrect: false, why: 'שגוי עבור קטע ב׳ — index(0)=Choose, index(1)=green, index(2)=red.' },
      { text: 'קטע קוד א׳ מפנה ל-"blue" וקטע קוד ב׳ מפנה ל-"red"', isCorrect: false, why: 'שגוי עבור קטע א׳ — ב-XPath הספירה מתחילה מ-1 ולא מ-0, לכן option[3] הוא השלישי ("red") ולא הרביעי ("blue").' }
    ]
  },
  {
    id: 'q04-selenium-sendkeys-5784',
    topicId: 't10-testing-selenium',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 18)',
    question: 'מה יבצע קטע הקוד הבא ב-Python?',
    code: `from selenium import webdriver
from selenium.webdriver.common.by import By
wd = webdriver.Chrome()
wd.get('https://www.python.org')
wd.find_element(By.XPATH, "//input").send_keys("1984")`,
    keyTakeaway: 'find_element מחזיר את האלמנט הראשון התואם ל-XPath; ו-send_keys("1984") מוסיף/משרשר את הטקסט "1984" לתוך שדה הקלט!',
    conceptRef: 'c10-selenium-xpath',
    options: [
      { text: 'הוא יוסיף את הטקסט "1984" לרכיב ה-input הראשון שנמצא בדף האתר www.python.org', isCorrect: true, why: 'find_element(By.XPATH, "//input") מחזיר את ה-<input> הראשון בדף, ו-send_keys("1984") מקליד/מוסיף אליו את המחרוזת "1984".' },
      { text: 'הוא ימצא בדף האתר את רכיב ה-input הראשון שב-value שלו נמצא הטקסט "1984"', isCorrect: false, why: 'send_keys אינה פעולת חיפוש לפי value — היא פעולת הקלדה/הזנת טקסט לתוך האלמנט שכבר נמצא!' },
      { text: 'הוא ימצא בדף האתר את רכיב ה-input הראשון שה-key שלו הוא "1984"', isCorrect: false, why: 'שגוי — send_keys מדמה לחיצה על מקשים והזנת טקסט, לא חיפוש לפי מאפיין key.' },
      { text: 'הקוד אינו תקין ויגרום לשגיאת תחביר בהרצה', isCorrect: false, why: 'הקוד תקין לחלוטין (ייבוא נכון, Chrome() עם C גדולה, https:// ב-get, ו-XPath חוקי).' }
    ]
  },

  // ==================== AI in SDLC (Lecture 12B) ====================
  {
    id: 'q04-ai-categories',
    topicId: 't11-ai-sdlc',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 12B (שקפים 4, 10–14)',
    question: 'לפי הרצאה 12B (AI במחזור חיי תוכנה), איזו התאמה בין קטגוריית כלי AI, שימושי בדיקות והגנה מפני סיכונים היא הנכונה ביותר?',
    keyTakeaway: 'AI-Native IDEs & Agents (Cursor, Devin, Aider) = "האינטגרטור" בעל קונטקסט של כל ה-Repo; הגנה מחולשות אבטחה בקוד AI = כלי SAST + Code Review; הגנת פרטיות = גרסת Enterprise (no-train).',
    conceptRef: 'c11-ai-sdlc-risks-prompts',
    options: [
      { text: 'כלים כמו Cursor ו-Devin הם "AI-Native IDEs & Agents" (אינטגרטור); זיהוי חולשות אבטחה בקוד שנוצר ע"י AI נעשה בעזרת כלי SAST ו-Code Reviews', isCorrect: true, why: 'מדויק לשקפים 4 ו-11! קטגוריית האינטגרטור מבינה את כל ה-Repository, ו-SAST (Static Application Security Testing) מאתר פגיעויות כמו SQL Injection בקוד AI.' },
      { text: 'כלים כמו GitHub Copilot הם "Chat Assistants" המנותקים מה-IDE; והזיות (Hallucinations) נפתרות אוטומטית בגרסה החינמית', isCorrect: false, why: 'שגוי! GitHub Copilot הוא In-Line Completion ("טייס אוטומטי") בתוך ה-IDE; והזיות מחייבות קריאה ואימות של המהנדס בכל גרסה.' },
      { text: 'Pre-Mortem Analysis מתבצע רק אחרי כשל בייצור כדי לנתח למה המערכת נפלה', isCorrect: false, why: 'הפוך! Pre-Mortem Analysis מתבצע בשלב הדרישות — לפני כתיבת שורת קוד אחת — כדי לחזות מראש סיכונים וחורים.' },
      { text: 'בגרסאות AI חינמיות מובטחת מדיניות no-train ולכן מותר להדביק בהן קוד סודי של הארגון', isCorrect: false, why: 'הפוך ומסוכן! מדיניות no-train קיימת בגרסאות Enterprise / Self-Hosted בלבד; בגרסאות חינמיות קיים סיכון זליגת IP ושימוש לאימון.' }
    ]
  },
  {
    id: 'q04-ai-prompt-selfheal',
    topicId: 't11-ai-sdlc',
    type: 'mcq',
    priority: 'high',
    source: 'הרצאה 12B (שקפים 10, 13–14)',
    question: 'מהם "Self-Healing Tests" בעולם בדיקות התוכנה עם AI, ומהם 4 המרכיבים של Prompt Engineering איכותי?',
    keyTakeaway: 'Self-Healing Tests מתקנים אוטומטית Selectors שהשתנו ב-UI בזמן ריצה. 4 מרכיבי פרומפט: Assign Role, Define Goal, Set Constraints, Provide Context.',
    conceptRef: 'c11-ai-sdlc-risks-prompts',
    options: [
      { text: 'בדיקות אוטומטיות שבהן AI מתקן Selector שהשתנה בזמן אמת; ו-4 המרכיבים הם Role, Goal, Constraints ו-Context', isCorrect: true, why: 'מדויק לשקפים 10 ו-14 בהרצאה 12B! תיקון אוטומטי של Selector מונע שבירת טסטים בשינויי UI, ו-4 המרכיבים מיישמים את עקרון Garbage In, Garbage Out.' },
      { text: 'בדיקות שמתקנות באגים בקוד הייצור ללא אישור מהנדס; ו-4 המרכיבים הם Speed, Cost, Scope ו-Quality', isCorrect: false, why: 'המהנדס תמיד אחראי לשינויי קוד, ו-Schedule/Budget/Scope/Quality הם 4 עמודי התווך של ניהול פרויקט (לא Prompt Engineering).' },
      { text: 'יכולת של Kubernetes להעלות קונטיינר חדש שקרס; ו-4 המרכיבים הם INVEST', isCorrect: false, why: 'אתחול קונטיינר שקרס הוא Self-Healing ב-Kubernetes (לא Self-Healing Tests!), ו-INVEST הם 6 קריטריונים ל-User Story.' },
      { text: 'בדיקות Happy Path בלבד ללא בדיקת מקרי קצה; ו-4 המרכיבים הם MoSCoW', isCorrect: false, why: 'להפך — AI בבדיקות מצטיין דווקא במציאת מקרי קצה (Edge Cases) מעבר ל-Happy Path, ו-MoSCoW היא שיטת תיעדוף.' }
    ]
  }
]);
