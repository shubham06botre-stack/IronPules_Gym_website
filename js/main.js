/**
 * ==========================================================================
 * IronPulse — Core Storefront Script
 * ==========================================================================
 * HOW TO CUSTOMIZE QUICKLY:
 * 1. Brand Name & Info: Edit `SITE_CONFIG` below (updates all 5 pages).
 * 2. Products & Plans: Edit `CATALOG_DATA` arrays below.
 * 3. About Me Achievements: Edit `FOUNDER_DATA` & `ACHIEVEMENTS_DATA` below.
 * ==========================================================================
 */

/* 1. SINGLE-PLACE BRAND CONFIGURATION */
const SITE_CONFIG = {
  brandName: 'IronPulse',
  brandInitials: 'IP',
  tagline: 'Forged for lifters, athletes, and everyday grinders across India.',
  email: 'support@ironpulse.in',
  phone: '+91 98765 43210',
  address: '24/B Indiranagar 100ft Rd, Bengaluru, KA 560038',
  currency: '₹',
  cartStorageKey: 'ironpulse_cart_v1',
};

/* 2. FOUNDER & ACHIEVEMENTS CONFIGURATION (Home Page About Me Section) */
const FOUNDER_DATA = {
  name: 'Arjun Malhotra',
  role: 'Founder • CSCS Coach & Natural Classic Athlete',
  photo: 'images/Home/founder-profile.jpg',
  bio: 'From training in a single-rack garage in Bengaluru to coaching over 4,800 athletes across India, I built IronPulse to bridge the gap between authentic lab-tested nutrition, commercial-grade iron, and science-backed training.',
  counters: [
    { target: 11, suffix: '+', label: 'Years Coaching' },
    { target: 4800, suffix: '+', label: 'Clients Transformed' },
    { target: 18, suffix: '', label: 'Pro Certifications' },
    { target: 9, suffix: '', label: 'National Podiums' },
  ],
};

const ACHIEVEMENTS_DATA = [
  {
    year: '2016',
    icon: '🏅',
    title: 'NSCA CSCS Certified',
    subtitle: 'Strength & Conditioning Specialist',
    detail: 'Completed rigorous biomechanics and periodization credentials to design injury-free hypertrophy and powerlifting programs.',
    metric: 'Top 2% Cohort Score',
  },
  {
    year: '2019',
    icon: '🏆',
    title: 'National Classic Gold',
    subtitle: 'All-India Natural Physique',
    detail: 'Won 1st place in the Men’s Classic Physique 80 kg division after an 18-week natural prep documented end-to-end.',
    metric: '1st Place • 80 kg Class',
  },
  {
    year: '2022',
    icon: '🧪',
    title: 'Lab-Pure Pledge',
    subtitle: '100% Batch-Tested Nutrition',
    detail: 'Launched third-party Eurofins & NABL amino-spiking verification for every supplement batch stocked on IronPulse.',
    metric: '0% Hidden Fillers',
  },
  {
    year: '2025',
    icon: '⚡',
    title: '4,800+ Transformations',
    subtitle: 'Pan-India Athlete Community',
    detail: 'Scaled personalized macro coaching and home-gym equipment setups to lifters across 28 Indian states.',
    metric: '4.9 ★ Client Rating',
  },
];

