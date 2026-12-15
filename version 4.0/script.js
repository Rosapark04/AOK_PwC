const $ = id => document.getElementById(id);

// DGE-Mittagessen (40 % von 2.029 kcal = 812 kcal)
const DGE_LUNCH_KCAL = {
  total: 812,     // 100 %
  carb: 243,      // 30 %
  protein: 219, // 27 %
  veg: 211,     // 26 %
  fruit: 138    // 17 %
};

// Lebensmittel-Datenbank: Kalorien [kcal/100g], CO2 [kg/kg], Kosten [€/kg]
const RAW_MATERIALS = {
  // Protein (Ziel: 179 kcal)
  rind:         { nameDe: 'Rind',                     nameEn: 'Beef',            cat: 'protein', kcal100g: 156, co2PerKg: 13.6, costPerKg: 10.00 },
  schwein:      { nameDe: 'Schwein',                  nameEn: 'Pork',            cat: 'protein', kcal100g: 279, co2PerKg: 4.6,  costPerKg: 4.50 },
  huhn:         { nameDe: 'Huhn',                     nameEn: 'Chicken',         cat: 'protein', kcal100g: 166, co2PerKg: 5.5,  costPerKg: 5.50 },
  eier:         { nameDe: 'Eier',                     nameEn: 'Eggs',            cat: 'protein', kcal100g: 137, co2PerKg: 3.0,  costPerKg: 2.61 },
  tofu:         { nameDe: 'Tofu',                     nameEn: 'Tofu',            cat: 'protein', kcal100g: 127, co2PerKg: 1.0,  costPerKg: 3.50 },
  bratling:     { nameDe: 'Bratling auf Erbsenbasis', nameEn: 'Pea-based Patty', cat: 'protein', kcal100g: 211, co2PerKg: 1.8,  costPerKg: 6.50 },
  seitan:       { nameDe: 'Seitan',                   nameEn: 'Seitan',          cat: 'protein', kcal100g: 183, co2PerKg: 2.5,  costPerKg: 5.00 },
  tempeh:       { nameDe: 'Tempeh',                   nameEn: 'Tempeh',          cat: 'protein', kcal100g: 167, co2PerKg: 0.7,  costPerKg: 7.00 },

  // Kohlenhydrat (Ziel: 166 kcal)
  gnocchi:      { nameDe: 'Gnocchi',                  nameEn: 'Gnocchi',         cat: 'carb',    kcal100g: 163, co2PerKg: 0.6,  costPerKg: 1.50 },
  dinkel:       { nameDe: 'Dinkel Reisersatz',        nameEn: 'Spelt Rice',      cat: 'carb',    kcal100g: 336, co2PerKg: 0.7,  costPerKg: 2.80 },
  bulgur:       { nameDe: 'Bulgur',                   nameEn: 'Bulgur',          cat: 'carb',    kcal100g: 351, co2PerKg: 0.6,  costPerKg: 1.80 },
  nudeln:       { nameDe: 'Nudeln',                   nameEn: 'Pasta',           cat: 'carb',    kcal100g: 353, co2PerKg: 0.7,  costPerKg: 1.30 },
  mischbrot:    { nameDe: 'Mischbrot',                nameEn: 'Mixed Bread',     cat: 'carb',    kcal100g: 242, co2PerKg: 0.6,  costPerKg: 2.50 },
  haferflocken: { nameDe: 'Haferflocken',             nameEn: 'Oats',            cat: 'carb',    kcal100g: 370, co2PerKg: 0.6,  costPerKg: 1.20 },
  pommes:       { nameDe: 'Pommes',                   nameEn: 'French Fries',    cat: 'carb',    kcal100g: 312, co2PerKg: 0.7,  costPerKg: 1.50 },
  reis:         { nameDe: 'Reis',                     nameEn: 'Rice',            cat: 'carb',    kcal100g: 352, co2PerKg: 3.1,  costPerKg: 1.70 },

  // Gemüse (Ziel: 20 kcal)
  karotte:      { nameDe: 'Karotte',                  nameEn: 'Carrot',          cat: 'veg',     kcal100g: 39,  co2PerKg: 0.1,  costPerKg: 0.89 },
  weisskohl:    { nameDe: 'Weißkohl',                 nameEn: 'White Cabbage',   cat: 'veg',     kcal100g: 30,  co2PerKg: 0.1,  costPerKg: 0.69 },
  blumenkohl:   { nameDe: 'Blumenkohl',               nameEn: 'Cauliflower',     cat: 'veg',     kcal100g: 28,  co2PerKg: 0.2,  costPerKg: 1.91 },
  hokkaido:     { nameDe: 'Hokkaido-Kürbis',          nameEn: 'Hokkaido Pumpkin',cat: 'veg',     kcal100g: 29,  co2PerKg: 0.2,  costPerKg: 1.29 },
  rote_bete:    { nameDe: 'Rote Bete',                nameEn: 'Beetroot',        cat: 'veg',     kcal100g: 46,  co2PerKg: 0.2,  costPerKg: 1.70 },
  aubergine:    { nameDe: 'Aubergine',                nameEn: 'Eggplant',        cat: 'veg',     kcal100g: 20,  co2PerKg: 0.2,  costPerKg: 2.15 },
  rotkohl:      { nameDe: 'Rotkohl',                  nameEn: 'Red Cabbage',     cat: 'veg',     kcal100g: 27,  co2PerKg: 0.2,  costPerKg: 0.88 },
  zucchini:     { nameDe: 'Zucchini',                 nameEn: 'Zucchini',        cat: 'veg',     kcal100g: 23,  co2PerKg: 0.2,  costPerKg: 1.80 },

  // Obst (Ziel: 31 kcal)
  apfel:        { nameDe: 'Apfel',                    nameEn: 'Apple',           cat: 'fruit',   kcal100g: 64,  co2PerKg: 0.3,  costPerKg: 1.25 },
  pfirsich:     { nameDe: 'Pfirsich',                 nameEn: 'Peach',           cat: 'fruit',   kcal100g: 44,  co2PerKg: 0.2,  costPerKg: 2.23 },
  erdbeeren:    { nameDe: 'Erdbeeren',                nameEn: 'Strawberries',    cat: 'fruit',   kcal100g: 36,  co2PerKg: 0.3,  costPerKg: 1.09 },
  orange:       { nameDe: 'Orange',                   nameEn: 'Orange',          cat: 'fruit',   kcal100g: 47,  co2PerKg: 0.3,  costPerKg: 1.63 },
  birne:        { nameDe: 'Birne',                    nameEn: 'Pear',            cat: 'fruit',   kcal100g: 57,  co2PerKg: 0.3,  costPerKg: 1.26 },
  trauben:      { nameDe: 'Trauben',                  nameEn: 'Grapes',          cat: 'fruit',   kcal100g: 72,  co2PerKg: 0.4,  costPerKg: 2.78 },
  banane:       { nameDe: 'Banane',                   nameEn: 'Banana',          cat: 'fruit',   kcal100g: 92,  co2PerKg: 0.6,  costPerKg: 1.16 },
  ananas:       { nameDe: 'Ananas',                   nameEn: 'Pineapple',       cat: 'fruit',   kcal100g: 58,  co2PerKg: 0.6,  costPerKg: 1.80 }
};

