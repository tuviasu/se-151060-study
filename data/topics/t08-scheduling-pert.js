window.SE_APP.registerTopic({
  id: 't08-scheduling-pert',
  order: 8,
  icon: '📅',
  title: 'תכנון פרויקט, WBS, רשת משימות (CPM), Slack Time, Gantt וחוק ברוקס',
  subtitle: '4 עמודי התווך, WBS, מעבר קדימה (ES/EF), מעבר אחורה (LS/LF), מסלול קריטי, Slack Time, משימות קריטיות ללא זמנים, Gantt ובעיות בתכנון',
  lectureRef: 'הרצאה 9 + סיכום + כל 4 המבחנים',
  examPriority: 'critical',
  examFrequency: 'הופיע ב-4 מתוך 4 מבחנים (1–2 שאלות בכל מבחן!)',
  whyCritical: 'כמעט ודאי שבמבחן שלך תופיע שאלת חישוב Slack Time או ניתוח מסלול קריטי מרשת פעילויות! יש לתרגל גם את האלגוריתם וגם שאלות לוגיות על מספר מינימלי של משימות קריטיות (כמו תשפ"ד q13).',
  concepts: [
    {
      id: 'c08-wbs-gantt',
      title: 'מסגרת ניהול הפרויקט, WBS, Gantt Chart וחוק ברוקס',
      titleEn: 'WBS, Gantt Chart & Brooks Law',
      priority: 'high',
      examTags: [],
      summary: '4 צלעות הפרויקט, 4 שלבי התכנון, ההבדל בין WBS לרשת פעילויות ל-Gantt, ו-5 הבעיות המרכזיות בתכנון (כולל חוק ברוקס).',
      explanation: `
        <p><strong>4 צלעות הפרויקט:</strong> Schedule (זמן), Budget (תקציב), Scope (טווח), Quality (איכות). <strong>4 פעולות מחזוריות:</strong> Planning → Tracking → Controlling → Reporting.</p>
        <p><strong>4 שלבי תכנון העבודה וההבדל בין 3 התרשימים:</strong></p>
        <ol>
          <li><strong>WBS (Work Breakdown Structure):</strong> מראה את המשימות מפורקות ב<strong>היררכיה</strong> עד משימות <strong>אטומיות</strong> (עלים — ממספרים רק את העלים!). בפורמט <code>duration / effort</code>, בצמתי האב סוכמים <strong>רק את ה-effort</strong> (ולא duration, כי משימות רצות במקביל!).</li>
          <li><strong>Activity Network (רשת פעילויות — DAG):</strong> מראה <strong>תלויות (קשרים)</strong> בין המשימות האטומיות, משך, ES/EF/LS/LF, <strong>Slack Time</strong> ו<strong>מסלול קריטי</strong>.</li>
          <li><strong>הקצאת משאבים:</strong> שיוך עובדים ואחוזי הקצאה (Staff Allocation) — הופך לו"ז אידיאלי לריאלי.</li>
          <li><strong>Gantt Chart / Bar Chart:</strong> מראה את לוח הזמנים בהתאם ל<strong>לוח השנה (תאריכים אבסולוטיים)</strong> + אבני דרך (Milestones ◆). הפס האפור מימין למשימה מייצג את ה-<strong>Slack Time</strong> שלה.</li>
        </ol>
        <p><strong>5 בעיות בתכנון עבודה (Work Planning Problems):</strong> (1) שכחת משימות, (2) קושי בהערכת effort/duration, (3) פרודוקטיביות אינה ליניארית למספר האנשים, (4) <strong>חוק ברוקס (Brooks' Law):</strong> הוספת אנשים לפרויקט מאחר גורמת לו לאחר עוד יותר בשל <strong>תקורות תקשורת (Communication Overheads)</strong>, (5) תמיד קורה הבלתי צפוי → חובה להשאיר <strong>Contingency</strong> (רזרבה).</p>
      `,
      examples: [
        'רצף העבודה בתכנון: <code>WBS → Activity Network → Gantt Chart → Staff Allocation Chart</code>.',
      ],
      traps: [
        'ב-WBS סוכמים בצמתי האב רק <strong>Effort</strong> (חודשי אדם), לעולם לא <strong>Duration</strong>!',
        'Milestone (אבן דרך) הוא הישג משמעותי במשך 0 — לא משימה רגילה.',
      ],
    },
    {
      id: 'c08-cpm-slack',
      title: 'רשת פעילויות (DAG), מסלול קריטי (CPM) וחישוב Slack Time',
      titleEn: 'Activity Network, Critical Path & Slack Time',
      priority: 'critical',
      examTags: ['תשפ"ב', 'תשפ"ג', 'תשפ"ד', 'תשפ"ה'],
      summary: 'הגדרה מדויקת של Slack Time, אלגוריתם מעבר קדימה (max) ואחורה (min), וניתוח לוגי של משימות קריטיות ללא זמנים!',
      explanation: `
        <p><strong>הגדרת Slack Time / Float Time (תשפ"ב שאלה 12):</strong> <strong>מרווח הזמן שמאפשר גמישות בזמן ההתחלה (או המשך) של משימה בלי לפגוע בזמן סיום הפרויקט הכולל.</strong></p>
        <div class="code-block">1. מעבר קדימה (Forward Pass):
   ES(v) = max( EF(u) )  לכל קודם u → v   [עבור Start: ES=0]
   EF(v) = ES(v) + duration(v)
   זמן הפרויקט המינימלי T = max( EF ) של המשימות האחרונות

2. מעבר אחורה (Backward Pass):
   LF(v) = min( LS(w) )  לכל עוקב v → w   [עבור המשימות האחרונות: LF=T]
   LS(v) = LF(v) - duration(v)

3. מרווח זמן (Slack / Float):
   Slack(v) = LS(v) - ES(v) = LF(v) - EF(v)</div>
        <ul>
          <li><strong>מסלול קריטי (Critical Path):</strong> המסלול <strong>הארוך ביותר</strong> מ-Start ל-End (= זמן הסיום המינימלי של הפרויקט). לכל משימה עליו מתקיים <strong><code>Slack = 0</code></strong>.</li>
          <li><strong>שימו לב:</strong> ייתכן <strong>יותר ממסלול קריטי אחד</strong> באותה רשת!</li>
          <li><strong>🔥 שאלת היגיון ללא זמנים (תשפ"ד שאלה 13!):</strong> אם <em>לא</em> נתונים זמני המשימות ברשת שבה <em>כל</em> מסלול מ-Start ל-End עובר דרך 5 משימות (למשל <code>T1 → {T2/T4/T6} → {T3/T5} → T7 → T8</code>), אז <strong>יש לפחות 5 משימות קריטיות</strong> (חייב להיות לפחות מסלול קריטי אחד, וכל מסלול מכיל 5 משימות)! <em>שימו לב:</em> <code>T1, T7, T8</code> הן בהכרח קריטיות כי כל מסלול עובר דרכן; הוספת תלות בין <code>T6</code> ל-<code>T3</code> <strong>לא</strong> מבטיחה שגם T3 וגם T5 יהיו קריטיות (אולי רק אחת מהן!).</li>
        </ul>
      `,
      examples: [
        'תשפ"ה שאלה 8: מסלול קריטי <code>A(3)→C(7)→D(13)→F(5)→H(3) = 31</code>. לכן <code>Slack(C) = 0</code>. עבור <code>G(8)</code> (שמתחילה אחרי C ב-10 ומסתיימת ב-18, ואחריה H שמתחילה ב-28): <code>Slack(G) = 28 - 18 = 10</code>!',
        'תשפ"ד שאלה 12: מסלול קריטי <code>T1(10)→T4(4)→T3(12)→T7(3)→T8(3) = 32</code>. עבור <code>T6(5)</code> (ES=10, EF=15; אחריה רק T5 שמשכה 5 לפני T7 ב-26, לכן LS(T5)=21 → LF(T6)=21): <code>Slack(T6) = 21 - 15 = 6</code>!',
        'תשפ"ג פתוחה B: מסלול קריטי <code>B(9)→D(8)→E(9)→F(6) = 32</code>. עבור <code>C(12)</code> (אחרי A(7) → ES=7, EF=19; לפני F שמתחילה ב-26 → LF=26): <code>Slack(C) = 26 - 19 = 7</code>!',
      ],
      traps: [
        '🔥 <strong>טעות קלאסית ב-Slack:</strong> לא לשכוח להשתמש ב-<strong><code>max</code> במעבר קדימה</strong> וב-<strong><code>min</code> במעבר אחורה</strong>! אם למשימה יוצאים שני חצים, ה-LF שלה הוא ה-LS ה<strong>קטן</strong> מבין העוקבים!',
        '🔥 המסלול הקריטי הוא המסלול ה<strong>ארוך</strong> ביותר — והוא קובע את הזמן ה<strong>מינימלי</strong> לסיום הפרויקט.',
      ],
      video: {
        title: 'Critical Path Method (CPM) — Forward Pass, Backward Pass & Slack Time',
        searchQuery: 'Critical Path Method CPM ES EF LS LF Slack Float example',
        reason: 'צפייה בפתרון צעד-אחר-צעד (או תרגול במחשבון ה-CPM שלנו בלשונית "מחשבוני בחינה") הופכת את השאלות הללו לקלות מאוד.',
        url: '',
      },
    },
  ],
});