/* 3. PRODUCT & SUBSCRIPTION CATALOGS */
const CATALOG_DATA = {
  equipment: [
    {
      id: 'eq-hex-dumbbells',
      name: 'Rubber Hex Dumbbell Pair (10 kg × 2)',
      category: 'Free Weights',
      badge: 'Bestseller',
      price: 3499,
      oldPrice: 4299,
      rating: 4.9,
      reviews: 318,
      image: 'images/Gym Equipment/dumbbells.jpg',
      description: 'Anti-roll virgin rubber-coated hex heads with knurled chrome handles for home and commercial setups.',
      specs: ['20 kg Total', 'Chrome Knurl', '5-Yr Warranty'],
      actionType: 'cart',
    },
    {
      id: 'eq-steel-plates',
      name: 'Watson Machined Steel Olympic Plates (30 kg)',
      category: 'Free Weights',
      badge: 'Pro Grade',
      price: 7999,
      oldPrice: 9499,
      rating: 4.8,
      reviews: 194,
      image: 'images/Gym Equipment/olympic-steel-plates.jpg',
      description: 'CNC-machined calibrated steel plates with laser-engraved kg markings and precision 50 mm bore.',
      specs: ['30 kg Pair', 'CNC Steel', '50 mm Bore'],
      actionType: 'cart',
    },
    {
      id: 'eq-kettlebell',
      name: 'Cast Iron Competition Kettlebell (16 kg)',
      category: 'Conditioning',
      badge: 'Single Cast',
      price: 3299,
      oldPrice: 3899,
      rating: 4.8,
      reviews: 142,
      image: 'images/Gym Equipment/kettlebell.jpg',
      description: 'Gravity-cast one-piece iron body with powder-coated matte grip for swings, snatches, and Turkish get-ups.',
      specs: ['16 kg', 'Flat Machined Base', 'Powder Coat'],
      actionType: 'cart',
    },
    {
      id: 'eq-bench',
      name: 'Heavy-Duty FID Adjustable Bench',
      category: 'Benches & Racks',
      badge: 'Heavy Load',
      price: 9499,
      oldPrice: 11499,
      rating: 4.9,
      reviews: 227,
      image: 'images/Gym Equipment/weight-bench.jpg',
      description: '7-angle ladder backrest and 3-position seat built on 11-gauge steel tubing rated to 450 kg.',
      specs: ['450 kg Capacity', '7 Back Angles', 'Transport Wheels'],
      actionType: 'cart',
    },
    {
      id: 'eq-resistance-bands',
      name: 'Pro Fabric Resistance Bands Set (5 Levels)',
      category: 'Accessories',
      badge: 'Glute & Travel',
      price: 1299,
      oldPrice: 1699,
      rating: 4.7,
      reviews: 410,
      image: 'images/Gym Equipment/resistance-bands.jpg',
      description: 'Non-slip woven cotton-latex resistance bands ranging from light warm-up to heavy glute activation.',
      specs: ['5 Tension Levels', 'Non-Slip Weave', 'Carry Pouch'],
      actionType: 'cart',
    },
    {
      id: 'eq-power-rack',
      name: 'Titan Power Cage & Lat Cable Station',
      category: 'Benches & Racks',
      badge: 'Gym Core',
      price: 18999,
      oldPrice: 22999,
      rating: 4.9,
      reviews: 89,
      image: 'images/Gym Equipment/power-rack.jpg',
      description: 'Heavy-gauge steel power cage with integrated cable crossover, lat pulldown, J-cups, and spotter arms.',
      specs: ['900 kg Rated', 'Cable System', 'Pull-Up Bar'],
      actionType: 'cart',
    },
    {
      id: 'eq-bumper-plates',
      name: 'Olympic Bumper Weight Plates (40 kg Set)',
      category: 'Free Weights',
      badge: 'Low Bounce',
      price: 8499,
      oldPrice: 9999,
      rating: 4.8,
      reviews: 156,
      image: 'images/Gym Equipment/weight-plates.jpg',
      description: 'High-density virgin rubber plates with stainless steel 50 mm inserts built for deadlifts and cleans.',
      specs: ['2×20 kg Pair', '50 mm Collar', 'Floor Safe'],
      actionType: 'cart',
    },
    {
      id: 'eq-lifting-belt',
      name: '10 mm Genuine Leather Lifting Belt',
      category: 'Accessories',
      badge: 'IPF Spec',
      price: 2499,
      oldPrice: 2999,
      rating: 4.9,
      reviews: 274,
      image: 'images/Gym Equipment/lifting-belt.jpg',
      description: 'Full-grain genuine leather lifting belt with heavy-duty double-prong steel buckle for core bracing.',
      specs: ['10 mm Thick', 'Double Prong', 'S–XL Sizing'],
      actionType: 'cart',
    },
    {
      id: 'eq-speed-rope',
      name: 'Alloy Dual-Bearing Speed Jump Rope',
      category: 'Conditioning',
      badge: 'Cardio',
      price: 799,
      oldPrice: 1099,
      rating: 4.6,
      reviews: 198,
      image: 'images/Gym Equipment/jump-rope.jpg',
      description: 'Machined aluminium handles with 360-degree ball bearings and coated steel cable for crisp double-unders.',
      specs: ['3 m Adjustable', 'Spare Cable', 'Carry Bag'],
      actionType: 'cart',
    },
    {
      id: 'eq-pullup-station',
      name: 'Wall-Mounted Multi-Grip Pull-Up Bar',
      category: 'Benches & Racks',
      badge: 'Home Gym',
      price: 2199,
      oldPrice: 2799,
      rating: 4.7,
      reviews: 164,
      image: 'images/Gym Equipment/pullup-bar.jpg',
      description: 'Wide, neutral, and close-grip ergonomic handles with heavy masonry anchor bolts included.',
      specs: ['200 kg Load', '4 Grip Angles', 'Anchor Bolts'],
      actionType: 'cart',
    },
  ],

  training: [
    {
      id: 'tr-beginner',
      name: 'Beginner Foundation',
      category: 'Beginner',
      badge: 'Start Here',
      duration: '8 Weeks',
      price: 1499,
      oldPrice: 1999,
      rating: 4.9,
      reviews: 512,
      image: 'images/Training Plan/plan-beginner.jpg',
      description: 'Master compound lifting mechanics, build baseline stamina, and establish a consistent 3-day split.',
      features: ['3 Full-Body Sessions / Week', 'HD Form Video Breakdown', 'Weekly Habit Check-Ins'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-fat-loss',
      name: 'Fat Loss Shred',
      category: 'Fat Loss',
      badge: 'Most Popular',
      duration: '12 Weeks',
      price: 2499,
      oldPrice: 3299,
      rating: 4.9,
      reviews: 640,
      image: 'images/Training Plan/plan-fat-loss.jpg',
      description: 'High-output metabolic resistance circuits paired with strategic Zone-2 and HIIT conditioning.',
      features: ['4 Lifting + 2 Conditioning Days', 'Progressive Cardio Targets', 'Coach WhatsApp Support'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-muscle-gain',
      name: 'Muscle Gain Hypertrophy',
      category: 'Muscle Gain',
      badge: 'Hypertrophy',
      duration: '12 Weeks',
      price: 2799,
      oldPrice: 3499,
      rating: 4.8,
      reviews: 485,
      image: 'images/Training Plan/plan-muscle-gain.jpg',
      description: 'Science-driven upper/lower volume periodization focused on mechanical tension and progressive overload.',
      features: ['5-Day Upper/Lower Split', 'RPE & Tempo Prescriptions', 'Deload Week Blueprint'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-strength',
      name: 'Pure Strength Powerlifting',
      category: 'Strength',
      badge: 'Heavy Iron',
      duration: '16 Weeks',
      price: 3499,
      oldPrice: 4499,
      rating: 4.9,
      reviews: 219,
      image: 'images/Training Plan/plan-strength.jpg',
      description: 'Peaking blocks built around squat, bench press, and deadlift PRs with percentage-based wave loading.',
      features: ['4-Day SBD Specialization', 'Form Video Review Twice Monthly', '1RM Peak Taper Week'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-home-workout',
      name: 'Home Workout Zero-Gym',
      category: 'Home',
      badge: 'No Gym Needed',
      duration: '8 Weeks',
      price: 1299,
      oldPrice: 1799,
      rating: 4.7,
      reviews: 378,
      image: 'images/Training Plan/plan-home-workout.jpg',
      description: 'Calisthenics, band work, and optional dumbbell progressions tailored for apartments and tight schedules.',
      features: ['35-Min Express Workouts', 'Bodyweight & Band Tracks', 'Travel-Friendly Substitutions'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-womens-fitness',
      name: "Women's Fitness & Sculpt",
      category: 'Lifestyle',
      badge: 'Glute & Core',
      duration: '12 Weeks',
      price: 2299,
      oldPrice: 2899,
      rating: 4.9,
      reviews: 432,
      image: 'images/Training Plan/plan-womens-fitness.jpg',
      description: 'Toning-focused strength training emphasizing posterior chain, posture, core stability, and lean muscle.',
      features: ['4-Day Glute & Upper Balance', 'Pelvic & Core Mobility Flow', 'Bi-Weekly Form Feedback'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-advanced',
      name: 'Advanced PPL Split',
      category: 'Muscle Gain',
      badge: 'Intermediate+',
      duration: '12 Weeks',
      price: 2999,
      oldPrice: 3799,
      rating: 4.8,
      reviews: 264,
      image: 'images/Training Plan/plan-advanced.jpg',
      description: 'High-frequency Push/Pull/Legs split utilizing myo-reps, drop sets, and lagging body-part specialization.',
      features: ['6-Day High-Volume PPL', 'Intensity Technique Guide', 'PR Tracking Logbook'],
      actionType: 'subscribe',
    },
    {
      id: 'tr-athlete',
      name: 'Pro Athlete Conditioning',
      category: 'Strength',
      badge: 'Elite Tier',
      duration: '16 Weeks',
      price: 4499,
      oldPrice: 5499,
      rating: 5.0,
      reviews: 147,
      image: 'images/Training Plan/plan-athlete.jpg',
      description: 'Explosive power, plyometrics, rotational core, and anaerobic engine work for competitive athletes.',
      features: ['1-on-1 Monthly Strategy Call', 'Sprint & Plyo Programming', 'Recovery & Mobility Protocol'],
      actionType: 'subscribe',
    },
  ],

  diet: [
    {
      id: 'dt-weight-loss',
      name: 'Weight Loss Calorie Deficit',
      category: 'Fat Loss',
      badge: 'Bestseller',
      duration: '8 Weeks',
      price: 1499,
      oldPrice: 1999,
      rating: 4.9,
      reviews: 590,
      image: 'images/Diet plans/diet-weight-loss.jpg',
      description: 'Sustainable Indian home-cooked deficit menus engineered to drop body fat without crushing hunger.',
      features: ['1,500–1,900 kcal Custom Tiers', 'Roti, Dal & Rice Swaps', 'Grocery & Prep Checklist'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-muscle-gain',
      name: 'Muscle Gain Lean Bulk',
      category: 'Muscle Gain',
      badge: 'Clean Surplus',
      duration: '12 Weeks',
      price: 2499,
      oldPrice: 3199,
      rating: 4.8,
      reviews: 412,
      image: 'images/Diet plans/diet-muscle-gain.jpg',
      description: 'Controlled +300 kcal lean surplus with nutrient-timed carbs around workouts for quality mass.',
      features: ['2.0 g/kg Protein Macros', 'Pre & Post-Workout Fueling', 'Bi-Weekly Macro Adjustments'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-vegetarian',
      name: 'Vegetarian High-Protein',
      category: 'Plant-Forward',
      badge: 'India Favorite',
      duration: '12 Weeks',
      price: 2199,
      oldPrice: 2799,
      rating: 4.9,
      reviews: 628,
      image: 'images/Diet plans/diet-vegetarian.jpg',
      description: 'Hit 130g+ daily protein effortlessly using paneer, soya chunks, Greek yogurt, lentils, and whey.',
      features: ['100% Pure Veg Recipes', '130–160 g Protein Blueprint', '15-Min Tiffin Meal Options'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-vegan',
      name: 'Vegan Plant-Powered',
      category: 'Plant-Forward',
      badge: 'Dairy Free',
      duration: '8 Weeks',
      price: 1999,
      oldPrice: 2499,
      rating: 4.7,
      reviews: 195,
      image: 'images/Diet plans/diet-vegan.jpg',
      description: 'Complete amino-acid pairing using tofu, tempeh, chickpeas, quinoa, and plant protein isolates.',
      features: ['Zero Dairy / Animal Products', 'B12, Iron & Omega Guide', '30+ High-Protein Recipes'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-keto',
      name: 'Keto Metabolic Reset',
      category: 'Fat Loss',
      badge: 'Low Carb',
      duration: '8 Weeks',
      price: 2299,
      oldPrice: 2899,
      rating: 4.6,
      reviews: 238,
      image: 'images/Diet plans/diet-keto.jpg',
      description: 'Structured under-30g net carb protocol with electrolyte balancing to avoid keto fatigue.',
      features: ['Veg & Non-Veg Keto Tracks', 'Electrolyte Hydration Plan', 'Dining-Out Survival Guide'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-high-protein',
      name: 'High-Protein Macro Pro',
      category: 'Performance',
      badge: 'Athlete Spec',
      duration: '12 Weeks',
      price: 2599,
      oldPrice: 3299,
      rating: 4.9,
      reviews: 341,
      image: 'images/Diet plans/diet-high-protein.jpg',
      description: 'Flexible IIFYM macro coaching with carb-cycling days tailored for body recomposition.',
      features: ['Training vs Rest Day Macros', '40+ Macro-Verified Meals', 'Weekly Coach Check-In'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-budget',
      name: 'Student Budget Gains',
      category: 'Performance',
      badge: 'Value Pick',
      duration: '8 Weeks',
      price: 999,
      oldPrice: 1499,
      rating: 4.8,
      reviews: 514,
      image: 'images/Diet plans/diet-budget.jpg',
      description: 'Maximize protein-per-rupee using eggs, oats, soya, peanuts, curd, and smart hostel/PG hacks.',
      features: ['Under ₹180/Day Food Budget', 'Hostel Kettle & Induction Meals', 'No Fancy Supplements Needed'],
      actionType: 'subscribe',
    },
    {
      id: 'dt-bulking',
      name: 'Hardgainer Clean Bulking',
      category: 'Muscle Gain',
      badge: '3,400+ kcal',
      duration: '12 Weeks',
      price: 2399,
      oldPrice: 2999,
      rating: 4.8,
      reviews: 276,
      image: 'images/Diet plans/diet-bulking.jpg',
      description: 'Calorie-dense whole-food smoothies and digestive-friendly meals built for fast metabolisms.',
      features: ['800 kcal Homemade Shakes', 'Gut-Friendly Meal Spacing', 'Strength Gain Tracking'],
      actionType: 'subscribe',
    },
  ],

  protein: [
    {
      id: 'pr-bio-whey',
      name: 'MuscleForge Bio-Whey Concentrate',
      brand: 'MuscleForge',
      category: 'Whey Concentrate',
      flavour: 'Rich Milk Chocolate',
      weight: '1 kg (30 Servings)',
      badge: '25g Protein',
      price: 2699,
      oldPrice: 3299,
      rating: 4.9,
      reviews: 742,
      image: 'images/Protein Power/whey-protein.jpg',
      description: 'Enhanced with digestive enzymes for rapid absorption, zero added sugar, and creamy mixability.',
      specs: ['MuscleForge', 'Rich Milk Chocolate', '1 kg'],
      actionType: 'cart',
    },
    {
      id: 'pr-pure-isolate',
      name: 'ApexNutra PureIso 90 Whey Isolate',
      brand: 'ApexNutra',
      category: 'Whey Isolate',
      flavour: 'Belgian Dark Cocoa',
      weight: '1 kg (33 Servings)',
      badge: '27g Protein',
      price: 4299,
      oldPrice: 4999,
      rating: 4.9,
      reviews: 418,
      image: 'images/Protein Power/whey-isolate.jpg',
      description: 'Ultra-filtered 90% cross-flow microfiltered whey isolate with <0.5g lactose and 6.2g BCAAs.',
      specs: ['ApexNutra', 'Belgian Dark Cocoa', '1 kg'],
      actionType: 'cart',
    },
    {
      id: 'pr-casein',
      name: 'Gold Standard Vanilla Whey & Casein',
      brand: 'Optimum Nutrition',
      category: 'Casein',
      flavour: 'Vanilla Ice Cream',
      weight: '907 g (29 Servings)',
      badge: 'Sustained Release',
      price: 3599,
      oldPrice: 4199,
      rating: 4.8,
      reviews: 203,
      image: 'images/Protein Power/casein-protein.jpg',
      description: '24g premium protein per scoop with 5.5g BCAAs for post-workout and overnight muscle recovery.',
      specs: ['Optimum Nutrition', 'Vanilla Ice Cream', '907 g'],
      actionType: 'cart',
    },
    {
      id: 'pr-plant',
      name: 'TerraPlant Pea & Brown Rice Blend',
      brand: 'TerraPlant',
      category: 'Plant Protein',
      flavour: 'Natural Earthy Cocoa',
      weight: '1 kg (28 Servings)',
      badge: '100% Vegan',
      price: 2199,
      oldPrice: 2699,
      rating: 4.7,
      reviews: 315,
      image: 'images/Protein Power/plant-protein.jpg',
      description: 'Smooth, non-chalky dual plant protein delivering a complete PDCAAS 1.0 amino acid profile.',
      specs: ['TerraPlant', 'Natural Cocoa', '1 kg'],
      actionType: 'cart',
    },
    {
      id: 'pr-mass-gainer',
      name: 'Titan XL Clean Mass Gainer',
      brand: 'Life Pro Titan',
      category: 'Mass Gainer',
      flavour: 'Creamy Strawberry Choco',
      weight: '3 kg (20 Servings)',
      badge: '750 kcal/Srv',
      price: 2899,
      oldPrice: 3599,
      rating: 4.7,
      reviews: 389,
      image: 'images/Protein Power/mass-gainer.jpg',
      description: 'Dynamic-absorption carbohydrate matrix paired with whey protein for clean size and recovery.',
      specs: ['Life Pro Titan', 'Creamy Choco', '3 kg'],
      actionType: 'cart',
    },
    {
      id: 'pr-hydro',
      name: 'Hydro 100 Hydrolysed Whey Isolate',
      brand: 'Cellgenix',
      category: 'Whey Isolate',
      flavour: 'Swiss Milk Chocolate',
      weight: '900 g (30 Servings)',
      badge: 'Ultra Fast',
      price: 5999,
      oldPrice: 6999,
      rating: 4.9,
      reviews: 164,
      image: 'images/Protein Power/hydro-whey.jpg',
      description: 'Pre-digested hydrolysed whey isolate with zero added sugar and zero fats for rapid recovery.',
      specs: ['Cellgenix', 'Swiss Chocolate', '900 g'],
      actionType: 'cart',
    },
    {
      id: 'pr-raw-whey',
      name: 'The Whole Truth Raw Whey Concentrate',
      brand: 'The Whole Truth',
      category: 'Whey Concentrate',
      flavour: 'Unflavoured',
      weight: '1 kg (33 Servings)',
      badge: 'Zero Additives',
      price: 1899,
      oldPrice: 2299,
      rating: 4.8,
      reviews: 521,
      image: 'images/Protein Power/raw-whey.jpg',
      description: '26g protein & 6.4g BCAAs per scoop—100% clean unflavoured whey with zero sweeteners or fillers.',
      specs: ['The Whole Truth', 'Unflavoured', '1 kg'],
      actionType: 'cart',
    },
    {
      id: 'pr-recovery-blend',
      name: 'Waxy Whey 2 kg + 100% Creatine Stack',
      brand: 'Bodybuilders Pro',
      category: 'Whey Concentrate',
      flavour: 'Strawberry Milkshake',
      weight: '2 kg + 300 g Creatine',
      badge: 'Combo Stack',
      price: 4899,
      oldPrice: 5799,
      rating: 4.9,
      reviews: 287,
      image: 'images/Protein Power/recovery-whey.jpg',
      description: '2 kg instant-mix whey protein bundled with 300 g pure micronized creatine monohydrate.',
      specs: ['Bodybuilders Pro', 'Strawberry', '2.3 kg Combo'],
      actionType: 'cart',
    },
  ],
};

const TESTIMONIALS_DATA = [
  {
    name: 'Rohan Kulkarni',
    city: 'Pune • Dropped 11 kg in 12 Weeks',
    initials: 'RK',
    rating: 5,
    quote: 'The Fat Loss Shred training split + Vegetarian High-Protein diet made hitting 140g protein on home food effortless. Zero guesswork.',
  },
  {
    name: 'Meera Nair',
    city: 'Kochi • Home Gym Builder',
    initials: 'MN',
    rating: 5,
    quote: 'Ordered the Rubber Hex Dumbbells and FID Adjustable Bench. Packaging was rock-solid and the knurling feels like a commercial studio.',
  },
  {
    name: 'Vikramaditya Singh',
    city: 'Delhi • Powerlifter (185 kg Squat)',
    initials: 'VS',
    rating: 5,
    quote: 'ApexNutra PureIso mixes cleanly in cold water with zero bloating, and the 10 mm lever belt added instant confidence on heavy triples.',
  },
];

/* ==========================================================================
   CORE RUNTIME & UTILITIES
   ========================================================================== */

const formatINR = (amount) =>
  `${SITE_CONFIG.currency}${Number(amount).toLocaleString('en-IN')}`;

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '★' : '') + '☆'.repeat(empty);
};

/* Find any item across all 4 catalogs by id */
function findCatalogItemById(id) {
  for (const [group, list] of Object.entries(CATALOG_DATA)) {
    const found = list.find((item) => item.id === id);
    if (found) return { ...found, catalogGroup: group };
  }
  return null;
}

/* Brand name hydration across navbar, footer, and title */
function hydrateBrandName() {
  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });
  document.querySelectorAll('[data-brand-initials]').forEach((el) => {
    el.textContent = SITE_CONFIG.brandInitials;
  });
  document.querySelectorAll('[data-brand-email]').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    if (el.tagName === 'A') el.href = `mailto:${SITE_CONFIG.email}`;
  });
  document.querySelectorAll('[data-brand-phone]').forEach((el) => {
    el.textContent = SITE_CONFIG.phone;
  });
  document.querySelectorAll('[data-brand-address]').forEach((el) => {
    el.textContent = SITE_CONFIG.address;
  });
  if (document.title.includes('IronPulse') && SITE_CONFIG.brandName !== 'IronPulse') {
    document.title = document.title.replaceAll('IronPulse', SITE_CONFIG.brandName);
  }
}

/* Styled image fallback when user hasn't added local /images/*.jpg yet */
window.handleImageError = function (imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied === 'true') return;
  imgEl.dataset.fallbackApplied = 'true';
  const parent = imgEl.parentElement;
  if (!parent) return;

  const altText = imgEl.getAttribute('alt') || 'Fitness Product';
  const srcPath = imgEl.getAttribute('src') || 'images/placeholder.jpg';

  const fallback = document.createElement('div');
  fallback.className = 'img-fallback';
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', altText);
  fallback.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>
    </svg>
    <span class="img-fallback-label">${escapeHtml(altText)}</span>
    <span class="img-fallback-file">${escapeHtml(srcPath)}</span>
  `;
  imgEl.replaceWith(fallback);
};

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* Toast notifications */
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

/* ==========================================================================
   LOCALSTORAGE SHOPPING CART
   ========================================================================== */
const Cart = {
  getItems() {
    try {
      const raw = localStorage.getItem(SITE_CONFIG.cartStorageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  saveItems(items) {
    try {
      localStorage.setItem(SITE_CONFIG.cartStorageKey, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
    this.updateUI();
  },

  add(itemId) {
    const product = findCatalogItemById(itemId);
    if (!product) return;

    const items = this.getItems();
    const existing = items.find((i) => i.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        meta: product.duration || product.weight || product.category,
        actionType: product.actionType,
        qty: 1,
      });
    }
    this.saveItems(items);

    const badge = document.getElementById('cart-count');
    if (badge) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }

    const label = product.actionType === 'subscribe' ? 'Subscribed' : 'Added to cart';
    showToast(`${label}: ${product.name}`);
  },

  updateQty(itemId, delta) {
    let items = this.getItems();
    items = items
      .map((item) => (item.id === itemId ? { ...item, qty: item.qty + delta } : item))
      .filter((item) => item.qty > 0);
    this.saveItems(items);
  },

  remove(itemId) {
    const items = this.getItems().filter((item) => item.id !== itemId);
    this.saveItems(items);
  },

  clear() {
    this.saveItems([]);
  },

  updateUI() {
    const items = this.getItems();
    const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.querySelectorAll('#cart-count').forEach((badge) => {
      badge.textContent = totalCount;
    });

    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total-amount');
    const checkoutBtn = document.getElementById('cart-checkout-btn');

    if (totalEl) totalEl.textContent = formatINR(totalAmount);
    if (checkoutBtn) checkoutBtn.disabled = items.length === 0;

    if (!listEl) return;

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty">
          <p style="font-size:1.1rem;font-weight:700;color:var(--text-primary);margin-bottom:6px;">Your bag is empty</p>
          <p style="font-size:0.88rem;">Add gym gear, supplements, or training/diet plans to get started.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = items
      .map(
        (item) => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="handleImageError(this)" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${escapeHtml(item.name)}</div>
          <div class="cart-item-meta">${escapeHtml(item.meta)} • ${formatINR(item.price)}</div>
          <div class="cart-item-controls">
            <div class="qty-group">
              <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="-1" aria-label="Decrease quantity">-</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${escapeHtml(item.id)}" data-qty-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-remove-id="${escapeHtml(item.id)}">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');
  },
};

/* ==========================================================================
   CARD RENDERING & CATALOG FILTERING
   ========================================================================== */
function createProductCardHTML(item) {
  const isPlan = item.actionType === 'subscribe';
  const btnText = isPlan ? 'Subscribe' : 'Add to Cart';
  const btnClass = isPlan ? 'btn btn-accent-orange btn-sm' : 'btn btn-primary btn-sm';
  const metaLeft = item.brand || item.duration || item.category;
  const metaRight = item.weight || (isPlan ? item.category : 'In Stock');

  const specsHTML = item.specs
    ? `<div class="card-specs">${item.specs.map((s) => `<span class="spec-pill">${escapeHtml(s)}</span>`).join('')}</div>`
    : '';

  const featuresHTML = item.features
    ? `<ul class="plan-features">${item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
    : '';

  return `
    <article class="product-card reveal" data-tilt>
      <div class="card-media">
        ${item.badge ? `<span class="card-badge">${escapeHtml(item.badge)}</span>` : ''}
        <button type="button" class="card-quickview-btn" data-quickview-id="${escapeHtml(item.id)}">Quick View</button>
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="handleImageError(this)" />
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span>${escapeHtml(metaLeft)}</span>
          <span>${escapeHtml(metaRight)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(item.name)}</h3>
        <p class="card-desc">${escapeHtml(item.description)}</p>
        ${specsHTML}
        ${featuresHTML}
        <div class="card-rating" aria-label="Rated ${item.rating} out of 5">
          <span class="stars" aria-hidden="true">${renderStars(item.rating)}</span>
          <span class="rating-value">${item.rating.toFixed(1)}</span>
          <span class="rating-count">(${item.reviews})</span>
        </div>
        <div class="card-footer">
          <div class="price-block">
            <span class="price-current">${formatINR(item.price)}</span>
            ${item.oldPrice ? `<span class="price-old">${formatINR(item.oldPrice)}</span>` : ''}
          </div>
          <button type="button" class="${btnClass}" data-add-cart="${escapeHtml(item.id)}">${btnText}</button>
        </div>
      </div>
    </article>
  `;
}

function initCatalogPage(pageKey) {
  const gridEl = document.getElementById('catalog-grid');
  if (!gridEl || !CATALOG_DATA[pageKey]) return;

  const items = CATALOG_DATA[pageKey];
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const filterWrap = document.getElementById('catalog-filters');
  const countEl = document.getElementById('catalog-count');

  // Build unique category filter chips dynamically
  const categories = ['All', ...new Set(items.map((item) => item.category))];
  let activeCategory = 'All';

  if (filterWrap) {
    filterWrap.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-chip ${cat === 'All' ? 'is-active' : ''}" data-filter="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>`
      )
      .join('');

    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeCategory = btn.dataset.filter;
      filterWrap.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderFiltered();
    });
  }

  function renderFiltered() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const sortMode = sortSelect?.value || 'featured';

    let filtered = items.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const searchable = `${item.name} ${item.description} ${item.brand || ''} ${item.flavour || ''} ${item.category}`.toLowerCase();
      return matchesCat && searchable.includes(query);
    });

    if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    if (sortMode === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${items.length} results`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <h3 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:8px;">No Matches Found</h3>
          <p>Try clearing your search term or switching category filters.</p>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered.map(createProductCardHTML).join('');
    observeScrollReveals();
    initTiltCards();
  }

  searchInput?.addEventListener('input', renderFiltered);
  sortSelect?.addEventListener('change', renderFiltered);
  renderFiltered();
}

/* Home Page Sections: Featured Products, Testimonials, & About Me */
function initHomePage() {
  const featuredGrid = document.getElementById('featured-products-grid');
  if (featuredGrid) {
    const featuredIds = [
      'eq-hex-dumbbells',
      'pr-bio-whey',
      'tr-fat-loss',
      'dt-vegetarian',
      'eq-bench',
      'pr-pure-isolate',
      'tr-muscle-gain',
      'eq-kettlebell',
    ];
    const featuredItems = featuredIds.map(findCatalogItemById).filter(Boolean);
    featuredGrid.innerHTML = featuredItems.map(createProductCardHTML).join('');
  }

  const testimonialGrid = document.getElementById('testimonials-grid');
  if (testimonialGrid) {
    testimonialGrid.innerHTML = TESTIMONIALS_DATA.map(
      (t) => `
      <article class="testimonial-card reveal">
        <div class="stars" aria-label="${t.rating} out of 5 stars">${renderStars(t.rating)}</div>
        <p class="testimonial-quote">"${escapeHtml(t.quote)}"</p>
        <div class="testimonial-author">
          <div class="author-avatar" aria-hidden="true">${escapeHtml(t.initials)}</div>
          <div>
            <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(t.name)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(t.city)}</div>
          </div>
        </div>
      </article>`
    ).join('');
  }

  initAboutMeSection();
  initHeroEffects();
}

function initAboutMeSection() {
  const nameEl = document.getElementById('founder-name');
  const roleEl = document.getElementById('founder-role');
  const bioEl = document.getElementById('founder-bio');
  const photoEl = document.getElementById('founder-photo');
  const countersEl = document.getElementById('about-counters');
  const achievementsEl = document.getElementById('achievements-grid');

  if (!achievementsEl) return;

  if (nameEl) nameEl.textContent = FOUNDER_DATA.name;
  if (roleEl) roleEl.textContent = FOUNDER_DATA.role;
  if (bioEl) bioEl.textContent = FOUNDER_DATA.bio;
  if (photoEl) {
    photoEl.src = FOUNDER_DATA.photo;
    photoEl.alt = `${FOUNDER_DATA.name} — ${FOUNDER_DATA.role}`;
  }

  if (countersEl) {
    countersEl.innerHTML = FOUNDER_DATA.counters
      .map(
        (c) => `
      <div class="counter-box reveal">
        <div class="counter-num" data-counter="${c.target}" data-suffix="${escapeHtml(c.suffix)}">0${escapeHtml(c.suffix)}</div>
        <div class="counter-label">${escapeHtml(c.label)}</div>
      </div>`
      )
      .join('');
  }

  achievementsEl.innerHTML = ACHIEVEMENTS_DATA.map(
    (ach, idx) => `
    <article class="achievement-card reveal" tabindex="0" role="button" aria-pressed="false" aria-label="${escapeHtml(ach.title)} (${escapeHtml(ach.year)}). Press Enter or click to flip for details." data-achievement-idx="${idx}">
      <div class="achievement-face achievement-face--front">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="achievement-year">${escapeHtml(ach.year)}</span>
          <span class="achievement-icon" aria-hidden="true">${ach.icon}</span>
        </div>
        <div>
          <h3 class="achievement-title">${escapeHtml(ach.title)}</h3>
          <p class="achievement-subtitle">${escapeHtml(ach.subtitle)}</p>
        </div>
        <span class="achievement-flip-cue">Click to Flip ↻</span>
      </div>
      <div class="achievement-face achievement-face--back">
        <span class="achievement-year">${escapeHtml(ach.year)} Milestone</span>
        <p class="achievement-detail">${escapeHtml(ach.detail)}</p>
        <div class="achievement-metric">${escapeHtml(ach.metric)}</div>
      </div>
    </article>`
  ).join('');

  achievementsEl.addEventListener('click', (e) => {
    const card = e.target.closest('.achievement-card');
    if (!card) return;
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  });

  achievementsEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.achievement-card');
      if (!card) return;
      e.preventDefault();
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    }
  });
}

/* ==========================================================================
   HERO TYPING, PARALLAX & ANIMATED COUNTERS
   ========================================================================== */
function initHeroEffects() {
  const typingEl = document.getElementById('hero-typing');
  if (typingEl) {
    const words = ['STRENGTH', 'ENDURANCE', 'DISCIPLINE', 'PHYSIQUE'];
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;

    const tick = () => {
      const current = words[wordIndex];
      if (deleting) {
        charIndex--;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 65);
      } else {
        charIndex++;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 105);
      }
    };
    setTimeout(tick, 1800);
  }

  const gridBg = document.querySelector('.hero-bg-grid');
  if (gridBg && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'scroll',
      () => {
        const offset = Math.min(window.scrollY * 0.18, 120);
        gridBg.style.transform = `translateY(${offset}px)`;
      },
      { passive: true }
    );
  }
}

