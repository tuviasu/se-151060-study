window.SE_APP.registerQuestions([
  // ==================== COCOMO ====================
  {
    id: 'q03-cocomo-staff-calc',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ד (שאלה 3)',
    question: 'חשבו מהו כוח האדם הכללי הממוצע (Staff) הנדרש ע"פ COCOMO לפרויקט Embedded (a=3.6, b=1.20, c=2.5, d=0.32): מערכת פיקוח רפואית המודדת חמצן בזמן ניתוח.\n• גודל הקוד: 500,000 שורות קוד.\n• לצוות ניסיון גבוה בתכנות תשתית (VEXP = 0.90) וניסיון גבוה בשפת התכנות (LEXP = 0.95). שאר הכופלים ממוצעים (1.00).',
    keyTakeaway: 'KLOC = 500 (לא 500,000!), EAF = 0.90 × 0.95 = 0.855 → Effort = 3.6 × 0.855 × 500^1.2 = 5333.75 → TDEV = 2.5 × 5333.75^0.32 = 38.94 → Staff = 5333.75 / 38.94 ≈ 137.',
    conceptRef: 'c06-cocomo',
    options: [
      { text: '137 אנשים', isCorrect: true, why: 'EAF = 0.90 × 0.95 = 0.855. Effort = 3.6 × 0.855 × 500^1.20 = 3.078 × 1732.86 ≈ 5333.75 ח"א. TDEV = 2.5 × 5333.75^0.32 ≈ 38.94 חודשים. Staff = 5333.75 / 38.94 ≈ 136.97 ≈ 137!' },
      { text: '39 אנשים', isCorrect: false, why: '39 (38.94) הוא ה-TDEV (מספר החודשים), לא מספר האנשים בצוות (Staff)!' },
      { text: '160 אנשים', isCorrect: false, why: 'ערך זה מתקבל אם שוכחים להכפיל ב-EAF (מציבים EAF=1.00 במקום 0.855).' },
      { text: '69 אנשים', isCorrect: false, why: 'תוצאה שגויה (מתקבלת משימוש שגוי בפרמטרי Organic או טעות חזקה).' }
    ]
  },
  {
    id: 'q03-cocomo-semidetached',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ג (שאלה 5)',
    question: 'מהו המאמץ הכללי (Effort בחודשי אדם) הנדרש ע"פ COCOMO עבור מערכת Semidetached (a=3.0, b=1.12) בעלת 100,000 שורות קוד, שבה EAF = 1.7?',
    keyTakeaway: '100,000 שורות = 100 KLOC. Effort = 3.0 × 1.7 × 100^1.12 = 5.1 × 173.78 = 886.27 חודשי אדם.',
    conceptRef: 'c06-cocomo',
    options: [
      { text: '886.27 חודשי אדם', isCorrect: true, why: 'הצבה מדויקת: KLOC = 100. 100^1.12 ≈ 173.7801. Effort = 3.0 × 1.7 × 173.7801 ≈ 886.278 ≈ 886.27.' },
      { text: '521.34 חודשי אדם', isCorrect: false, why: 'זוהי התוצאה אם שכחת להכפיל ב-EAF = 1.7 (רק 3.0 × 100^1.12)!' },
      { text: '880.22 חודשי אדם', isCorrect: false, why: 'מסיח קרוב לבדיקת דיוק החישוב במחשבון.' },
      { text: '510 חודשי אדם', isCorrect: false, why: 'זוהי התוצאה אם שכחת להעלות את 100 בחזקת b=1.12 (חישוב ליניארי 3.0 × 1.7 × 100).' }
    ]
  },
  {
    id: 'q03-cocomo-eaf-logic',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 14)',
    question: 'למערכת מסוימת נקבע ערך EAF > 1 ולפי החישוב יצא מאמץ (Effort) שערכו x. איזה מבין המשפטים הבאים נכון בוודאות?',
    keyTakeaway: 'כופלי אנוש ופרויקט יורדים כשדירוגם גבוה, מוצר וחומרה עולים כשדירוגם גבוה, ו-SCED עולה לשני הכיוונים! לכן רק מעבר מ-EAF>1 ל"ממוצע" (EAF=1) מבטיח ירידה!',
    conceptRef: 'c06-cocomo',
    options: [
      { text: 'המאמץ ירד בוודאות אם נשנה את כל כופלי המאמץ להיות לפי העמודה "ממוצע" (1.00)', isCorrect: true, why: 'בעמודת "ממוצע" כל כופל שווה 1.00 ולכן EAF החדש יהיה 1. מכיוון שקודם היה EAF > 1, המכפלה תקטן בוודאות והמאמץ ירד מתחת ל-x!' },
      { text: 'המאמץ ירד בוודאות אם נשנה חלק מכופלי המאמץ לעמודה "נמוך מאוד"', isCorrect: false, why: 'שגוי! בתכונות אנוש ופרויקט (כמו ACAP, PCAP, TOOL, SCED), "נמוך מאוד" נותן כופל גדול מ-1 (עד 1.46!), מה שיכול דווקא להעלות את המאמץ!' },
      { text: 'העלות תעלה בוודאות אם נשנה חלק מכופלי המאמץ לעמודה "גבוה מאוד"', isCorrect: false, why: 'שגוי! אם נשנה תכונות אנוש או פרויקט (כמו PCAP=0.70, ACAP=0.71) ל"גבוה מאוד", ה-EAF והעלות דווקא ירדו!' },
      { text: 'כל שאר התשובות אינן נכונות', isCorrect: false, why: 'האפשרות הראשונה נכונה מתמטית בוודאות (מעבר מ-EAF > 1 ל-EAF = 1).' }
    ]
  },
  {
    id: 'q03-cocomo-req-cost',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ה (שאלה 12)',
    question: 'בחישובי COCOMO יצא שעבור שלב הדרישות בלבד נדרשים 180 חודשי אדם (MM), ובממוצע יש 3 אנשים בצוות. השכר החודשי לאיש צוות הוא 11,000 ש"ח. מה ניתן להסיק מנתונים אלו?',
    keyTakeaway: 'עלות = חודשי אדם × שכר חודשי! כבר עלות שלב הדרישות לבדו היא 180 × 11,000 = 1,980,000 ש"ח — ולכן כל הפרויקט יעלה לפחות סכום זה.',
    conceptRef: 'c06-cocomo',
    options: [
      { text: 'ניתן להסיק שעלות הפרויקט הכוללת לא תהיה פחות מ-1,900,000 ש"ח', isCorrect: true, why: 'חישוב: רק שלב הדרישות עולה 180 × 11,000 = 1,980,000 ש"ח! מכיוון שיש עוד שלבים (תכן, קידוד, אינטגרציה), עלות הפרויקט הכוללת גדולה מ-1,980,000 ובפרט לא פחות מ-1,900,000 ש"ח.' },
      { text: 'ניתן להסיק שעבור שלב הדרישות יידרשו 5 חודשי פיתוח', isCorrect: false, why: 'שגוי! 180 חודשי אדם חלקי 3 אנשים היו נותנים 60 חודשים (וגם אז, 3 אנשים הוא ממוצע כללי לפרויקט ולא בהכרח לשלב הדרישות).' },
      { text: 'ניתן להסיק שבמהלך כל שלבי הפיתוח יידרשו בסך הכל 10 אנשי צוות', isCorrect: false, why: 'אין בנתונים שום מידע המאפשר להסיק שיידרשו דווקא 10 אנשי צוות.' },
      { text: 'לא ניתן להסיק דבר מהנתונים', isCorrect: false, why: 'ניתן בהחלט להסיק חסם תחתון ברור על עלות הפרויקט הכספית!' }
    ]
  },
  {
    id: 'q03-cocomo-organic-trap',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'high',
    isCalc: true,
    source: 'הרצאה 7 (תרגיל 3 — מלכודת "כיפת ברזל")',
    question: 'חברה המפתחת את מערכת היירוט "כיפת ברזל" מבקשת להעריך באמצעות COCOMO עלות של מודול עזר השומר ומנתח קבצי log (.txt) בסוף כל יום בצורה לא מקוונת (Offline), על ידי צוות קטן ומיומן. גודל המודול 30,000 שורות קוד ו-EAF = 1.4. איזה סוג פרויקט יש לבחור?',
    keyTakeaway: 'לא להסתנוור מהשם "כיפת ברזל"! בודקים את המאפיינים של המודול הספציפי שמפתחים: עיבוד Batch לא מקוון בסוף יום עם צוות קטן ומיומן = Organic!',
    conceptRef: 'c06-cocomo',
    options: [
      { text: 'Organic (a=2.4, b=1.05) — כי המודול עצמו הוא עיבוד Batch לא מקוון בצוות קטן ומיומן', isCorrect: true, why: 'בדיוק המלכודת משקף 23–24 בהרצאה 7! למרות ש"כיפת ברזל" היא מערכת צבאית, המודול הספציפי לניתוח לוגים בסוף יום אינו בזמן אמת ולכן הוא Organic (Effort ≈ 119.5 ח"א).' },
      { text: 'Embedded (a=3.6, b=1.20) — כי כיפת ברזל היא מערכת צבאית בזמן אמת', isCorrect: false, why: 'זוהי בדיוק מלכודת השאלה! ההערכה היא עבור מודול ניתוח קבצי ה-txt הלא-מקוון, לא עבור מערכת היירוט בזמן אמת.' },
      { text: 'Semidetached — כי יש שילוב של צוות קטן ומערכת צבאית', isCorrect: false, why: 'עיבוד אצווה (Batch) של קבצי טקסט בצוות קטן ומנוסה הוא הדוגמה הקלאסית ל-Organic.' },
      { text: 'לא ניתן להשתמש ב-COCOMO אלא רק ב-Function Points', isCorrect: false, why: 'נתונים לנו KLOC=30 ו-EAF=1.4 — כל הנתונים הנדרשים לחישוב COCOMO!' }
    ]
  },

  // ==================== Function Points ====================
  {
    id: 'q03-fp-safehome-ei',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ב (שאלה 20) והרצאה 7',
    question: 'במערכת האזעקה SafeHome, מהמשתמש (User) נכנסים אל המערכת 5 זרמים:\n1. Password\n2. Zone inquiry\n3. Sensor inquiry\n4. Panic button\n5. Activate/deactivate\nכמה פונקציות מסוג EI (קלטים חיצוניים) ישנן במערכת לפי שיטת Function Points?',
    keyTakeaway: 'EI = קלט שמשנה מצב או נתונים פנימיים (Password, Panic button, Activate/deactivate = 3). זרמי inquiry הם שאילתות (EQ = 2)!',
    conceptRef: 'c06-fp-tshirt',
    options: [
      { text: '3 (שלושה)', isCorrect: true, why: 'רק Password, Panic button ו-Activate/deactivate משנים מצב/נתונים ולכן הם EI. שני הזרמים הנותרים (Zone inquiry, Sensor inquiry) הם שאילתות מסוג EQ!' },
      { text: '5 (חמישה)', isCorrect: false, why: 'מלכודת קלאסית! ספירת כל 5 החצים שנכנסים מהמשתמש מתעלמת מכך ששניים מהם הם שאילתות (EQ) ולא קלטים מעדכנים (EI).' },
      { text: '2 (שניים)', isCorrect: false, why: '2 הוא מספר ה-EQ (השאילתות) וכן מספר ה-EO (Messages, Sensor Status), לא מספר ה-EI.' },
      { text: '6 (שישה)', isCorrect: false, why: 'אין 6 קלטים חיצוניים במערכת SafeHome (בסה"כ יש 3 EI, 2 EQ, 2 EO, 1 ILF, 4 EIF).' }
    ]
  },
  {
    id: 'q03-fp-reverse-ilf',
    topicId: 't06-risks-estimation',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ג (שאלה 4)',
    question: 'במערכת חנות ידוע כי FP סופי שווה ל-189 ו-CAF שווה ל-1.08. רמת המורכבות של כל התהליכים היא High (משקלים: EI=6, EO=7, EQ=6, ILF=15, EIF=10).\nמהתרשים נספרו: 6 EI, 2 EO, 5 EQ, ו-2 EIF. כמה קבצים פנימיים (ILF) יש במערכת?',
    keyTakeaway: 'חילוץ הפוך: UFP = FP / CAF = 189 / 1.08 = 175. מחסירים את ניקוד שאר המרכיבים (100) ומחלקים במשקל ILF High (15) → 75 / 15 = 5!',
    conceptRef: 'c06-fp-tshirt',
    options: [
      { text: '5', isCorrect: true, why: 'שלב 1: UFP = 189 / 1.08 = 175. שלב 2: סכום שאר המרכיבים = (6×6)+(2×7)+(5×6)+(2×10) = 36+14+30+20 = 100. שלב 3: נותר 175 - 100 = 75 ל-ILF. שלב 4: 75 / 15 = 5!' },
      { text: '6', isCorrect: false, why: '6 ILF היו מוסיפים 90 נקודות (UFP=190 → FP=205.2, לא 189).' },
      { text: '4', isCorrect: false, why: '4 ILF היו מוסיפים 60 נקודות (UFP=160 → FP=172.8, לא 189).' },
      { text: '3', isCorrect: false, why: '3 ILF היו מוסיפים 45 נקודות (UFP=145 → FP=156.6, לא 189).' }
    ]
  },

  // ==================== Activity Network / CPM / Slack Time ====================
  {
    id: 'q03-cpm-slack-5785',
    topicId: 't08-scheduling-pert',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ה (שאלה 8)',
    question: 'נתונה רשת הפעילויות הבאה (משכי המשימות בשבועות). מהו ה-Slack Time של משימה G ושל משימה C?',
    keyTakeaway: 'מעבר קדימה: A[0,3], B[3,7], C[3,10], E[7,16], D[10,23], G[10,18], F[23,28], H[28,31]. מסלול קריטי = A→C→D→F→H (31) ⇒ Slack(C)=0, Slack(G)=28-18=10!',
    conceptRef: 'c08-cpm-slack',
    svg: `<svg viewBox="0 0 600 205" width="580" height="198" xmlns="http://www.w3.org/2000/svg" dir="ltr">
      <defs><marker id="arrQ" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="#334155"/></marker></defs>
      <!-- Nodes -->
      <ellipse cx="40" cy="100" rx="28" ry="16" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/><text x="40" y="104" text-anchor="middle" font-size="11" font-weight="700">start</text>
      <rect x="92" y="80" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="120" y="97" text-anchor="middle" font-size="12" font-weight="800">A</text><text x="120" y="113" text-anchor="middle" font-size="11" fill="#475569">3</text>
      <rect x="180" y="34" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="208" y="51" text-anchor="middle" font-size="12" font-weight="800">B</text><text x="208" y="67" text-anchor="middle" font-size="11" fill="#475569">4</text>
      <rect x="180" y="126" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="208" y="143" text-anchor="middle" font-size="12" font-weight="800">C</text><text x="208" y="159" text-anchor="middle" font-size="11" fill="#475569">7</text>
      <rect x="275" y="14" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="303" y="31" text-anchor="middle" font-size="12" font-weight="800">E</text><text x="303" y="47" text-anchor="middle" font-size="11" fill="#475569">9</text>
      <rect x="275" y="80" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="303" y="97" text-anchor="middle" font-size="12" font-weight="800">D</text><text x="303" y="113" text-anchor="middle" font-size="11" fill="#475569">13</text>
      <rect x="275" y="148" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="303" y="165" text-anchor="middle" font-size="12" font-weight="800">G</text><text x="303" y="181" text-anchor="middle" font-size="11" fill="#475569">8</text>
      <rect x="368" y="80" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="396" y="97" text-anchor="middle" font-size="12" font-weight="800">F</text><text x="396" y="113" text-anchor="middle" font-size="11" fill="#475569">5</text>
      <rect x="456" y="80" width="56" height="40" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.6"/><text x="484" y="97" text-anchor="middle" font-size="12" font-weight="800">H</text><text x="484" y="113" text-anchor="middle" font-size="11" fill="#475569">3</text>
      <ellipse cx="560" cy="100" rx="26" ry="16" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/><text x="560" y="104" text-anchor="middle" font-size="11" font-weight="700">end</text>
      <!-- Edges -->
      <line x1="68" y1="100" x2="90" y2="100" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="148" y1="92" x2="178" y2="56" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="148" y1="108" x2="178" y2="142" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="236" y1="48" x2="273" y2="36" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="236" y1="62" x2="273" y2="92" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="236" y1="138" x2="273" y2="108" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="236" y1="152" x2="273" y2="166" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="331" y1="100" x2="366" y2="100" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="331" y1="34" x2="454" y2="88" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="424" y1="100" x2="454" y2="100" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="331" y1="168" x2="454" y2="112" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
      <line x1="512" y1="100" x2="532" y2="100" stroke="#334155" stroke-width="1.5" marker-end="url(#arrQ)"/>
    </svg>`,
    options: [
      { text: 'Slack Time של G שווה 10, ו-Slack Time של C שווה 0', isCorrect: true, why: 'המסלול הקריטי הוא A(3)→C(7)→D(13)→F(5)→H(3) באורך 31. לכן C על המסלול הקריטי (Slack=0). משימה G מתחילה אחרי C ב-10 ומסתיימת ב-18, ואחריה H שמתחילה לכל המאוחר ב-28 — לכן Slack(G) = 28 - 18 = 10!' },
      { text: 'Slack Time של G שווה 2, ו-Slack Time של C שווה 0', isCorrect: false, why: 'שגוי! 2 מתקבל בטעות אם משווים את G למסלול A→B→E (16) במקום ל-LS(H)=28.' },
      { text: 'Slack Time של G שווה 2, ו-Slack Time של C שווה 10', isCorrect: false, why: 'שגוי בשניהם — C נמצאת על המסלול הקריטי ולכן ה-Slack שלה חייב להיות 0.' },
      { text: 'Slack Time של G שווה 10, ו-Slack Time של C שווה 10', isCorrect: false, why: 'למרות ש-C מחוברת ל-G, היא מחוברת גם ל-D הקריטית (LS=10), ובמעבר אחורה לוקחים min(LS) = 10 → Slack(C) = 0!' }
    ]
  },
  {
    id: 'q03-cpm-no-times',
    topicId: 't08-scheduling-pert',
    type: 'mcq',
    priority: 'critical',
    source: 'בסגנון מבחן תשפ"ד (שאלה 13)',
    question: 'נתונה רשת פעילויות ללא זמני משימות:\nstart → T1 → (T2, T4, T6 במקביל) → (T3 תלויה ב-T2,T4; ו-T5 תלויה ב-T2,T4,T6) → T7 → T8 → end.\nאיזה מהמשפטים הבאים נכון בוודאות (לכל ערכי זמן חיוביים שיינתנו למשימות)?',
    keyTakeaway: 'חייב להיות לפחות מסלול קריטי אחד מ-start ל-end. כל מסלול ברשת זו מכיל בדיוק 5 משימות (T1, אחת מ-{T2,T4,T6}, אחת מ-{T3,T5}, T7, T8) — לכן יש לפחות 5 משימות קריטיות!',
    conceptRef: 'c08-cpm-slack',
    options: [
      { text: 'ברשת זו יש לפחות 5 משימות קריטיות', isCorrect: true, why: 'כל מסלול מ-start ל-end ברשת זו מורכב בדיוק מ-5 משימות (T1 → משימה משכבה 2 → משימה משכבה 3 → T7 → T8). מאחר שתמיד יש לפחות מסלול קריטי אחד, יהיו לפחות 5 משימות קריטיות!' },
      { text: 'אם נוסיף תלות בין T6 ל-T3, זה יגרור שגם T3 וגם T5 תהיינה קריטיות', isCorrect: false, why: 'שגוי! גם אחרי הוספת חץ T6→T3, ייתכן למשל ש-T3 ארוכה בהרבה מ-T5 (או להיפך), כך שרק אחת מהן תהיה על המסלול הקריטי.' },
      { text: 'ברשת זו יש לפחות 6 משימות קריטיות', isCorrect: false, why: 'שגוי! אם יש מסלול קריטי יחיד (למשל T1→T4→T3→T7→T8), יש בדיוק 5 משימות קריטיות בלבד.' },
      { text: 'אין תשובה נכונה', isCorrect: false, why: 'האפשרות הראשונה מוכחת לוגית בוודאות לכל בחירת זמנים.' }
    ]
  },
  {
    id: 'q03-cpm-slack-5784',
    topicId: 't08-scheduling-pert',
    type: 'mcq',
    priority: 'critical',
    isCalc: true,
    source: 'בסגנון מבחן תשפ"ד (שאלה 12)',
    question: 'באותה רשת פעילויות (T1=10; אחריה T2=3, T4=4, T6=5; T3=12 תלויה ב-T2,T4; T5=5 תלויה ב-T2,T4,T6; T7=3 תלויה ב-T3,T5; T8=3 תלויה ב-T7). מהו ה-Slack Time של משימה T6?',
    keyTakeaway: 'המסלול הקריטי הוא T1(10)→T4(4)→T3(12)→T7(3)→T8(3) = 32. T6 מסתיימת לכל המוקדם ב-15, ואחריה רק T5(5) לפני T7 שמתחילה ב-26 → LF(T6)=21 → Slack=21-15=6!',
    conceptRef: 'c08-cpm-slack',
    options: [
      { text: '6', isCorrect: true, why: 'T1 מסתיימת ב-10 → ES(T6)=10, EF(T6)=15. זמן הפרויקט 32 (דרך T1→T4→T3→T7→T8). LS(T7)=26 → LF(T5)=26 → LS(T5)=21 → LF(T6)=21. לכן Slack(T6) = 21 - 15 = 6!' },
      { text: '1', isCorrect: false, why: '1 הוא ה-Slack של T2 (שמחוברת ל-T3 שמתחילה ב-14, בעוד EF(T2)=13 → 14-13=1), לא של T6!' },
      { text: '0', isCorrect: false, why: 'T6 אינה על המסלול הקריטי (המסלול דרכה באורך 10+5+5+3+3 = 26 לעומת 32).' },
      { text: '5', isCorrect: false, why: '5 הוא משך המשימה (duration) של T6, לא ה-Slack Time שלה!' }
    ]
  }
]);
