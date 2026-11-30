window.SE_APP.registerTopic({
  id: 't09-devops-docker',
  order: 9,
  icon: '🐳',
  title: 'DevOps, CI/CD, Azure DevOps, Docker ו-Kubernetes',
  subtitle: 'הפער בין Agile ל-DevOps, סביבת Dev מול Prod, CI/CD, Azure DevOps (Queries+Dashboard, CMMI vs Agile), Docker vs VM, Dockerfile, Volumes, Compose, Bridge ו-K8s',
  lectureRef: 'הרצאה 10 + הרצאה 13 + סיכום + תשפ"ב, תשפ"ג, תשפ"ה',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-3 מתוך 4 מבחנים (2–3 שאלות בתשפ"ה!)',
  whyCritical: 'החומר המודרני של הקורס — DevOps, CI/CD, Azure DevOps ו-Docker — מקבל משקל הולך וגדל (בתשפ"ה היו שאלות ישירות על Azure DevOps Queries/Dashboard ועל CI/CD, והרצאה 13 מוקדשת כולה ל-Docker ו-Kubernetes!).',
  concepts: [
    {
      id: 'c09-devops-cicd',
      title: 'DevOps, החולשה של Agile שהוא פותר, סביבת Dev מול Prod ו-CI/CD',
      titleEn: 'DevOps, CI/CD & Dev vs Prod',
      priority: 'critical',
      examTags: ['תשפ"ג', 'תשפ"ה'],
      summary: 'DevOps מגשר על הפער שנותר ב-Agile בין פיתוח/בדיקות לבין תפעול/תשתיות באמצעות תרבות ואוטומציית CI/CD.',
      explanation: `
        <p><strong>🔥 החולשה של Agile ש-DevOps פותר (תשפ"ג שאלה 15!):</strong></p>
        <ul>
          <li><strong>Agile</strong> גישר על הפער בין <code>Client + Requirements</code> לבין <code>Development + Testing</code>.</li>
          <li>אך ב-Agile עדיין נשארה <strong>"חומת הבלבול" (Wall of Confusion):</strong> צוות אחד לפיתוח ובדיקות, וצוות אחר לביצועים, תפעול ותשתיות — המעבר ביניהם לוקח זמן וגורם תקלות! <strong>DevOps מגשר בדיוק על הפער שבין <code>Dev + QA</code> לבין <code>Ops + Infra</code></strong> (שילוב People + Process + Products/Automation).</li>
        </ul>
        <p><strong>CI/CD (תשפ"ה שאלה 6):</strong> <strong>Continuous Integration / Continuous Deployment</strong> (או Continuous Delivery). <strong>5 שלבי ה-Pipeline:</strong> Commit &amp; Push (Git) → <strong>CI</strong> (בנייה אוטומטית + Unit Tests; כלל Jenkins: <em>"Don't break the nightly build!"</em>) → Staging/QA → <strong>CD</strong> (שחרור אוטומטי ל-Production) → Monitoring.</p>
        <p><strong>4 טכניקות פריסה בטוחה:</strong> (1) <strong>IaC</strong> (Infrastructure as Code), (2) <strong>Containerization</strong>, (3) <strong>Blue-Green Deployment</strong> (שתי סביבות זהות, רק אחת פעילה), (4) <strong>Canary Releases</strong> (שחרור הדרגתי לקבוצת משתמשים קטנה).</p>
        <p><strong>סביבת Dev מול Prod:</strong> <strong>Dev</strong> = חדשנות וניסוי, מידע דמה/מאנונם, סובלנות שגיאות גבוהה, הרשאות פתוחות, תשתית מוקטנת. <strong>Prod</strong> = יציבות וזמינות, מידע אמיתי רגיש (<strong>PII / GDPR</strong>), אפס סובלנות שגיאות, עקרון <strong>Least Privilege</strong>, עדכונים רק דרך CI/CD, יתירות ו-APM.</p>
        <p><strong>לולאת 8 השלבים של DevOps:</strong> <code>Plan → Code → Build → Test → Release → Deploy → Operate → Monitor</code>.</p>
      `,
      examples: [
        'תשפ"ה שאלה 6: משמעות ראשי התיבות <code>CI/CD</code> → <strong>Continuous Integration / Continuous Deployment</strong>.',
        'תשפ"ג שאלה 15: החולשה של Agile ש-DevOps משפר → "ב-Agile יש צוות עבור הפיתוח והבדיקות וצוות אחר עבור הביצועים והתשתיות. המעבר ביניהם לוקח זמן."',
      ],
      traps: [
        'אל תתבלבל בין מסיחים דומים ל-CI/CD כמו "Continuous Implementation / Delivery" או "Continuous Interface / Design"!',
      ],
    },
    {
      id: 'c09-azure-devops',
      title: 'Azure DevOps: 5 המודולים, Queries + Dashboard, והיררכיית CMMI מול Agile',
      titleEn: 'Azure DevOps Modules, Queries & Work Items',
      priority: 'critical',
      examTags: ['תשפ"ה'],
      summary: 'כל רכיבי Azure DevOps ואיך יוצרים תרשים מעקב (Queries → Dashboard), כולל ההבדל בין CMMI ל-Agile.',
      explanation: `
        <p><strong>Azure DevOps</strong> (ענן: Azure DevOps Services; מקומי: Azure DevOps Server, לשעבר <strong>TFS</strong>) כולל <strong>5 מודולים</strong>:</p>
        <ol>
          <li><strong>Azure Boards:</strong> ניהול משימות, Kanban ו-Scrum (Work Items, Backlogs, Sprints, Queries).</li>
          <li><strong>Azure Repos:</strong> בקרת גרסאות (<strong>Git</strong> או <strong>TFVC</strong>) ו-Pull Requests.</li>
          <li><strong>Azure Pipelines:</strong> אוטומציית Build ו-Release ל-CI/CD.</li>
          <li><strong>Azure Test Plans:</strong> בדיקות ידניות, חקרניות ורציפות (קישורים: <code>Tests</code> / <code>Tested By</code>).</li>
          <li><strong>Azure Artifacts:</strong> אחסון ושיתוף חבילות (Packages).</li>
        </ol>
        <p><strong>🔥 יצירת תרשים מעקב (Chart) ב-Azure DevOps (תשפ"ה שאלה 2!):</strong></p>
        <p>1. מגדירים סינון על הרכיבים (Work Items) ב-<strong><code>Queries</code></strong> ← 2. לאחר מכן מגדירים ב-<strong><code>Dashboard</code></strong> את התרשים הרצוי לפי החיתוך הרצוי! (<em>Wiki</em> משמש לתיעוד בלבד; <em>Board</em> משמש לניהול משימות ולא להצגת תרשימי מעקב).</p>
        <p><strong>היררכיית Work Items — CMMI מול Agile:</strong></p>
        <ul>
          <li><strong>Agile:</strong> <code>Epic → Feature → User Story → Task</code> (+ <code>Bug → Task</code> ו-<code>Issue</code>).</li>
          <li><strong>CMMI:</strong> <code>Epic → Feature → Requirement → Task</code> (+ <code>Bug → Task</code>).</li>
        </ul>
      `,
      examples: [
        'תשפ"ה שאלה 2: "ב-Azure DevOps, אילו פעולות יש לבצע כדי לייצר תרשים מעקב?" → <strong>להגדיר סינון על Work Items ב-Queries, ולאחר מכן להגדיר ב-Dashboard את התרשים הרצוי</strong>!',
      ],
      traps: [
        '🔥 <strong>Queries + Dashboard</strong> (ולא Wiki ולא Board)!',
        'ההבדל בהיררכיה: ב-Agile יש <strong>User Story</strong>; ב-CMMI יש <strong>Requirement</strong>.',
      ],
    },
    {
      id: 'c09-docker-k8s',
      title: 'Docker לעומת VM, ארכיטקטורה, Dockerfile, Volumes, Compose, Networking ו-Kubernetes',
      titleEn: 'Docker Containers, Dockerfile, Compose & Kubernetes',
      priority: 'critical',
      examTags: ['תשפ"ב'],
      summary: 'כל מושגי הרצאות 10 ו-13: עטיפת יישום במיכלים, השוואה ל-VM, RUN מול CMD, Volumes ב-Dev מול Prod, פורטים ו-K8s.',
      explanation: `
        <p><strong>מהו Docker (תשפ"ב שאלה 5)?</strong> כלי תוכנה שניתן לשלב ב-DevOps, המיועד <strong>לעטיפת יישום (עם כל התלויות שלו) כך שיוכל לרוץ במחשבים שונים מבלי שנצטרך לארגן את סביבת העבודה</strong> ("Build → Ship → Run").</p>
        <table class="data-table">
          <thead><tr><th>קריטריון</th><th>מכונה וירטואלית (VM)</th><th>Docker Container</th></tr></thead>
          <tbody>
            <tr><td>מערכת הפעלה ושכבה</td><td>Guest OS שלמה לכל VM מעל <strong>Hypervisor</strong></td><td><strong>OS Kernel משותף</strong> מעל <strong>Docker Engine</strong> (ללא Guest OS!)</td></tr>
            <tr><td>משאבים ומהירות עלייה</td><td>כבד, עולה ב<strong>דקות</strong></td><td>חיסכון עד <strong>90% בזיכרון</strong>, עולה ב<strong>שניות (פי 10 מהר)</strong></td></tr>
            <tr><td>בידוד (Isolation) 🔥</td><td><strong>חזק/מצוין (בידוד מלא!)</strong> — טוב ל-Legacy/אבטחה קשיחה</td><td><strong>טוב (בידוד תהליכים)</strong> — Kernel משותף</td></tr>
          </tbody>
        </table>
        <p><strong>מושגי ליבה (הרצאה 13):</strong></p>
        <ul>
          <li><strong>ארכיטקטורה:</strong> Docker Client (CLI via <strong>REST API</strong>) ↔ Docker Daemon (על Host) ↔ Docker Registry (<strong>Docker Hub</strong>).</li>
          <li><strong>Image מול Container:</strong> <strong>Image</strong> = תבנית/Blueprint (תגית ברירת מחדל <code>latest</code>; כמו Class); <strong>Container</strong> = מופע רץ (כמו Object).</li>
          <li><strong>Volumes &amp; Mounting:</strong> נתונים במיכל הם <strong>ארעיים (Ephemeral)</strong> ונמחקים עם המיכל! <strong>Volume</strong> שומר נתונים קבועים ב-Host. <strong>Volume Mounting</strong> (קישור תיקיית קוד מקומית) אידיאלי ל-<strong>Dev</strong> — אך ב-<strong>Prod</strong> חובה לאפות את הקוד ב-Image עם <strong><code>COPY</code></strong>!</li>
          <li><strong>Dockerfile:</strong> <code>FROM</code> (בסיס) → <code>WORKDIR</code> → <code>COPY</code> (קודם תלויות לניצול Cache!) → <strong><code>RUN</code> (רץ בזמן בניית ה-Image!)</strong> → <code>COPY . .</code> → <code>EXPOSE</code> → <strong><code>CMD</code> (רץ בזמן הפעלת הקונטיינר!)</strong>. בנייה: <code>docker build -t name .</code>.</li>
          <li><strong>Docker Compose (<code>docker-compose.yml</code>):</strong> מריץ יישום מרובה-מיכלים בפקודה אחת (<code>docker compose up -d</code>, <code>down</code>, <code>logs -f</code>, <code>ps</code>). <strong>חשוב:</strong> <code>docker compose down</code> <strong>אינו מוחק Named Volumes</strong>! סודות נשמרים ב-<code>.env</code> (שנכנס ל-<code>.gitignore</code>) ונמשכים ב-<code>\${VAR}</code>.</li>
          <li><strong>רשתות ופורטים:</strong> ברירת מחדל <strong>Bridge Network</strong> מבודדת; שירותים ב-Compose מדברים לפי <strong>Service Name</strong>. מיפוי פורטים הוא תמיד <strong><code>HostPort:ContainerPort</code></strong> (למשל <code>8080:80</code>).</li>
          <li><strong>Kubernetes (K8s — Orchestration, CNCF/Google):</strong> ניהול מאות/אלפי קונטיינרים. <strong>4 יכולות ליבה:</strong> (1) <strong>Self-Healing</strong>, (2) <strong>Auto-Scaling</strong>, (3) <strong>Load Balancing</strong>, (4) <strong>Service Discovery</strong>.</li>
        </ul>
      `,
      examples: [
        'שילוב בפרקטיקה: ארגונים רבים מריצים Docker Containers <strong>בתוך VMs</strong> — כדי לשלב בידוד תשתיתי חזק של VM עם גמישות הפריסה של Docker.',
        'פקודת הרצה אינטראקטיבית של לינוקס מינימלי: <code>docker run -it busybox</code>.',
      ],
      traps: [
        '🔥 <strong>בידוד ב-VM חזק יותר מ-Docker!</strong> (כי לכל VM יש Guest OS משלה).',
        '🔥 <strong><code>RUN</code> מול <code>CMD</code>:</strong> <code>RUN</code> מתבצע בזמן <code>docker build</code>; <code>CMD</code> מתבצע בזמן <code>docker run</code>!',
        '🔥 <strong>סדר פורטים:</strong> תמיד <code>Host:Container</code> (הפורט החיצוני בדפדפן משמאל, הפנימי במיכל מימין).',
        '🔥 <strong><code>docker compose down</code></strong> מוחק מיכלים ורשתות, אך <strong>שומר על Named Volumes</strong>.',
      ],
      video: {
        title: 'Docker vs Virtual Machines, Dockerfile & Docker Compose Explained',
        searchQuery: 'Docker vs VM Dockerfile Volumes Docker Compose explained simply',
        reason: 'הבנה ויזואלית של השכבות (Kernel משותף מול Hypervisor) וה-Volumes.',
        url: '',
      },
    },
  ],
});