function animateCounter(el) {
  if (el.dataset.animated === 'true') return;
  el.dataset.animated = 'true';
  const target = Number(el.dataset.counter || 0);
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(target * eased);
    el.textContent = `${val.toLocaleString('en-IN')}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ==========================================================================
   MODALS, DRAWER, TILT, RIPPLE & SCROLL REVEAL
   ========================================================================== */
function openQuickView(itemId) {
  const item = findCatalogItemById(itemId);
  const modal = document.getElementById('quickview-modal');
  const body = document.getElementById('quickview-body');
  const backdrop = document.getElementById('modal-backdrop');
  if (!item || !modal || !body || !backdrop) return;

  const isPlan = item.actionType === 'subscribe';
  const extras = item.features
    ? `<ul class="plan-features">${item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`
    : item.specs
    ? `<div class="card-specs">${item.specs.map((s) => `<span class="spec-pill">${escapeHtml(s)}</span>`).join('')}</div>`
    : '';

  body.innerHTML = `
    <div class="modal-media">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" onerror="handleImageError(this)" />
    </div>
    <div class="modal-details">
      <div class="card-meta-row">
        <span>${escapeHtml(item.brand || item.duration || item.category)}</span>
        <span>${escapeHtml(item.weight || item.category)}</span>
      </div>
      <h2 style="font-family:var(--font-display);font-size:2rem;line-height:1.05;text-transform:uppercase;">${escapeHtml(item.name)}</h2>
      <div class="card-rating">
        <span class="stars">${renderStars(item.rating)}</span>
        <span class="rating-value">${item.rating.toFixed(1)}</span>
        <span class="rating-count">(${item.reviews} verified reviews)</span>
      </div>
      <p style="color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(item.description)}</p>
      ${extras}
      <div style="display:flex;align-items:center;gap:16px;margin-top:auto;padding-top:14px;border-top:1px solid var(--border-subtle);">
        <div class="price-block">
          <span class="price-current" style="font-size:2rem;">${formatINR(item.price)}</span>
          ${item.oldPrice ? `<span class="price-old">${formatINR(item.oldPrice)}</span>` : ''}
        </div>
        <button type="button" class="btn ${isPlan ? 'btn-accent-orange' : 'btn-primary'}" style="flex:1;" data-add-cart="${escapeHtml(item.id)}" data-close-quickview>
          ${isPlan ? 'Subscribe Now' : 'Add to Cart'}
        </button>
      </div>
    </div>
  `;

  modal.classList.add('is-open');
  backdrop.classList.add('is-open');
  document.body.classList.add('is-modal-open');
}

function closeOverlays() {
  document.getElementById('cart-drawer')?.classList.remove('is-open');
  document.getElementById('quickview-modal')?.classList.remove('is-open');
  document.getElementById('modal-backdrop')?.classList.remove('is-open');
  document.body.classList.remove('is-modal-open');
}

function openCartDrawer() {
  closeOverlays();
  document.getElementById('cart-drawer')?.classList.add('is-open');
  document.getElementById('modal-backdrop')?.classList.add('is-open');
  document.body.classList.add('is-modal-open');
}

function observeScrollReveals() {
  const targets = document.querySelectorAll('.reveal:not(.is-visible), [data-counter]:not([data-animated="true"])');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => {
      el.classList.add('is-visible');
      if (el.dataset.counter) animateCounter(el);
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        if (el.dataset.counter) animateCounter(el);
        obs.unobserve(el);
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

function initTiltCards() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-7px) perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initGlobalInteractions() {
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('primary-nav');

  // Sticky navbar & back-to-top visibility
  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 24);
      backToTop?.classList.toggle('is-visible', y > 360);
    },
    { passive: true }
  );

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile menu toggle
  hamburger?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', String(Boolean(isOpen)));
    document.body.classList.toggle('is-nav-open', Boolean(isOpen));
  });

  // Delegated click handler for cart, quick-view, ripple, and overlays
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple';
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.querySelector('.ripple')?.remove();
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 620);
    }

    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      Cart.add(addBtn.dataset.addCart);
      if (addBtn.hasAttribute('data-close-quickview')) closeOverlays();
      return;
    }

    const qvBtn = e.target.closest('[data-quickview-id]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickviewId);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      Cart.updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
      return;
    }

    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      Cart.remove(removeBtn.dataset.removeId);
      return;
    }

    if (e.target.closest('#open-cart-btn')) {
      openCartDrawer();
      return;
    }

    if (
      e.target.closest('#close-cart-btn') ||
      e.target.closest('#close-quickview-btn') ||
      e.target.id === 'modal-backdrop'
    ) {
      closeOverlays();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOverlays();
      if (navLinks?.classList.contains('is-open')) {
        navLinks.classList.remove('is-open');
        hamburger?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('is-nav-open');
      }
    }
  });

  // Cart checkout simulation
  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    const items = Cart.getItems();
    if (items.length === 0) return;
    const total = items.reduce((s, i) => s + i.price * i.qty, 0);
    Cart.clear();
    closeOverlays();
    showToast(`Order confirmed (${formatINR(total)})! Dispatch details sent.`);
  });

  // Footer newsletter submission
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        showToast(`Subscribed ${input.value.trim()} to ${SITE_CONFIG.brandName} Drops!`);
        input.value = '';
      }
    });
  });
}

/* Bootstrapping */
document.addEventListener('DOMContentLoaded', () => {
  hydrateBrandName();
  Cart.updateUI();
  initGlobalInteractions();

  const page = document.body.dataset.page;
  if (page === 'home') {
    initHomePage();
  } else if (CATALOG_DATA[page]) {
    initCatalogPage(page);
  }

  observeScrollReveals();
  initTiltCards();
});
