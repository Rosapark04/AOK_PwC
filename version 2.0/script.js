const $ = id => document.getElementById(id);

const daysDE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
const daysEN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// EU-14 mandatory allergens (EU LMIV / VO (EU) Nr. 1169/2011 Anhang II)
const eu14Allergens = {
  gluten: {
    de: 'Gluten',
    en: 'Gluten',
    tipDe: 'EU-Allergen (Nr. 1): Glutenhaltiges Getreide (z. B. Weizen, Roggen, Gerste, Hafer)',
    tipEn: 'EU Allergen (#1): Cereals containing gluten (e.g., wheat, rye, barley, oats)',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V2"/><path d="M7 7l5 5 5-5"/><path d="M7 13l5 5 5-5"/></svg>`
  },
  crustaceans: {
    de: 'Krebstiere',
    en: 'Crustaceans',
    tipDe: 'EU-Allergen (Nr. 2): Krebstiere und daraus hergestellte Erzeugnisse',
    tipEn: 'EU Allergen (#2): Crustaceans and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 13a6 6 0 0 1 12 0c0 4-3 7-6 7s-6-3-6-7Z"/><path d="M9 7 6 4M15 7l3-3"/></svg>`
  },
  eggs: {
    de: 'Eier',
    en: 'Eggs',
    tipDe: 'EU-Allergen (Nr. 3): Eier und Eierzeugnisse',
    tipEn: 'EU Allergen (#3): Eggs and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3C8.5 3 6 8.5 6 13.5a6 6 0 0 0 12 0C18 8.5 15.5 3 12 3Z"/></svg>`
  },
  fish: {
    de: 'Fisch',
    en: 'Fish',
    tipDe: 'EU-Allergen (Nr. 4): Fische und Fischerzeugnisse',
    tipEn: 'EU Allergen (#4): Fish and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12c3-5 8-6 13-3l5-3v12l-5-3c-5 3-10 2-13-3Z"/><circle cx="8" cy="11" r="1"/></svg>`
  },
  peanuts: {
    de: 'Erdnüsse',
    en: 'Peanuts',
    tipDe: 'EU-Allergen (Nr. 5): Erdnüsse und Erdnusserzeugnisse',
    tipEn: 'EU Allergen (#5): Peanuts and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="3" width="8" height="18" rx="4"/><path d="M8 12h8"/></svg>`
  },
  soy: {
    de: 'Soja',
    en: 'Soy',
    tipDe: 'EU-Allergen (Nr. 6): Sojabohnen und Sojaerzeugnisse',
    tipEn: 'EU Allergen (#6): Soybeans and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>`
  },
  milk: {
    de: 'Milch',
    en: 'Milk',
    tipDe: 'EU-Allergen (Nr. 7): Milch und Milcherzeugnisse (einschließlich Laktose)',
    tipEn: 'EU Allergen (#7): Milk and products thereof (including lactose)',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2h8l2 5v15H6V7l2-5Z"/><path d="M6 12h12"/></svg>`
  },
  nuts: {
    de: 'Schalenfrüchte',
    en: 'Tree nuts',
    tipDe: 'EU-Allergen (Nr. 8): Schalenfrüchte (z. B. Mandeln, Haselnüsse, Walnüsse, Cashews)',
    tipEn: 'EU Allergen (#8): Tree nuts (e.g., almonds, hazelnuts, walnuts, cashews)',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7"/><path d="M12 2v4"/></svg>`
  },
  celery: {
    de: 'Sellerie',
    en: 'Celery',
    tipDe: 'EU-Allergen (Nr. 9): Sellerie und Sellerieerzeugnisse',
    tipEn: 'EU Allergen (#9): Celery and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 12 7 5"/><path d="M12 12l5-6"/><path d="M12 15l-4-2"/></svg>`
  },
  mustard: {
    de: 'Senf',
    en: 'Mustard',
    tipDe: 'EU-Allergen (Nr. 10): Senf und Senferzeugnisse',
    tipEn: 'EU Allergen (#10): Mustard and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4"/></svg>`
  },
  sesame: {
    de: 'Sesamsamen',
    en: 'Sesame seeds',
    tipDe: 'EU-Allergen (Nr. 11): Sesamsamen und Sesamsamenerzeugnisse',
    tipEn: 'EU Allergen (#11): Sesame seeds and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c4 5 6 8.5 6 11a6 6 0 0 1-12 0c0-2.5 2-6 6-11Z"/></svg>`
  },
  sulfites: {
    de: 'Sulfite',
    en: 'Sulfites',
    tipDe: 'EU-Allergen (Nr. 12): Schwefeldioxid und Sulfite (> 10 mg/kg oder mg/l)',
    tipEn: 'EU Allergen (#12): Sulphur dioxide and sulphites (> 10 mg/kg or mg/l)',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>`
  },
  lupin: {
    de: 'Lupinen',
    en: 'Lupin',
    tipDe: 'EU-Allergen (Nr. 13): Lupinen und Lupinenerzeugnisse',
    tipEn: 'EU Allergen (#13): Lupin and products thereof',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21V9"/><circle cx="12" cy="6" r="2.5"/><circle cx="8.5" cy="9.5" r="2"/><circle cx="15.5" cy="9.5" r="2"/></svg>`
  },
  molluscs: {
    de: 'Weichtiere',
    en: 'Molluscs',
    tipDe: 'EU-Allergen (Nr. 14): Weichtiere (z. B. Muscheln, Tintenfisch, Schnecken)',
    tipEn: 'EU Allergen (#14): Molluscs (e.g., mussels, squid, snails)',
    icon: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15a8 8 0 0 1 16 0c0 2.5-3.5 4-8 4s-8-1.5-8-4Z"/><path d="M12 7v8M8 8l2 7M16 8l-2 7"/></svg>`
  }
};

