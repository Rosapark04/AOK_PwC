/**
 * DGE 每日理论参考标准（Soll-Wert）
 */
const DGE_DAILY_TARGETS = {
  energyKcal: 2000,
  carbsG: 250,
  fatG: 70,
  proteinG: 65
};

/**
 * 原料库（单位：CO2 与价格按 kg，能量与碳水/脂肪/蛋白质按 100g）
 */
const RAW_MATERIALS = {
  // Proteinquelle
  tofu: { id: 'tofu', name: 'Tofu', group: 'proteinquelle', co2PerKg: 1.0, costPerKg: 3.5, kcal100g: 121, carbs100g: 1.9, fat100g: 6.5, protein100g: 13.5 },
  rindfleisch: { id: 'rindfleisch', name: 'Rindfleisch', group: 'proteinquelle', co2PerKg: 13.6, costPerKg: 10.0, kcal100g: 178, carbs100g: 0.0, fat100g: 8.2, protein100g: 26.0 },
  schweinefleisch: { id: 'schweinefleisch', name: 'Schweinefleisch', group: 'proteinquelle', co2PerKg: 4.6, costPerKg: 4.5, kcal100g: 192, carbs100g: 0.0, fat100g: 11.1, protein100g: 23.0 },
  haehnchen: { id: 'haehnchen', name: 'Hähnchen', group: 'proteinquelle', co2PerKg: 5.5, costPerKg: 5.5, kcal100g: 165, carbs100g: 0.0, fat100g: 7.4, protein100g: 24.5 },
  linsen_gekocht: { id: 'linsen_gekocht', name: 'Linsen, gekocht', group: 'proteinquelle', co2PerKg: 0.9, costPerKg: 2.8, kcal100g: 116, carbs100g: 20.1, fat100g: 0.4, protein100g: 9.0 },
  kichererbsen: { id: 'kichererbsen', name: 'Kichererbsen', group: 'proteinquelle', co2PerKg: 0.85, costPerKg: 2.9, kcal100g: 164, carbs100g: 27.4, fat100g: 2.6, protein100g: 8.9 },
  eier: { id: 'eier', name: 'Eier', group: 'proteinquelle', co2PerKg: 3.0, costPerKg: 2.61, kcal100g: 155, carbs100g: 1.1, fat100g: 11.0, protein100g: 13.0 },
  magerquark: { id: 'magerquark', name: 'Magerquark', group: 'proteinquelle', co2PerKg: 1.6, costPerKg: 2.4, kcal100g: 68, carbs100g: 4.0, fat100g: 0.3, protein100g: 12.2 },

  // Kohlenhydratquelle
  reis_gekocht: { id: 'reis_gekocht', name: 'Reis, gekocht', group: 'kohlenhydratquelle', co2PerKg: 1.2, costPerKg: 1.7, kcal100g: 130, carbs100g: 28.2, fat100g: 0.3, protein100g: 2.7 },
  kartoffeln: { id: 'kartoffeln', name: 'Kartoffeln', group: 'kohlenhydratquelle', co2PerKg: 0.35, costPerKg: 1.15, kcal100g: 77, carbs100g: 16.5, fat100g: 0.1, protein100g: 2.0 },
  nudeln_gekocht: { id: 'nudeln_gekocht', name: 'Nudeln, gekocht', group: 'kohlenhydratquelle', co2PerKg: 0.7, costPerKg: 1.35, kcal100g: 140, carbs100g: 27.6, fat100g: 1.0, protein100g: 4.7 },
  quinoa: { id: 'quinoa', name: 'Quinoa', group: 'kohlenhydratquelle', co2PerKg: 1.1, costPerKg: 3.6, kcal100g: 120, carbs100g: 21.3, fat100g: 1.9, protein100g: 4.4 },
  couscous: { id: 'couscous', name: 'Couscous', group: 'kohlenhydratquelle', co2PerKg: 0.75, costPerKg: 2.1, kcal100g: 112, carbs100g: 23.2, fat100g: 0.2, protein100g: 3.8 },

  // Gemüse
  brokkoli: { id: 'brokkoli', name: 'Brokkoli', group: 'gemuese', co2PerKg: 0.35, costPerKg: 2.2, kcal100g: 34, carbs100g: 2.7, fat100g: 0.2, protein100g: 3.5 },
  karotten: { id: 'karotten', name: 'Karotten', group: 'gemuese', co2PerKg: 0.15, costPerKg: 1.2, kcal100g: 41, carbs100g: 6.8, fat100g: 0.2, protein100g: 1.0 },
  zucchini: { id: 'zucchini', name: 'Zucchini', group: 'gemuese', co2PerKg: 0.25, costPerKg: 1.8, kcal100g: 19, carbs100g: 2.2, fat100g: 0.4, protein100g: 1.6 },
  spinat: { id: 'spinat', name: 'Spinat', group: 'gemuese', co2PerKg: 0.3, costPerKg: 2.3, kcal100g: 23, carbs100g: 0.6, fat100g: 0.3, protein100g: 2.5 },
  tomaten: { id: 'tomaten', name: 'Tomaten', group: 'gemuese', co2PerKg: 0.45, costPerKg: 2.1, kcal100g: 18, carbs100g: 2.6, fat100g: 0.2, protein100g: 0.9 },
  paprika: { id: 'paprika', name: 'Paprika', group: 'gemuese', co2PerKg: 0.5, costPerKg: 2.6, kcal100g: 31, carbs100g: 6.0, fat100g: 0.3, protein100g: 1.0 },
  sellerie: { id: 'sellerie', name: 'Sellerie', group: 'gemuese', co2PerKg: 0.2, costPerKg: 1.75, kcal100g: 22, carbs100g: 2.3, fat100g: 0.3, protein100g: 1.2 },

  // Obst
  apfel: { id: 'apfel', name: 'Apfel', group: 'obst', co2PerKg: 0.3, costPerKg: 1.25, kcal100g: 52, carbs100g: 11.4, fat100g: 0.2, protein100g: 0.3 },
  banane: { id: 'banane', name: 'Banane', group: 'obst', co2PerKg: 0.6, costPerKg: 1.16, kcal100g: 89, carbs100g: 20.0, fat100g: 0.2, protein100g: 1.1 },
  beeren: { id: 'beeren', name: 'Beeren', group: 'obst', co2PerKg: 0.45, costPerKg: 3.4, kcal100g: 43, carbs100g: 7.4, fat100g: 0.3, protein100g: 0.9 },
  orange: { id: 'orange', name: 'Orange', group: 'obst', co2PerKg: 0.35, costPerKg: 1.63, kcal100g: 47, carbs100g: 8.3, fat100g: 0.1, protein100g: 1.0 }
};

