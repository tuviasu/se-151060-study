window.SE_APP.registerTopic({
  id: 't07-dfd',
  order: 7,
  icon: '🔀',
  title: 'ניתוח פונקציונלי — תרשימי DFD (גישת De-Marco)',
  subtitle: 'חוקי מיקום T ו-R, פונקציה כללית מול יסודית, חוקי מאגרים וזרמים, חץ דו-ראשי, איזון (שימור מידע), Connectors, עץ DFD ולוגיקת AND/OR',
  lectureRef: 'הרצאה 8 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (1–2 שאלות בכל מבחן + שאלה פתוחה בתשפ"ג!)',
  whyCritical: 'מוסכמות DFD של המרכז האקדמי לב (De-Marco) הן ייחודיות ומדויקות מאוד! כל שנה שואלים על מיקום T ו-R, זיהוי שגיאות ב-DFD, חוק שימור מידע בין DFD-0 לבנים, או זיהוי פונקציות יסודיות בעץ DFD.',
  concepts: [
    {
      id: 'c07-dfd-symbols-rules',
      title: '5 הסמלים ב-DFD, גבולות המערכת וחוקי מיקום T ו-R',
      titleEn: 'DFD Symbols, Entities (E, T, R) & Data Stores',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ה'],
      summary: 'DFD בגישת De-Marco ההיררכית (לא קשור ל-UML!): כל החוקים המדויקים של פונקציות, ישויות, מאגרים, T ו-R.',
      explanation: `
        <p><strong>DFD (Data Flow Diagram)</strong> היא שיטת ניתוח <strong>פונקציונלית (Process-Oriented)</strong> — <strong>אין לה קשר ל-UML!</strong> בקורס עובדים בגישת <strong>De-Marco</strong> (היררכית, Top-Down), בניגוד ל-Gane &amp; Sarson (שטוחה).</p>
        <p><strong>מסגרת המערכת:</strong> <strong>בפנים:</strong> פונקציות (עיגולים) ומאגרי מידע פנימיים (<code>Dn</code>). <strong>בחוץ:</strong> ישויות חיצוניות (<code>En</code>), ישויות זמן (<code>T</code>), ישויות זמן אמת (<code>Rn</code>), מאגרים חיצוניים ו-Connectors. <strong>צד שמאל = קלט</strong>, <strong>צד ימין = פלט</strong> (ישות יכולה להופיע בשני הצדדים).</p>
        <table class="data-table">
          <thead><tr><th>סמל</th><th>צורה</th><th>כללי ברזל (🔥 מוקשי מבחן!)</th></tr></thead>
          <tbody>
            <tr><td><strong>פונקציה (Process)</strong></td><td>עיגול יחיד = יסודית<br>עיגול כפול = כללית/מורכבת</td><td>מספור לזיהוי בלבד (<strong>לא סדר כרונולוגי!</strong>). כללית = <strong>שם עצם</strong> ("ניהול..."); יסודית = <strong>פעולה/ציווי</strong> ("הפק..."). <strong>3–7 פונקציות בתרשים</strong>. אסורה לולאה עצמית; אסורה "פונקציית בור" (חייב קלט וגם פלט).</td></tr>
            <tr><td><strong>ישות חיצונית (E)</strong></td><td>מלבן (<code>E1</code>)</td><td>שם התפקיד/יחידה של המשתמש האמיתי (לא שם פרטי ולא קלדנית). ניתן לפרק באב <code>E1</code> לבנים <code>E1.1, E1.2</code>.</td></tr>
            <tr><td><strong>מאגר מידע (D)</strong></td><td>מלבן פתוח מימין (<code>D1</code>)</td><td>בצומת בו מופיע לראשונה חייב לפחות חץ נכנס (עדכון) וחץ יוצא (קריאה). <strong>שכפול באותו תרשים:</strong> קו אלכסוני בפינה שמאלית עליונה. מאגר של מערכת חיצונית מצויר <em>מחוץ</em> למסגרת.</td></tr>
            <tr><td><strong>ישות זמן (T) 🔥</strong></td><td>משולש (<code>T</code> / <code>T1</code>)</td><td>לפעילויות Batch ביוזמת המערכת. <strong>חוק מיקום: תמיד בצד שמאל (קלט) בלבד — לעולם לא בימין!</strong> מול יסודית: ממספרים (<code>T1</code>) וכותבים מועד; מול כללית: <code>T</code> ללא מספר + "מועד הפעלה".</td></tr>
            <tr><td><strong>ישות זמן אמת (R) 🔥</strong></td><td>משולש (<code>R1</code>)</td><td>חיישנים/מכשירים בזמן אמת (גלאי אש, מד לחות, מערכת השקיה). <strong>חוק מיקום: יכולה להופיע גם בשמאל (קלט) וגם בימין (פלט)!</strong></td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ה שאלה 11: "מה נכון לגבי מיקום ישות זמן (T) וישות זמן אמת (R)?" → <strong>ישות זמן (T) יכולה להופיע בצד שמאל, וישות זמן אמת (R) יכולה להופיע גם בצד ימין וגם בצד שמאל!</strong>',
      ],
      traps: [
        '🔥 <strong>מוקש T מול R:</strong> <code>T</code> רק בשמאל (קלט); <code>R</code> גם בשמאל וגם בימין! (שימו לב: בהסבר ה-AI האוטומטי שצורף לקובץ תשפ"ה היתה טעות קטנה בטקסט, אבל התשובה המסומנת בצהוב והמצגת קובעות במפורש: <strong>R יכולה גם בימין וגם בשמאל!</strong>).',
        '🔥 <strong>כלל 4 האיסורים על זרמי מידע:</strong> חייבת להיות פונקציה באחד משני קצות החץ! אסור: (1) ישות↔ישות, (2) מאגר↔מאגר, (3) <strong>מאגר↔ישות</strong>, (4) <strong>חץ דו-ראשי מול פונקציה יסודית</strong> (מותר <em>רק</em> מול פונקציה מורכבת!).',
      ],
      video: {
        title: 'Data Flow Diagrams (DFD) Levels, Rules & Balancing',
        searchQuery: 'Data Flow Diagram DFD Level 0 Level 1 balancing rules mistakes',
        reason: 'המחשה ויזואלית של כללי שגיאות ואיזון DFD.',
        url: '',
      },
    },
    {
      id: 'c07-dfd-balancing-connectors',
      title: 'פירוק היררכי, איזון (שימור מידע), Connectors, עץ DFD ולוגיקת AND/OR',
      titleEn: 'DFD Balancing, Connectors, Tree & AND/OR Defaults',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד'],
      summary: 'חוק שימור המידע בין DFD-0 לבנים, קריאת עץ DFD לזיהוי יסודיות, חוקי Connectors וברירות המחדל ההפוכות של AND/OR!',
      explanation: `
        <p><strong>1. חוקי הפירוק והאיזון (Balancing — "חוק שימור המידע"):</strong></p>
        <ul>
          <li>כל מאגר וישות חיצונית הקשורים לפונקציה כללית ב-<code>DFD-0</code> <strong>חייבים להופיע בתרשים הבן באותו תפקיד</strong> (קלט/פלט).</li>
          <li><strong>אסור להוסיף ישות חיצונית יש מאין בתרשים-בן!</strong> (אם ב-<code>DFD-3</code> מופיעה <code>E2</code> שלא הייתה מחוברת לפונקציה 3 ב-<code>DFD-0</code> → <strong>DFD-3 שגוי!</strong> — בדיוק שאלה 7 מתשפ"ד!).</li>
          <li><strong>מאגר פנימי חדש</strong> מותר שיופיע לראשונה בבן רק אם הוא משותף לשתי פונקציות באותו תרשים (אחת מעדכנת ואחת קוראת).</li>
          <li>בתוך תרשים-בן, ייתכן שלמאגר מסוים (כמו <code>D1</code> ב-<code>DFD-4</code>) יש רק חץ נכנס בלי חץ יוצא — <strong>זו אינה שגיאה</strong> כל עוד בתרשים אחר במערכת יש פונקציה שקוראת ממנו! (תשפ"ב שאלה 1!).</li>
        </ul>
        <p><strong>2. Connector (עיגול מקשר):</strong> עיגול קטן מחוץ למסגרת המחבר בין פונקציות בתרשימים שונים (למשל <code>2.3 → 3.7</code>: ב-<code>DFD-2</code> יוצא חץ מ-<code>2.3</code> לעיגול <code>3.7</code> מימין; ב-<code>DFD-3</code> נכנס חץ מעיגול <code>2.3</code> משמאל אל <code>3.7</code>). <strong>אסור לחבר Connector ישירות לישות חיצונית!</strong></p>
        <p><strong>3. עץ ה-DFD וזיהוי פונקציות יסודיות (תשפ"ב שאלה 16):</strong></p>
        <ul>
          <li>כל תרשים בעץ (למשל <code>DFD-1</code>, <code>DFD-1.3</code>) מייצג פונקציה <strong>מורכבת</strong> שפורקה. העץ לא חייב להיות מאוזן.</li>
          <li><strong>מסקנה מבריקה:</strong> כל מספר פונקציה ש<strong>אין לו צומת-בן בעץ</strong> (למשל אם תחת <code>DFD-0</code> יש רק 1, 3, 4 — אז פונקציה <code>2</code> בטוח יסודית! אם תחת <code>DFD-1</code> יש רק 1.3, 1.4 — אז <code>1.1, 1.2</code> בטוח יסודיות! וכל <code>4.1, 4.2, 1.3.1, 1.3.2</code> הן יסודיות!).</li>
        </ul>
        <p><strong>4. לוגיקת AND / OR ב-DFD — ברירות מחדל הפוכות! 🔥</strong></p>
        <table class="data-table">
          <thead><tr><th>מצב</th><th>ברירת מחדל (ללא סימון!)</th><th>כשמסומן OR / AND</th></tr></thead>
          <tbody>
            <tr><td><strong>יציאה מפונקציה (פיצול)</strong></td><td><strong>AND</strong> (כל הפונקציות הבאות מופעלות יחד!)</td><td>סימון <code>OR</code> = רק אחת מופעלת (XOR).</td></tr>
            <tr><td><strong>כניסה לפונקציה (מיזוג)</strong></td><td><strong>OR</strong> (כל זרם בנפרד מפעיל את הפונקציה!)</td><td>סימון <code>AND</code> = חייבים את כל הזרמים יחד.</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ד שאלה 7: משווים בין <code>DFD-0</code> לבין <code>DFD-1..4</code> → ב-<code>DFD-3</code> פונקציה 3.3 שולחת חץ לישות <code>E2</code> שלא קיימת בכלל ב-<code>DFD-0</code> → <strong>רק DFD-3 שגוי</strong>!',
        'תשפ"ב שאלה 1 ("מי לא מתאר שגיאה ב-DFD-4?"): חץ מ-Connector 3.2 לישות E2 = שגיאה; חץ דו-ראשי מפונקציה יסודית 4.1 ל-D3 = שגיאה; חץ ממאגר D6 ישירות לישות E2 = שגיאה; ואילו <strong>"למאגר D1 יש חץ נכנס ולא יוצא" בתרשים-בן DFD-4 אינה שגיאה</strong> (כי פונקציות בתרשימים אחרים יכולות לקרוא ממנו)!',
      ],
      traps: [
        '🔥 <strong>ברירות המחדל של AND/OR:</strong> יציאה = <strong>AND</strong>, כניסה = <strong>OR</strong>! קל מאוד להתבלבל ביניהן.',
        '🔥 בבדיקת DFD במבחן: תמיד עשה רשימת תיוג של 4 דברים — (1) האם צצה ישות חדשה שלא ב-DFD-0? (2) יש חץ דו-ראשי ליסודית? (3) יש חיבור ישיר מאגר↔ישות או Connector↔ישות? (4) יש <code>T</code> בצד ימין?',
      ],
    },
  ],
});