const groups = [
  {
    id: 'protein',
    de: 'Proteinquelle',
    en: 'Protein source',
    items: [
      ['tofu', 'Tofu'],
      ['beef', 'Rindfleisch', 'Beef'],
      ['pork', 'Schweinefleisch', 'Pork'],
      ['chicken', 'Hähnchen', 'Chicken'],
      ['lentils', 'Linsen', 'Lentils'],
      ['chickpeas', 'Kichererbsen', 'Chickpeas'],
      ['eggs', 'Eier', 'Eggs'],
      ['quark', 'Magerquark', 'Low-fat quark']
    ]
  },
  {
    id: 'carb',
    de: 'Kohlenhydratquelle',
    en: 'Carbohydrate source',
    items: [
      ['rice', 'Reis', 'Rice'],
      ['potato', 'Kartoffeln', 'Potatoes'],
      ['pasta', 'Nudeln', 'Pasta'],
      ['quinoa', 'Quinoa'],
      ['couscous', 'Couscous']
    ]
  },
  {
    id: 'veg',
    de: 'Gemüse',
    en: 'Vegetables',
    items: [
      ['broccoli', 'Brokkoli', 'Broccoli'],
      ['carrot', 'Karotten', 'Carrots'],
      ['zucchini', 'Zucchini'],
      ['spinach', 'Spinat', 'Spinach'],
      ['tomato', 'Tomaten', 'Tomatoes'],
      ['pepper', 'Paprika', 'Bell pepper'],
      ['celery_root', 'Sellerie', 'Celery']
    ]
  },
  {
    id: 'fruit',
    de: 'Obst',
    en: 'Fruit',
    items: [
      ['apple', 'Apfel', 'Apple'],
      ['banana', 'Banane', 'Banana'],
      ['berries', 'Beeren', 'Berries'],
      ['orange', 'Orange']
    ]
  },
  {
    id: 'drink',
    de: 'Getränk',
    en: 'Beverage',
    items: [
      ['water', 'Wasser', 'Water'],
      ['tea', 'Tee', 'Tea'],
      ['juice', 'Saft', 'Juice']
    ]
  }
];