/**
 * 四大来源分组（不含 Getränk）
 */
const QUELLE_GROUPS = {
  proteinquelle: {
    label: 'Proteinquelle',
    items: ['tofu', 'rindfleisch', 'schweinefleisch', 'haehnchen', 'linsen_gekocht', 'kichererbsen', 'eier', 'magerquark']
  },
  kohlenhydratquelle: {
    label: 'Kohlenhydratquelle',
    items: ['reis_gekocht', 'kartoffeln', 'nudeln_gekocht', 'quinoa', 'couscous']
  },
  gemuese: {
    label: 'Gemüse',
    items: ['brokkoli', 'karotten', 'zucchini', 'spinat', 'tomaten', 'paprika', 'sellerie']
  },
  obst: {
    label: 'Obst',
    items: ['apfel', 'banane', 'beeren', 'orange']
  }
};

/**
 * 7 天基础菜谱数据
 */
const MHH_DISHES = [
  {
    id: 'mo',
    dayLabel: 'Montag',
    dishName: 'Gekochtes Rindfleisch mit Karotten, Kartoffeln & Apfel',
    visualType: 'beef',
    proteinquelle: 'rindfleisch',
    kohlenhydratquelle: 'kartoffeln',
    gemuese: 'karotten',
    obst: 'apfel',
    grams: { proteinquelle: 150, kohlenhydratquelle: 200, gemuese: 120, obst: 100 }
  },
  {
    id: 'di',
    dayLabel: 'Dienstag',
    dishName: 'Hähnchen mit Brokkoli, Reis & Orange',
    visualType: 'chicken',
    proteinquelle: 'haehnchen',
    kohlenhydratquelle: 'reis_gekocht',
    gemuese: 'brokkoli',
    obst: 'orange',
    grams: { proteinquelle: 155, kohlenhydratquelle: 180, gemuese: 130, obst: 110 }
  },
  {
    id: 'mi',
    dayLabel: 'Mittwoch',
    dishName: 'Schweinefleisch mit Zucchini, Nudeln & Apfel',
    visualType: 'pork',
    proteinquelle: 'schweinefleisch',
    kohlenhydratquelle: 'nudeln_gekocht',
    gemuese: 'zucchini',
    obst: 'apfel',
    grams: { proteinquelle: 145, kohlenhydratquelle: 190, gemuese: 120, obst: 100 }
  },
  {
    id: 'do',
    dayLabel: 'Donnerstag',
    dishName: 'Linsen-Gemüse-Pfanne mit Tomaten, Quinoa & Banane',
    visualType: 'lentils',
    proteinquelle: 'linsen_gekocht',
    kohlenhydratquelle: 'quinoa',
    gemuese: 'tomaten',
    obst: 'banane',
    grams: { proteinquelle: 180, kohlenhydratquelle: 170, gemuese: 130, obst: 110 }
  },
  {
    id: 'fr',
    dayLabel: 'Freitag',
    dishName: 'Tofu-Gemüse-Bowl mit Paprika, Couscous & Beeren',
    visualType: 'tofu',
    proteinquelle: 'tofu',
    kohlenhydratquelle: 'couscous',
    gemuese: 'paprika',
    obst: 'beeren',
    grams: { proteinquelle: 165, kohlenhydratquelle: 175, gemuese: 130, obst: 100 }
  },
  {
    id: 'sa',
    dayLabel: 'Samstag',
    dishName: 'Kichererbsen-Spinat-Menü mit Kartoffeln & Orange',
    visualType: 'lentils',
    proteinquelle: 'kichererbsen',
    kohlenhydratquelle: 'kartoffeln',
    gemuese: 'spinat',
    obst: 'orange',
    grams: { proteinquelle: 180, kohlenhydratquelle: 190, gemuese: 125, obst: 100 }
  },
  {
    id: 'so',
    dayLabel: 'Sonntag',
    dishName: 'Geflügel-Sellerie-Menü mit Reis, Karotten & Banane',
    visualType: 'chicken',
    proteinquelle: 'haehnchen',
    kohlenhydratquelle: 'reis_gekocht',
    gemuese: 'sellerie',
    obst: 'banane',
    grams: { proteinquelle: 155, kohlenhydratquelle: 180, gemuese: 120, obst: 110 }
  }
];

let activeState = {
  lang: 'de',
  weekStartIso: '2026-11-30',
  weeklyPortions: 100,
  customizerDishId: null,
  draftQuellen: {
    proteinquelle: 'rindfleisch',
    kohlenhydratquelle: 'kartoffeln',
    gemuese: 'karotten',
    obst: 'apfel',
    portionFactor: 1.0
  },
  replacedDishes: {}
};

const FLAG_SVGS = {
  de: `<svg viewBox="0 0 5 3" width="20" height="14"><rect width="5" height="3" y="0" fill="#000"/><rect width="5" height="2" y="1" fill="#D00"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>`,
  en: `<svg viewBox="0 0 60 30" width="20" height="14"><clipPath id="ukClip"><path d="M0,0 v30 h60 v-30 z"/></clipPath><g clip-path="url(#ukClip)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`
};

let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2600);
}

