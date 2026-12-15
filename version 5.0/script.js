const $ = id => document.getElementById(id);

// DGE-Mittagessen (40 % von 2.029 kcal = 812 kcal)
const DGE_LUNCH_KCAL = {
  total: 812,
  carb: 406,      // 50 %
  protein: 121.8, // 15 %
  veg: 162.4,     // 20 %
  fruit: 121.8    // 15 %
};

// Lebensmittel-Datenbank: Kalorien [kcal/100g], CO2 [kg/kg], Kosten [€/kg]
const RAW_MATERIALS = {
  // Protein (Ziel: 121,8 kcal)
  rind:         { nameDe: 'Rind',                     nameEn: 'Beef',               cat: 'protein', kcal100g: 156, co2PerKg: 13.6, costPerKg: 10.00 },
  schwein:      { nameDe: 'Schwein',                  nameEn: 'Pork',               cat: 'protein', kcal100g: 279, co2PerKg: 4.6,  costPerKg: 4.50 },
  huhn:         { nameDe: 'Huhn',                     nameEn: 'Chicken',            cat: 'protein', kcal100g: 166, co2PerKg: 5.5,  costPerKg: 5.50 },
  eier:         { nameDe: 'Eier',                     nameEn: 'Eggs',               cat: 'protein', kcal100g: 137, co2PerKg: 3.0,  costPerKg: 2.61 },
  tofu:         { nameDe: 'Tofu',                     nameEn: 'Tofu',               cat: 'protein', kcal100g: 127, co2PerKg: 1.0,  costPerKg: 3.50 },
  bratling:     { nameDe: 'Bratling auf Erbsenbasis', nameEn: 'Pea-based Patty',    cat: 'protein', kcal100g: 211, co2PerKg: 1.8,  costPerKg: 6.50 },
  seitan:       { nameDe: 'Seitan',                   nameEn: 'Seitan',             cat: 'protein', kcal100g: 183, co2PerKg: 2.5,  costPerKg: 5.00 },
  tempeh:       { nameDe: 'Tempeh',                   nameEn: 'Tempeh',             cat: 'protein', kcal100g: 167, co2PerKg: 0.7,  costPerKg: 7.00 },

  // Kohlenhydrat (Ziel: 406 kcal)
  gnocchi:      { nameDe: 'Gnocchi',                  nameEn: 'Gnocchi',            cat: 'carb',    kcal100g: 163, co2PerKg: 0.6,  costPerKg: 1.50 },
  dinkel:       { nameDe: 'Dinkel Reisersatz',        nameEn: 'Spelt Rice',         cat: 'carb',    kcal100g: 336, co2PerKg: 0.7,  costPerKg: 2.80 },
  bulgur:       { nameDe: 'Bulgur',                   nameEn: 'Bulgur',             cat: 'carb',    kcal100g: 351, co2PerKg: 0.6,  costPerKg: 1.80 },
  nudeln:       { nameDe: 'Nudeln',                   nameEn: 'Pasta',              cat: 'carb',    kcal100g: 353, co2PerKg: 0.7,  costPerKg: 1.30 },
  mischbrot:    { nameDe: 'Mischbrot',                nameEn: 'Mixed Bread',        cat: 'carb',    kcal100g: 242, co2PerKg: 0.6,  costPerKg: 2.50 },
  haferflocken: { nameDe: 'Haferflocken',             nameEn: 'Oats',               cat: 'carb',    kcal100g: 370, co2PerKg: 0.6,  costPerKg: 1.20 },
  pommes:       { nameDe: 'Pommes',                   nameEn: 'French Fries',       cat: 'carb',    kcal100g: 312, co2PerKg: 0.7,  costPerKg: 1.50 },
  reis:         { nameDe: 'Reis',                     nameEn: 'Rice',               cat: 'carb',    kcal100g: 352, co2PerKg: 3.1,  costPerKg: 1.70 },

  // Gemüse (Ziel: 162,4 kcal)
  karotte:      { nameDe: 'Karotte',                  nameEn: 'Carrot',             cat: 'veg',     kcal100g: 39,  co2PerKg: 0.1,  costPerKg: 0.89 },
  weisskohl:    { nameDe: 'Weißkohl',                 nameEn: 'White Cabbage',      cat: 'veg',     kcal100g: 30,  co2PerKg: 0.1,  costPerKg: 0.69 },
  blumenkohl:   { nameDe: 'Blumenkohl',               nameEn: 'Cauliflower',        cat: 'veg',     kcal100g: 28,  co2PerKg: 0.2,  costPerKg: 1.91 },
  hokkaido:     { nameDe: 'Hokkaido-Kürbis',          nameEn: 'Hokkaido Pumpkin',   cat: 'veg',     kcal100g: 29,  co2PerKg: 0.2,  costPerKg: 1.29 },
  rote_bete:    { nameDe: 'Rote Bete',                nameEn: 'Beetroot',           cat: 'veg',     kcal100g: 46,  co2PerKg: 0.2,  costPerKg: 1.70 },
  aubergine:    { nameDe: 'Aubergine',                nameEn: 'Eggplant',           cat: 'veg',     kcal100g: 20,  co2PerKg: 0.2,  costPerKg: 2.15 },
  rotkohl:      { nameDe: 'Rotkohl',                  nameEn: 'Red Cabbage',        cat: 'veg',     kcal100g: 27,  co2PerKg: 0.2,  costPerKg: 0.88 },
  zucchini:     { nameDe: 'Zucchini',                 nameEn: 'Zucchini',           cat: 'veg',     kcal100g: 23,  co2PerKg: 0.2,  costPerKg: 1.80 },

  // Obst (Ziel: 121,8 kcal)
  apfel:        { nameDe: 'Apfel',                    nameEn: 'Apple',              cat: 'fruit',   kcal100g: 64,  co2PerKg: 0.3,  costPerKg: 1.25 },
  pfirsich:     { nameDe: 'Pfirsich',                 nameEn: 'Peach',              cat: 'fruit',   kcal100g: 44,  co2PerKg: 0.2,  costPerKg: 2.23 },
  erdbeeren:    { nameDe: 'Erdbeeren',                nameEn: 'Strawberries',       cat: 'fruit',   kcal100g: 36,  co2PerKg: 0.3,  costPerKg: 1.09 },
  orange:       { nameDe: 'Orange',                   nameEn: 'Orange',             cat: 'fruit',   kcal100g: 47,  co2PerKg: 0.3,  costPerKg: 1.63 },
  birne:        { nameDe: 'Birne',                    nameEn: 'Pear',               cat: 'fruit',   kcal100g: 57,  co2PerKg: 0.3,  costPerKg: 1.26 },
  trauben:      { nameDe: 'Trauben',                  nameEn: 'Grapes',             cat: 'fruit',   kcal100g: 72,  co2PerKg: 0.4,  costPerKg: 2.78 },
  banane:       { nameDe: 'Banane',                   nameEn: 'Banana',             cat: 'fruit',   kcal100g: 92,  co2PerKg: 0.6,  costPerKg: 1.16 },
  ananas:       { nameDe: 'Ananas',                   nameEn: 'Pineapple',          cat: 'fruit',   kcal100g: 58,  co2PerKg: 0.6,  costPerKg: 1.80 }
};