// Per-100-g values: [kcal, protein, carbs, fat, co2_kg, cost_eur, allergenKeys[], image_url]
const food = {
  tofu: [145, 15, 3, 8, 0.18, 0.85, ['soy'], 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80'],
  beef: [220, 25, 0, 13, 2.80, 2.60, [], 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80'],
  pork: [210, 23, 0, 13, 0.85, 1.35, [], 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80'],
  chicken: [165, 30, 0, 4, 0.65, 1.25, [], 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80'],
  lentils: [116, 9, 20, 0.4, 0.09, 0.25, [], 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80'],
  chickpeas: [164, 9, 27, 3, 0.12, 0.32, [], 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80'],
  eggs: [143, 13, 1, 10, 0.40, 0.55, ['eggs'], 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80'],
  quark: [68, 12, 4, 0.3, 0.24, 0.35, ['milk'], 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80'],
  rice: [130, 2.5, 28, 0.3, 0.16, 0.24, [], 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=80'],
  potato: [87, 2, 20, 0.1, 0.05, 0.18, [], 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80'],
  pasta: [158, 6, 31, 1, 0.14, 0.28, ['gluten'], 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80'],
  quinoa: [120, 4, 21, 2, 0.16, 0.48, [], 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=900&q=80'],
  couscous: [112, 4, 23, 0.2, 0.13, 0.24, ['gluten'], 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80'],
  broccoli: [35, 2.4, 7, 0.4, 0.05, 0.35, [], 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=900&q=80'],
  carrot: [41, 1, 10, 0.2, 0.04, 0.16, [], 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=900&q=80'],
  zucchini: [17, 1, 3, 0.3, 0.04, 0.22, [], 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80'],
  spinach: [23, 3, 4, 0.4, 0.05, 0.33, [], 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80'],
  tomato: [18, 1, 4, 0.2, 0.06, 0.27, [], 'https://images.unsplash.com/photo-1546094096-0df4bcaaaa3d?auto=format&fit=crop&w=900&q=80'],
  pepper: [31, 1, 6, 0.3, 0.08, 0.38, [], 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=900&q=80'],
  celery_root: [34, 1.5, 6, 0.3, 0.05, 0.24, ['celery'], 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=900&q=80'],
  apple: [52, 0.3, 14, 0.2, 0.04, 0.25, [], 'https://images.unsplash.com/photo-1567306226416-28f0ebdc88ce?auto=format&fit=crop&w=900&q=80'],
  banana: [89, 1, 23, 0.3, 0.09, 0.27, [], 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80'],
  berries: [50, 1, 12, 0.3, 0.08, 0.65, [], 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=900&q=80'],
  orange: [47, 1, 12, 0.1, 0.06, 0.30, [], 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=80'],
  water: [0, 0, 0, 0, 0.001, 0.02, [], 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80'],
  tea: [0, 0, 0, 0, 0.01, 0.06, [], 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80'],
  juice: [45, 0, 11, 0, 0.06, 0.19, [], 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80']
};

const flagSVGs = {
  de: `<svg viewBox="0 0 5 3" width="20" height="14"><rect width="5" height="3" y="0" fill="#000"/><rect width="5" height="2" y="1" fill="#D00"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>`,
  en: `<svg viewBox="0 0 60 30" width="20" height="14"><clipPath id="ukClip"><path d="M0,0 v30 h60 v-30 z"/></clipPath><g clip-path="url(#ukClip)"><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></g></svg>`
};

const i18n = {
  de: {
    heading: 'Nachhaltige Speiseplanung',
    subtitle: 'Zutaten auswählen, ein Menü zusammenstellen und die Woche planen.',
    tabPlanner: '01 · Menü erstellen',
    tabOverview: '02 · Wochenübersicht',
    ingredients: 'Zutatenauswahl',
    ingredientHint: 'Wählen Sie Zutaten nach Lebensmittelgruppen.',
    budget: 'Max. Kosten pro Menü (€)',
    co2Limit: 'Max. CO₂e pro Menü (kg)',
    generate: 'Menü zusammenstellen →',
    reset: 'Auswahl zurücksetzen',
    menuTitle: 'Speisekarte',
    mealSlot: 'Mittagessen',
    candidateCount: '1 Empfehlung und 1 Alternative · Details unten einblendbar',
    examplePortion: 'Beispielgericht · 1 Portion',
    perPortionLabel: 'pro Portion',
    unitServing: '1 Portion',
    pricePerPortion: 'pro Portion',
    portionBasisBadge: 'Basis: 1 Portion',
    roleRec: 'EMPFEHLUNG',
    roleAlt: 'ALTERNATIVE',
    overBudgetBadge: 'Über Budget',
    overCo2Badge: 'Über CO₂e-Limit',
    detailsBtn: 'Details',
    closeDetailAnalyse: 'Details ausblenden ▴',
    energy: 'Energie',
    carbs: 'Kohlenhydrate',
    fat: 'Fett',
    cost: 'Kosten',
    accIngredientsTitle: 'Zutaten (Mengenangaben)',
    colName: 'Zutat / Nährwert',
    colWeight: 'Menge',
    estimateNote: 'Richtwerte für die Speiseplanung, keine validierten Nährwertdaten.',
    dgeAnalyseEyebrow: 'EINZELMAHLZEIT-ANALYSE',
    dgeAnalyseTitle: 'Gericht im Vergleich zu DGE-Richtwerten',
    dgeMealRefNote: 'Richtwert für 1 Hauptmahlzeit (~33 % von 2.000 kcal Tagesreferenz; Protein ~20 g, Kohlenhydrate ~83 g, Fett ~23 g).',
    portions: 'Portionen',
    addToWeek: 'Zum Wochenplan hinzufügen',
    weeklyPlan: 'Wochenplan',
    viewOverview: 'Übersicht ansehen →',
    overview: 'Wochenübersicht & Analyse',
    back: '← Menü erstellen',
    day: 'Tag',
    menu: 'Menü',
    perPortion: '€/Portion',
    total: 'Gesamt',
    actions: 'Aktionen',
    plannedDays: 'Geplante Tage',
    totalPortions: 'Gesamtportionen',
    totalCo2: 'CO₂e gesamt',
    totalCost: 'Gesamtkosten',
    nutritionAnalysis: 'Ernährungsanalyse',
    showAnalysis: 'Analyse anzeigen ↓',
    hideAnalysis: 'Analyse ausblenden ↑',
    macroShare: 'Energieverteilung der Makronährstoffe',
    avgKcal: 'Ø kcal / Menü',
    referenceComparison: 'Vergleich mit Beispiel-Tagesreferenzen',
    referenceCaveat: 'Nur ein Mittagessen pro Tag. Referenzwerte sind Orientierungswerte, keine individuelle DGE-Bewertung.',
    exportPdf: 'Als PDF exportieren',
    editPlan: 'Wochenplan bearbeiten',
    week: 'Kalenderwoche',
    weekHint: 'Wählen Sie eine Woche für die Planung.',
    empty: 'Noch nicht geplant',
    remove: 'Entfernen',
    edit: 'Bearbeiten',
    replace: 'Menü für diesen Tag ersetzen?',
    allergensTitle: 'Kennzeichnungen',
    eu14Tag: 'EU-14 LMIV',
    none: 'Keine der 14 EU-Allergene in den Zutaten enthalten',
    analysisEmpty: 'Bitte zuerst mindestens ein Menü planen.',
    reference: 'Beispielreferenz',
    analysisNote: 'Indikative Planungshinweise; keine klinische Mangel-Diagnose.',
    noBudget: 'Die Empfehlung liegt über Ihrem Budget oder CO₂e-Limit – sehen Sie sich die Alternative an.',
    selectRequired: 'Bitte Protein- und Kohlenhydratquelle auswählen.',
    added: 'Menü zum Wochenplan hinzugefügt.',
    moved: 'Menü aktualisiert.'
  },
  en: {
    heading: 'Sustainable meal planning',
    subtitle: 'Select ingredients, compose a meal and plan the week.',
    tabPlanner: '01 · Create menu',
    tabOverview: '02 · Weekly overview',
    ingredients: 'Ingredient selection',
    ingredientHint: 'Choose ingredients by food group.',
    budget: 'Max. cost per menu (€)',
    co2Limit: 'Max. CO₂e per menu (kg)',
    generate: 'Compose menu →',
    reset: 'Reset selection',
    menuTitle: 'Menu card',
    mealSlot: 'Lunch',
    candidateCount: '1 recommendation and 1 alternative · Toggle details below',
    examplePortion: 'Sample dish · 1 serving',
    perPortionLabel: 'per serving',
    unitServing: '1 serving',
    pricePerPortion: 'per serving',
    portionBasisBadge: 'Basis: 1 serving',
    roleRec: 'RECOMMENDATION',
    roleAlt: 'ALTERNATIVE',
    overBudgetBadge: 'Over budget',
    overCo2Badge: 'Over CO₂e limit',
    detailsBtn: 'Details',
    closeDetailAnalyse: 'Hide details ▴',
    energy: 'Energy',
    carbs: 'Carbohydrates',
    fat: 'Fat',
    cost: 'Cost',
    accIngredientsTitle: 'Ingredients (Quantities)',
    colName: 'Ingredient / Nutrient',
    colWeight: 'Amount',
    estimateNote: 'Planning estimates, not validated nutrition data.',
    dgeAnalyseEyebrow: 'SINGLE-MEAL ANALYSE',
    dgeAnalyseTitle: 'Dish compared to DGE reference values',
    dgeMealRefNote: 'Reference for 1 main meal (~33% of 2,000 kcal daily reference; protein ~20 g, carbs ~83 g, fat ~23 g).',
    portions: 'Servings',
    addToWeek: 'Add to weekly plan',
    weeklyPlan: 'Weekly plan',
    viewOverview: 'View overview →',
    overview: 'Weekly overview & analysis',
    back: '← Create menu',
    day: 'Day',
    menu: 'Menu',
    perPortion: '€/serving',
    total: 'Total',
    actions: 'Actions',
    plannedDays: 'Planned days',
    totalPortions: 'Total servings',
    totalCo2: 'Total CO₂e',
    totalCost: 'Total cost',
    nutritionAnalysis: 'Nutrition analysis',
    showAnalysis: 'Show analysis ↓',
    hideAnalysis: 'Hide analysis ↑',
    macroShare: 'Energy share by macronutrient',
    avgKcal: 'Avg. kcal / meal',
    referenceComparison: 'Comparison with example daily references',
    referenceCaveat: 'Only one lunch per day. References are illustrative guides, not individual DGE assessments.',
    exportPdf: 'Export as PDF',
    editPlan: 'Edit weekly plan',
    week: 'Calendar week',
    weekHint: 'Select a week to plan.',
    empty: 'Not planned',
    remove: 'Remove',
    edit: 'Edit',
    replace: 'Replace menu for this day?',
    allergensTitle: 'Declarations',
    eu14Tag: 'EU-14 FIC',
    none: 'None of the 14 EU allergens present in ingredients',
    analysisEmpty: 'Plan at least one meal first.',
    reference: 'Example reference',
    analysisNote: 'Indicative planning notes only; not a clinical deficiency diagnosis.',
    noBudget: 'The recommendation exceeds your budget or CO₂e limit – check the alternative.',
    selectRequired: 'Select a protein and carbohydrate source.',
    added: 'Menu added to weekly plan.',
    moved: 'Menu updated.'
  }
};

const initial = { protein: ['tofu'], carb: ['rice'], veg: ['broccoli', 'carrot'], fruit: [], drink: ['water'] };
let chosen = structuredClone(initial);
let lang = 'de';
let candidates = [];
let activeIndex = 0;
let plan = Array(7).fill(null);
let selectedDay = 0;
let weekStart = new Date();
let detailVisible = false;
let toastTimer;

function t(k, arg) {
  const val = i18n[lang][k];
  return typeof val === 'function' ? val(arg) : (val || k);
}

function label(id) {
  for (const g of groups) {
    const f = g.items.find(x => x[0] === id);
    if (f) return lang === 'de' ? f[1] : (f[2] || f[1]);
  }
  return id;
}

function money(n) {
  return n.toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', { style: 'currency', currency: 'EUR' });
}

function number(n, d = 0) {
  return Number(n).toLocaleString(lang === 'de' ? 'de-DE' : 'en-GB', {
    maximumFractionDigits: d,
    minimumFractionDigits: d
  });
}

function monday(d) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return x;
}

function isoWeek(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  date.setUTCDate(date.getUTCDate() + 4 - (date.getUTCDay() || 7));
  const year = date.getUTCFullYear();
  const start = new Date(Date.UTC(year, 0, 1));
  return `${year}-W${String(Math.ceil((((date - start) / 86400000) + 1) / 7)).padStart(2, '0')}`;
}

function fromIsoWeek(s) {
  const [y, w] = s.split('-W').map(Number);
  const start = monday(new Date(y, 0, 4));
  start.setDate(start.getDate() + (w - 1) * 7);
  return start;
}

weekStart = monday(new Date());
$('weekInput').value = isoWeek(weekStart);

function dateAt(i) {
  const d = new Date(weekStart);
  d.setDate(d.getDate() + i);
  return d;
}

function dateLabel(i) {
  return dateAt(i).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { day: '2-digit', month: '2-digit' });
}

function getBudgetCap() {
  return Number($('budget').value) || 999;
}

function getCo2Cap() {
  return Number($('co2Limit').value) || 999;
}

function syncDetailVisibility() {
  $('detailFlowSection').classList.toggle('hidden', !detailVisible);
}

$('closeDetailBtn').onclick = () => {
  detailVisible = false;
  syncDetailVisibility();
};

function renderAllergens(ingredients) {
  const box = $('allergenBox');
  const rows = (ingredients || [])
    .map(it => {
      const f = food[it.id];
      const keys = Array.isArray(f?.[6]) ? f[6] : [];
      return { id: it.id, keys };
    })
    .filter(row => row.keys.length > 0);

  if (!rows.length) {
    box.className = 'allergen-box no-allergen';
    box.innerHTML = `
      <div class="allergen-head">
        <span>${t('allergensTitle')}</span>
        <span class="allergen-law-tag">${t('eu14Tag')}</span>
      </div>
      <div class="allergen-none-text">${t('none')}</div>
    `;
    return;
  }

  box.className = 'allergen-box';
  const rowsHtml = rows.map(row => {
    const badges = row.keys.map(key => {
      const meta = eu14Allergens[key];
      if (!meta) return '';
      const name = lang === 'de' ? meta.de : meta.en;
      const tip = lang === 'de' ? meta.tipDe : meta.tipEn;
      return `
        <span class="allergen-badge" title="${tip}" aria-label="${tip}">
          ${meta.icon}
          <span>${name}</span>
        </span>
      `;
    }).join('');

    return `
      <div class="allergen-ingredient-row">
        <span class="allergen-ing-name">${label(row.id)}</span>
        <div class="allergen-chips">${badges}</div>
      </div>
    `;
  }).join('');

  box.innerHTML = `
    <div class="allergen-head">
      <span>${t('allergensTitle')}</span>
      <span class="allergen-law-tag">${t('eu14Tag')}</span>
    </div>
    <div class="allergen-row-list">${rowsHtml}</div>
  `;
}

function renderGroups() {
  $('ingredientGroups').innerHTML = groups.map(g => `
    <div class="group">
      <div class="group-label">${lang === 'de' ? g.de : g.en}<span>${chosen[g.id].length}</span></div>
      <div class="chips">
        ${g.items.map(item => `
          <button type="button" class="chip ${chosen[g.id].includes(item[0]) ? 'selected' : ''}" data-group="${g.id}" data-item="${item[0]}" aria-pressed="${chosen[g.id].includes(item[0])}">
            ${label(item[0])}
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.chip').forEach(btn => {
    btn.onclick = () => {
      const { group, item } = btn.dataset;
      chosen[group] = chosen[group].includes(item)
        ? chosen[group].filter(x => x !== item)
        : [...chosen[group], item];
      renderGroups();
    };
  });
}

function buildMenuFromIds(ids) {
  const ingredients = [];
  const grams = { protein: 150, carb: 180, veg: 140, fruit: 100, drink: 200 };
  for (const g of groups) {
    const list = ids[g.id] || [];
    for (const id of list) {
      ingredients.push({ id, grams: Math.round(grams[g.id] / list.length) });
    }
  }

  let kcal = 0, protein = 0, carbs = 0, fat = 0, co2 = 0, cost = 0;
  const allergenSet = new Set();

  for (const it of ingredients) {
    const f = food[it.id];
    if (!f) continue;
    const q = it.grams / 100;
    kcal += f[0] * q;
    protein += f[1] * q;
    carbs += f[2] * q;
    fat += f[3] * q;
    co2 += f[4] * q;
    cost += f[5] * q;
    if (Array.isArray(f[6])) {
      f[6].forEach(a => allergenSet.add(a));
    }
  }

  const primaryPhoto =
    food[ids.protein?.[0]]?.[7] ||
    food[ids.carb?.[0]]?.[7] ||
    food[ids.veg?.[0]]?.[7] ||
    food.tofu[7];

  return {
    ids: structuredClone(ids),
    ingredients,
    kcal,
    protein,
    carbs,
    fat,
    co2,
    cost,
    allergens: [...allergenSet],
    image: primaryPhoto
  };
}

function fitsLimits(meal) {
  return meal.cost <= getBudgetCap() && meal.co2 <= getCo2Cap();
}

function generateCandidatesFromSelection(sel) {
  const recIds = {
    protein: [...sel.protein],
    carb: [...sel.carb],
    veg: [...sel.veg],
    fruit: [...sel.fruit],
    drink: [...sel.drink]
  };

  const altIds = {
    protein: sel.protein.includes('lentils') ? ['tofu'] : ['lentils'],
    carb: sel.carb.includes('potato') ? ['rice'] : ['potato'],
    veg: sel.veg.length ? [sel.veg[0]] : ['broccoli'],
    fruit: [...sel.fruit],
    drink: sel.drink.length ? [...sel.drink] : ['water']
  };

  if (JSON.stringify(altIds) === JSON.stringify(recIds)) {
    altIds.protein = ['chicken'];
    altIds.carb = ['quinoa'];
  }

  const recMeal = buildMenuFromIds(recIds);
  const altMeal = buildMenuFromIds(altIds);

  if (!fitsLimits(recMeal) && fitsLimits(altMeal)) {
    return [
      { role: 'rec', ids: altIds, meal: altMeal },
      { role: 'alt', ids: recIds, meal: recMeal }
    ];
  }

  return [
    { role: 'rec', ids: recIds, meal: recMeal },
    { role: 'alt', ids: altIds, meal: altMeal }
  ];
}

function makeMenu() {
  if (!chosen.protein.length || !chosen.carb.length) {
    toast(t('selectRequired'));
    return;
  }

  candidates = generateCandidatesFromSelection(chosen);
  activeIndex = 0;
  detailVisible = false;
  renderAll();

  const currentMeal = getActiveMeal();
  if (currentMeal && !fitsLimits(currentMeal)) {
    toast(t('noBudget'));
  }
}

function getActiveCandidate() {
  return candidates[activeIndex] || candidates[0] || null;
}

function getActiveMeal() {
  const c = getActiveCandidate();
  return c ? c.meal : null;
}

function menuName(m) {
  if (!m) return '';
  const p = m.ids.protein.map(label).join(' & ');
  const c = m.ids.carb.map(label).join(' & ');
  const v = m.ids.veg.map(label).join(' & ');
  return lang === 'de'
    ? `${p} mit ${c}${v ? ' und ' + v : ''}`
    : `${p} with ${c}${v ? ' and ' + v : ''}`;
}

function addMealToSelectedDay(mealObj) {
  if (!mealObj) return;
  const portions = Math.max(1, Math.round(Number($('portionInput').value) || 1));
  if (plan[selectedDay] && !confirm(t('replace'))) return;
  plan[selectedDay] = { menu: structuredClone(mealObj), portions };
  const nextEmpty = plan.findIndex((item, idx) => idx > selectedDay && !item);
  if (nextEmpty !== -1) {
    selectedDay = nextEmpty;
  }
  renderWeek();
  toast(t('added'));
}

function openCardDetail(idx) {
  const alreadyOpen = detailVisible && activeIndex === idx;
  activeIndex = idx;
  detailVisible = !alreadyOpen;
  renderActiveDishDetail();
  renderCandidateCards();
  if (detailVisible) {
    $('detailFlowSection').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderCandidateCards() {
  const budgetCap = getBudgetCap();
  const co2Cap = getCo2Cap();
  $('candidateCountLabel').textContent = t('candidateCount');

  $('candidateCards').innerHTML = candidates.map((cand, idx) => {
    const m = cand.meal;
    const isActive = detailVisible && idx === activeIndex;
    const isRec = cand.role === 'rec';
    const overBudget = m.cost > budgetCap;
    const overCo2 = m.co2 > co2Cap;
    const title = menuName(m);

    return `
      <div class="candidate-card ${isActive ? 'active' : ''}" data-cand-idx="${idx}">
        <div class="candidate-thumb-box">
          <img class="candidate-thumb" src="${m.image}" alt="${title}">
        </div>
        <div class="candidate-body">
          <div class="candidate-top">
            <span class="role-badge ${isRec ? 'rec' : 'alt'}">${isRec ? t('roleRec') : t('roleAlt')}</span>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              ${overBudget ? `<span class="budget-warn-tag">${t('overBudgetBadge')}</span>` : ''}
              ${overCo2 ? `<span class="budget-warn-tag">${t('overCo2Badge')}</span>` : ''}
            </div>
          </div>
          <h3 class="candidate-title">${title}</h3>
          <p class="candidate-sub">${t('examplePortion')}</p>
          <div class="candidate-tags">
            <span class="stat-pill">${number(m.kcal)} kcal ${t('perPortionLabel')}</span>
            <span class="stat-pill">${number(m.protein, 0)} g Protein</span>
            <span class="stat-pill">${number(m.co2, 1)} kg CO₂e</span>
          </div>
          <div class="card-price-row">
            <span class="card-serving-hint">${t('unitServing')}</span>
            <span class="card-price-value">${money(m.cost)} ${t('pricePerPortion')}</span>
          </div>
          <div class="card-footer-actions">
            <div class="card-add-btn">
              <button type="button" data-quick-add="${idx}">${t('addToWeek')}</button>
            </div>
            <button type="button" class="card-detail-btn" data-open-detail="${idx}">${t('detailsBtn')}</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('[data-open-detail]').forEach(btn => {
    btn.onclick = () => openCardDetail(Number(btn.dataset.openDetail));
  });

  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.quickAdd);
      activeIndex = idx;
      renderCandidateCards();
      const chosenCand = candidates[idx];
      if (chosenCand) {
        addMealToSelectedDay(chosenCand.meal);
      }
    };
  });
}

function renderSingleMealAnalyse(m) {
  const cKcal = m.carbs * 4;
  const pKcal = m.protein * 4;
  const fKcal = m.fat * 9;
  const macroTotal = cKcal + pKcal + fKcal || 1;
  const cPct = (cKcal / macroTotal) * 100;
  const pPct = (pKcal / macroTotal) * 100;
  const fPct = (fKcal / macroTotal) * 100;

  const mealTargets = [
    [t('energy'), m.kcal, 665, 'kcal'],
    ['Protein', m.protein, 20, 'g'],
    [t('carbs'), m.carbs, 83, 'g'],
    [t('fat'), m.fat, 23, 'g']
  ];

  $('mealDgeContent').innerHTML = `
    <div class="analyse-card-box">
      <div class="macro-mini-bar" aria-hidden="true">
        <div class="macro-seg-carb" style="width:${cPct.toFixed(1)}%"></div>
        <div class="macro-seg-prot" style="width:${pPct.toFixed(1)}%"></div>
        <div class="macro-seg-fat" style="width:${fPct.toFixed(1)}%"></div>
      </div>
      <div class="macro-mini-legend">
        <span>${t('carbs')} <b>${number(cPct)}%</b></span>
        <span>Protein <b>${number(pPct)}%</b></span>
        <span>${t('fat')} <b>${number(fPct)}%</b></span>
      </div>
      ${mealTargets.map(([name, val, target, unit]) => {
        const ratio = (val / target) * 100;
        const width = Math.min(ratio, 100);
        const overClass = ratio > 125 ? 'over' : '';
        return `
          <div class="dge-item">
            <div class="dge-item-head">
              <span>${name}</span>
              <span>${number(val, 1)} / ~${target} ${unit} (${number(ratio)}%)</span>
            </div>
            <div class="dge-track">
              <div class="dge-fill ${overClass}" style="width:${width.toFixed(1)}%"></div>
            </div>
          </div>
        `;
      }).join('')}
      <div class="dge-note">${t('dgeMealRefNote')}</div>
    </div>
  `;
}

function renderActiveDishDetail() {
  const cand = getActiveCandidate();
  if (!cand) return;
  const m = cand.meal;

  $('activeRoleBadge').textContent = cand.role === 'rec' ? t('roleRec') : t('roleAlt');
  $('detailBasisBadge').textContent = t('portionBasisBadge');
  $('dgeBasisBadge').textContent = t('portionBasisBadge');
  $('activeDishTitle').textContent = menuName(m);

  $('metricEnergy').textContent = `${number(m.kcal)} kcal`;
  $('metricProtein').textContent = `${number(m.protein, 1)} g`;
  $('metricCarbs').textContent = `${number(m.carbs, 1)} g`;
  $('metricFat').textContent = `${number(m.fat, 1)} g`;
  $('metricCo2').textContent = `${number(m.co2, 2)} kg`;
  $('metricCost').textContent = money(m.cost);

  syncDetailVisibility();
  renderAllergens(m.ingredients);

  $('ingredientDetail').innerHTML = `
    <table class="detail-table">
      <thead>
        <tr>
          <th>${t('colName')}</th>
          <th>${t('colWeight')}</th>
        </tr>
      </thead>
      <tbody>
        ${m.ingredients.map(x => `<tr><td>${label(x.id)}</td><td>${x.grams} g</td></tr>`).join('')}
      </tbody>
    </table>
  `;

  renderSingleMealAnalyse(m);
}

function renderAll() {
  renderCandidateCards();
  renderActiveDishDetail();
}

document.querySelectorAll('.accordion-trigger').forEach(btn => {
  btn.onclick = () => {
    const panelId = btn.dataset.acc;
    const panel = $(panelId);
    if (!panel) return;
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!isExpanded));
    panel.classList.toggle('hidden', isExpanded);
  };
});

function renderWeek() {
  const days = lang === 'de' ? daysDE : daysEN;
  $('weekCards').innerHTML = days.map((d, i) => `
    <button type="button" class="day-card ${plan[i] ? 'filled' : ''}" data-day="${i}">
      <strong>${d}</strong>
      <span class="date">${dateLabel(i)}</span>
      ${plan[i]
        ? `<span class="day-menu">${menuName(plan[i].menu)}</span><span class="date">${plan[i].portions} × ${money(plan[i].menu.cost)}</span>`
        : '<span class="day-plus">＋</span>'}
    </button>
  `).join('');

  document.querySelectorAll('.day-card').forEach(b => {
    b.onclick = () => {
      const i = Number(b.dataset.day);
      selectedDay = i;
      if (plan[i]) {
        showDetails(plan[i].menu, i);
      } else {
        const activeMeal = getActiveMeal();
        if (activeMeal) addMealToSelectedDay(activeMeal);
      }
    };
  });
}

function switchView(v) {
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.view === v));
  $('plannerView').classList.toggle('hidden', v !== 'planner');
  $('overviewView').classList.toggle('hidden', v !== 'overview');
  if (v === 'overview') renderOverview();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showModal(title, html) {
  $('modalTitle').textContent = title;
  $('modalBody').innerHTML = html;
  $('modalBackdrop').classList.remove('hidden');
}

function closeModal() {
  $('modalBackdrop').classList.add('hidden');
  $('modalBackdrop').classList.remove('profile-backdrop');
}

function showDetails(m, day = null) {
  const allergenSummary = m.allergens && m.allergens.length
    ? m.allergens.map(k => (lang === 'de' ? eu14Allergens[k]?.de : eu14Allergens[k]?.en) || k).join(', ')
    : t('none');

  const html = `
    <p class="muted small">${t('examplePortion')} · ${t('portionBasisBadge')} · ${t('estimateNote')}</p>
    <div class="modal-grid">
      ${[
        ['energy', `${number(m.kcal)} kcal`],
        ['Protein', `${number(m.protein, 1)} g`],
        ['carbs', `${number(m.carbs, 1)} g`],
        ['fat', `${number(m.fat, 1)} g`],
        ['CO₂e', `${number(m.co2, 2)} kg`],
        ['cost', money(m.cost)]
      ].map(([k, v]) => `<div><small>${t(k)}</small><strong>${v}</strong></div>`).join('')}
    </div>
    <h3>${t('accIngredientsTitle')}</h3>
    <table class="detail-table">
      <thead>
        <tr>
          <th>${t('colName')}</th>
          <th>${t('colWeight')}</th>
        </tr>
      </thead>
      <tbody>
        ${m.ingredients.map(x => `<tr><td>${label(x.id)}</td><td>${x.grams} g</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="small"><strong>${t('allergensTitle')} (${t('eu14Tag')}):</strong> ${allergenSummary}</p>
    ${day !== null ? `<button type="button" class="primary full" id="modalEdit">${t('edit')}</button>` : ''}
  `;
  showModal(menuName(m), html);
  if (day !== null) {
    $('modalEdit').onclick = () => {
      chosen = structuredClone(m.ids);
      candidates = generateCandidatesFromSelection(chosen);
      activeIndex = 0;
      detailVisible = true;
      selectedDay = day;
      $('portionInput').value = plan[day].portions;
      renderGroups();
      renderAll();
      closeModal();
      switchView('planner');
    };
  }
}

function renderOverview() {
  const days = lang === 'de' ? daysDE : daysEN;
  $('weekCaption').textContent = `${t('week')} ${isoWeek(weekStart).replace('-W', ' / KW ')} · ${dateLabel(0)} – ${dateLabel(6)}`;
  $('overviewRows').innerHTML = days.map((d, i) => {
    const r = plan[i];
    return `
      <tr>
        <td><strong>${d}</strong><br><span class="muted">${dateLabel(i)}</span></td>
        <td>${r ? `<button type="button" class="link-btn" data-detail="${i}">${menuName(r.menu)}</button>` : `<span class="muted">${t('empty')}</span>`}</td>
        <td>${r ? `<input type="number" min="1" max="100000" value="${r.portions}" data-qty="${i}" aria-label="${t('portions')} ${d}">` : '—'}</td>
        <td>${r ? money(r.menu.cost) : '—'}</td>
        <td><strong>${r ? money(r.portions * r.menu.cost) : '—'}</strong></td>
        <td>${r ? `<select data-move="${i}" aria-label="${t('day')}">${days.map((day, j) => `<option value="${j}" ${j === i ? 'selected' : ''}>${day}</option>`).join('')}</select><button type="button" class="danger-btn" data-remove="${i}">${t('remove')}</button>` : '—'}</td>
      </tr>
    `;
  }).join('');

  document.querySelectorAll('[data-detail]').forEach(x => {
    x.onclick = () => showDetails(plan[+x.dataset.detail].menu, +x.dataset.detail);
  });
  document.querySelectorAll('[data-remove]').forEach(x => {
    x.onclick = () => {
      plan[+x.dataset.remove] = null;
      renderWeek();
      renderOverview();
    };
  });
  document.querySelectorAll('[data-qty]').forEach(x => {
    x.onchange = () => {
      plan[+x.dataset.qty].portions = Math.max(1, Math.round(Number(x.value) || 1));
      renderWeek();
      renderOverview();
    };
  });
  document.querySelectorAll('[data-move]').forEach(x => {
    x.onchange = () => {
      const a = +x.dataset.move;
      const b = +x.value;
      if (a === b) return;
      const previous = plan[b];
      if (previous && !confirm(t('replace'))) {
        renderOverview();
        return;
      }
      plan[b] = plan[a];
      plan[a] = null;
      selectedDay = b;
      renderOverview();
      toast(t('moved'));
    };
  });

  const rows = plan.filter(Boolean);
  $('sumDays').textContent = `${rows.length} / 7`;
  $('sumPortions').textContent = number(rows.reduce((s, r) => s + r.portions, 0));
  $('sumCo2').textContent = `${number(rows.reduce((s, r) => s + r.menu.co2 * r.portions, 0), 1)} kg`;
  $('sumCost').textContent = money(rows.reduce((s, r) => s + r.menu.cost * r.portions, 0));

  if (!$('analysisArea').classList.contains('hidden')) {
    renderAnalysis();
  }
}

function renderAnalysis() {
  const rows = plan.filter(Boolean);
  if (!rows.length) {
    $('macroCenter').textContent = '—';
    $('referenceBars').textContent = t('analysisEmpty');
    $('evaluation').textContent = t('analysisEmpty');
    return;
  }

  const n = rows.length;
  const avg = key => rows.reduce((s, r) => s + r.menu[key], 0) / n;
  const c = avg('carbs') * 4;
  const p = avg('protein') * 4;
  const f = avg('fat') * 9;
  const all = c + p + f || 1;
  const shares = [c / all * 100, p / all * 100, f / all * 100];

  $('macroDonut').style.background = `conic-gradient(#8eae94 0 ${shares[0]}%, #d8aa70 ${shares[0]}% ${shares[0] + shares[1]}%, #668aa5 ${shares[0] + shares[1]}% 100%)`;
  $('macroCenter').textContent = number(avg('kcal'));
  $('shareCarb').textContent = `${number(shares[0])}%`;
  $('shareProtein').textContent = `${number(shares[1])}%`;
  $('shareFat').textContent = `${number(shares[2])}%`;

  const refs = [
    ['energy', avg('kcal'), 2000, 'kcal'],
    ['Protein', avg('protein'), 60, 'g'],
    ['carbs', avg('carbs'), 250, 'g'],
    ['fat', avg('fat'), 70, 'g']
  ];

  $('referenceBars').innerHTML = refs.map(([k, v, ref, u]) => {
    const pct = v / ref * 100;
    return `
      <div class="bar-row">
        <div class="bar-label">
          <span>${t(k)}</span>
          <span>${number(v, 1)} ${u} / ${ref} ${u} (${number(pct)}%)</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct, 100)}%"></div></div>
      </div>
    `;
  }).join('');

  $('evaluation').innerHTML = `
    <strong>${t('reference')}:</strong> ${refs.map(([k, v, ref]) => `${t(k)} ${number(v / ref * 100)}%`).join(' · ')}<br>
    <span class="muted">${t('analysisNote')}</span>
  `;
}

function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.add('hidden'), 2800);
}

function renderLangButton() {
  $('langFlag').innerHTML = flagSVGs[lang];
  $('flagOptDe').innerHTML = flagSVGs.de;
  $('flagOptEn').innerHTML = flagSVGs.en;
  $('langText').textContent = lang.toUpperCase();
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  renderLangButton();
  renderGroups();
  renderAll();
  renderWeek();
  renderOverview();
  $('analysisToggle').textContent = $('analysisArea').classList.contains('hidden')
    ? t('showAnalysis')
    : t('hideAnalysis');
}

$('generateBtn').onclick = makeMenu;

$('resetBtn').onclick = () => {
  chosen = structuredClone(initial);
  $('budget').value = '9';
  $('budgetRange').value = '9';
  $('co2Limit').value = '2.5';
  $('co2Range').value = '2.5';
  renderGroups();
  makeMenu();
};

$('budgetRange').oninput = e => {
  $('budget').value = e.target.value;
  renderCandidateCards();
};

$('budget').oninput = e => {
  $('budgetRange').value = Math.min(15, Math.max(1.5, Number(e.target.value) || 1.5));
  renderCandidateCards();
};

$('co2Range').oninput = e => {
  $('co2Limit').value = e.target.value;
  renderCandidateCards();
};

$('co2Limit').oninput = e => {
  $('co2Range').value = Math.min(5, Math.max(0.2, Number(e.target.value) || 0.2));
  renderCandidateCards();
};

document.querySelectorAll('.tab').forEach(b => {
  b.onclick = () => switchView(b.dataset.view);
});

$('goOverviewBtn').onclick = () => switchView('overview');
$('backBtn').onclick = () => switchView('planner');
$('editPlanBtn').onclick = () => switchView('planner');

$('analysisToggle').onclick = () => {
  $('analysisArea').classList.toggle('hidden');
  $('analysisToggle').textContent = $('analysisArea').classList.contains('hidden')
    ? t('showAnalysis')
    : t('hideAnalysis');
  if (!$('analysisArea').classList.contains('hidden')) {
    renderAnalysis();
  }
};

$('printBtn').onclick = () => {
  if ($('analysisArea').classList.contains('hidden')) {
    $('analysisArea').classList.remove('hidden');
    renderAnalysis();
  }
  window.print();
};

$('modalClose').onclick = closeModal;
$('modalBackdrop').onclick = e => {
  if (e.target === $('modalBackdrop')) closeModal();
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

const langDropdown = $('langDropdown');

document.addEventListener('click', e => {
  if (!langDropdown.contains(e.target)) {
    langDropdown.classList.remove('open');
    $('languageBtn').setAttribute('aria-expanded', 'false');
  }
  if (!$('calendarPopup').contains(e.target) && !$('calendarBtn').contains(e.target)) {
    $('calendarPopup').classList.add('hidden');
  }
});

$('calendarBtn').onclick = e => {
  e.stopPropagation();
  $('calendarPopup').classList.toggle('hidden');
  langDropdown.classList.remove('open');
  $('languageBtn').setAttribute('aria-expanded', 'false');
};

$('languageBtn').onclick = e => {
  e.stopPropagation();
  const isOpen = langDropdown.classList.toggle('open');
  $('languageBtn').setAttribute('aria-expanded', String(isOpen));
  $('calendarPopup').classList.add('hidden');
};

document.querySelectorAll('.lang-option[data-lang]').forEach(opt => {
  opt.onclick = () => {
    lang = opt.dataset.lang;
    langDropdown.classList.remove('open');
    $('languageBtn').setAttribute('aria-expanded', 'false');
    applyLang();
  };
});

$('weekInput').onchange = e => {
  if (!e.target.value) return;
  weekStart = fromIsoWeek(e.target.value);
  plan = Array(7).fill(null);
  $('calendarPopup').classList.add('hidden');
  applyLang();
};

const profileLabels = {
  de: {
    title: 'Benutzerprofil (Krankenhauspersonal)',
    personal: 'Persönliche Angaben',
    username: 'Benutzername',
    name: 'Name',
    email: 'E-Mail-Adresse',
    language: 'Sprache',
    work: 'Berufliche Angaben',
    role: 'Benutzerrolle',
    department: 'Abteilung',
    location: 'Standort / Station',
    settings: 'Einstellungen',
    notifications: 'Benachrichtigungen aktivieren',
    saveFilters: 'Filtereinstellungen speichern',
    save: 'Änderungen speichern',
    saved: 'Einstellungen gespeichert'
  },
  en: {
    title: 'User Profile (Hospital Staff)',
    personal: 'Personal Information',
    username: 'Username',
    name: 'Name',
    email: 'Email Address',
    language: 'Language',
    work: 'Professional Information',
    role: 'User Role',
    department: 'Department',
    location: 'Location / Ward',
    settings: 'Settings',
    notifications: 'Enable notifications',
    saveFilters: 'Save filter preferences',
    save: 'Save Changes',
    saved: 'Settings saved'
  }
};

function openProfile() {
  const l = profileLabels[lang];
  let p = {};
  try {
    p = JSON.parse(localStorage.getItem('fis_staff_profile') || '{}');
  } catch (_) {}
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  showModal('', `
    <form id="staffProfile" class="staff-profile">
      <div class="profile-section-title">${l.personal}</div>
      <div class="profile-fields">
        <label>${l.username}<input name="username" value="${esc(p.username || 'm.mueller')}" autocomplete="username"></label>
        <label>${l.name}<input name="name" value="${esc(p.name || 'Max Müller')}"></label>
        <label>${l.email}<input type="email" name="email" value="${esc(p.email || 'max@hospital.de')}"></label>
        <label>${l.language}<select name="language"><option value="de" ${lang === 'de' ? 'selected' : ''}>Deutsch</option><option value="en" ${lang === 'en' ? 'selected' : ''}>English</option></select></label>
      </div>
      <div class="profile-section-title">${l.work}</div>
      <div class="profile-fields one-column">
        <label>${l.role}<input value="${lang === 'de' ? 'Krankenhauspersonal' : 'Hospital Staff'}" disabled></label>
        <label>${l.department}<select name="department"><option value="kitchen">Küche / Verpflegungsmanagement</option><option value="nutrition">Ernährungsberatung</option><option value="care">Pflege</option><option value="administration">Verwaltung</option></select></label>
        <label>${l.location}<input name="location" placeholder="z. B. Standort A" value="${esc(p.location || '')}"></label>
      </div>
      <div class="profile-section-title">${l.settings}</div>
      <label class="profile-check"><input type="checkbox" name="notifications" ${p.notifications !== false ? 'checked' : ''}> ${l.notifications}</label>
      <label class="profile-check"><input type="checkbox" name="saveFilters" ${p.saveFilters !== false ? 'checked' : ''}> ${l.saveFilters}</label>
      <button type="submit" class="profile-save">${l.save}</button>
    </form>
  `);

  $('modalBackdrop').classList.add('profile-backdrop');
  $('modalTitle').innerHTML = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <circle cx="12" cy="9" r="3"/>
      <path d="M6.5 19c.4-3.4 2.3-5 5.5-5s5.1 1.6 5.5 5"/>
    </svg>
    <span>${l.title}</span>
  `;

  const f = $('staffProfile');
  f.elements.department.value = p.department || 'kitchen';
  f.onsubmit = e => {
    e.preventDefault();
    const x = {
      username: f.elements.username.value,
      name: f.elements.name.value,
      email: f.elements.email.value,
      department: f.elements.department.value,
      location: f.elements.location.value,
      notifications: f.elements.notifications.checked,
      saveFilters: f.elements.saveFilters.checked
    };
    localStorage.setItem('fis_staff_profile', JSON.stringify(x));
    lang = f.elements.language.value;
    closeModal();
    applyLang();
    toast(profileLabels[lang].saved);
  };
}

$('profileBtn').onclick = openProfile;

renderLangButton();
renderGroups();
makeMenu();
renderWeek();