// MHH 7-Day Baseline Menu
const MHH_BASE_WEEK = [
  { dayDe: 'Montag',     dayEn: 'Monday',    date: '07.12.2026', protein: 'rind',    carb: 'gnocchi', veg: 'karotte',    fruit: 'apfel' },
  { dayDe: 'Dienstag',   dayEn: 'Tuesday',   date: '08.12.2026', protein: 'schwein', carb: 'nudeln',  veg: 'blumenkohl', fruit: 'apfel' },
  { dayDe: 'Mittwoch',   dayEn: 'Wednesday', date: '09.12.2026', protein: 'schwein', carb: 'gnocchi', veg: 'hokkaido',   fruit: 'banane' },
  { dayDe: 'Donnerstag', dayEn: 'Thursday',  date: '10.12.2026', protein: 'eier',    carb: 'reis',    veg: 'aubergine',  fruit: 'apfel' },
  { dayDe: 'Freitag',    dayEn: 'Friday',    date: '11.12.2026', protein: 'huhn',    carb: 'gnocchi', veg: 'weisskohl',  fruit: 'pfirsich' },
  { dayDe: 'Samstag',    dayEn: 'Saturday',  date: '12.12.2026', protein: 'huhn',    carb: 'bulgur',  veg: 'weisskohl',  fruit: 'pfirsich' },
  { dayDe: 'Sonntag',    dayEn: 'Sunday',    date: '13.12.2026', protein: 'huhn',    carb: 'gnocchi', veg: 'karotte',    fruit: 'apfel' }
];

