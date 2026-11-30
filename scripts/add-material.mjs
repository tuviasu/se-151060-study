#!/usr/bin/env node
/**
 * סקריפט עזר להוספת חומרים חדשים לאפליקציית הלימוד בקלות בלי לגעת בחומר הקיים.
 *
 * שימוש:
 *   1. יצירת מודול נושא חדש ורישומו אוטומטית ב-index.html:
 *      node scripts/add-material.mjs topic t12-new-topic "כותרת הנושא החדש"
 *
 *   2. יצירת קובץ שאלות חדש ורישומו אוטומטית ב-index.html:
 *      node scripts/add-material.mjs questions q06-extra-exam
 *
 *   3. ייבוא קובץ JSON (עם { topic } או { questions: [...] }) והמרתו אוטומטית למודול JS רשום:
 *      node scripts/add-material.mjs import ./my-lecture.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(APP_ROOT, 'index.html');

function registerScriptInIndex(relSrc, markerEnd) {
  const html = fs.readFileSync(INDEX_PATH, 'utf8');
  if (html.includes(`src="${relSrc}"`)) {
    console.log(`ℹ️ הסקריפט כבר רשום ב-index.html: ${relSrc}`);
    return;
  }
  const tag = `  <script src="${relSrc}"></script>\n  ${markerEnd}`;
  if (!html.includes(markerEnd)) {
    throw new Error(`לא נמצא סמן ${markerEnd} בתוך index.html`);
  }
  const updated = html.replace(markerEnd, tag);
  fs.writeFileSync(INDEX_PATH, updated, 'utf8');
  console.log(`✅ נרשם אוטומטית ב-index.html: ${relSrc}`);
}

const [, , cmd, arg1, arg2] = process.argv;

if (!cmd) {
  console.log(`
שימוש בסקריפט הוספת חומרים:
  node scripts/add-material.mjs topic <file-slug> "<כותרת הנושא>"
  node scripts/add-material.mjs questions <file-slug>
  node scripts/add-material.mjs import <path-to-json>
`);
  process.exit(0);
}

if (cmd === 'topic') {
  const slug = (arg1 || 't12-custom').replace(/[^a-zA-Z0-9_-]/g, '');
  const title = arg2 || 'נושא חדש מהרצאה נוספת';
  const relPath = `data/topics/${slug}.js`;
  const fullPath = path.join(APP_ROOT, relPath);
  if (fs.existsSync(fullPath)) {
    console.error(`❌ הקובץ כבר קיים: ${relPath}`);
    process.exit(1);
  }
  const template = `window.SE_APP.registerTopic({
  id: '${slug}',
  order: 20,
  icon: '📘',
  title: ${JSON.stringify(title)},
  subtitle: 'חומר נוסף שהתווסף לקורס',
  lectureRef: 'הרצאה נוספת',
  examPriority: 'high', // 'critical' | 'high' | 'medium'
  examFrequency: 'נושא נוסף',
  whyCritical: 'הסבר קצר למה הנושא חשוב למבחן.',
  concepts: [
    {
      id: '${slug}-c1',
      title: 'שם המושג הראשון',
      titleEn: 'Concept Name',
      priority: 'high',
      examTags: [],
      summary: 'סיכום קצר בשורה אחת של המושג.',
      explanation: '<p>הסבר מפורט וברור על המושג ואיך הוא עובד בפועל.</p>',
      examples: [
        'דוגמה קונקרטית מהנדסת תוכנה.'
      ],
      traps: [
        'נקודה מבלבלת שחשוב לשים לב אליה במבחן.'
      ],
      video: {
        title: 'סרטון הסבר מומלץ',
        searchQuery: '${title}',
        url: ''
      }
    }
  ]
});
`;
  fs.writeFileSync(fullPath, template, 'utf8');
  registerScriptInIndex(relPath, '<!-- TOPIC_SCRIPTS_END -->');
  console.log(`🎉 נוצר קובץ נושא חדש: ${fullPath}`);
} else if (cmd === 'questions') {
  const slug = (arg1 || 'q06-custom').replace(/[^a-zA-Z0-9_-]/g, '');
  const relPath = `data/questions/${slug}.js`;
  const fullPath = path.join(APP_ROOT, relPath);
  if (fs.existsSync(fullPath)) {
    console.error(`❌ הקובץ כבר קיים: ${relPath}`);
    process.exit(1);
  }
  const template = `window.SE_APP.registerQuestions([
  {
    id: '${slug}-1',
    topicId: 't01-intro-sdlc',
    type: 'mcq', // 'mcq' | 'tf'
    priority: 'high', // 'critical' | 'high' | 'medium'
    source: 'תוספת מותאמת אישית',
    question: 'כתוב כאן את נוסח השאלה...',
    options: [
      { text: 'תשובה נכונה', isCorrect: true, why: 'הסבר מדויק למה התשובה נכונה.' },
      { text: 'מסיח א', isCorrect: false, why: 'הסבר מדויק למה מסיח א שגוי.' },
      { text: 'מסיח ב', isCorrect: false, why: 'הסבר מדויק למה מסיח ב שגוי.' },
      { text: 'מסיח ג', isCorrect: false, why: 'הסבר מדויק למה מסיח ג שגוי.' }
    ],
    conceptRef: ''
  }
]);
`;
  fs.writeFileSync(fullPath, template, 'utf8');
  registerScriptInIndex(relPath, '<!-- QUESTION_SCRIPTS_END -->');
  console.log(`🎉 נוצר קובץ שאלות חדש: ${fullPath}`);
} else if (cmd === 'import') {
  if (!arg1 || !fs.existsSync(arg1)) {
    console.error('❌ יש לספק נתיב תקין לקובץ JSON.');
    process.exit(1);
  }
  const payload = JSON.parse(fs.readFileSync(arg1, 'utf8'));
  const baseName = path.basename(arg1, '.json').replace(/[^a-zA-Z0-9_-]/g, '');
  if (payload.topic) {
    const relPath = `data/topics/${baseName}.js`;
    fs.writeFileSync(
      path.join(APP_ROOT, relPath),
      `window.SE_APP.registerTopic(${JSON.stringify(payload.topic, null, 2)});\n`,
      'utf8'
    );
    registerScriptInIndex(relPath, '<!-- TOPIC_SCRIPTS_END -->');
  }
  if (Array.isArray(payload.questions) && payload.questions.length) {
    const relPath = `data/questions/${baseName}-q.js`;
    fs.writeFileSync(
      path.join(APP_ROOT, relPath),
      `window.SE_APP.registerQuestions(${JSON.stringify(payload.questions, null, 2)});\n`,
      'utf8'
    );
    registerScriptInIndex(relPath, '<!-- QUESTION_SCRIPTS_END -->');
  }
  console.log('🎉 הייבוא הושלם בהצלחה!');
} else {
  console.error(`❌ פקודה לא מוכרת: ${cmd}`);
  process.exit(1);
}
