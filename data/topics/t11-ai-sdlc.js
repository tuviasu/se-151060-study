window.SE_APP.registerTopic({
  id: 't11-ai-sdlc',
  order: 11,
  icon: '🤖',
  title: 'בינה מלאכותית (AI) במחזור חיי תוכנה (SDLC)',
  subtitle: 'מודל Pilot/Co-Pilot, 3 עידנים, 3 קטגוריות כלי AI, שימושים בכל שלבי ה-SDLC, סיכונים (Hallucinations, SAST, IP/Privacy) ו-4 מרכיבי Prompt Engineering',
  lectureRef: 'הרצאה 12B + הרצאה 1 (שקף 56) + הרצאה 7 (שקף 18)',
  examPriority: 'high',
  examFrequency: 'חומר חדש ומעודכן במצגות תשפ"ה/תשפ"ו — סבירות גבוהה לשאלה!',
  whyCritical: 'הרצאה 12B נוספה לאחרונה לקורס (וכן נוספו שקפי AI בהרצאות 1 ו-7). בקורסים אקדמיים, חומר חדש שנוסף למצגות השנה מופיע בסבירות גבוהה מאוד בשאלה עד שתיים במבחן!',
  concepts: [
    {
      id: 'c11-ai-paradigm-categories',
      title: 'מודל "המהנדס המועצם" (Pilot / Co-Pilot), 3 העידנים ו-3 קטגוריות כלי AI',
      titleEn: 'AI-Augmented Engineer & 3 AI Tool Categories',
      priority: 'high',
      examTags: ['חומר חדש'],
      summary: 'המהנדס הוא הטייס האחראי ללוגיקה וארכיטקטורה; ה-AI הוא טייס המשנה. חלוקת הכלים לטייס אוטומטי, יועץ ואינטגרטור.',
      explanation: `
        <p><strong>מודל השותפות (Pilot &amp; Co-Pilot):</strong></p>
        <ul>
          <li><strong>המהנדס (הטייס — Pilot):</strong> אחראי בלעדית על הלוגיקה, הארכיטקטורה, האתיקה וההחלטה הסופית.</li>
          <li><strong>ה-AI (טייס המשנה — Co-Pilot):</strong> מטפל בסינטקס, Boilerplate ו"עבודה שחורה", מסביר קוד ומוריד חסם כניסה לטכנולוגיות חדשות. <em>עיקרון: "המהנדס מתמקד בלוגיקה, המכונה בסינטקס."</em></li>
        </ul>
        <p><strong>3 עידנים באבולוציית המהנדס:</strong> (1) <strong>עידן הספרות</strong> (עד שנות ה-90 — ספרים), (2) <strong>עידן החיפוש</strong> (2000–2022 — Google/Stack Overflow: <code>Search → Copy → Adapt</code>), (3) <strong>עידן הגנרציה</strong> (2023+ — Generative AI: <code>תיאור כוונה Intent → יצירת פתרון מותאם אישית</code>).</p>
        <table class="data-table">
          <thead><tr><th>קטגוריה</th><th>כינוי במצגת</th><th>תפקיד ומאפיין טכני</th><th>דוגמאות</th></tr></thead>
          <tbody>
            <tr><td><strong>In-Line Completion</strong></td><td>"הטייס האוטומטי"</td><td>השלמת שורות קוד בזמן אמת בתוך ה-IDE, הפחתת Boilerplate.</td><td>GitHub Copilot, Tabnine, Supermaven</td></tr>
            <tr><td><strong>Chat Assistants</strong></td><td>"היועץ"</td><td>תכנון, סיעור מוחות, הסברים, תיעוד; לרוב מנותקים מקונטקסט ה-IDE המלא.</td><td>ChatGPT, Claude, Gemini</td></tr>
            <tr><td><strong>AI-Native IDEs &amp; Agents</strong></td><td>"האינטגרטור"</td><td>הבנת קונטקסט של כל ה-Repository, עריכת קבצים מרובים ומשימות אוטונומיות.</td><td>Cursor, Windsurf, Aider, Devin AI</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'למשל ביצירת מחלקות DTO (Data Transfer Object), Getters/Setters ו-Constructors — ה-AI חוסך כתיבת Boilerplate חוזרת.',
      ],
      traps: [
        'האחריות על נכונות, אבטחה ואתיקה של קוד שנוצר ע"י AI נשארת <strong>תמיד של המהנדס</strong> ("Verification is Non-Negotiable")!',
      ],
    },
    {
      id: 'c11-ai-sdlc-risks-prompts',
      title: 'AI לאורך שלבי ה-SDLC, 4 סיכונים ופתרונותיהם, ו-4 מרכיבי Prompt Engineering',
      titleEn: 'AI in SDLC, Risks (SAST/Privacy) & Prompt Engineering',
      priority: 'high',
      examTags: ['חומר חדש'],
      summary: 'Pre-Mortem Analysis, Self-Healing Tests, 4 סיכוני אבטחה/פרטיות/הזיות/IP, ונוסחת הפרומפט האיכותי.',
      explanation: `
        <p><strong>שילוב AI לאורך 5 שלבי ה-SDLC:</strong></p>
        <ol>
          <li><strong>דרישות:</strong> הפיכת דרישות עמומות ל-User Stories + Acceptance Criteria + Edge Cases; ו-<strong>Pre-Mortem Analysis</strong> (זיהוי חורים וסיכונים לפני כתיבת שורת קוד אחת!).</li>
          <li><strong>ארכיטקטורה ו-DB:</strong> ייעוץ Monolith מול Microservices, המרת דרישות → ERD → קוד <strong>DDL</strong> ובדיקת נרמול <strong>3NF</strong>.</li>
          <li><strong>פיתוח:</strong> כתיבת Boilerplate (DTOs), Refactoring לקוד נקי, הבנת <strong>Legacy Code</strong> (<code>/explain</code>) ואכיפת עקרונות <strong>SOLID</strong>.</li>
          <li><strong>DevOps:</strong> "מילים הופכות לתשתיות" — יצירת <code>Dockerfile</code> וסקריפטי <strong>GitHub Actions (CI/CD)</strong> משפה טבעית.</li>
          <li><strong>בדיקות:</strong> כיסוי <strong>Edge Cases</strong> (מעבר ל-Happy Path: Null, שליליים, גלישת זיכרון) ו-<strong>Self-Healing Tests</strong> (תיקון אוטומטי של Selector שהשתנה בזמן ריצה!).</li>
        </ol>
        <p><strong>4 סיכונים קריטיים ופתרונותיהם:</strong></p>
        <ul>
          <li><strong>הזיות (Hallucinations):</strong> המצאת ספריות/פונקציות לא קיימות → <em>פתרון:</em> לקרוא, להבין ולאמת כל שורת קוד.</li>
          <li><strong>חולשות אבטחה:</strong> הצעת קוד פגיע (למשל SQL Injection) → <em>פתרון:</em> שילוב כלי <strong>SAST</strong> (Static Application Security Testing) ו-Code Reviews.</li>
          <li><strong>זכויות יוצרים (IP/Copyright):</strong> שטח אפור משפטי וחשש להפרת רישיונות קוד פתוח (כגון <strong>GPL</strong>).</li>
          <li><strong>פרטיות וזליגת קניין רוחני:</strong> בגרסאות חינמיות הקוד עלול לשמש לאימון מודל ציבורי → <em>פתרון:</em> אסור להדביק קוד סודי בחינמי! משתמשים ב-<strong>Enterprise / Self-Hosted</strong> עם מדיניות <strong>'no-train'</strong>.</li>
        </ul>
        <p><strong>4 מרכיבי Prompt Engineering איכותי (עיקרון <code>Garbage In, Garbage Out</code>):</strong></p>
        <ol>
          <li><strong>Assign Role (הגדר תפקיד):</strong> למשל "פעל כארכיטקט מיקרו-שירותים מומחה אבטחה".</li>
          <li><strong>Define Goal (הגדר מטרה):</strong> מה בדיוק צריך לייצר.</li>
          <li><strong>Set Constraints (הצב מגבלות):</strong> ספריות מותרות, תקן (PEP8), טיפול בחריגות.</li>
          <li><strong>Provide Context (ספק הקשר):</strong> מבנה JSON / DTO / קוד קיים מהפרויקט.</li>
        </ol>
      `,
      examples: [
        'Self-Healing Test: אם שם מזהה של כפתור (כמו Submit Btn) משתנה בדף ה-HTML, מערכת הבדיקות מבוססת ה-AI מזהה ומתקנת את ה-Selector בזמן אמת בלי לשבור את הטסט.',
      ],
      traps: [
        '🔥 <strong>SAST</strong> (Static Application Security Testing) הוא הכלי המצוין במצגת לאיתור חולשות אבטחה בקוד שנוצר ע"י AI.',
        '🔥 <strong>Pre-Mortem Analysis</strong> מתבצע בשלב <strong>הדרישות</strong> (לפני כתיבת הקוד), לא אחרי כישלון!',
      ],
    },
  ],
});