// DGE-Formel: Gewicht [g] = (Ziel-kcal / Kalorien [kcal/100g]) * 100
function calculateDgeDish(selection) {
  const pItem = RAW_MATERIALS[selection.protein];
  const cItem = RAW_MATERIALS[selection.carb];
  const vItem = RAW_MATERIALS[selection.veg];
  const fItem = RAW_MATERIALS[selection.fruit];

  const proteinGrams = (DGE_LUNCH_KCAL.protein / pItem.kcal100g) * 100;
  const carbGrams    = (DGE_LUNCH_KCAL.carb    / cItem.kcal100g) * 100;
  const vegGrams     = (DGE_LUNCH_KCAL.veg     / vItem.kcal100g) * 100;
  const fruitGrams   = (DGE_LUNCH_KCAL.fruit   / fItem.kcal100g) * 100;

  const components = [
    { item: pItem, grams: proteinGrams },
    { item: cItem, grams: carbGrams },
    { item: vItem, grams: vegGrams },
    { item: fItem, grams: fruitGrams }
  ];

  let kcal = 0;
  let co2 = 0;
  let price = 0;

  for (const c of components) {
    kcal  += (c.grams / 100) * c.item.kcal100g;
    co2   += (c.grams / 1000) * c.item.co2PerKg;
    price += (c.grams / 1000) * c.item.costPerKg;
  }

  return {
    selection: { ...selection },
    grams: {
      protein: proteinGrams,
      carb: carbGrams,
      veg: vegGrams,
      fruit: fruitGrams
    },
    kcal,
    co2,
    price
  };
}

let lang = 'de';
let currentWeek = MHH_BASE_WEEK.map(d => ({
  ...d,
  current: { protein: d.protein, carb: d.carb, veg: d.veg, fruit: d.fruit }
}));
let activeEditIndex = null;
let draftSelection = null;

const flagSVGs = {
  de: `<svg viewBox="0 0 5 3" width="20" height="14"><rect width="5" height="3" y="0" fill="#000"/><rect width="5" height="2" y="1" fill="#D00"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>`,
  en: `<svg viewBox="0 0 60 30" width="20" height="14"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`
};