// 32种原材料的独立 Sticker 贴纸库
function getIngredientStickerSvg(key) {
  const stickers = {
    // Protein
    rind: `<svg viewBox="0 0 64 64"><path d="M12 28c0-10 12-16 26-14 11 2 16 9 14 18-2 10-12 16-25 16-10 0-15-8-15-20z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2.5"/><path d="M18 26c6-5 18-6 26-2" stroke="#fecaca" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="24" cy="34" r="3" fill="#fee2e2"/></svg>`,
    schwein: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="34" rx="22" ry="15" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/><circle cx="44" cy="33" r="4" fill="#fce7f3" stroke="#be185d" stroke-width="2"/><path d="M18 30c6-4 14-4 20 0" stroke="#fbcfe8" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`,
    huhn: `<svg viewBox="0 0 64 64"><path d="M16 36c0-10 10-18 20-16 7 1 11 7 10 13-1 7-7 12-16 13-8 1-14-3-14-10z" fill="#d97706" stroke="#92400e" stroke-width="2.5"/><path d="M44 25l8-6a3 3 0 1 1 3 4l-8 6" fill="#fef3c7" stroke="#92400e" stroke-width="2"/></svg>`,
    eier: `<svg viewBox="0 0 64 64"><path d="M12 34c2-11 14-16 25-14 11 2 17 10 14 19-3 9-15 13-25 11-10-2-16-8-14-16z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="33" cy="33" r="8" fill="#f59e0b" stroke="#d97706" stroke-width="1.5"/></svg>`,
    tofu: `<svg viewBox="0 0 64 64"><rect x="14" y="22" width="24" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><rect x="26" y="16" width="24" height="22" rx="4" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/><path d="M32 22l4-3M40 25l3-2" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/></svg>`,
    bratling: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="34" rx="22" ry="13" fill="#65a30d" stroke="#365314" stroke-width="2.5"/><circle cx="24" cy="32" r="2.2" fill="#dcfce7"/><circle cx="33" cy="36" r="2.5" fill="#dcfce7"/><circle cx="41" cy="31" r="2" fill="#dcfce7"/></svg>`,
    seitan: `<svg viewBox="0 0 64 64"><rect x="13" y="22" width="38" height="20" rx="8" fill="#9a3412" stroke="#431407" stroke-width="2.5"/><path d="M21 24v16M32 24v16M43 24v16" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/></svg>`,
    tempeh: `<svg viewBox="0 0 64 64"><polygon points="14,38 26,20 50,24 38,44" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/><circle cx="28" cy="29" r="2" fill="#92400e"/><circle cx="36" cy="33" r="2" fill="#92400e"/><circle cx="24" cy="36" r="2" fill="#92400e"/></svg>`,

    // Kohlenhydrat
    gnocchi: `<svg viewBox="0 0 64 64"><ellipse cx="24" cy="28" rx="11" ry="7" transform="rotate(-15 24 28)" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><ellipse cx="41" cy="35" rx="11" ry="7" transform="rotate(15 41 35)" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/><ellipse cx="26" cy="42" rx="10" ry="6.5" fill="#fde047" stroke="#ca8a04" stroke-width="2"/></svg>`,
    dinkel: `<svg viewBox="0 0 64 64"><path d="M14 36c4 10 32 10 36 0H14z" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><ellipse cx="32" cy="35" rx="16" ry="7" fill="#d97706"/><circle cx="27" cy="33" r="1.5" fill="#fef3c7"/><circle cx="35" cy="34" r="1.5" fill="#fef3c7"/></svg>`,
    bulgur: `<svg viewBox="0 0 64 64"><path d="M14 36c4 10 32 10 36 0H14z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><ellipse cx="32" cy="34" rx="16" ry="8" fill="#f59e0b"/><circle cx="28" cy="32" r="2" fill="#16a34a"/><circle cx="37" cy="33" r="2" fill="#dc2626"/></svg>`,
    nudeln: `<svg viewBox="0 0 64 64"><path d="M16 38c4-14 28-14 32 0" fill="none" stroke="#eab308" stroke-width="4" stroke-linecap="round"/><path d="M18 32c6-12 22-12 28 0" fill="none" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/><path d="M14 40h36l-4 8H18l-4-8z" fill="#94a3b8"/></svg>`,
    mischbrot: `<svg viewBox="0 0 64 64"><path d="M16 28c0-8 32-8 32 0v18H16V28z" fill="#d97706" stroke="#78350f" stroke-width="2.5"/><path d="M20 30h24v13H20z" fill="#fde68a"/></svg>`,
    haferflocken: `<svg viewBox="0 0 64 64"><path d="M14 34c3 12 33 12 36 0H14z" fill="#0d9488"/><ellipse cx="32" cy="33" rx="16" ry="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/></svg>`,
    pommes: `<svg viewBox="0 0 64 64"><rect x="20" y="14" width="5" height="24" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/><rect x="29" y="12" width="5" height="26" rx="2" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/><rect x="38" y="15" width="5" height="23" rx="2" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/><path d="M17 32h30l-4 18H21l-4-18z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/></svg>`,
    reis: `<svg viewBox="0 0 64 64"><path d="M14 36c4 11 32 11 36 0H14z" fill="#0f766e"/><path d="M16 36c3-11 29-11 32 0H16z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/></svg>`,

    // Gemüse
    karotte: `<svg viewBox="0 0 64 64"><path d="M20 46L44 20c3 3 3 8 0 11L24 49c-2 1-5-1-4-3z" fill="#f97316" stroke="#c2410c" stroke-width="2"/><path d="M44 20l6-6M44 20l8-1M44 20l1-8" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    weisskohl: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="17" fill="#bef264" stroke="#4d7c0f" stroke-width="2.5"/><path d="M22 28c6 4 14 4 20 0M24 38c6-3 10-3 16 0" stroke="#65a30d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    blumenkohl: `<svg viewBox="0 0 64 64"><circle cx="25" cy="30" r="9" fill="#fefce8" stroke="#a16207" stroke-width="2"/><circle cx="39" cy="30" r="9" fill="#fefce8" stroke="#a16207" stroke-width="2"/><circle cx="32" cy="24" r="10" fill="#ffffff" stroke="#a16207" stroke-width="2"/><path d="M18 37c6 8 22 8 28 0" fill="#4ade80" stroke="#15803d" stroke-width="2"/></svg>`,
    hokkaido: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="35" rx="19" ry="15" fill="#ea580c" stroke="#9a3412" stroke-width="2.5"/><ellipse cx="32" cy="35" rx="9" ry="15" fill="none" stroke="#9a3412" stroke-width="2"/><path d="M32 20v-6l4-2" stroke="#15803d" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
    rote_bete: `<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="15" fill="#9f1239" stroke="#4c0519" stroke-width="2.5"/><path d="M32 21l-5-8M32 21l5-8" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    aubergine: `<svg viewBox="0 0 64 64"><path d="M38 18c6 6 8 22-2 30-8 6-18 2-18-6 0-9 12-18 20-24z" fill="#6b21a8" stroke="#3b0764" stroke-width="2.5"/><path d="M36 18l5-5 4 4-5 5z" fill="#16a34a"/></svg>`,
    rotkohl: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="17" fill="#a21caf" stroke="#581c87" stroke-width="2.5"/><path d="M22 29c6 4 14 4 20 0M23 39c6-3 12-3 18 0" stroke="#f5d0fe" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    zucchini: `<svg viewBox="0 0 64 64"><rect x="16" y="28" width="34" height="12" rx="6" transform="rotate(-28 32 34)" fill="#15803d" stroke="#14532d" stroke-width="2.5"/><circle cx="46" cy="24" r="3" fill="#bef264"/></svg>`,

    // Obst
    apfel: `<svg viewBox="0 0 64 64"><path d="M32 22c-8-4-17 2-16 13 1 10 8 15 16 13 8 2 15-3 16-13 1-11-8-17-16-13z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/><path d="M32 21v-7" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="37" cy="15" rx="5" ry="2.5" fill="#22c55e"/></svg>`,
    pfirsich: `<svg viewBox="0 0 64 64"><circle cx="32" cy="35" r="16" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><path d="M32 19c-4 6-4 24 0 32" stroke="#ea580c" stroke-width="2" fill="none"/><ellipse cx="37" cy="17" rx="5" ry="2.5" fill="#16a34a"/></svg>`,
    erdbeeren: `<svg viewBox="0 0 64 64"><path d="M20 26c0-6 24-6 24 0 0 11-12 22-12 22S20 37 20 26z" fill="#e11d48" stroke="#881337" stroke-width="2.5"/><path d="M22 24l10 4 10-4-10-4z" fill="#16a34a"/><circle cx="28" cy="32" r="1.3" fill="#fef08a"/><circle cx="36" cy="32" r="1.3" fill="#fef08a"/><circle cx="32" cy="39" r="1.3" fill="#fef08a"/></svg>`,
    orange: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="16" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/><circle cx="27" cy="30" r="1.2" fill="#fed7aa"/><circle cx="36" cy="37" r="1.2" fill="#fed7aa"/><ellipse cx="35" cy="16" rx="5" ry="2.5" fill="#16a34a"/></svg>`,
    birne: `<svg viewBox="0 0 64 64"><path d="M32 17c-5 0-7 6-8 11-2 5-6 8-5 14 1 6 7 9 13 9s12-3 13-9c1-6-3-9-5-14-1-5-3-11-8-11z" fill="#a3e635" stroke="#4d7c0f" stroke-width="2.5"/><path d="M32 17v-5" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    trauben: `<svg viewBox="0 0 64 64"><circle cx="25" cy="26" r="6" fill="#7e22ce"/><circle cx="39" cy="26" r="6" fill="#7e22ce"/><circle cx="32" cy="34" r="6" fill="#9333ea"/><circle cx="24" cy="38" r="6" fill="#7e22ce"/><circle cx="40" cy="38" r="6" fill="#7e22ce"/><circle cx="32" cy="46" r="6" fill="#6b21a8"/><path d="M32 20v-7" stroke="#15803d" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    banane: `<svg viewBox="0 0 64 64"><path d="M18 42c10 6 26-2 30-20 3 12-5 28-20 29-7 0-12-4-10-9z" fill="#facc15" stroke="#a16207" stroke-width="2.5"/></svg>`,
    ananas: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="38" rx="13" ry="15" fill="#eab308" stroke="#a16207" stroke-width="2.5"/><path d="M24 32l16 12M40 32L24 44" stroke="#a16207" stroke-width="1.5"/><path d="M32 23l-7-10 7 4 7-4-7 10z" fill="#16a34a"/></svg>`
  };
  return stickers[key] || `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="18" fill="#86efac"/></svg>`;
}

