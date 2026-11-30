window.SE_APP.registerTopic({
  id: 't04-architecture-cloud',
  order: 4,
  icon: '🏛️',
  title: 'ארכיטקטורת תוכנה, MVC, SOA, ענן (IaaS/PaaS/SaaS), Microservices ו-REST',
  subtitle: 'Big Ball of Mud, Modular, Layered (3-Tier), MVC Anti-Patterns, Client-Server, SOA (Consumer vs Client), Multi-Tenant vs Multi-Instance, Microservices & REST CRUD',
  lectureRef: 'הרצאות 4 + 5 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (2–3 שאלות בכל מבחן!)',
  whyCritical: 'ארכיטקטורה מופיעה בעקביות בכל בחינה: זיהוי מודל 3 השכבות (3-Tier) מתיאור או Sequence Diagram, יתרונות וחלקי MVC, הגדרות SOA ו-Microservices, Consumer מול Client, ויתרונות SaaS בענן.',
  concepts: [
    {
      id: 'c04-arch-modular-layered',
      title: 'ארכיטקטורה: Big Ball of Mud, מודולרית (Modular) ושכבתית (Layered / 3-Tier)',
      titleEn: 'Modular & Layered (3-Tier) Architecture',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ה'],
      summary: '5 מטרות הארכיטקטורה, מבנה מודולרי עם ממשקים מוגדרים היטב, ומודל 3 השכבות (תצוגה → לוגיקה → נתונים).',
      explanation: `
        <p><strong>5 מטרות ארכיטקטורת תוכנה:</strong> יציבות (Stability), מדרגיות (Scalability), אבטחה (Security), תחזוקה קלה (Easy Maintenance), וחלוקת אחריות ברורה.</p>
        <ul>
          <li><strong>Big Ball of Mud (מונוליט לא מובנה):</strong> תוכנית אחת גדולה בלי הפרדה. <em>חסרונות:</em> קשה לתחזוקה ולא סקיילבילית. <em>יתרון מפתיע:</em> <strong>מהירה לתכנון וגם מהירה בזמן ריצה</strong> (אין תקורת קריאות API).</li>
          <li><strong>ארכיטקטורה מודולרית (Modular — Parnas 1972):</strong> מודולים אוטונומיים עם <strong>Well-defined Interfaces</strong> (חוזה: What data, How, When, Errors, Performance). <em>יתרונות:</em> גמישות, סקייל סלקטיבי, גיוון טכנולוגי, אוטונומיית צוותים, פיתוח מקביל. <em>אתגרים:</em> מורכבות, תקורת תקשורת, קושי בשמירת <strong>ACID</strong> (Atomicity, Consistency, Isolation, Durability).</li>
          <li><strong>ארכיטקטורת שכבות (Layered / 3-Tier — Dijkstra THE 1968, OSI):</strong>
            <ol>
              <li><strong>Presentation / Interface Layer</strong> (ממשק המשתמש / תצוגה)</li>
              <li><strong>Business Logic Layer</strong> (הלוגיקה העסקית — מתווכת בין הנתונים לתצוגה)</li>
              <li><strong>Data Access / Data Layer</strong> (ניהול הגישה למאגר הנתונים)</li>
            </ol>
            <strong>כלל תקשורת קשיח:</strong> התקשורת זורמת <strong>כלפי מטה בלבד</strong> בין שכבות סמוכות! שכבה תחתונה אינה מודעת לשכבה מעליה. <em>יתרונות:</em> Separation of Concerns, קלות בדיקה (Mock לשכבות תחתונות), אבטחה ו-Caching בגבולות שכבה. מתאים למערכות CRUD (HR, פיננסים, ספרייה).
          </li>
        </ul>
        <p><strong>הבחנה חשובה — מבנה מול פריסה:</strong> גם Modular וגם Layered ניתנות לפריסה כ<strong>Monolith</strong> (תוכנית אחת) או כ<strong>Distributed</strong> (מבוזרת על כמה שרתים)!</p>
      `,
      examples: [
        'תשפ"ה שאלה 13: "הנתונים מנוהלים במאגר מרכזי, ממשק המשתמש מציג אותם, והלוגיקה העסקית מתווכת ביניהם" → <strong>מודל 3 השכבות (Layers)</strong>.',
        'תשפ"ב שאלה 14: Sequence Diagram עם 3 רכיבים: <code>Interface → Logic → Data</code> (יוצרים DataEntity ו-BusinessEntity) → ארכיטקטורת <strong>3-TIER</strong>.',
      ],
      traps: [
        'אל תתבלבל בין "מודולרית" ל"מבוזרת": ארכיטקטורה מודולרית או שכבתית יכולה עדיין להיות פרוסה כמונוליט יחיד!',
        'ב-Layered שכבה תחתונה <strong>לעולם אינה קוראת</strong> לשכבה עליונה ולא מודעת לקיומה.',
      ],
    },
    {
      id: 'c04-mvc',
      title: 'תבנית MVC (Model-View-Controller) ו-4 ה-Anti-Patterns שלה',
      titleEn: 'MVC Pattern & Anti-Patterns',
      priority: 'critical',
      examTags: ['תשפ"ג', 'תשפ"ד'],
      summary: 'מחולקת ל-3 חלקים (Model, View, Controller), מפחיתה תלות הדדית, מקלה תחזוקה ומאפשרת שימוש חוזר.',
      explanation: `
        <p><strong>MVC</strong> מחולקת ל-<strong>3 חלקים</strong> ופועלת בעיקר בתוך ה-<strong>Presentation Layer</strong> (בשילוב עם Layered — אך <em>אינה</em> ארכיטקטורה שכבתית כי התקשורת בה היא <strong>משולש/מעגל</strong> ולא רק כלפי מטה!):</p>
        <ul>
          <li><strong>Model:</strong> נתונים, חוקים עסקיים, ולידציית נתונים וגישה ל-DB. <em>"לא אכפת לו מי משתמש בו"</em>. מעדכן את ה-View דרך <strong>Observer Pattern</strong> בלבד (לא ישירות!).</li>
          <li><strong>View:</strong> תצוגת UI/HTML בלבד — <em>לא מקבל החלטות עסקיות ולא מחשב הנחות!</em></li>
          <li><strong>Controller ("מנהל התנועה"):</strong> קולט קלט משתמש, מפעיל מתודות ב-Model, בוחר איזה View להציג וממיר פורמט. <em>לא מבצע לוגיקה עסקית, לא מדבר עם SQL/DB, לא מרנדר HTML ולא מאמת נתונים!</em></li>
        </ul>
        <p><strong>יתרונות MVC (תשפ"ד שאלה 2):</strong> (1) תחזוקה קלה, (2) שימוש חוזר בחלקי היישום, (3) <strong>התלות ההדדית בין חלקי התוכנה פוחתת</strong> (כל התשובות נכונות!).</p>
        <p><strong>4 Anti-Patterns (טעויות נפוצות ב-MVC):</strong> (1) <strong>Fat Controller</strong> (לוגיקה/ולידציה ב-Controller), (2) <strong>Controller מדבר ישירות ל-DB/SQL</strong>, (3) <strong>Model מכיר ישירות את ה-View</strong> (<code>view.refresh()</code>), (4) <strong>View מכיל לוגיקה עסקית</strong> (כמו חישוב הנחה).</p>
      `,
      examples: [
        'תשפ"ג שאלה 1: "לכמה חלקים מחולק ה-MVC?" → <strong>3</strong> (Model, View, Controller).',
      ],
      traps: [
        'ה-Model <strong>אינו</strong> מחזיק הפניה ישירה ל-View — העדכון נעשה באמצעות דפוס <strong>Observer</strong>.',
        'אימות נתונים (Validation) שייך ל-<strong>Model</strong>, לא ל-Controller!',
      ],
    },
    {
      id: 'c04-cs-soa-microservices',
      title: 'מערכות מבוזרות: Client-Server, SOA, Microservices ו-RESTful CRUD',
      titleEn: 'Client-Server, SOA, Microservices & REST',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ד', 'תשפ"ה'],
      summary: 'הבחנה מדויקת בין Client ל-Consumer, בין SOA (גס) ל-Microservices (עדין ועצמאי), וכללי REST/HTTP.',
      explanation: `
        <p><strong>3 סוגי ארכיטקטורות מבוזרות:</strong></p>
        <ol>
          <li><strong>Client-Server (שרת-לקוח):</strong> שימוש במונח <strong>לקוח (Client)</strong>! השרת מחזיק נתונים (קל יותר לשמור ACID); צוואר בקבוק בשרת נפתר בשרתים מקבילים המעניקים <strong>Graceful Degradation</strong>. <em>Smart Clients</em> (כמו אפליקציות מובייל/Spotify) מבצעים חלק מהעיבוד מקומית.</li>
          <li><strong>SOA (Service-Oriented Architecture):</strong> שימוש במונח <strong>צרכן (Consumer)</strong>! סגנון ארכיטקטוני להרכבת יישומים ותהליכים עסקיים באמצעות <strong>צימוד רפוי (Loosely Coupled)</strong> של שירותי תוכנה גדולים (<strong>Coarse-grained</strong>), ממוקדים עסקית וניתנים לשימוש חוזר. פרוטוקולים: <strong>SOAP (XML) + WSDL Operations</strong>, HTTP/REST.</li>
          <li><strong>Microservices (מיקרו-שירותים):</strong> <strong>אוסף של שירותים קטנים ועצמאיים</strong> (<strong>Fine-grained</strong>, Stateless, Single Responsibility) המתקשרים ביניהם (לרוב REST/JSON דרך API Gateway או תורי הודעות אסינכרוניים). כל שירות בעל <strong>High Cohesion &amp; Low Coupling</strong>, כולל DB משלו, טכנולוגיה עצמאית ופריסה עצמאית.</li>
        </ol>
        <table class="data-table">
          <thead><tr><th>קריטריון</th><th>SOA</th><th>Microservices</th></tr></thead>
          <tbody>
            <tr><td>גודל שירות</td><td>גדול / גס (Coarse-grained)</td><td>קטן / עדין (Fine-grained), אחריות יחידה</td></tr>
            <tr><td>פריסה ותיאום</td><td>פשוט יותר לפריסה; טרנזקציות מובטחות</td><td>פריסה עצמאית לכל שירות, אך מורכב לתיאום</td></tr>
            <tr><td>סקיילביליות וטכנולוגיה</td><td>קשה להרחיב חלק בודד; טכנולוגיה אחידה יותר</td><td>Scaling-out לכל שירות בנפרד; שפות ו-DB שונים</td></tr>
            <tr><td>מונח צורך השירות</td><td><strong>צרכן (Consumer)</strong> (מול <strong>Client</strong> בשרת-לקוח!)</td><td>API Gateway / צרכנים / שירותים אחרים</td></tr>
          </tbody>
        </table>
        <p><strong>RESTful Services — 4 עקרונות ומיפוי CRUD (דגשי Sommerville בקורס!):</strong></p>
        <ul>
          <li>4 עקרונות: (1) HTTP Verbs, (2) <strong>Stateless</strong>, (3) <strong>URI היררכי ייחודי</strong>, (4) ייצוג ב-<strong>JSON או XML</strong>.</li>
          <li><code>POST</code> = <strong>Create</strong> (אם המשאב כבר קיים → שגיאה).</li>
          <li><code>GET</code> = <strong>Read</strong> (<strong>לעולם לא משנה משאב!</strong>).</li>
          <li><code>PUT</code> = <strong>Update</strong> (לפי המצגת: <strong>אסור להשתמש ב-PUT ליצירת משאב!</strong>).</li>
          <li><code>DELETE</code> = <strong>Delete</strong> (הופך ללא נגיש; לא בהכרח מחיקה פיזית).</li>
        </ul>
      `,
      examples: [
        'תשפ"ד שאלה 5: "באיזו ארכיטקטורה השתמשנו במונח צרכן (Consumer) ובמונח לקוח (Client)?" → <strong>צרכן עבור SOA ולקוח עבור שרת/לקוח</strong>!',
        'תשפ"ה שאלה 9: ההגדרה הנכונה של Microservices → "אוסף של שירותים קטנים ועצמאיים המתקשרים ביניהם".',
        'תשפ"ב שאלה 7: "הרכבת יישומים ותהליכים עסקיים באמצעות צימוד רפוי של שירותי תוכנה" → <strong>SOA</strong>.',
      ],
      traps: [
        '🔥 <strong>Consumer vs Client:</strong> צרכן = SOA; לקוח = Client-Server!',
        '🔥 <strong>High Cohesion &amp; Low Coupling:</strong> לכידות גבוהה (קשר הדוק <em>בתוך</em> השירות) + צימוד נמוך (תלות מינימלית <em>בין</em> שירותים).',
        '🔥 <strong>סנכרוני מול אסינכרוני:</strong> סנכרוני = A קורא ל-B וממתין; אסינכרוני = עובדים במקביל דרך <strong>Queues (תורי הודעות)</strong>.',
      ],
      video: {
        title: 'Monolith vs Layered vs SOA vs Microservices Explained',
        searchQuery: 'SOA vs Microservices vs Monolithic Architecture explained',
        reason: 'המחשה ויזואלית עוזרת להבין מיידית את ההבדל בין מונוליט, שכבות, SOA ומיקרו-שירותים.',
        url: '',
      },
    },
    {
      id: 'c04-cloud-saas',
      title: 'מחשוב ענן (IaaS / PaaS / SaaS), סקיילביליות ו-Multi-Tenant vs Multi-Instance',
      titleEn: 'Cloud Computing, SaaS & Multi-Tenancy',
      priority: 'high',
      examTags: ['תשפ"ג'],
      summary: 'שכבות הענן, Scaling-out מול Scaling-up, Elasticity, Resilience, יתרונות/חסרונות SaaS והשוואת ריבוי דיירים מול ריבוי מופעים.',
      explanation: `
        <p><strong>3 שכבות שירות בענן (מלמטה למעלה):</strong></p>
        <ol>
          <li><strong>IaaS (Infrastructure):</strong> חישוב (VMs), רשת, אחסון, וירטואליזציה.</li>
          <li><strong>PaaS (Platform):</strong> ספריות, Frameworks, בסיסי נתונים SQL/NoSQL, כלי פיתוח וניטור.</li>
          <li><strong>SaaS (Software):</strong> תוכנה מלאה רצה בענן (דרך דפדפן/אפליקציה) במודל מנוי. הלקוח <strong>לא צריך לשכור מישהו לבנות/לתחזק שרתים או DB</strong> (תשפ"ג שאלה 2!).</li>
        </ol>
        <p><strong>3 מאפייני תוכנת ענן:</strong></p>
        <ul>
          <li><strong>Scalability:</strong> <strong>Scaling-out</strong> (הוספת שרתים וירטואליים — <em>הזול והנפוץ בענן!</em>) מול <strong>Scaling-up</strong> (חיזוק שרת קיים).</li>
          <li><strong>Elasticity:</strong> כוללת גם <strong>Scaling-down</strong> אוטומטי כשהביקוש יורד!</li>
          <li><strong>Resilience:</strong> הישרדות בפני כשל באמצעות <strong>יתירות (Redundancy)</strong> — Standby system + Database Mirror ב<strong>מרכזי נתונים (Data Centers) שונים</strong>.</li>
        </ul>
        <table class="data-table">
          <thead><tr><th>היבט</th><th>Multi-Tenant (ריבוי דיירים)</th><th>Multi-Instance (ריבוי מופעים)</th></tr></thead>
          <tbody>
            <tr><td>מבנה</td><td>מופע וסכמת DB אחת משותפת עם <code>tenant_id</code> לבידוד לוגי</td><td>עותק מערכת ו-DB נפרד לכל לקוח</td></tr>
            <tr><td>יתרונות</td><td>ניצול משאבים מעולה, עדכון אחד לכולם, תכנון מראש לאבטחה + Patch אחד</td><td>גמישות מלאה בסכמה, אין זליגת מידע, סקייל וחוסן פרטניים לכל לקוח</td></tr>
            <tr><td>חסרונות</td><td>אין גמישות בסכמה, <strong>סיכון זליגת מידע / פריצה פוגעת בכולם</strong>, מורכבות גבוהה</td><td>עלות גבוהה (הרבה VMs דולקים בגלל זמן עלייה איטי), ניהול עדכונים מורכב</td></tr>
          </tbody>
        </table>
      `,
      examples: [
        'תשפ"ג שאלה 2: יתרון פתרון SaaS לניהול DB בחברה קטנה → מר כהן <strong>לא יצטרך לשכור מישהו כדי לבנות ולתחזק את מסד הנתונים</strong> (והגישה היא מקוונת, לא לא-מקוונת).',
      ],
      traps: [
        '🔥 <strong>אבטחה ב-Multi-Tenant</strong> היא <strong>גם יתרון</strong> (Patch אחד ומתוכנן מראש לאבטחה) <strong>וגם חיסרון</strong> (פריצה ל-DB המשותף פוגעת בכל הלקוחות)!',
        '🔥 <strong>עיבוד מקומי (Local Processing) ב-SaaS:</strong> מפחית תעבורת רשת ומשפר זמן תגובה, אך <strong>מגדיל צריכת חשמל/סוללה</strong> במכשיר המשתמש.',
        '<strong>Scaling-out</strong> (אופקי — עוד שרתים) היא הגישה הרגילה והזולה בענן, לא Scaling-up!',
      ],
    },
  ],
});