const I18N = {
  de: {
    weekLabel: 'Kalenderwoche',
    pageTitle: 'Wochenansicht – Speiseplan & Nachhaltigkeit',
    portionsLabel: 'Portionen:',
    overviewHeading: 'Wochenanalyse (Montag – Sonntag)',
    tableHeading: 'Wochenansicht',
    colDay: 'Tag',
    colMenu: 'MHH Menü',
    colPrice: 'Preis',
    colNutrition: 'Kalorien',
    colCo2: 'CO₂',
    colAction: 'Auswahl',
    vergleichBtn: 'Vergleich',
    pdfExport: 'PDF Export',
    kzMetric: 'Kennzahl',
    kzUnver: 'Unverändert (MHH)',
    kzGea: 'Geändert (Neu)',
    kzDiff: 'Difference',
    cancelBtn: 'Abbrechen',
    applyBtn: 'Rezept ersetzen',
    profileTitle: 'Benutzerprofil (MHH Beratung)',
    qProtein: 'Proteinquelle',
    qCarb: 'Kohlenhydratquelle',
    qVeg: 'Gemüse',
    qFruit: 'Obst',
    portionG: 'Gewicht [g]',
    sumPrice: 'Wochenkosten (Preis)',
    sumCo2: 'Wochen-CO₂',
    gramInfoTitle: 'DGE-Portionsgewichte',
    replacedToast: 'Rezept im Wochenplan aktualisiert.'
  },
  en: {
    weekLabel: 'Calendar Week',
    pageTitle: 'Weekly Overview – Menu & Sustainability',
    portionsLabel: 'Portions:',
    overviewHeading: 'Weekly Analysis (Monday – Sunday)',
    tableHeading: 'Wochenansicht',
    colDay: 'Tag',
    colMenu: 'MHH Menü',
    colPrice: 'Preis',
    colNutrition: 'Kalorien',
    colCo2: 'CO₂',
    colAction: 'Auswahl',
    vergleichBtn: 'Vergleich',
    pdfExport: 'PDF Export',
    kzMetric: 'Kennzahl',
    kzUnver: 'Unverändert (MHH)',
    kzGea: 'Geändert (Neu)',
    kzDiff: 'Difference',
    cancelBtn: 'Abbrechen',
    applyBtn: 'Rezept ersetzen',
    profileTitle: 'Benutzerprofil (MHH Beratung)',
    qProtein: 'Proteinquelle',
    qCarb: 'Kohlenhydratquelle',
    qVeg: 'Gemüse',
    qFruit: 'Obst',
    portionG: 'Gewicht [g]',
    sumPrice: 'Wochenkosten (Preis)',
    sumCo2: 'Wochen-CO₂',
    gramInfoTitle: 'DGE-Portionsgewichte',
    replacedToast: 'Rezept im Wochenplan aktualisiert.'
  }
};

function tr(key) {
  return I18N[lang][key] || key;
}

function itemName(key) {
  const it = RAW_MATERIALS[key];
  return it ? (lang === 'de' ? it.nameDe : it.nameEn) : key;
}

function fmtNum(val, dec = 2) {
  return Number(val).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec
  });
}

function fmtMoney(val) {
  return `${fmtNum(val, 2)} €`;
}

// Percentage badge: lower = green, higher = red
function renderDeltaBadge(baseVal, newVal) {
  if (!baseVal || Math.abs(newVal - baseVal) < 0.0001) {
    return `<span class="delta-pill delta-neutral">0,0 %</span>`;
  }
  const pct = ((newVal - baseVal) / baseVal) * 100;
  const sign = pct > 0 ? '+' : '';
  const cls = pct < 0 ? 'delta-good' : 'delta-bad';
  return `<span class="delta-pill ${cls}">${sign}${fmtNum(pct, 1)} %</span>`;
}

function getPortions() {
  return Math.max(1, parseInt($('portionsInput').value, 10) || 1);
}

function buildDishNamesOnly(sel) {
  return `${itemName(sel.protein)} · ${itemName(sel.carb)} · ${itemName(sel.veg)} · ${itemName(sel.fruit)}`;
}

function getSelectedWeekLabel() {
  const val = $('weekInput')?.value || '2026-W50';
  const match = val.match(/W(\d+)/i);
  return match ? `KW ${match[1]}` : 'KW 50';
}

function updateWochenansichtTitle() {
  const heading = $('wochenansichtHeading');
  if (heading) {
    heading.textContent = `${tr('tableHeading')} (${getSelectedWeekLabel()})`;
  }
}

