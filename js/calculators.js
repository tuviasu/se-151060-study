/* ==========================================================================
   Interactive Exam Calculators & Cram Sheet
   1. COCOMO Calculator (Exact JCT 151060 tables & 15 Cost Drivers)
   2. Function Points (FP) Calculator + Reverse Solver
   3. Activity Network / Critical Path (CPM) & Slack Time Visualizer
   4. Exam Cram Sheet (דף נוסחאות ומוקשים ליום לפני המבחן)
   ========================================================================== */

(function () {
  const COCOMO_PARAMS = {
    Organic: { a: 2.4, b: 1.05, c: 2.5, d: 0.38, label: 'Organic (אורגני — פשוט, צוות קטן ומנוסה)' },
    Semidetached: { a: 3.0, b: 1.12, c: 2.5, d: 0.35, label: 'Semidetached (ביניים — משולב)' },
    Embedded: { a: 3.6, b: 1.20, c: 2.5, d: 0.32, label: 'Embedded (משובץ/זמן אמת — אילוצים קשיחים)' },
  };

  const COST_DRIVERS = [
    { code: 'RELY', group: 'מוצר', name: 'אמינות נדרשת (RELY)', vals: { VL: 0.75, L: 0.88, N: 1.00, H: 1.15, VH: 1.40 } },
    { code: 'DATA', group: 'מוצר', name: 'היקף מסד הנתונים (DATA)', vals: { L: 0.94, N: 1.00, H: 1.08, VH: 1.16 } },
    { code: 'CPLX', group: 'מוצר', name: 'מורכבות המוצר (CPLX)', vals: { VL: 0.70, L: 0.85, N: 1.00, H: 1.15, VH: 1.30, XH: 1.65 } },
    { code: 'TIME', group: 'חומרה', name: 'אילוצי זמן ריצה (TIME)', vals: { N: 1.00, H: 1.11, VH: 1.30, XH: 1.66 } },
    { code: 'STOR', group: 'חומרה', name: 'אילוצי אחסון (STOR)', vals: { N: 1.00, H: 1.06, VH: 1.21, XH: 1.56 } },
    { code: 'VIRT', group: 'חומרה', name: 'תנודתיות תשתית (VIRT)', vals: { L: 0.87, N: 1.00, H: 1.15, VH: 1.30 } },
    { code: 'TURN', group: 'חומרה', name: 'זמן סבב מחשב (TURN)', vals: { L: 0.87, N: 1.00, H: 1.07, VH: 1.15 } },
    { code: 'ACAP', group: 'אנוש', name: 'יכולת מנתחים (ACAP)', vals: { VL: 1.46, L: 1.19, N: 1.00, H: 0.86, VH: 0.71 } },
    { code: 'AEXP', group: 'אנוש', name: 'ניסיון ביישום (AEXP)', vals: { VL: 1.29, L: 1.13, N: 1.00, H: 0.91, VH: 0.82 } },
    { code: 'PCAP', group: 'אנוש', name: 'יכולת מתכנתים (PCAP)', vals: { VL: 1.42, L: 1.17, N: 1.00, H: 0.86, VH: 0.70 } },
    { code: 'VEXP', group: 'אנוש', name: 'ניסיון בתוכנת תשתית (VEXP)', vals: { VL: 1.21, L: 1.10, N: 1.00, H: 0.90 } },
    { code: 'LEXP', group: 'אנוש', name: 'ניסיון בשפת תכנות (LEXP)', vals: { VL: 1.14, L: 1.07, N: 1.00, H: 0.95 } },
    { code: 'MODP', group: 'פרויקט', name: 'מתודולוגיה מודרנית (MODP)', vals: { VL: 1.24, L: 1.10, N: 1.00, H: 0.91, VH: 0.82 } },
    { code: 'TOOL', group: 'פרויקט', name: 'שימוש בכלי פיתוח (TOOL)', vals: { VL: 1.24, L: 1.10, N: 1.00, H: 0.91, VH: 0.83 } },
    { code: 'SCED', group: 'פרויקט', name: 'אילוצי לו"ז (SCED — חריג!)', vals: { VL: 1.23, L: 1.08, N: 1.00, H: 1.04, VH: 1.10 } },
  ];

  const RATING_LABELS = {
    VL: 'נמוך מאוד',
    L: 'נמוך',
    N: 'ממוצע (1.00)',
    H: 'גבוה',
    VH: 'גבוה מאוד',
    XH: 'Extra גבוה',
  };

  const FP_WEIGHTS = {
    EI: { low: 3, avg: 4, high: 6, label: 'EI — קלטים חיצוניים (External Inputs)' },
    EO: { low: 4, avg: 5, high: 7, label: 'EO — פלטים חיצוניים מעובדים (External Outputs)' },
    EQ: { low: 3, avg: 4, high: 6, label: 'EQ — שאילתות חיצוניות (External Inquiries)' },
    ILF: { low: 7, avg: 10, high: 15, label: 'ILF — קבצים לוגיים פנימיים (Internal Logical Files)' },
    EIF: { low: 5, avg: 7, high: 10, label: 'EIF — קבצי ממשק חיצוניים (External Interface Files)' },
  };

  const CPM_PRESETS = {
    '5785': {
      name: 'מבחן תשפ"ה (שאלה 8 — C, G)',
      tasks: [
        { id: 'A', dur: 3, deps: [] },
        { id: 'B', dur: 4, deps: ['A'] },
        { id: 'C', dur: 7, deps: ['A'] },
        { id: 'E', dur: 9, deps: ['B'] },
        { id: 'D', dur: 13, deps: ['B', 'C'] },
        { id: 'G', dur: 8, deps: ['C'] },
        { id: 'F', dur: 5, deps: ['D'] },
        { id: 'H', dur: 3, deps: ['E', 'F', 'G'] },
      ],
    },
    '5784': {
      name: 'מבחן תשפ"ד (שאלה 12 — T6)',
      tasks: [
        { id: 'T1', dur: 10, deps: [] },
        { id: 'T2', dur: 3, deps: ['T1'] },
        { id: 'T4', dur: 4, deps: ['T1'] },
        { id: 'T6', dur: 5, deps: ['T1'] },
        { id: 'T3', dur: 12, deps: ['T2', 'T4'] },
        { id: 'T5', dur: 5, deps: ['T2', 'T4', 'T6'] },
        { id: 'T7', dur: 3, deps: ['T3', 'T5'] },
        { id: 'T8', dur: 3, deps: ['T7'] },
      ],
    },
    '5783': {
      name: 'מבחן תשפ"ג (שאלה פתוחה B — משימה C)',
      tasks: [
        { id: 'A', dur: 7, deps: [] },
        { id: 'B', dur: 9, deps: [] },
        { id: 'C', dur: 12, deps: ['A'] },
        { id: 'D', dur: 8, deps: ['A', 'B'] },
        { id: 'E', dur: 9, deps: ['D'] },
        { id: 'F', dur: 6, deps: ['C', 'E'] },
        { id: 'G', dur: 5, deps: ['E'] },
      ],
    },
  };

  // Compute CPM (ES, EF, LS, LF, Slack, Critical Path)
  function solveCPM(tasks) {
    const map = new Map();
    tasks.forEach((t) => {
      map.set(t.id, {
        id: t.id,
        dur: Number(t.dur) || 0,
        deps: (t.deps || []).filter((d) => d && d !== t.id),
        next: [],
        es: 0,
        ef: 0,
        ls: 0,
        lf: 0,
        slack: 0,
        level: 0,
      });
    });

    // Link successors
    map.forEach((node) => {
      node.deps = node.deps.filter((d) => map.has(d));
      node.deps.forEach((d) => {
        map.get(d).next.push(node.id);
      });
    });

    // Kahn's topological sort
    const inDeg = new Map();
    map.forEach((n) => inDeg.set(n.id, n.deps.length));
    const queue = [];
    inDeg.forEach((deg, id) => { if (deg === 0) queue.push(id); });

    const order = [];
    while (queue.length) {
      const cur = queue.shift();
      order.push(cur);
      const node = map.get(cur);
      node.next.forEach((nx) => {
        inDeg.set(nx, inDeg.get(nx) - 1);
        if (inDeg.get(nx) === 0) queue.push(nx);
      });
    }

    if (order.length !== map.size) {
      return { error: 'זוהה מעגל (Cycle) בתלויות! רשת משימות חייבת להיות DAG ללא מעגלים.' };
    }

    // Forward pass
    order.forEach((id) => {
      const n = map.get(id);
      if (n.deps.length === 0) {
        n.es = 0;
        n.level = 0;
      } else {
        n.es = Math.max(...n.deps.map((d) => map.get(d).ef));
        n.level = Math.max(...n.deps.map((d) => map.get(d).level)) + 1;
      }
      n.ef = +(n.es + n.dur).toFixed(2);
    });

    const projectDuration = Math.max(0, ...Array.from(map.values()).map((n) => n.ef));

    // Backward pass
    [...order].reverse().forEach((id) => {
      const n = map.get(id);
      if (n.next.length === 0) {
        n.lf = projectDuration;
      } else {
        n.lf = Math.min(...n.next.map((nx) => map.get(nx).ls));
      }
      n.ls = +(n.lf - n.dur).toFixed(2);
      n.slack = +(n.ls - n.es).toFixed(2);
      n.critical = Math.abs(n.slack) < 0.001;
    });

    const nodes = order.map((id) => map.get(id));
    const criticalNodes = nodes.filter((n) => n.critical).map((n) => n.id);
    return { nodes, projectDuration, criticalNodes };
  }

  function renderCPMSvg(result) {
    if (!result || result.error || !result.nodes.length) return '';
    const byLevel = new Map();
    result.nodes.forEach((n) => {
      if (!byLevel.has(n.level)) byLevel.set(n.level, []);
      byLevel.get(n.level).push(n);
    });

    const maxLevel = Math.max(...byLevel.keys());
    const maxRows = Math.max(...Array.from(byLevel.values()).map((a) => a.length));
    const colW = 148;
    const rowH = 92;
    const width = Math.max(540, (maxLevel + 1) * colW + 80);
    const height = Math.max(220, maxRows * rowH + 60);

    const pos = new Map();
    byLevel.forEach((arr, lvl) => {
      const totalH = arr.length * rowH;
      const startY = (height - totalH) / 2 + rowH / 2;
      arr.forEach((n, idx) => {
        pos.set(n.id, { x: 60 + lvl * colW, y: startY + idx * rowH });
      });
    });

    let edgesSvg = '';
    result.nodes.forEach((n) => {
      const to = pos.get(n.id);
      n.deps.forEach((dId) => {
        const from = pos.get(dId);
        const fromNode = result.nodes.find((x) => x.id === dId);
        const isCritEdge = n.critical && fromNode && fromNode.critical && Math.abs(fromNode.ef - n.es) < 0.001;
        const stroke = isCritEdge ? '#dc2626' : '#64748b';
        const sw = isCritEdge ? 2.6 : 1.5;
        edgesSvg += `<line x1="${from.x + 48}" y1="${from.y}" x2="${to.x - 48}" y2="${to.y}" stroke="${stroke}" stroke-width="${sw}" marker-end="url(#${isCritEdge ? 'arrowRed' : 'arrowGray'})" />`;
      });
    });

    let nodesSvg = '';
    result.nodes.forEach((n) => {
      const p = pos.get(n.id);
      const fill = n.critical ? '#fef2f2' : '#f8fafc';
      const stroke = n.critical ? '#dc2626' : '#3b82f6';
      nodesSvg += `
        <g transform="translate(${p.x - 46}, ${p.y - 29})">
          <rect width="92" height="58" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${n.critical ? 2.4 : 1.6}" />
          <text x="46" y="17" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${n.id} (${n.dur})</text>
          <text x="46" y="34" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">ES:${n.es} EF:${n.ef}</text>
          <text x="46" y="49" text-anchor="middle" font-size="10.5" fill="${n.critical ? '#dc2626' : '#475569'}" font-weight="700">LS:${n.ls} S:${n.slack}</text>
        </g>`;
    });

    return `
      <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <defs>
          <marker id="arrowGray" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#64748b" />
          </marker>
          <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#dc2626" />
          </marker>
        </defs>
        ${edgesSvg}
        ${nodesSvg}
      </svg>`;
  }

  let activeLabTab = 'cocomo';
  let cpmTasks = JSON.parse(JSON.stringify(CPM_PRESETS['5785'].tasks));

  function renderLabsView(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🧮 מחשבוני בחינה אינטראקטיביים ודף נוסחאות</h1>
          <p class="page-subtitle">תרגול חישובי COCOMO, Function Points, רשת פעילויות (Slack Time / CPM) וצ'יט-שיט מסכם בדיוק לפי דף הנוסחאות של קורס 151060.</p>
        </div>
        <button class="btn btn-soft no-print" onclick="window.print()">🖨️ הדפס / שמור כ-PDF</button>
      </div>

      <div class="tabs no-print">
        <button class="tab-btn ${activeLabTab === 'cocomo' ? 'active' : ''}" data-lab="cocomo">📐 מחשבון COCOMO</button>
        <button class="tab-btn ${activeLabTab === 'fp' ? 'active' : ''}" data-lab="fp">🔢 מחשבון Function Points</button>
        <button class="tab-btn ${activeLabTab === 'cpm' ? 'active' : ''}" data-lab="cpm">🕸️ רשת משימות ו-Slack Time</button>
        <button class="tab-btn ${activeLabTab === 'cram' ? 'active' : ''}" data-lab="cram">⚡ דף נוסחאות ומוקשים ליום המבחן</button>
      </div>

      <div id="labTabBody"></div>
    `;

    container.querySelectorAll('[data-lab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeLabTab = btn.dataset.lab;
        renderLabsView(container);
      });
    });

    const body = container.querySelector('#labTabBody');
    if (activeLabTab === 'cocomo') renderCocomoLab(body);
    else if (activeLabTab === 'fp') renderFpLab(body);
    else if (activeLabTab === 'cpm') renderCpmLab(body);
    else renderCramSheet(body);
  }

  function renderCocomoLab(el) {
    const driverSelects = COST_DRIVERS.map((d) => {
      const opts = Object.entries(d.vals)
        .map(([k, v]) => `<option value="${v}" ${k === 'N' ? 'selected' : ''}>${RATING_LABELS[k]} (${v.toFixed(2)})</option>`)
        .join('');
      return `
        <div class="form-field" style="margin-bottom:0">
          <label>[${d.group}] ${d.name}</label>
          <select class="cocomo-driver" data-code="${d.code}">${opts}</select>
        </div>`;
    }).join('');

    el.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0">מחשבון COCOMO (מדויק לטבלאות הבחינה 151060)</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <button class="btn btn-sm btn-soft" id="presetCocomo5784">טען שאלה מתשפ"ד (Embedded, 500K, VEXP/LEXP גבוה)</button>
          <button class="btn btn-sm btn-soft" id="presetCocomo5783">טען שאלה מתשפ"ג (Semidetached, 100K, EAF=1.7)</button>
          <button class="btn btn-sm" id="resetCocomo">איפוס</button>
        </div>

        <div class="form-grid">
          <div class="form-field">
            <label>סוג הפרויקט</label>
            <select id="cocomoType">
              ${Object.entries(COCOMO_PARAMS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label>מספר שורות קוד באלפים (KLOC)</label>
            <input type="number" id="cocomoKloc" value="100" min="0.1" step="0.5" />
            <small style="color:var(--text-muted)">⚠️ מלכודת מבחן: 500,000 שורות = 500 KLOC!</small>
          </div>
          <div class="form-field">
            <label>או הזנת EAF ידנית (אופציונלי — דורס כופלים)</label>
            <input type="number" id="cocomoManualEaf" placeholder="השאר ריק לחישוב מהטבלה" step="0.01" min="0.01" />
          </div>
          <div class="form-field">
            <label>שכר חודשי לאיש צוות (₪, לחישוב עלות)</label>
            <input type="number" id="cocomoSalary" value="11000" step="500" min="0" />
          </div>
        </div>

        <div class="calc-result-grid" id="cocomoResults"></div>

        <details open style="margin-top:14px">
          <summary style="cursor:pointer;font-weight:800;margin-bottom:10px">⚙️ 15 כופלי המאמץ (Cost Drivers) — לחץ להסתרה/פתיחה</summary>
          <div class="form-grid">${driverSelects}</div>
        </details>

        <div class="callout callout-trap" style="margin-top:16px">
          <h4>⚠️ דגשי מבחן קריטיים ב-COCOMO</h4>
          <ul>
            <li><strong>תכונות מוצר וחומרה</strong> (RELY, DATA, CPLX, TIME, STOR, VIRT, TURN): ככל שהדרישה גבוהה יותר → הכופל <strong>עולה</strong> (מעל 1).</li>
            <li><strong>תכונות אנוש ופרויקט (למעט SCED)</strong> (ACAP, AEXP, PCAP, VEXP, LEXP, MODP, TOOL): ככל שהיכולת/ניסיון גבוהים יותר → הכופל <strong>יורד</strong> (מתחת ל-1)!</li>
            <li><strong>SCED (לוח זמנים) — החריג המפורסם:</strong> עולה מעל 1 <strong>לשני הכיוונים</strong> — גם כשלוח הזמנים לחוץ (VH=1.10) וגם כשמורחים זמן (VL=1.23)!</li>
          </ul>
        </div>
      </div>
    `;

    function recalc() {
      const type = el.querySelector('#cocomoType').value;
      const p = COCOMO_PARAMS[type];
      const kloc = Math.max(0.001, Number(el.querySelector('#cocomoKloc').value) || 0);
      const manualEafStr = el.querySelector('#cocomoManualEaf').value.trim();
      const salary = Math.max(0, Number(el.querySelector('#cocomoSalary').value) || 0);

      let eaf = 1;
      if (manualEafStr !== '') {
        eaf = Number(manualEafStr) || 1;
      } else {
        el.querySelectorAll('.cocomo-driver').forEach((sel) => {
          eaf *= Number(sel.value) || 1;
        });
      }

      const effort = p.a * eaf * Math.pow(kloc, p.b);
      const tdev = p.c * Math.pow(effort, p.d);
      const staff = effort / tdev;
      const totalCost = effort * salary;

      el.querySelector('#cocomoResults').innerHTML = `
        <div class="calc-kpi">
          <div class="calc-kpi-val">${eaf.toFixed(3)}</div>
          <div class="calc-kpi-label">EAF (מכפלת כופלי מאמץ)</div>
        </div>
        <div class="calc-kpi">
          <div class="calc-kpi-val">${effort.toFixed(2)}</div>
          <div class="calc-kpi-label">Effort (חודשי אדם / MM)</div>
        </div>
        <div class="calc-kpi">
          <div class="calc-kpi-val">${tdev.toFixed(2)}</div>
          <div class="calc-kpi-label">TDEV (זמן פיתוח בחודשים)</div>
        </div>
        <div class="calc-kpi">
          <div class="calc-kpi-val">${staff.toFixed(2)} (~${Math.round(staff)})</div>
          <div class="calc-kpi-label">Staff (אנשים ממוצע בצוות)</div>
        </div>
        <div class="calc-kpi">
          <div class="calc-kpi-val">₪${Math.round(totalCost).toLocaleString()}</div>
          <div class="calc-kpi-label">עלות משוערת (Effort × שכר)</div>
        </div>
      `;
    }

    el.querySelectorAll('input, select').forEach((inp) => inp.addEventListener('input', recalc));
    el.querySelector('#presetCocomo5784').addEventListener('click', () => {
      el.querySelector('#cocomoType').value = 'Embedded';
      el.querySelector('#cocomoKloc').value = '500';
      el.querySelector('#cocomoManualEaf').value = '';
      el.querySelectorAll('.cocomo-driver').forEach((s) => { s.value = '1'; });
      el.querySelector('.cocomo-driver[data-code="VEXP"]').value = '0.9';
      el.querySelector('.cocomo-driver[data-code="LEXP"]').value = '0.95';
      recalc();
    });
    el.querySelector('#presetCocomo5783').addEventListener('click', () => {
      el.querySelector('#cocomoType').value = 'Semidetached';
      el.querySelector('#cocomoKloc').value = '100';
      el.querySelector('#cocomoManualEaf').value = '1.7';
      recalc();
    });
    el.querySelector('#resetCocomo').addEventListener('click', () => {
      el.querySelector('#cocomoType').value = 'Organic';
      el.querySelector('#cocomoKloc').value = '30';
      el.querySelector('#cocomoManualEaf').value = '';
      el.querySelectorAll('.cocomo-driver').forEach((s) => { s.value = '1'; });
      recalc();
    });

    recalc();
  }

  function renderFpLab(el) {
    const rows = Object.entries(FP_WEIGHTS).map(([k, info]) => `
      <tr>
        <td><strong>${info.label}</strong></td>
        <td><input type="number" min="0" value="${k === 'EI' ? 3 : k === 'EO' ? 2 : k === 'EQ' ? 2 : k === 'ILF' ? 1 : 4}" data-fp="${k}" data-lvl="low" style="width:68px" /> <small>(×${info.low})</small></td>
        <td><input type="number" min="0" value="0" data-fp="${k}" data-lvl="avg" style="width:68px" /> <small>(×${info.avg})</small></td>
        <td><input type="number" min="0" value="0" data-fp="${k}" data-lvl="high" style="width:68px" /> <small>(×${info.high})</small></td>
      </tr>`).join('');

    el.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0">מחשבון Function Points (FP) — כולל בדיקת SafeHome</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <button class="btn btn-sm btn-soft" id="presetSafeHome">טען דוגמת SafeHome (מהמצגת ותשפ"ב)</button>
          <button class="btn btn-sm btn-soft" id="presetStore5783">טען שאלת החנות מתשפ"ג (פתרון הפוך ל-ILF=5)</button>
        </div>

        <div style="overflow-x:auto">
          <table class="data-table">
            <thead>
              <tr><th>מרכיב פונקציונלי</th><th>Low / Simple</th><th>Average</th><th>High / Complex</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>

        <div class="form-grid" style="margin-top:14px">
          <div class="form-field">
            <label>סכום 14 גורמי המורכבות (Σfᵢ בטווח 0 עד 70)</label>
            <input type="number" id="fpGscSum" value="28" min="0" max="70" />
            <small style="color:var(--text-muted)">לדוגמה: כל 14 הגורמים ברמה 2 (Moderate) → 14×2 = 28</small>
          </div>
          <div class="form-field">
            <label>נוסחת CAF</label>
            <div class="code-block" style="margin:0;padding:9px 12px">CAF = 0.65 + 0.01 × Σfᵢ  (טווח: 0.65 – 1.35)</div>
          </div>
        </div>

        <div class="calc-result-grid" id="fpResults"></div>
      </div>
    `;

    function recalcFp() {
      let ufp = 0;
      el.querySelectorAll('input[data-fp]').forEach((inp) => {
        const k = inp.dataset.fp;
        const lvl = inp.dataset.lvl;
        ufp += (Number(inp.value) || 0) * FP_WEIGHTS[k][lvl];
      });
      const sumFi = Math.min(70, Math.max(0, Number(el.querySelector('#fpGscSum').value) || 0));
      const caf = 0.65 + 0.01 * sumFi;
      const fp = ufp * caf;

      el.querySelector('#fpResults').innerHTML = `
        <div class="calc-kpi"><div class="calc-kpi-val">${ufp}</div><div class="calc-kpi-label">UFP (לפני התאמה)</div></div>
        <div class="calc-kpi"><div class="calc-kpi-val">${caf.toFixed(2)}</div><div class="calc-kpi-label">CAF (מקדם מורכבות)</div></div>
        <div class="calc-kpi"><div class="calc-kpi-val">${fp.toFixed(2)}</div><div class="calc-kpi-label">FP (נקודות פונקציה סופי)</div></div>
      `;
    }

    el.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', recalcFp));
    el.querySelector('#presetSafeHome').addEventListener('click', () => {
      el.querySelectorAll('input[data-fp]').forEach((i) => { i.value = 0; });
      el.querySelector('[data-fp="EI"][data-lvl="low"]').value = 3;
      el.querySelector('[data-fp="EO"][data-lvl="low"]').value = 2;
      el.querySelector('[data-fp="EQ"][data-lvl="low"]').value = 2;
      el.querySelector('[data-fp="ILF"][data-lvl="low"]').value = 1;
      el.querySelector('[data-fp="EIF"][data-lvl="low"]').value = 4;
      el.querySelector('#fpGscSum').value = 28;
      recalcFp();
    });
    el.querySelector('#presetStore5783').addEventListener('click', () => {
      // תשפ"ג q4: CAF=1.08 (sum=43), FP=189 => UFP=175. High weights!
      // Store diagram: EI=6 (רישום, התחברות, ביצוע, שינוי, ביטול, שינוי פרטים)=36, EO=2 (הודעות, הפקת דוחות)=14,
      // EQ=4 (הצגת פרטי משתמש, מוצרים, חיפוש, הצגת הזמנות)=24, EIF=3 (פרטי מוצרים, פרטי הזמנה, פרטי תשלום)? Wait:
      // 6*6=36, 2*7=14, 4*6=24, 3*10=30 -> 104? No, 175 - 5*15(75) = 100: e.g., EI=6(36), EO=2(14), EQ=5(30), EIF=2(20) => 100 + 5*15 = 175!
      el.querySelectorAll('input[data-fp]').forEach((i) => { i.value = 0; });
      el.querySelector('[data-fp="EI"][data-lvl="high"]').value = 6;
      el.querySelector('[data-fp="EO"][data-lvl="high"]').value = 2;
      el.querySelector('[data-fp="EQ"][data-lvl="high"]').value = 5;
      el.querySelector('[data-fp="EIF"][data-lvl="high"]').value = 2;
      el.querySelector('[data-fp="ILF"][data-lvl="high"]').value = 5;
      el.querySelector('#fpGscSum').value = 43;
      recalcFp();
    });

    recalcFp();
  }

  function renderCpmLab(el) {
    const res = solveCPM(cpmTasks);

    const rowsHtml = cpmTasks.map((t, idx) => `
      <tr>
        <td><input type="text" value="${t.id}" data-cpm-idx="${idx}" data-field="id" style="width:70px" /></td>
        <td><input type="number" min="0" step="0.5" value="${t.dur}" data-cpm-idx="${idx}" data-field="dur" style="width:74px" /></td>
        <td><input type="text" value="${t.deps.join(', ')}" data-cpm-idx="${idx}" data-field="deps" placeholder="למשל: A, B" style="width:140px" /></td>
        <td><button class="btn btn-sm btn-danger" data-cpm-del="${idx}">✕</button></td>
      </tr>`).join('');

    const tableSolved = res.error
      ? `<div class="callout callout-trap"><strong>שגיאה:</strong> ${res.error}</div>`
      : `
        <div class="calc-result-grid">
          <div class="calc-kpi"><div class="calc-kpi-val">${res.projectDuration}</div><div class="calc-kpi-label">זמן מינימלי לסיום הפרויקט</div></div>
          <div class="calc-kpi"><div class="calc-kpi-val" style="font-size:17px">${res.criticalNodes.join(' → ')}</div><div class="calc-kpi-label">משימות קריטיות (Slack = 0)</div></div>
        </div>
        <div class="diagram-box">${renderCPMSvg(res)}</div>
        <div style="overflow-x:auto">
          <table class="data-table">
            <thead><tr><th>משימה</th><th>משך</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Slack Time</th><th>קריטית?</th></tr></thead>
            <tbody>
              ${res.nodes.map((n) => `
                <tr style="${n.critical ? 'background:var(--danger-soft)' : ''}">
                  <td><strong>${n.id}</strong></td><td>${n.dur}</td><td>${n.es}</td><td>${n.ef}</td>
                  <td>${n.ls}</td><td>${n.lf}</td><td><strong>${n.slack}</strong></td>
                  <td>${n.critical ? '<span class="badge badge-critical">קריטית (0)</span>' : '<span class="badge badge-neutral">לא</span>'}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;

    el.innerHTML = `
      <div class="card">
        <h3 style="margin-top:0">מחשבון רשת פעילויות (CPM / Activity Network) ו-Slack Time</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          ${Object.entries(CPM_PRESETS).map(([k, p]) => `<button class="btn btn-sm btn-soft" data-cpm-preset="${k}">${p.name}</button>`).join('')}
        </div>

        <div class="grid-2">
          <div>
            <table class="data-table">
              <thead><tr><th>שם משימה</th><th>משך</th><th>תלויות (מופרד בפסיק)</th><th></th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
            <div style="display:flex;gap:8px;margin-top:10px">
              <button class="btn btn-sm" id="addCpmTask">+ הוסף משימה</button>
              <button class="btn btn-sm btn-primary" id="recalcCpmBtn">חשב מחדש</button>
            </div>
          </div>
          <div>
            <div class="callout callout-tip" style="margin-top:0">
              <h4>נוסחאות מעבר קדימה ואחורה</h4>
              <ul>
                <li><strong>מעבר קדימה:</strong> <code>ES = max(EF של קודמות)</code>, <code>EF = ES + duration</code></li>
                <li><strong>מעבר אחורה:</strong> <code>LF = min(LS של עוקבות)</code>, <code>LS = LF - duration</code></li>
                <li><strong>Slack Time:</strong> <code>LS - ES = LF - EF</code> (בנתיב הקריטי תמיד שווה <strong>0</strong>!)</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="margin-top:16px">${tableSolved}</div>
      </div>
    `;

    el.querySelectorAll('[data-cpm-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cpmTasks = JSON.parse(JSON.stringify(CPM_PRESETS[btn.dataset.cpmPreset].tasks));
        renderCpmLab(el);
      });
    });

    function syncInputs() {
      el.querySelectorAll('[data-cpm-idx]').forEach((inp) => {
        const idx = Number(inp.dataset.cpmIdx);
        const f = inp.dataset.field;
        if (!cpmTasks[idx]) return;
        if (f === 'id') cpmTasks[idx].id = inp.value.trim();
        else if (f === 'dur') cpmTasks[idx].dur = Number(inp.value) || 0;
        else if (f === 'deps') {
          cpmTasks[idx].deps = inp.value.split(',').map((s) => s.trim()).filter(Boolean);
        }
      });
    }

    el.querySelector('#recalcCpmBtn').addEventListener('click', () => {
      syncInputs();
      renderCpmLab(el);
    });
    el.querySelector('#addCpmTask').addEventListener('click', () => {
      syncInputs();
      cpmTasks.push({ id: `T${cpmTasks.length + 1}`, dur: 4, deps: [] });
      renderCpmLab(el);
    });
    el.querySelectorAll('[data-cpm-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncInputs();
        cpmTasks.splice(Number(btn.dataset.cpmDel), 1);
        renderCpmLab(el);
      });
    });
  }

  function renderCramSheet(el) {
    el.innerHTML = `
      <div class="card">
        <h2 style="margin-top:0">⚡ צ'יט-שיט ומוקשי ברזל — ליום לפני המבחן (קורס 151060)</h2>
        <p style="color:var(--text-secondary)">ריכוז כל החוקים, ההבחנות הדקות והמלכודות שחזרו שוב ושוב במבחני תשפ"ב–תשפ"ה:</p>

        <div class="grid-2">
          <div class="callout callout-trap" style="margin-top:0">
            <h4>1. UML — חיצים ומוקשים</h4>
            <ul>
              <li><strong>&lt;&lt;include&gt;&gt;</strong> (חובה/תמיד): חץ מקווקו <strong>מהבסיסי אל המוכל</strong> (A → B). מתועד ב-<strong>Main Flow</strong> של A.</li>
              <li><strong>&lt;&lt;extend&gt;&gt;</strong> (אופציונלי): חץ מקווקו <strong>מהמרחיב אל הבסיסי</strong> (B → A). מתועד ב-<strong>Alternate Flow</strong> של A + טבלה נפרדת ל-B!</li>
              <li><strong>ירושת שחקנים:</strong> חץ מהבן לאב (משולש ריק). הבן יורש מהאב, <strong>לא להיפך!</strong></li>
              <li><strong>Activity Diagram:</strong> <code>FORK/JOIN</code> = מקביליות + סנכרון (AND). <code>Decision/Merge</code> = בחירה (OR). <code>Swimlanes</code> = אחריות, לא מקביליות.</li>
              <li><strong>Flow Final (X) vs Activity Final (◉):</strong> <code>X</code> עוצר רק ענף אחד; <code>◉</code> עוצר את כל התרשים מיד!</li>
              <li><strong>Class Diagram:</strong> הקשר <strong>החלש ביותר = Dependency</strong> (זמני). חוזק עולה: Dependency &lt; Association &lt; Aggregation &lt; Composition / Generalization.</li>
              <li><strong>Structure vs Behavior:</strong> <code>Class</code> = Structure (סטטי). <code>Use Case, Activity, Sequence</code> = Behavior (דינמי).</li>
            </ul>
          </div>

          <div class="callout callout-exam" style="margin-top:0">
            <h4>2. DFD (De-Marco) — כללי איזון ושגיאות</h4>
            <ul>
              <li><strong>מיקום ישויות:</strong> <code>T</code> (זמן/Batch) <strong>תמיד בשמאל (קלט בלבד!)</strong>. <code>R</code> (זמן אמת) <strong>יכול גם בשמאל וגם בימין</strong>.</li>
              <li><strong>מספור T:</strong> מול יסודית ממספרים (<code>T1</code> + מועד); מול כללית <code>T</code> ללא מספר + "מועד הפעלה".</li>
              <li><strong>חץ דו-ראשי:</strong> אסור מול פונקציה יסודית! מותר <strong>רק</strong> מול פונקציה מורכבת.</li>
              <li><strong>אין קשר ישיר:</strong> לא מאגר↔מאגר, לא ישות↔ישות, ולא ישות↔מאגר (חייבת להיות פונקציה!).</li>
              <li><strong>ברירת מחדל AND/OR:</strong> יציאה (פיצול) ללא סימון = <strong>AND</strong>. כניסה (מיזוג) ללא סימון = <strong>OR</strong>!</li>
              <li><strong>חוק שימור המידע:</strong> אסור שתופיע ישות חיצונית חדשה בתרשים-בן שלא הייתה קשורה לפונקציה ב-DFD-0!</li>
            </ul>
          </div>

          <div class="callout callout-example" style="margin-top:0">
            <h4>3. דרישות, איכות, Scrum ו-XP</h4>
            <ul>
              <li><strong>חיצוני (משתמש — 6):</strong> Correctness, Usability, <strong>Efficiency</strong> (מוקש!), <strong>Reliability</strong>, Integrity, Robustness.</li>
              <li><strong>פנימי (מפתח/מנהל — 4):</strong> Maintainability, Flexibility, Portability, <strong>Reusability</strong> (מוקש!).</li>
              <li><strong>Reliability vs Robustness:</strong> אמינות = עבודה למרות כשלים מעטים; יציבות = עמידות לקלטים לא חוקיים.</li>
              <li><strong>MoSCoW vs INVEST:</strong> <code>MoSCoW</code> = תיעדוף (65% ב-Won't have); <code>INVEST</code> = איכות User Story; <code>Story Points</code> = מורכבות; <code>Velocity</code> = קצב עבודה.</li>
              <li><strong>Retrospective:</strong> משתתפי חובה = <strong>Dev Team + Scrum Master בלבד</strong> (בלי Stakeholders/PO חובה).</li>
              <li><strong>Scrum vs XP:</strong> קידוד בזוגות (Pair Programming) ייחודי ל-<strong>XP</strong>. <strong>Refactoring ≠ אופטימיזציית ביצועים!</strong></li>
            </ul>
          </div>

          <div class="callout callout-tip" style="margin-top:0">
            <h4>4. מודלים, בדיקות, DevOps, Docker ו-Selenium</h4>
            <ul>
              <li><strong>תכנון בדיקות:</strong> ב-<code>Waterfall</code> מתכננים Unit → Integration. ב-<code>V-Model</code> מתכננים במקביל לפיתוח: Acceptance → System → <strong>Integration → Unit</strong>!</li>
              <li><strong>גלישה (זחילה):</strong> אב-טיפוס לזריקה עלול לגלוש לאבולוציוני / <strong>בנה ותקן</strong> (מונעים ע"י 5 כללי נוהל מפת"ח).</li>
              <li><strong>Spiral:</strong> מונחה סיכונים + דרישות לא ברורות + סיכונים טכנולוגיים גבוהים. ציר X = Go/NoGo (פעמיים בסבב).</li>
              <li><strong>DevOps:</strong> פותר את הפער ש-Agile השאיר בין <strong>Dev/QA</strong> לבין <strong>Ops/Infra</strong>.</li>
              <li><strong>Azure DevOps תרשים:</strong> סינון ב-<strong>Queries</strong> ← הצגה ב-<strong>Dashboard</strong> (לא Wiki ולא Board!).</li>
              <li><strong>Selenium &amp; XPath:</strong> XPath מתחיל מ-<strong>1</strong> (<code>option[3]</code> = פריט 3), ואילו <code>select_by_index(2)</code> מתחיל מ-<strong>0</strong> (= פריט 3)! <code>send_keys()</code> משרשר ולא דורס!</li>
              <li><strong>Smoke vs Sanity:</strong> עשן = יציבות פונקציונליות קריטית בכל המערכת; שפיות = רציונליות פיצ'ר חדש/תיקון.</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  window.SE_LABS = { renderLabsView, solveCPM };
})();