// MHH 7-Day Baseline Menu
const MHH_BASE_WEEK = [
  { dayDe: 'Montag',     dayEn: 'Monday',    date: '07.12.2026', protein: 'rind',    carb: 'gnocchi',    veg: 'karotte',    fruit: 'apfel' },
  { dayDe: 'Dienstag',   dayEn: 'Tuesday',   date: '08.12.2026', protein: 'schwein', carb: 'nudeln',     veg: 'blumenkohl', fruit: 'apfel' },
  { dayDe: 'Mittwoch',   dayEn: 'Wednesday', date: '09.12.2026', protein: 'schwein', carb: 'gnocchi',    veg: 'hokkaido',   fruit: 'banane' },
  { dayDe: 'Donnerstag', dayEn: 'Thursday',  date: '10.12.2026', protein: 'eier',    carb: 'reis',       veg: 'aubergine',  fruit: 'apfel' },
  { dayDe: 'Freitag',    dayEn: 'Friday',    date: '11.12.2026', protein: 'huhn',    carb: 'gnocchi',    veg: 'weisskohl',  fruit: 'pfirsich' },
  { dayDe: 'Samstag',    dayEn: 'Saturday',  date: '12.12.2026', protein: 'huhn',    carb: 'bulgur',     veg: 'weisskohl',  fruit: 'pfirsich' },
  { dayDe: 'Sonntag',    dayEn: 'Sunday',    date: '13.12.2026', protein: 'huhn',    carb: 'gnocchi',    veg: 'karotte',    fruit: 'apfel' }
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
let showInlinePlates = true;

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

    const detailBtnHtml = `
      <button type="button" class="gram-info-btn" data-detail-idx="${idx}" title="${tr('gramInfoTitle')}" aria-label="${tr('gramInfoTitle')}">!</button>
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
            ${detailBtnHtml}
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

  document.querySelectorAll('.gram-info-btn').forEach(btn => {
    btn.onclick = () => openDishDetailModal(Number(btn.dataset.detailIdx));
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

function openDishDetailModal(dayIdx) {
  const dayObj = currentWeek[dayIdx];
  const currCalc = calculateDgeDish(dayObj.current);
  const dayName = lang === 'de' ? dayObj.dayDe : dayObj.dayEn;

  $('detailModalDay').textContent = `${dayName} · ${dayObj.date}`;
  $('detailModalTitle').textContent = `${tr('gramInfoTitle')} (${fmtNum(currCalc.kcal, 0)} kcal)`;

  const parts = [
    { key: currCalc.selection.protein, role: tr('qProtein'), grams: currCalc.grams.protein },
    { key: currCalc.selection.carb,    role: tr('qCarb'),    grams: currCalc.grams.carb },
    { key: currCalc.selection.veg,     role: tr('qVeg'),     grams: currCalc.grams.veg },
    { key: currCalc.selection.fruit,   role: tr('qFruit'),   grams: currCalc.grams.fruit }
  ];

  $('detailModalBody').innerHTML = `
    <div class="plate-assembly-card">
      <div class="plate-rim" aria-label="Zusammengestellter Teller aus Rohstoff-Stickern">
        ${parts.map(p => `
          <div class="sticker-slot">
            ${getIngredientStickerSvg(p.key)}
            <div class="sticker-slot-name">${itemName(p.key)}</div>
            <div class="sticker-slot-gram">${fmtNum(p.grams, 1)} g</div>
          </div>
        `).join('')}
      </div>

      <div class="plate-legend-grid">
        ${parts.map(p => `
          <div class="plate-legend-item">
            ${getIngredientStickerSvg(p.key)}
            <div>
              <div style="font-size:11px;color:var(--muted);">${p.role}</div>
              <div style="font-weight:700;font-size:13px;color:var(--text);">${itemName(p.key)}</div>
              <div style="font-size:12px;font-weight:700;color:var(--deep);">${fmtNum(p.grams, 1)} g</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  $('dishDetailModal').classList.remove('hidden');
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

  const renderMiniPlate = (calcObj, labelText, isNewPlate) => {
    const slots = ['protein', 'carb', 'veg', 'fruit'].map(catKey => {
      const itemKey = calcObj.selection[catKey];
      const isChangedSlot = isNewPlate && itemKey !== baseCalc.selection[catKey];
      return `
        <div class="mini-sticker-cell ${isChangedSlot ? 'changed' : ''}" title="${itemName(itemKey)} (${fmtNum(calcObj.grams[catKey], 1)} g)">
          ${getIngredientStickerSvg(itemKey)}
          <span>${fmtNum(calcObj.grams[catKey], 0)} g</span>
        </div>
      `;
    }).join('');

    return `
      <div class="mini-plate-box ${isNewPlate ? 'is-new' : ''}">
        <div class="mini-plate-title">${labelText}</div>
        <div class="mini-plate-rim">${slots}</div>
        <div class="mini-plate-caption">${buildDishNamesOnly(calcObj.selection)}</div>
      </div>
    `;
  };

  $('kennzahlTableHead').innerHTML = `
    <tr>
      <td colspan="4" style="background:#fff;padding:10px 14px;border-bottom:1px solid var(--border);">
        <button type="button" id="toggleInlinePlatesBtn" class="inline-plates-toggle" style="margin-bottom:${showInlinePlates ? '10px' : '0'};">
          <span>${showInlinePlates ? '▾' : '▸'}</span>
          <span>Teller-Vorschau (Sticker &amp; Gewicht [g]) ${showInlinePlates ? 'ausblenden' : 'anzeigen'}</span>
        </button>
        ${showInlinePlates ? `
          <div class="dual-plate-wrap" style="margin-bottom:0;">
            ${renderMiniPlate(baseCalc, tr('kzUnver'), false)}
            ${renderMiniPlate(draftCalc, tr('kzGea'), true)}
          </div>
        ` : ''}
      </td>
    </tr>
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

  const toggleBtn = $('toggleInlinePlatesBtn');
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      showInlinePlates = !showInlinePlates;
      renderModalContent();
    };
  }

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

$('closeDetailModalBtn').onclick = () => $('dishDetailModal').classList.add('hidden');
$('okDetailModalBtn').onclick = () => $('dishDetailModal').classList.add('hidden');
$('dishDetailModal').onclick = e => {
  if (e.target === $('dishDetailModal')) $('dishDetailModal').classList.add('hidden');
};

document.addEventListener('click', e => {
  if (!$('langDropdown').contains(e.target)) $('langDropdown').classList.remove('open');
  if (!$('calendarPopup').contains(e.target) && !$('calendarBtn').contains(e.target)) {
    $('calendarPopup').classList.add('hidden');
  }
});

applyLanguage();