function renderWeekTable() {
  updateWochenansichtTitle();
  const portions = getPortions();
  const tbody = $('weekTableBody');

  let baseWeekPrice = 0, currWeekPrice = 0;
  let baseWeekCo2 = 0, currWeekCo2 = 0;

  tbody.innerHTML = currentWeek.map((dayObj, idx) => {
    const baseCalc = calculateDgeDish({
      protein: dayObj.protein,
      carb: dayObj.carb,
      veg: dayObj.veg,
      fruit: dayObj.fruit
    });
    const currCalc = calculateDgeDish(dayObj.current);

    baseWeekPrice += baseCalc.price * portions;
    currWeekPrice += currCalc.price * portions;
    baseWeekCo2   += baseCalc.co2 * portions;
    currWeekCo2   += currCalc.co2 * portions;

    const isModified =
      dayObj.current.protein !== dayObj.protein ||
      dayObj.current.carb !== dayObj.carb ||
      dayObj.current.veg !== dayObj.veg ||
      dayObj.current.fruit !== dayObj.fruit;

    const dayName = lang === 'de' ? dayObj.dayDe : dayObj.dayEn;
    const oldTitle = buildDishNamesOnly(baseCalc.selection);
    const newTitle = buildDishNamesOnly(currCalc.selection);

    const gramTooltipHtml = `
      <span class="gram-info-wrap">
        <button type="button" class="gram-info-btn" aria-label="${tr('gramInfoTitle')}">!</button>
        <span class="gram-tooltip">
          <strong style="display:block;margin-bottom:4px;color:#86efac;">${tr('gramInfoTitle')}</strong>
          • ${itemName(currCalc.selection.protein)}: <strong>${fmtNum(currCalc.grams.protein, 1)} g</strong><br>
          • ${itemName(currCalc.selection.carb)}: <strong>${fmtNum(currCalc.grams.carb, 1)} g</strong><br>
          • ${itemName(currCalc.selection.veg)}: <strong>${fmtNum(currCalc.grams.veg, 1)} g</strong><br>
          • ${itemName(currCalc.selection.fruit)}: <strong>${fmtNum(currCalc.grams.fruit, 1)} g</strong>
        </span>
      </span>
    `;

    return `
      <tr>
        <td class="day-cell">
          <strong>${dayName}</strong>
          <span>${dayObj.date}</span>
        </td>
        <td>
          ${isModified ? `<span class="dish-old-strike">${oldTitle}</span>` : ''}
          <div class="dish-title-main">
            <span>${newTitle}</span>
            ${gramTooltipHtml}
          </div>
        </td>
        <td class="metric-cell">
          ${fmtMoney(currCalc.price)} <span style="font-weight:500;color:var(--muted);font-size:12px;">pro Portion</span>
          ${isModified ? renderDeltaBadge(baseCalc.price, currCalc.price) : ''}
          <span class="metric-sub">Gesamt (${portions} Port.): ${fmtMoney(currCalc.price * portions)}</span>
        </td>
        <td class="metric-cell">
          ${fmtNum(currCalc.kcal, 0)} kcal <span style="font-weight:500;color:var(--muted);font-size:12px;">pro Portion</span>
        </td>
        <td class="metric-cell">
          ${fmtNum(currCalc.co2, 2)} kg <span style="font-weight:500;color:var(--muted);font-size:12px;">pro Portion</span>
          ${isModified ? renderDeltaBadge(baseCalc.co2, currCalc.co2) : ''}
          <span class="metric-sub">Gesamt (${portions} Port.): ${fmtNum(currCalc.co2 * portions, 2)} kg</span>
        </td>
        <td style="text-align:right;">
          <button type="button" class="btn-vergleich" data-day-idx="${idx}">${tr('vergleichBtn')}</button>
        </td>
      </tr>
    `;
  }).join('');

  document.querySelectorAll('.btn-vergleich').forEach(btn => {
    btn.onclick = () => openVergleichModal(Number(btn.dataset.dayIdx));
  });

  $('weekSummaryGrid').innerHTML = `
    <div class="sum-card">
      <span>${tr('sumPrice')} (${portions} Portionen · Ø ${fmtMoney(currWeekPrice / 7 / portions)} / Portion)</span>
      <strong>${fmtMoney(currWeekPrice)} ${renderDeltaBadge(baseWeekPrice, currWeekPrice)}</strong>
      <div style="font-size:12px;color:var(--muted);margin-top:4px;">Unverändert (MHH): ${fmtMoney(baseWeekPrice)}</div>
    </div>
    <div class="sum-card">
      <span>${tr('sumCo2')} (${portions} Portionen · Ø ${fmtNum(currWeekCo2 / 7 / portions, 2)} kg / Portion)</span>
      <strong>${fmtNum(currWeekCo2, 2)} kg ${renderDeltaBadge(baseWeekCo2, currWeekCo2)}</strong>
      <div style="font-size:12px;color:var(--muted);margin-top:4px;">Unverändert (MHH): ${fmtNum(baseWeekCo2, 2)} kg</div>
    </div>
  `;
}

