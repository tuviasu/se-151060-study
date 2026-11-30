window.SE_APP.registerExamInsights({
  examFormat: '20 שאלות × 5 נק׳ · 120 דקות · ללא חומר עזר (מחשבון + דף נוסחאות COCOMO/FP)',
  stylePatterns: [
    '<strong>שאלות יישום על תרשימים (4/4 מבחנים):</strong> קריאת דיאגרמות Use Case (שחקנים, ירושה, include/extend), Activity Diagram (Fork/Join, Flow Final vs Activity Final, ספירת תסריטים), Class Diagram, Sequence Diagram ואיזון DFD (זיהוי תרשים שגוי).',
    '<strong>שאלות חישוב והבנה מתמטית (4/4 מבחנים):</strong> חישובי COCOMO (Effort, TDEV, Staff ועלות + השפעת EAF), חישוב Function Points (כולל מציאת ILF הפוכה וסיווג SafeHome), וחישוב Slack Time ונתיב קריטי ברשת משימות.',
    '<strong>שאלות התאמת מודל/ארכיטקטורה לסיפור מקרה:</strong> תיאור פרויקט קצר ובחירת המודל המתאים (Spiral לסיכונים ואי-ודאות, 3-Tier לנתונים/לוגיקה/תצוגה, SOA לצרכן, Microservices לשירותים עצמאיים).',
    '<strong>שאלות "איזה משפט איננו נכון / נפלה טעות באיור":</strong> דורשות דיוק מוחלט בהגדרות (למשל מאפייני איכות חיצוניים מול פנימיים, Refactoring ≠ אופטימיזציה, Epics מול איטרציה אחת).',
    '<strong>שאלות קוד Selenium ו-XPath:</strong> ניתוח HTML אמיתי, הבדל בין אינדקס 1-based ב-XPath ל-0-based ב-Select, ובחירת נתיב מדויק לפי id לעומת name/absolute.',
  ],
  commonTraps: [
    '<strong>כיווני חצים ב-UML:</strong> ב-<code>&lt;&lt;extend&gt;&gt;</code> החץ מצביע <em>מהמרחיב אל הבסיסי</em> (הפוך מ-<code>&lt;&lt;include&gt;&gt;</code>), ומתועד ב-<strong>Alternate Flow</strong> של הבסיסי. בירושת שחקנים, הבן יורש מהאב ולא להיפך!',
    '<strong>מלכודת מאפייני האיכות:</strong> <code>Efficiency</code> ו-<code>Reliability</code> הם <strong>חיצוניים</strong> (מורגשים ע"י המשתמש), ואילו <code>Reusability</code> הוא <strong>פנימי</strong> (מפתחים)!',
    '<strong>מלכודת KLOC וכופלי EAF ב-COCOMO:</strong> לשים לב להמרה ל-KLOC (חלוקה ב-1,000), וזכור שבתכונות אנוש ופרויקט כופל "גבוה" דווקא <em>מקטין</em> מאמץ, ו-<code>SCED</code> עולה לשני הכיוונים!',
    '<strong>מלכודת תכנון בדיקות ב-V-Model מול Waterfall:</strong> ב-V-Model <em>מתכננים</em> Integration לפני Unit (במקביל לפיתוח), גם אם <em>מריצים</em> Unit לפני Integration!',
    '<strong>מלכודת DFD:</strong> ישות זמן <code>T</code> רק בשמאל; <code>R</code> גם בשמאל וגם בימין; אסור חץ דו-ראשי מול פונקציה יסודית; אסורה ישות חיצונית חדשה בתרשים-בן.',
    '<strong>מלכודת Selenium/XPath:</strong> ב-XPath סופרים מ-1 (<code>option[3]</code>), ב-<code>select_by_index(2)</code> סופרים מ-0 — שניהם מצביעים לאותה אופציה! ו-<code>send_keys()</code> משרשר לטקסט הקיים.',
  ],
});