function safeNum(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function parseIsoDate(isoStr) {
  const [y, m, d] = (isoStr || '2026-11-30').split('-').map(Number);
  return new Date(Date.UTC(y || 2026, (m || 11) - 1, d || 30));
}

function toIsoDate(dt) {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMondayIso(isoStr) {
  const dt = parseIsoDate(isoStr);
  const day = dt.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  dt.setUTCDate(dt.getUTCDate() + diff);
  return toIsoDate(dt);
}

function formatDeDate(dt) {
  const d = String(dt.getUTCDate()).padStart(2, '0');
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const y = dt.getUTCFullYear();
  return `${d}.${m}.${y}`;
}

function getIsoWeekNumber(dt) {
  const tmp = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  return Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
}

function toIsoWeekString(mondayDt) {
  const tmp = new Date(Date.UTC(mondayDt.getUTCFullYear(), mondayDt.getUTCMonth(), mondayDt.getUTCDate()));
  tmp.setUTCDate(tmp.getUTCDate() + 4 - (tmp.getUTCDay() || 7));
  const year = tmp.getUTCFullYear();
  const yearStart = new Date(Date.UTC(year, 0, 1));
  const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  return `${year}-W${String(weekNo).padStart(2, '0')}`;
}

function fromIsoWeekString(weekStr) {
  const parts = String(weekStr || '').split('-W');
  const y = Number(parts[0]) || 2026;
  const w = Number(parts[1]) || 49;
  const jan4 = new Date(Date.UTC(y, 0, 4));
  const day = jan4.getUTCDay() || 7;
  const monday = new Date(jan4.getTime());
  monday.setUTCDate(jan4.getUTCDate() - day + 1 + (w - 1) * 7);
  return toIsoDate(monday);
}

function getWeekDishesWithDates() {
  const monday = parseIsoDate(activeState.weekStartIso);
  const dayNames = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  return MHH_DISHES.map((dish, idx) => {
    const dt = new Date(monday.getTime());
    dt.setUTCDate(monday.getUTCDate() + idx);
    return {
      ...dish,
      dayLabel: `${dayNames[idx] || dish.dayLabel} (${formatDeDate(dt)})`
    };
  });
}

function formatSignedNumber(val, decimals = 2, unit = '') {
  const n = safeNum(val, 0);
  const sign = n > 0.0001 ? '+' : '';
  return `${sign}${n.toFixed(decimals).replace('.', ',')}${unit ? ' ' + unit : ''}`;
}

function formatSignedPercent(pct) {
  const n = safeNum(pct, 0);
  const sign = n > 0.05 ? '+' : '';
  return `${sign}${n.toFixed(1).replace('.', ',')} %`;
}

function formatPlainNumber(val, decimals = 2, unit = '') {
  const n = safeNum(val, 0);
  return `${n.toFixed(decimals).replace('.', ',')}${unit ? ' ' + unit : ''}`;
}

function pctDelta(curr, base) {
  const b = safeNum(base, 0);
  if (Math.abs(b) < 1e-9) return 0;
  return ((safeNum(curr, 0) - b) / Math.abs(b)) * 100;
}

/**
 * 单菜计算：能量、碳水、脂肪、蛋白质按“每份（pro Portion）”计算；CO2 与价格按“每份（× Portionen）”折算
 */
function calculateDishMetrics(dish, quellen, portionFactor = 1.0) {
  const pf = Math.max(0.25, safeNum(portionFactor, 1.0));
  const pId = quellen.proteinquelle || dish.proteinquelle;
  const cId = quellen.kohlenhydratquelle || dish.kohlenhydratquelle;
  const vId = quellen.gemuese || dish.gemuese;
  const fId = quellen.obst || dish.obst;

  const pMat = RAW_MATERIALS[pId] || RAW_MATERIALS.tofu;
  const cMat = RAW_MATERIALS[cId] || RAW_MATERIALS.kartoffeln;
  const vMat = RAW_MATERIALS[vId] || RAW_MATERIALS.karotten;
  const fMat = RAW_MATERIALS[fId] || RAW_MATERIALS.apfel;

  const pGrams = safeNum(dish.grams.proteinquelle, 150) * pf;
  const cGrams = safeNum(dish.grams.kohlenhydratquelle, 180) * pf;
  const vGrams = safeNum(dish.grams.gemuese, 120) * pf;
  const fGrams = safeNum(dish.grams.obst, 100) * pf;

  const parts = [
    { mat: pMat, grams: pGrams },
    { mat: cMat, grams: cGrams },
    { mat: vMat, grams: vGrams },
    { mat: fMat, grams: fGrams }
  ];

  let energyKcal = 0;
  let carbsG = 0;
  let fatG = 0;
  let proteinG = 0;
  let co2KgPerPortion = 0;
  let priceEurPerPortion = 0;

  parts.forEach(({ mat, grams }) => {
    energyKcal += safeNum(mat.kcal100g, 0) * (grams / 100);
    carbsG += safeNum(mat.carbs100g, 0) * (grams / 100);
    fatG += safeNum(mat.fat100g, 0) * (grams / 100);
    proteinG += safeNum(mat.protein100g, 0) * (grams / 100);
    co2KgPerPortion += safeNum(mat.co2PerKg, 0) * (grams / 1000);
    priceEurPerPortion += safeNum(mat.costPerKg, 0) * (grams / 1000);
  });

  const changedNames = [];
  if (pId !== dish.proteinquelle) changedNames.push(pMat.name);
  if (cId !== dish.kohlenhydratquelle) changedNames.push(cMat.name);
  if (vId !== dish.gemuese) changedNames.push(vMat.name);
  if (fId !== dish.obst) changedNames.push(fMat.name);

  const newDishLabel = changedNames.length > 0
    ? `${dish.dishName} (${changedNames.join(' + ')})`
    : dish.dishName;

  return {
    energyKcal,
    carbsG,
    fatG,
    proteinG,
    co2KgPerPortion,
    priceEurPerPortion,
    changedNames,
    newDishLabel
  };
}

function getActiveQuellenForDish(dish) {
  const replaced = activeState.replacedDishes[dish.id];
  if (replaced) {
    return {
      proteinquelle: replaced.proteinquelle,
      kohlenhydratquelle: replaced.kohlenhydratquelle,
      gemuese: replaced.gemuese,
      obst: replaced.obst,
      portionFactor: replaced.portionFactor,
      isReplaced: true
    };
  }
  return {
    proteinquelle: dish.proteinquelle,
    kohlenhydratquelle: dish.kohlenhydratquelle,
    gemuese: dish.gemuese,
    obst: dish.obst,
    portionFactor: 1.0,
    isReplaced: false
  };
}

function renderDishIllustrationSvg(visualType, isChangedView) {
  const accentColor = isChangedView ? '#0d9488' : '#334155';
  const plateFill = isChangedView ? '#f0fdfa' : '#f1f5f9';
  let itemShape = '';

  if (visualType === 'tofu' || visualType === 'lentils') {
    itemShape = `
      <rect x="78" y="64" width="38" height="32" rx="7" fill="#fde68a" stroke="#d97706" stroke-width="2" />
      <rect x="124" y="58" width="38" height="32" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <circle cx="96" cy="112" r="14" fill="#86efac" stroke="#16a34a" stroke-width="2" />
      <circle cx="142" cy="110" r="13" fill="#fca5a5" stroke="#dc2626" stroke-width="2" />
    `;
  } else if (visualType === 'chicken') {
    itemShape = `
      <ellipse cx="105" cy="82" rx="34" ry="22" fill="#fed7aa" stroke="#ea580c" stroke-width="2" />
      <rect x="134" y="76" width="22" height="9" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <circle cx="108" cy="114" r="13" fill="#86efac" stroke="#16a34a" stroke-width="2" />
    `;
  } else {
    itemShape = `
      <ellipse cx="106" cy="80" rx="36" ry="22" fill="#fca5a5" stroke="#b91c1c" stroke-width="2" />
      <circle cx="142" cy="88" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2" />
      <circle cx="98" cy="114" r="12" fill="#fb923c" stroke="#c2410c" stroke-width="2" />
    `;
  }

  return `
    <svg viewBox="0 0 240 160" class="w-full h-36 rounded-xl border border-slate-200 bg-white" role="img" aria-label="Gerichtsdarstellung">
      <rect x="0" y="0" width="240" height="160" fill="${plateFill}" />
      <ellipse cx="120" cy="88" rx="68" ry="52" fill="#ffffff" stroke="${accentColor}" stroke-width="2.5" />
      <ellipse cx="120" cy="88" rx="54" ry="40" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3" />
      ${itemShape}
    </svg>
  `;
}

function renderDgeComparisonChart(titleText, badgeText, badgeClass, stats) {
  const metrics = [
    { label: 'Energie (kcal)', pct: (stats.avgEnergyKcal / DGE_DAILY_TARGETS.energyKcal) * 100, istText: `${Math.round(stats.avgEnergyKcal)} kcal`, sollText: `${DGE_DAILY_TARGETS.energyKcal} kcal` },
    { label: 'Kohlenhydrate', pct: (stats.avgCarbsG / DGE_DAILY_TARGETS.carbsG) * 100, istText: `${stats.avgCarbsG.toFixed(1).replace('.', ',')} g`, sollText: `${DGE_DAILY_TARGETS.carbsG} g` },
    { label: 'Fett', pct: (stats.avgFatG / DGE_DAILY_TARGETS.fatG) * 100, istText: `${stats.avgFatG.toFixed(1).replace('.', ',')} g`, sollText: `${DGE_DAILY_TARGETS.fatG} g` },
    { label: 'Protein', pct: (stats.avgProteinG / DGE_DAILY_TARGETS.proteinG) * 100, istText: `${stats.avgProteinG.toFixed(1).replace('.', ',')} g`, sollText: `${DGE_DAILY_TARGETS.proteinG} g` }
  ];

  return `
    <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-slate-900">${titleText}</h3>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badgeClass}">${badgeText}</span>
      </div>

      <div class="space-y-3.5">
        ${metrics.map((m) => {
          const clamped = Math.max(0, Math.min(130, m.pct));
          const visualWidth = Math.min(100, (clamped / 130) * 100);
          const markerLeft = (100 / 130) * 100;
          const isNearTarget = m.pct >= 80 && m.pct <= 115;
          const barColor = isNearTarget ? 'bg-teal-600' : m.pct > 115 ? 'bg-amber-500' : 'bg-rose-500';

          return `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-slate-800">${m.label}</span>
                <span class="text-slate-600">
                  Ist: <strong class="text-slate-900">${m.istText}</strong>
                  <span class="text-slate-400">/ Soll ${m.sollText}</span>
                  <span class="ml-1 font-bold text-teal-800">(${m.pct.toFixed(0)} %)</span>
                </span>
              </div>
              <div class="relative h-3 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full ${barColor} rounded-full transition-all duration-300" style="width: ${visualWidth}%"></div>
                <div
                  title="DGE 100 % Soll-Standard"
                  class="absolute top-0 bottom-0 w-0.5 bg-slate-900/75"
                  style="left: ${markerLeft}%"
                ></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="text-[11px] text-slate-500 flex items-center justify-between pt-1 border-t border-slate-200/70">
        <span>Vertikale Linie = 100 % DGE-Theoriestandard</span>
        <span>Tagesdurchschnitt (7 Tage)</span>
      </div>
    </div>
  `;
}

function renderWeeklyView() {
  const portions = Math.max(1, safeNum(activeState.weeklyPortions, 100));
  const weekDishes = getWeekDishesWithDates();

  const baseRows = weekDishes.map((d) => ({
    dish: d,
    calc: calculateDishMetrics(d, d, 1.0),
    isReplaced: false
  }));

  const nextRows = weekDishes.map((d) => {
    const activeCfg = getActiveQuellenForDish(d);
    return {
      dish: d,
      calc: calculateDishMetrics(d, activeCfg, activeCfg.portionFactor),
      isReplaced: activeCfg.isReplaced
    };
  });

  const sumWeek = (list) => {
    const count = Math.max(1, list.length);
    const totalPrice = list.reduce((acc, r) => acc + r.calc.priceEurPerPortion * portions, 0);
    const totalCo2 = list.reduce((acc, r) => acc + r.calc.co2KgPerPortion * portions, 0);
    const avgEnergyKcal = list.reduce((acc, r) => acc + r.calc.energyKcal, 0) / count;
    const avgCarbsG = list.reduce((acc, r) => acc + r.calc.carbsG, 0) / count;
    const avgFatG = list.reduce((acc, r) => acc + r.calc.fatG, 0) / count;
    const avgProteinG = list.reduce((acc, r) => acc + r.calc.proteinG, 0) / count;
    return { totalPrice, totalCo2, avgEnergyKcal, avgCarbsG, avgFatG, avgProteinG };
  };

  const baseSum = sumWeek(baseRows);
  const nextSum = sumWeek(nextRows);

  const dPrice = nextSum.totalPrice - baseSum.totalPrice;
  const dCo2 = nextSum.totalCo2 - baseSum.totalCo2;
  const dEnergy = nextSum.avgEnergyKcal - baseSum.avgEnergyKcal;

  document.getElementById('weeklySummaryCards').innerHTML = `
    <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
      <div class="text-xs font-semibold text-slate-500">Wochenkosten (${portions} Portionen)</div>
      <div class="text-2xl font-bold text-slate-900">${formatPlainNumber(nextSum.totalPrice, 2, '€')}</div>
      <div class="text-xs flex items-center justify-between">
        <span class="text-slate-500">Unverändert: ${formatPlainNumber(baseSum.totalPrice, 2, '€')}</span>
        <span class="font-bold ${dPrice <= 0.001 ? 'text-emerald-700' : 'text-rose-700'}">
          ${formatSignedNumber(dPrice, 2, '€')} (${formatSignedPercent(pctDelta(nextSum.totalPrice, baseSum.totalPrice))})
        </span>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
      <div class="text-xs font-semibold text-slate-500">Wochen-CO₂ (${portions} Portionen)</div>
      <div class="text-2xl font-bold text-slate-900">${formatPlainNumber(nextSum.totalCo2, 2, 'kg CO₂e')}</div>
      <div class="text-xs flex items-center justify-between">
        <span class="text-slate-500">Unverändert: ${formatPlainNumber(baseSum.totalCo2, 2, 'kg')}</span>
        <span class="font-bold ${dCo2 <= 0.001 ? 'text-emerald-700' : 'text-rose-700'}">
          ${formatSignedNumber(dCo2, 2, 'kg')} (${formatSignedPercent(pctDelta(nextSum.totalCo2, baseSum.totalCo2))})
        </span>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
      <div class="text-xs font-semibold text-slate-500">Ø Energie pro Portion</div>
      <div class="text-2xl font-bold text-slate-900">${Math.round(nextSum.avgEnergyKcal)} kcal</div>
      <div class="text-xs flex items-center justify-between">
        <span class="text-slate-500">Unverändert: ${Math.round(baseSum.avgEnergyKcal)} kcal</span>
        <span class="font-bold text-teal-800">
          ${formatSignedNumber(dEnergy, 0, 'kcal')} (${formatSignedPercent(pctDelta(nextSum.avgEnergyKcal, baseSum.avgEnergyKcal))})
        </span>
      </div>
    </div>
  `;

  document.getElementById('dgeAnalysisPanels').innerHTML = [
    renderDgeComparisonChart(
      'Unveränderte Woche vs. DGE-Standard',
      'Basis-Wochenplan',
      'bg-slate-200/80 text-slate-800 border-slate-300',
      baseSum
    ),
    renderDgeComparisonChart(
      'Geänderte Woche vs. DGE-Standard',
      'Aktueller Stand',
      'bg-teal-100 text-teal-900 border-teal-300',
      nextSum
    )
  ].join('');

  document.getElementById('weeklyTableBody').innerHTML = weekDishes.map((dish, idx) => {
    const nCalc = nextRows[idx].calc;
    const isReplaced = nextRows[idx].isReplaced;

    const rowPrice = nCalc.priceEurPerPortion * portions;
    const rowCo2 = nCalc.co2KgPerPortion * portions;

    return `
      <tr class="${isReplaced ? 'bg-teal-50/40' : 'hover:bg-slate-50/80'} transition align-top">
        <td class="py-4 px-4 sm:px-5">
          <div class="text-xs font-bold text-teal-700">${dish.dayLabel}</div>
          ${
            isReplaced
              ? `
                <div class="text-xs dish-struck mt-0.5">${dish.dishName}</div>
                <div class="text-sm font-bold text-slate-900 mt-0.5">${nCalc.newDishLabel}</div>
              `
              : `<div class="text-sm font-bold text-slate-900 mt-0.5">${dish.dishName}</div>`
          }
        </td>

        <td class="py-4 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
          ${formatPlainNumber(rowPrice, 2, '€')}
        </td>

        <td class="py-4 px-4 text-right whitespace-nowrap">
          <div class="font-bold text-slate-900">${Math.round(nCalc.energyKcal)} kcal</div>
          <div class="text-xs text-slate-600 mt-0.5">
            KH ${nCalc.carbsG.toFixed(1).replace('.', ',')} g ·
            Fett ${nCalc.fatG.toFixed(1).replace('.', ',')} g ·
            EW ${nCalc.proteinG.toFixed(1).replace('.', ',')} g
          </div>
        </td>

        <td class="py-4 px-4 text-right font-semibold text-slate-900 whitespace-nowrap">
          ${formatPlainNumber(rowCo2, 2, 'kg')}
        </td>

        <td class="py-4 px-4 sm:px-5 text-center whitespace-nowrap no-print">
          <button
            type="button"
            data-open-vergleich="${dish.id}"
            class="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-teal-700 text-white hover:bg-teal-800 transition cursor-pointer"
          >
            Vergleich
          </button>
        </td>
      </tr>
    `;
  }).join('');

  renderDishCustomizerPanel(weekDishes, portions);
}

function renderDishCustomizerPanel(weekDishes, portions) {
  const panel = document.getElementById('dishCustomizerSection');
  const sep = document.getElementById('breadcrumbSep');
  const crumb = document.getElementById('breadcrumbDishCrumb');

  if (!activeState.customizerDishId) {
    panel.classList.add('hidden');
    panel.innerHTML = '';
    sep.classList.add('hidden');
    crumb.classList.add('hidden');
    crumb.textContent = '';
    return;
  }

  const dish = weekDishes.find((d) => d.id === activeState.customizerDishId);
  if (!dish) {
    activeState.customizerDishId = null;
    panel.classList.add('hidden');
    sep.classList.add('hidden');
    crumb.classList.add('hidden');
    return;
  }

  sep.classList.remove('hidden');
  crumb.classList.remove('hidden');
  crumb.textContent = `${dish.dayLabel} · ${dish.dishName}`;

  const baseCalc = calculateDishMetrics(dish, dish, 1.0);
  const changedCalc = calculateDishMetrics(
    dish,
    activeState.draftQuellen,
    activeState.draftQuellen.portionFactor
  );

  const renderGroupSelect = (groupKey) => {
    const grp = QUELLE_GROUPS[groupKey];
    const currentVal = activeState.draftQuellen[groupKey];
    return `
      <div>
        <label for="quelleSel_${groupKey}" class="block text-xs font-bold text-slate-700 mb-1">
          ${grp.label}
        </label>
        <select
          id="quelleSel_${groupKey}"
          data-quelle-group="${groupKey}"
          class="draft-quelle-select w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
        >
          ${grp.items.map((itemId) => {
            const mat = RAW_MATERIALS[itemId];
            const sel = itemId === currentVal ? 'selected' : '';
            return `<option value="${itemId}" ${sel}>${mat.name}</option>`;
          }).join('')}
        </select>
      </div>
    `;
  };

  const overviewRows = [
    {
      label: `Preis (${portions} Portionen)`,
      unchanged: formatPlainNumber(baseCalc.priceEurPerPortion * portions, 2, '€'),
      changed: formatPlainNumber(changedCalc.priceEurPerPortion * portions, 2, '€'),
      diffText: `${formatSignedNumber((changedCalc.priceEurPerPortion - baseCalc.priceEurPerPortion) * portions, 2, '€')} (${formatSignedPercent(pctDelta(changedCalc.priceEurPerPortion, baseCalc.priceEurPerPortion))})`
    },
    {
      label: 'Energie (pro Portion)',
      unchanged: `${Math.round(baseCalc.energyKcal)} kcal`,
      changed: `${Math.round(changedCalc.energyKcal)} kcal`,
      diffText: `${formatSignedNumber(changedCalc.energyKcal - baseCalc.energyKcal, 0, 'kcal')} (${formatSignedPercent(pctDelta(changedCalc.energyKcal, baseCalc.energyKcal))})`
    },
    {
      label: `CO₂ (${portions} Portionen)`,
      unchanged: formatPlainNumber(baseCalc.co2KgPerPortion * portions, 2, 'kg'),
      changed: formatPlainNumber(changedCalc.co2KgPerPortion * portions, 2, 'kg'),
      diffText: `${formatSignedNumber((changedCalc.co2KgPerPortion - baseCalc.co2KgPerPortion) * portions, 2, 'kg')} (${formatSignedPercent(pctDelta(changedCalc.co2KgPerPortion, baseCalc.co2KgPerPortion))})`
    },
    {
      label: 'Kohlenhydrate (pro Portion)',
      unchanged: `${baseCalc.carbsG.toFixed(1).replace('.', ',')} g`,
      changed: `${changedCalc.carbsG.toFixed(1).replace('.', ',')} g`,
      diffText: `${formatSignedNumber(changedCalc.carbsG - baseCalc.carbsG, 1, 'g')} (${formatSignedPercent(pctDelta(changedCalc.carbsG, baseCalc.carbsG))})`
    },
    {
      label: 'Fett (pro Portion)',
      unchanged: `${baseCalc.fatG.toFixed(1).replace('.', ',')} g`,
      changed: `${changedCalc.fatG.toFixed(1).replace('.', ',')} g`,
      diffText: `${formatSignedNumber(changedCalc.fatG - baseCalc.fatG, 1, 'g')} (${formatSignedPercent(pctDelta(changedCalc.fatG, baseCalc.fatG))})`
    },
    {
      label: 'Protein (pro Portion)',
      unchanged: `${baseCalc.proteinG.toFixed(1).replace('.', ',')} g`,
      changed: `${changedCalc.proteinG.toFixed(1).replace('.', ',')} g`,
      diffText: `${formatSignedNumber(changedCalc.proteinG - baseCalc.proteinG, 1, 'g')} (${formatSignedPercent(pctDelta(changedCalc.proteinG, baseCalc.proteinG))})`
    }
  ];

  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
      <div>
        <div class="text-xs font-bold uppercase tracking-wide text-teal-700">Raw Material wechseln · ${dish.dayLabel}</div>
        <h3 class="text-lg font-bold text-slate-900 mt-0.5">${dish.dishName}</h3>
      </div>
      <button
        id="closeCustomizerBtn"
        type="button"
        class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
      >
        Zurück zur Übersicht
      </button>
    </div>

    <div class="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-4">
      <div class="text-xs font-bold uppercase tracking-wider text-slate-600">
        Raw Material wechseln (Proteinquelle · Kohlenhydratquelle · Gemüse · Obst)
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${renderGroupSelect('proteinquelle')}
        ${renderGroupSelect('kohlenhydratquelle')}
        ${renderGroupSelect('gemuese')}
        ${renderGroupSelect('obst')}
      </div>
    </div>

    <div class="overflow-x-auto rounded-xl border border-slate-200">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-700">
            <th class="py-2.5 px-4">Kennzahl</th>
            <th class="py-2.5 px-4 text-right">Unverändert</th>
            <th class="py-2.5 px-4 text-right">Geändert</th>
            <th class="py-2.5 px-4 text-right">Differenz</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${overviewRows.map((r) => `
            <tr>
              <td class="py-2.5 px-4 font-semibold text-slate-800">${r.label}</td>
              <td class="py-2.5 px-4 text-right text-slate-600">${r.unchanged}</td>
              <td class="py-2.5 px-4 text-right font-bold text-slate-900">${r.changed}</td>
              <td class="py-2.5 px-4 text-right font-semibold text-teal-800">${r.diffText}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-xl border border-slate-200 p-3.5 bg-slate-50/50 space-y-2">
        <div class="text-xs font-bold text-slate-700">Unverändert: ${dish.dishName}</div>
        ${renderDishIllustrationSvg(dish.visualType, false)}
      </div>
      <div class="rounded-xl border border-teal-200 p-3.5 bg-teal-50/30 space-y-2">
        <div class="text-xs font-bold text-teal-900">Geändert: ${changedCalc.newDishLabel}</div>
        ${renderDishIllustrationSvg(dish.visualType, true)}
      </div>
    </div>

    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-100">
      <div class="text-xs text-slate-600">
        Bei Auswahl von „Rezept ersetzen“ wird das alte Gericht in der Tabelle durchgestrichen und durch das neue Rezept ersetzt.
      </div>
      <div class="flex items-center gap-2.5 shrink-0">
        <button
          id="confirmReplaceDishBtn"
          type="button"
          class="px-4 py-2 rounded-xl text-xs font-bold bg-teal-700 text-white hover:bg-teal-800 transition cursor-pointer"
        >
          Zufrieden: Rezept ersetzen
        </button>
      </div>
    </div>
  `;
}

function renderLangUi() {
  const flagEl = document.getElementById('langFlag');
  const optDe = document.getElementById('flagOptDe');
  const optEn = document.getElementById('flagOptEn');
  const textEl = document.getElementById('langText');
  if (flagEl) flagEl.innerHTML = FLAG_SVGS[activeState.lang] || FLAG_SVGS.de;
  if (optDe) optDe.innerHTML = FLAG_SVGS.de;
  if (optEn) optEn.innerHTML = FLAG_SVGS.en;
  if (textEl) textEl.textContent = (activeState.lang || 'de').toUpperCase();
  document.documentElement.lang = activeState.lang || 'de';
}

function closeModalDialog() {
  const backdrop = document.getElementById('modalBackdrop');
  if (!backdrop) return;
  backdrop.classList.add('hidden');
  backdrop.classList.remove('profile-backdrop');
}

function openProfileDialog() {
  const backdrop = document.getElementById('modalBackdrop');
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  if (!backdrop || !titleEl || !bodyEl) return;

  let p = {};
  try {
    p = JSON.parse(localStorage.getItem('fis_staff_profile') || '{}');
  } catch (_) {}

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  titleEl.innerHTML = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="12" cy="9" r="3"/>
      <path d="M6.5 19c.4-3.4 2.3-5 5.5-5s5.1 1.6 5.5 5"/>
    </svg>
    <span>Benutzerprofil (Krankenhauspersonal)</span>
  `;

  bodyEl.innerHTML = `
    <form id="staffProfileForm">
      <div class="profile-section-title">Persönliche Angaben</div>
      <div class="profile-fields">
        <label>Benutzername<input name="username" value="${esc(p.username || 'm.mueller')}" autocomplete="username"></label>
        <label>Name<input name="name" value="${esc(p.name || 'Max Müller')}"></label>
        <label>E-Mail-Adresse<input type="email" name="email" value="${esc(p.email || 'max@hospital.de')}"></label>
        <label>Sprache
          <select name="language">
            <option value="de" ${activeState.lang === 'de' ? 'selected' : ''}>Deutsch</option>
            <option value="en" ${activeState.lang === 'en' ? 'selected' : ''}>English</option>
          </select>
        </label>
      </div>
      <div class="profile-section-title">Berufliche Angaben</div>
      <div class="profile-fields one-column">
        <label>Benutzerrolle<input value="Krankenhauspersonal" disabled></label>
        <label>Abteilung
          <select name="department">
            <option value="kitchen">Küche / Verpflegungsmanagement</option>
            <option value="nutrition">Ernährungsberatung</option>
            <option value="care">Pflege</option>
            <option value="administration">Verwaltung</option>
          </select>
        </label>
        <label>Standort / Station<input name="location" placeholder="z. B. Standort A" value="${esc(p.location || '')}"></label>
      </div>
      <div class="profile-section-title">Einstellungen</div>
      <label class="profile-check"><input type="checkbox" name="notifications" ${p.notifications !== false ? 'checked' : ''}> Benachrichtigungen aktivieren</label>
      <label class="profile-check"><input type="checkbox" name="saveFilters" ${p.saveFilters !== false ? 'checked' : ''}> Filtereinstellungen speichern</label>
      <button type="submit" class="profile-save">Änderungen speichern</button>
    </form>
  `;

  backdrop.classList.add('profile-backdrop');
  backdrop.classList.remove('hidden');

  const form = document.getElementById('staffProfileForm');
  if (!form) return;
  form.elements.department.value = p.department || 'kitchen';
  form.onsubmit = (ev) => {
    ev.preventDefault();
    const saved = {
      username: form.elements.username.value,
      name: form.elements.name.value,
      email: form.elements.email.value,
      department: form.elements.department.value,
      location: form.elements.location.value,
      notifications: form.elements.notifications.checked,
      saveFilters: form.elements.saveFilters.checked
    };
    try {
      localStorage.setItem('fis_staff_profile', JSON.stringify(saved));
    } catch (_) {}
    activeState.lang = form.elements.language.value || 'de';
    renderLangUi();
    closeModalDialog();
    showToast('Einstellungen gespeichert');
  };
}

function updateStatusPill() {
  const hasChanges = Object.keys(activeState.replacedDishes).length > 0;
  const pill = document.getElementById('basisStatusPill');
  const txt = document.getElementById('basisStatusText');
  if (!pill || !txt) return;

  if (hasChanges) {
    pill.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200';
    txt.textContent = `${Object.keys(activeState.replacedDishes).length} Rezept(e) ersetzt`;
  } else {
    pill.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200';
    txt.textContent = 'Basis aktiv';
  }
}

function updateCalendarAndWeekUi() {
  const monday = parseIsoDate(activeState.weekStartIso);
  const sunday = new Date(monday.getTime());
  sunday.setUTCDate(monday.getUTCDate() + 6);
  const kw = getIsoWeekNumber(monday);
  const rangeStr = `${String(monday.getUTCDate()).padStart(2, '0')}.${String(monday.getUTCMonth() + 1).padStart(2, '0')}.–${formatDeDate(sunday)}`;

  const headerBadge = document.getElementById('headerWeekBadge');
  if (headerBadge) {
    headerBadge.textContent = `MHH Patienten-Speiseplan (KW ${kw} · ${rangeStr})`;
  }

  const weekInput = document.getElementById('weekInput');
  if (weekInput) {
    const isoW = toIsoWeekString(monday);
    if (weekInput.value !== isoW) weekInput.value = isoW;
  }

  const calInput = document.getElementById('calendarDateInput');
  if (calInput && calInput.value !== activeState.weekStartIso) {
    calInput.value = activeState.weekStartIso;
  }

  const weekSel = document.getElementById('weekSelector');
  if (weekSel) {
    let opt = Array.from(weekSel.options).find((o) => o.value === activeState.weekStartIso);
    if (!opt) {
      opt = document.createElement('option');
      opt.value = activeState.weekStartIso;
      opt.textContent = `KW ${kw} · ${rangeStr}`;
      weekSel.appendChild(opt);
    }
    weekSel.value = activeState.weekStartIso;
  }
}

function renderApp() {
  renderLangUi();
  updateCalendarAndWeekUi();
  updateStatusPill();
  renderWeeklyView();
}

function resetAll() {
  activeState = {
    lang: activeState.lang || 'de',
    weekStartIso: '2026-11-30',
    weeklyPortions: 100,
    customizerDishId: null,
    draftQuellen: {
      proteinquelle: 'rindfleisch',
      kohlenhydratquelle: 'kartoffeln',
      gemuese: 'karotten',
      obst: 'apfel',
      portionFactor: 1.0
    },
    replacedDishes: {}
  };
  const portionsInput = document.getElementById('weeklyPortionsInput');
  if (portionsInput) portionsInput.value = '100';
  renderApp();
}

function bindEvents() {
  const langDropdown = document.getElementById('langDropdown');
  const languageBtn = document.getElementById('languageBtn');
  const calendarBtn = document.getElementById('calendarBtn');
  const calendarPopup = document.getElementById('calendarPopup');

  calendarBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    calendarPopup?.classList.toggle('hidden');
    langDropdown?.classList.remove('open');
    languageBtn?.setAttribute('aria-expanded', 'false');
  });

  languageBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langDropdown?.classList.toggle('open');
    languageBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
    calendarPopup?.classList.add('hidden');
  });

  document.querySelectorAll('.lang-option[data-lang]').forEach((opt) => {
    opt.addEventListener('click', () => {
      activeState.lang = opt.dataset.lang || 'de';
      langDropdown?.classList.remove('open');
      languageBtn?.setAttribute('aria-expanded', 'false');
      renderLangUi();
      showToast(activeState.lang === 'de' ? 'Sprache: Deutsch (DE)' : 'Language: English (EN)');
    });
  });

  document.getElementById('weekInput')?.addEventListener('change', (e) => {
    if (!e.target.value) return;
    activeState.weekStartIso = getMondayIso(fromIsoWeekString(e.target.value));
    calendarPopup?.classList.add('hidden');
    renderApp();
  });

  document.getElementById('profileBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    openProfileDialog();
  });

  document.getElementById('modalClose')?.addEventListener('click', closeModalDialog);
  document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModalDialog();
  });

  document.addEventListener('click', (e) => {
    if (langDropdown && !langDropdown.contains(e.target)) {
      langDropdown.classList.remove('open');
      languageBtn?.setAttribute('aria-expanded', 'false');
    }
    if (calendarPopup && calendarBtn && !calendarPopup.contains(e.target) && !calendarBtn.contains(e.target)) {
      calendarPopup.classList.add('hidden');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModalDialog();
      langDropdown?.classList.remove('open');
      languageBtn?.setAttribute('aria-expanded', 'false');
      calendarPopup?.classList.add('hidden');
    }
  });

  document.getElementById('resetAllBtn')?.addEventListener('click', resetAll);

  document.getElementById('breadcrumbWeeklyBtn')?.addEventListener('click', () => {
    activeState.customizerDishId = null;
    renderApp();
  });

  document.getElementById('weeklyPortionsInput')?.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    activeState.weeklyPortions = Number.isFinite(val) && val > 0 ? val : 1;
    renderApp();
  });

  document.getElementById('weekSelector')?.addEventListener('change', (e) => {
    activeState.weekStartIso = getMondayIso(e.target.value);
    renderApp();
  });

  document.getElementById('calendarDateInput')?.addEventListener('change', (e) => {
    if (!e.target.value) return;
    activeState.weekStartIso = getMondayIso(e.target.value);
    renderApp();
  });

  document.getElementById('prevWeekBtn')?.addEventListener('click', () => {
    const dt = parseIsoDate(activeState.weekStartIso);
    dt.setUTCDate(dt.getUTCDate() - 7);
    activeState.weekStartIso = toIsoDate(dt);
    renderApp();
  });

  document.getElementById('nextWeekBtn')?.addEventListener('click', () => {
    const dt = parseIsoDate(activeState.weekStartIso);
    dt.setUTCDate(dt.getUTCDate() + 7);
    activeState.weekStartIso = toIsoDate(dt);
    renderApp();
  });

  document.getElementById('weeklyTableBody')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-vergleich]');
    if (!btn) return;
    const dishId = btn.dataset.openVergleich;
    const dish = MHH_DISHES.find((d) => d.id === dishId);
    if (!dish) return;

    const currentCfg = getActiveQuellenForDish(dish);
    activeState.customizerDishId = dish.id;
    activeState.draftQuellen = {
      proteinquelle: currentCfg.proteinquelle,
      kohlenhydratquelle: currentCfg.kohlenhydratquelle,
      gemuese: currentCfg.gemuese,
      obst: currentCfg.obst,
      portionFactor: currentCfg.portionFactor
    };
    renderApp();
    document.getElementById('dishCustomizerSection')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  document.getElementById('dishCustomizerSection')?.addEventListener('change', (e) => {
    const sel = e.target.closest('.draft-quelle-select');
    if (!sel) return;
    const grp = sel.dataset.quelleGroup;
    if (!grp) return;
    activeState.draftQuellen[grp] = sel.value;
    renderApp();
  });

  document.getElementById('dishCustomizerSection')?.addEventListener('click', (e) => {
    if (e.target.closest('#closeCustomizerBtn')) {
      activeState.customizerDishId = null;
      renderApp();
      return;
    }

    if (e.target.closest('#confirmReplaceDishBtn')) {
      const dishId = activeState.customizerDishId;
      if (!dishId) return;
      activeState.replacedDishes[dishId] = { ...activeState.draftQuellen };
      activeState.customizerDishId = null;
      renderApp();
    }
  });

  document.getElementById('exportPdfBtn')?.addEventListener('click', () => {
    window.print();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  renderApp();
});