function openVergleichModal(dayIdx) {
  activeEditIndex = dayIdx;
  const dayObj = currentWeek[dayIdx];
  draftSelection = { ...dayObj.current };

  $('modalDayLabel').textContent = `${lang === 'de' ? dayObj.dayDe : dayObj.dayEn} · ${dayObj.date}`;
  $('modalTitle').textContent = tr('vergleichBtn');

  renderModalContent();
  $('vergleichModal').classList.remove('hidden');
}

function renderModalContent() {
  const dayObj = currentWeek[activeEditIndex];
  const baseCalc = calculateDgeDish({
    protein: dayObj.protein,
    carb: dayObj.carb,
    veg: dayObj.veg,
    fruit: dayObj.fruit
  });
  const draftCalc = calculateDgeDish(draftSelection);
  const portions = getPortions();

  const unverDishName = buildDishNamesOnly(baseCalc.selection);
  const geaDishName = buildDishNamesOnly(draftCalc.selection);

  const categories = [
    { key: 'protein', label: tr('qProtein') },
    { key: 'carb',    label: tr('qCarb') },
    { key: 'veg',     label: tr('qVeg') },
    { key: 'fruit',   label: tr('qFruit') }
  ];

  $('quelleSelectorGrid').innerHTML = categories.map(cat => {
    const options = Object.entries(RAW_MATERIALS)
      .filter(([, val]) => val.cat === cat.key)
      .map(([k]) => `<option value="${k}" ${draftSelection[cat.key] === k ? 'selected' : ''}>${itemName(k)}</option>`)
      .join('');

    return `
      <div class="quelle-row">
        <div class="quelle-label">${cat.label}</div>
        <select class="quelle-select" data-cat="${cat.key}">${options}</select>
        <div class="portion-gram-box">
          <small>${tr('portionG')}</small>
          <strong>${fmtNum(draftCalc.grams[cat.key], 1)} g</strong>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.quelle-select').forEach(sel => {
    sel.onchange = e => {
      draftSelection[e.target.dataset.cat] = e.target.value;
      renderModalContent();
    };
  });

  $('kennzahlTableHead').innerHTML = `
    <tr>
      <th style="width:110px;">${tr('kzMetric')}</th>
      <th>
        <div>${unverDishName}</div>
        <div style="font-weight:500;font-size:11px;color:var(--muted);">(${tr('kzUnver')})</div>
      </th>
      <th>
        <div>${geaDishName}</div>
        <div style="font-weight:500;font-size:11px;color:var(--deep);">(${tr('kzGea')})</div>
      </th>
      <th style="width:115px;">${tr('kzDiff')}</th>
    </tr>
  `;

  $('kennzahlTableBody').innerHTML = `
    <tr>
      <td><strong>Preis</strong></td>
      <td>
        <strong>${fmtMoney(baseCalc.price)}</strong> <span style="font-size:12px;color:var(--muted);">pro Portion</span>
        <div style="font-size:11.5px;color:var(--muted);">Gesamt (${portions} Port.): ${fmtMoney(baseCalc.price * portions)}</div>
      </td>
      <td>
        <strong>${fmtMoney(draftCalc.price)}</strong> <span style="font-size:12px;color:var(--muted);">pro Portion</span>
        <div style="font-size:11.5px;color:var(--muted);">Gesamt (${portions} Port.): ${fmtMoney(draftCalc.price * portions)}</div>
      </td>
      <td>${renderDeltaBadge(baseCalc.price, draftCalc.price)}</td>
    </tr>
    <tr>
      <td><strong>CO₂</strong></td>
      <td>
        <strong>${fmtNum(baseCalc.co2, 2)} kg</strong> <span style="font-size:12px;color:var(--muted);">pro Portion</span>
        <div style="font-size:11.5px;color:var(--muted);">Gesamt (${portions} Port.): ${fmtNum(baseCalc.co2 * portions, 2)} kg</div>
      </td>
      <td>
        <strong>${fmtNum(draftCalc.co2, 2)} kg</strong> <span style="font-size:12px;color:var(--muted);">pro Portion</span>
        <div style="font-size:11.5px;color:var(--muted);">Gesamt (${portions} Port.): ${fmtNum(draftCalc.co2 * portions, 2)} kg</div>
      </td>
      <td>${renderDeltaBadge(baseCalc.co2, draftCalc.co2)}</td>
    </tr>
  `;
}

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  $('langFlag').innerHTML = flagSVGs[lang];
  $('flagOptDe').innerHTML = flagSVGs.de;
  $('flagOptEn').innerHTML = flagSVGs.en;
  $('langText').textContent = lang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = tr(el.dataset.i18n);
  });
  renderWeekTable();
}

$('portionsInput').oninput = renderWeekTable;
$('weekInput').onchange = () => {
  updateWochenansichtTitle();
  $('calendarPopup').classList.add('hidden');
};

$('applyRecipeBtn').onclick = () => {
  if (activeEditIndex !== null && draftSelection) {
    currentWeek[activeEditIndex].current = { ...draftSelection };
    $('vergleichModal').classList.add('hidden');
    renderWeekTable();
    showToast(tr('replacedToast'));
  }
};

$('closeModalBtn').onclick = () => $('vergleichModal').classList.add('hidden');
$('cancelModalBtn').onclick = () => $('vergleichModal').classList.add('hidden');
$('vergleichModal').onclick = e => {
  if (e.target === $('vergleichModal')) $('vergleichModal').classList.add('hidden');
};

$('pdfExportBtn').onclick = () => window.print();

$('languageBtn').onclick = e => {
  e.stopPropagation();
  $('langDropdown').classList.toggle('open');
  $('calendarPopup').classList.add('hidden');
};

document.querySelectorAll('.lang-option').forEach(opt => {
  opt.onclick = () => {
    lang = opt.dataset.lang;
    $('langDropdown').classList.remove('open');
    applyLanguage();
  };
});

$('calendarBtn').onclick = e => {
  e.stopPropagation();
  $('calendarPopup').classList.toggle('hidden');
  $('langDropdown').classList.remove('open');
};

$('profileBtn').onclick = () => $('profileModal').classList.remove('hidden');
$('closeProfileBtn').onclick = () => $('profileModal').classList.add('hidden');
$('okProfileBtn').onclick = () => $('profileModal').classList.add('hidden');

document.addEventListener('click', e => {
  if (!$('langDropdown').contains(e.target)) $('langDropdown').classList.remove('open');
  if (!$('calendarPopup').contains(e.target) && !$('calendarBtn').contains(e.target)) {
    $('calendarPopup').classList.add('hidden');
  }
});

applyLanguage();
