/* ============================================================
   لانش بوكس — بيانات الموقع (عربي / English)
   كل صنف له id ثابت، وصورته في images/items/<id>.svg
   الأسعار والسعرات كلها في جدول واحد تحت اسم PRICING
   ============================================================ */

/* ============================================================
   ✏️  جدول الأسعار والسعرات الحرارية — عدّل الأرقام هنا فقط
   price = سعر القطعة الواحدة بالجنيه المصري
   kcal  = السعرات الحرارية للقطعة الواحدة
   (كل الأرقام تقديرية من السوق المصري — عدّلها بأسعارك الحقيقية)
   ============================================================ */
/* رقم البناء — بيتربط بكل ملفات الموقع عشان المتصفح مايفضلش يقرا نسخة قديمة من الكاش.
   زوّده مع كل بناء جديد (نفس الرقم اللي في index.html ?v=). */
const BUILD_VERSION = '5.8';

const PRICING = {
  /* ---- فرع الفراخ ---- */
  'chicken-burger':    { price: 18, kcal: 190 },
  'chicken-kofta':     { price: 16, kcal: 170 },
  'chicken-shawarma':  { price: 18, kcal: 180 },
  'nuggets':           { price: 15, kcal: 160 },
  'pane':              { price: 20, kcal: 200 },
  'shish-tawook':      { price: 20, kcal: 190 },
  'chicken-luncheon':  { price: 8,  kcal: 90  },
  'turkey':            { price: 10, kcal: 80  },

  /* ---- فرع اللحوم الحمراء ---- */
  'sausage':           { price: 12, kcal: 200 },
  'kofta':             { price: 18, kcal: 220 },
  'kibbeh':            { price: 15, kcal: 180 },
  'liver-alexandrian': { price: 18, kcal: 160 },
  'liver-fried':       { price: 15, kcal: 170 },
  'beef-shawarma':     { price: 20, kcal: 210 },
  'hawawshi-full':     { price: 30, kcal: 420 },
  'hawawshi-half':     { price: 18, kcal: 230 },
  'hawawshi-mini':     { price: 10, kcal: 140 },
  'sambousek':         { price: 10, kcal: 120 },
  'hot-dog':           { price: 10, kcal: 150 },
  'pastirma':          { price: 12, kcal: 110 },
  'luncheon':          { price: 8,  kcal: 90  },

  /* ---- فرع الأسماك ---- */
  'shrimp':            { price: 35, kcal: 140 },
  'calamari':          { price: 28, kcal: 160 },
  'fish-fillet':       { price: 25, kcal: 180 },
  'tuna':              { price: 18, kcal: 130 },

  /* ---- الجبن ---- */
  'cheese-roumy':      { price: 12, kcal: 90 },
  'cheese-flamank':    { price: 10, kcal: 80 },
  'cheese-cheddar':    { price: 10, kcal: 85 },
  'cheese-white':      { price: 8,  kcal: 70 },
  'cheese-baramili':   { price: 12, kcal: 90 },
  'cheese-labneh':     { price: 8,  kcal: 60 },

  /* ---- الخبز والأطباق ---- */
  'fino-medium':       { price: 4,  kcal: 130 },
  'fino-french':       { price: 6,  kcal: 160 },
  'fino-petit':        { price: 3,  kcal: 90  },
  'kaiser':            { price: 5,  kcal: 150 },
  'white-bread':       { price: 3,  kcal: 120 },
  'baladi':            { price: 3,  kcal: 140 },
  'whole-grain':       { price: 5,  kcal: 130 },
  'syrian':            { price: 5,  kcal: 160 },
  'white-small':       { price: 2,  kcal: 80  },
  'toast':             { price: 4,  kcal: 70  },
  'toast-shapes':      { price: 6,  kcal: 90  },
  'plate-small':       { price: 5,  kcal: 0   },
  'plate-medium':      { price: 8,  kcal: 0   },
  'plate-large':       { price: 12, kcal: 0   },

  /* ---- البطاطس والفول والطعمية ---- */
  'foul':              { price: 8,  kcal: 120 },
  'taameya':           { price: 6,  kcal: 90  },
  'fries':             { price: 10, kcal: 190 },
  'fries-sticks':      { price: 10, kcal: 180 },
  'chips':             { price: 8,  kcal: 150 },
  'boiled-egg':        { price: 6,  kcal: 70  },
  'fried-egg':         { price: 8,  kcal: 90  },
  'egg-pastirma':      { price: 12, kcal: 130 },
  'baba-ghanoush':     { price: 10, kcal: 80  },

  /* ---- مخبوزات الفرن ---- */
  'cupcake-choco':     { price: 12, kcal: 210 },
  'cupcake':           { price: 10, kcal: 180 },
  'baskout-bajwa':     { price: 10, kcal: 120 },
  'baskout-malban':    { price: 10, kcal: 130 },
  'croissant':         { price: 10, kcal: 200 },
  'croissant-choco':   { price: 12, kcal: 240 },
  'croissant-cheese':  { price: 12, kcal: 230 },
  'pate-white':        { price: 12, kcal: 180 },
  'pate-roumy':        { price: 14, kcal: 200 },
  'pate':              { price: 10, kcal: 160 },
  'pate-pastirma':     { price: 14, kcal: 210 },
  'mini-pizza':        { price: 15, kcal: 220 },
  'donut':             { price: 10, kcal: 230 },
  'cookie':            { price: 8,  kcal: 120 },
  'baskout-plain':     { price: 8,  kcal: 110 },
  'cake':              { price: 15, kcal: 250 },
  'cake-orange':       { price: 15, kcal: 230 },

  /* ---- البيتزا (قطعة) ---- */
  'pizza-tuna':        { price: 25, kcal: 250 },
  'pizza-beef':        { price: 25, kcal: 280 },
  'pizza-sausage':     { price: 22, kcal: 240 },
  'pizza-shrimp':      { price: 30, kcal: 260 },
  'pizza-chicken':     { price: 25, kcal: 270 },

  /* ---- الفواكه ---- */
  'apple':             { price: 10, kcal: 70 },
  'orange':            { price: 7,  kcal: 60 },
  'banana':            { price: 8,  kcal: 90 },
  'strawberry':        { price: 15, kcal: 45 },
  'mandarin':          { price: 7,  kcal: 40 },
  'dates':             { price: 8,  kcal: 80 },
  'kiwi':              { price: 10, kcal: 45 },
  'pear':              { price: 10, kcal: 80 },
  'guava':             { price: 8,  kcal: 60 },
  'fruit-salad':       { price: 20, kcal: 120 },

  /* ---- العصائر الفريش ---- */
  'juice-orange':         { price: 15, kcal: 120 },
  'juice-lemon':          { price: 12, kcal: 90  },
  'juice-mango':          { price: 18, kcal: 130 },

  /* ---- العصائر المعلبة ---- */
  'can-apple':         { price: 12, kcal: 110 },
  'can-orange':        { price: 12, kcal: 110 },
  'can-guava':         { price: 12, kcal: 110 },
  'can-pear':          { price: 12, kcal: 110 },
  'can-mandarin':      { price: 12, kcal: 110 },
  'can-banana-milk':   { price: 15, kcal: 150 },
  'can-choco-milk':    { price: 15, kcal: 160 },
  'can-date-milk':     { price: 15, kcal: 150 },
  'can-strawberry-milk': { price: 15, kcal: 150 },

  /* ---- منتجات الألبان ---- */
  'yogurt-fruit':      { price: 8,  kcal: 130 },
  'yogurt-plain':      { price: 6,  kcal: 90  },
  'rice-pudding':      { price: 10, kcal: 180 },
  'om-ali':            { price: 20, kcal: 320 },

  /* ---- الخضروات والسلطات ---- */
  'cucumber':          { price: 5,  kcal: 15 },
  'carrot':            { price: 5,  kcal: 20 },
  'cherry-tomato':     { price: 8,  kcal: 20 },
  'green-salad':       { price: 10, kcal: 40 },
  'tahini':            { price: 8,  kcal: 90 },
  'mayo':              { price: 5,  kcal: 60 },
  'coleslaw':          { price: 8,  kcal: 80 },
  'ketchup':           { price: 4,  kcal: 20 },

  /* ---- حلويات السوبر ماركت ---- */
  'gum':               { price: 3,  kcal: 5   },
  'candy':             { price: 3,  kcal: 20  },
  'chocolate':         { price: 10, kcal: 130 },
  'lollipop':          { price: 3,  kcal: 25  },
  'biscuit-choco':     { price: 8,  kcal: 120 },
  'chips-bag':         { price: 10, kcal: 160 },
  'cheetos':           { price: 10, kcal: 160 },
  'damti':             { price: 5,  kcal: 90  },
  'lik-rolls':         { price: 5,  kcal: 90  },
  'jelly-cola':        { price: 5,  kcal: 70  },
  'todo':              { price: 15, kcal: 180 },
  'molto':             { price: 15, kcal: 220 },
  'oreo':              { price: 10, kcal: 140 },

  /* ---- المياه ---- */
  'water-250':         { price: 3,  kcal: 0 },
  'water-600':         { price: 5,  kcal: 0 },
  'water-1l':          { price: 8,  kcal: 0 },

  /* ---- سندوتشات جاهزة (حجم موحد + سلطة) ---- */
  'rs-burger':         { price: 30, kcal: 430 },
  'rs-shawarma':       { price: 30, kcal: 420 },
  'rs-beef-shawarma':  { price: 35, kcal: 460 },
  'rs-liver':          { price: 25, kcal: 380 },
  'rs-taameya':        { price: 15, kcal: 320 },
  'rs-foul':           { price: 12, kcal: 300 },
  'rs-fries':          { price: 15, kcal: 340 },
  'rs-tuna':           { price: 25, kcal: 380 },
  'rs-halloumi':       { price: 25, kcal: 400 },
  'rs-roumy':          { price: 20, kcal: 360 },
  'rs-sausage':        { price: 20, kcal: 400 },
  'rs-kofta':          { price: 25, kcal: 430 },
  'rs-shish':          { price: 30, kcal: 420 }
};
/* ========================================================== */

/* الخبز اللي يظهر تحت كل صنف في اللحوم والجبن والبطاطس (من قسم الخبز) */
const BREAD_IDS = [
  'fino-medium', 'fino-french', 'fino-petit', 'kaiser', 'white-bread', 'baladi',
  'whole-grain', 'syrian', 'white-small', 'toast', 'toast-shapes'
];

/* الأطباق اللي تظهر تحت كل صنف (من قسم الخبز برضه) */
const PLATE_IDS = ['plate-small', 'plate-medium', 'plate-large'];

/* أنواع السلطة اللي تظهر لما تختار سندوتش (من قسم الخضروات والسلطات) */
const SALAD_IDS = ['cucumber', 'carrot', 'cherry-tomato', 'green-salad', 'tahini', 'mayo', 'coleslaw', 'ketchup'];

/* ============================================================
   حجم كل خبز / طبق: كمية الصنف اللي بياخدها
   الفينو الفرنساوي طويل ورفيع فبياخد كمية أكبر من الرغيف العادي،
   والبيتي بان صغير فبياخد أقل — والسعر والسعرات بيتحسبوا على الأساس ده.
   1.00 = الكمية القياسية (سعر الصنف زي ما هو في PRICING)
   ============================================================ */
const BREAD_META = {
  'fino-medium':  { portion: 1.00 },  // فينو متوسط — القياسي
  'fino-french':  { portion: 1.35 },  // فينو فرنساوي — طويل وبياخد كمية أكبر
  'fino-petit':   { portion: 0.80 },  // بيتي بان — صغير
  'kaiser':       { portion: 1.05 },  // كيذر — أكبر شوية
  'white-bread':  { portion: 0.90 },
  'baladi':       { portion: 1.10 },
  'whole-grain':  { portion: 1.00 },
  'syrian':       { portion: 1.15 },  // عيش سوري — رفيع وبيتلف
  'white-small':  { portion: 0.70 },
  'toast':        { portion: 0.85 },
  'toast-shapes': { portion: 0.90 },
  /* الأطباق: الطبق الكبير بياخد كمية أكبر */
  'plate-small':  { portion: 0.80 },
  'plate-medium': { portion: 1.00 },
  'plate-large':  { portion: 1.40 }
};

/* صور الأصناف: كل صنف ليه صورة (اسم الملف جوه images/items) */
const PHOTOS = {
  'apple': 'apple',
  'baba-ghanoush': 'baba-ghanoush',
  'baladi': 'bread-baladi',
  'banana': 'banana',
  'baskout-bajwa': 'biscotti',
  'baskout-malban': 'biscotti',
  'baskout-plain': 'biscotti',
  'beef-shawarma': 'shawarma-beef',
  'biscuit-choco': 'biscuit',
  'boiled-egg': 'boiled-egg',
  'cake': 'cake',
  'cake-orange': 'cake',
  'calamari': 'calamari',
  'can-apple': 'juice-can',
  'can-banana-milk': 'milk-drink',
  'can-choco-milk': 'milk-drink',
  'can-date-milk': 'milk-drink',
  'can-guava': 'juice-can',
  'can-mandarin': 'juice-can',
  'can-orange': 'juice-can',
  'can-pear': 'juice-can',
  'can-strawberry-milk': 'milk-drink',
  'candy': 'candy',
  'carrot': 'carrot',
  'cheese-baramili': 'cheese-white',
  'cheese-cheddar': 'cheese-cheddar',
  'cheese-flamank': 'cheese-soft',
  'cheese-labneh': 'labneh',
  'cheese-roumy': 'cheese-roumy',
  'cheese-white': 'cheese-white',
  'cheetos': 'cheetos',
  'cherry-tomato': 'cherry-tomato',
  'chicken-burger': 'burger-chicken',
  'chicken-kofta': 'kofta-chicken',
  'chicken-luncheon': 'luncheon',
  'chicken-shawarma': 'shawarma-chicken',
  'chips': 'chips',
  'chips-bag': 'chips-bag',
  'chocolate': 'chocolate',
  'cola': 'cola',
  'coleslaw': 'coleslaw',
  'cookie': 'cookie',
  'croissant': 'croissant',
  'croissant-cheese': 'croissant',
  'croissant-choco': 'croissant',
  'cucumber': 'cucumber',
  'cupcake': 'cupcake',
  'cupcake-choco': 'cupcake',
  'damti': 'crackers',
  'dates': 'dates',
  'donut': 'donut',
  'egg-pastirma': 'egg-pastirma',
  'fino-french': 'bread-fino',
  'fino-medium': 'bread-fino',
  'fino-petit': 'bread-fino',
  'fish-fillet': 'fish',
  'foul': 'foul',
  'fried-egg': 'fried-egg',
  'fries': 'mashed-potato',
  'fries-sticks': 'fries',
  'fruit-salad': 'fruit-salad',
  'green-salad': 'green-salad',
  'guava': 'guava',
  'gum': 'candy',
  'hawawshi-full': 'hawawshi',
  'hawawshi-half': 'hawawshi',
  'hawawshi-mini': 'hawawshi',
  'hot-dog': 'hotdog',
  'jelly-cola': 'jelly',
  'juice-lemon': 'juice-lemon',
  'juice-mango': 'juice-mango',
  'juice-orange': 'juice-orange',
  'kaiser': 'bread-kaiser',
  'ketchup': 'ketchup',
  'kibbeh': 'kibbeh',
  'kiwi': 'kiwi',
  'kofta': 'kofta-beef',
  'lik-rolls': 'wafer',
  'liver-alexandrian': 'liver',
  'liver-fried': 'liver',
  'lollipop': 'lollipop',
  'luncheon': 'luncheon',
  'mandarin': 'mandarin',
  'mayo': 'mayo',
  'mini-pizza': 'mini-pizza',
  'molto': 'wafer',
  'nuggets': 'nuggets',
  'om-ali': 'om-ali',
  'orange': 'orange',
  'oreo': 'biscuit',
  'pane': 'pane',
  'pastirma': 'pastirma',
  'pate': 'puff-pastry',
  'pate-pastirma': 'puff-pastry',
  'pate-roumy': 'puff-pastry',
  'pate-white': 'puff-pastry',
  'pear': 'pear',
  'pizza-beef': 'pizza-slice',
  'pizza-chicken': 'pizza-chicken',
  'pizza-sausage': 'pizza-slice',
  'pizza-shrimp': 'pizza-seafood',
  'pizza-tuna': 'pizza-slice',
  'plate-large': 'plate',
  'plate-medium': 'plate',
  'plate-small': 'plate',
  'rice-pudding': 'rice-pudding',
  'rs-beef-shawarma': 'shawarma-beef',
  'rs-burger': 'burger-chicken',
  'rs-foul': 'foul',
  'rs-fries': 'fries',
  'rs-halloumi': 'cheese-white',
  'rs-kofta': 'kofta-beef',
  'rs-liver': 'liver',
  'rs-roumy': 'cheese-roumy',
  'rs-sausage': 'sausage',
  'rs-shawarma': 'shawarma-chicken',
  'rs-shish': 'shish',
  'rs-taameya': 'falafel',
  'rs-tuna': 'tuna',
  'sambousek': 'sambousek',
  'sausage': 'sausage',
  'shish-tawook': 'shish',
  'shrimp': 'shrimp',
  'strawberry': 'strawberry',
  'syrian': 'bread-syrian',
  'taameya': 'falafel',
  'tahini': 'tahini',
  'toast': 'bread-toast',
  'toast-shapes': 'bread-toast',
  'tuna': 'tuna',
  'turkey': 'turkey-slices',
  'water-1l': 'water-bottle',
  'water-250': 'water-bottle',
  'water-600': 'water-bottle',
  'white-bread': 'bread-white',
  'white-small': 'bread-white',
  'whole-grain': 'bread-wholegrain',
  'yogurt-fruit': 'yogurt',
  'yogurt-plain': 'yogurt'
};

/* كمية الحشو بالجرام للسندوتش القياسي (على فينو متوسط ×1.00) — بتتضاعف بنسبة العيش:
   بيتي بان ×0.80 · كيذر ×1.05 · فينو فرنساوي ×1.35 · طبق كبير ×1.40
   وسعر أي سندوتش = (الجرام ÷ 100) × سعر الـ100 جرام + سعر العيش + السلطة. */
const GRAMS = {
  /* لحوم وفراخ */
  'chicken-burger': 100, 'chicken-kofta': 90, 'chicken-shawarma': 90, 'nuggets': 80,
  'pane': 100, 'shish-tawook': 100, 'chicken-luncheon': 50, 'turkey': 50,
  'sausage': 70, 'kofta': 90, 'kibbeh': 80, 'liver-alexandrian': 80,
  'liver-fried': 80, 'beef-shawarma': 90, 'hawawshi-full': 120, 'hawawshi-half': 60,
  'hawawshi-mini': 40, 'sambousek': 60, 'hot-dog': 70, 'pastirma': 40,
  'luncheon': 50, 'shrimp': 80, 'calamari': 80, 'fish-fillet': 100, 'tuna': 70,
  /* جبن */
  'cheese-roumy': 50, 'cheese-flamank': 50, 'cheese-cheddar': 45,
  'cheese-white': 60, 'cheese-baramili': 60, 'cheese-labneh': 60,
  /* بطاطس وفول */
  'foul': 90, 'taameya': 80, 'fries': 90, 'fries-sticks': 70, 'chips': 40,
  'boiled-egg': 60, 'fried-egg': 60, 'egg-pastirma': 70, 'baba-ghanoush': 70
};

/* سعر إضافة السلطة جوه السندوتش (أقل من سعر الطبق الكامل بتاعها) */
const SALAD_ADD = {
  'cucumber': 2, 'carrot': 2, 'cherry-tomato': 3, 'green-salad': 3,
  'tahini': 4, 'mayo': 3, 'coleslaw': 3, 'ketchup': 2
};

/* ترتيب الأقسام في صفحة الفهرس: ٧ أقسام يمين و٧ شمال،
   من اليمين للشمال في الصف الأول: اللحوم ← العصائر، وهكذا.
   عدّل الترتيب من السطر ده بس. */
/* ترتيب الأقسام بالأهمية (زي ما نادر حدده، ٣ في كل صف):
   صف ١: اللحوم · الجبن · البطاطس والفول
   صف ٢: البيتزا · مخبوزات · منتجات ألبان
   صف ٣: فواكه · سلطات وصوصات · خبز وأطباق
   صف ٤: حلويات من ماركت · العصائر · المياه
   صف ٥: سندوتشات جاهزة · لانش بوكس جاهز */
const SECTION_ORDER = ['meat', 'cheese', 'sides', 'pizza', 'bakery', 'dairy', 'fruits',
                       'salads', 'bread', 'sweets', 'juices', 'water', 'ready', 'readybox'];

/* عدد الأقسام المهمة اللي تاخد العمود اليمين (٤ صفوف)، والباقي بيكمّل
   في العمود الشمال كصفوف تالية. غيّر الرقم ده لو عايز ٧/٧ أو أي تقسيم. */
const INDEX_RIGHT_COUNT = 4;
/* عدد الأقسام الأخيرة اللي بتظهر كدوائر جنب بعض في آخر الفهرس */
const INDEX_ROUND_COUNT = 2;
/* التوصيل — الرسوم زي ما نادر حددها */
const DELIVERY = {
  fee: 20,                 // جنيه — للمنزل أو العمل
  schoolFreeFrom: '07:00', // باب المدرسة مجانًا من
  schoolFreeTo: '08:30',   // لحد
  times: ['06:30', '07:00', '07:15', '07:30', '07:45', '08:00', '08:15', '08:30',
          '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'],
  areaAr: 'أكتوبر، الشيخ زايد، حدائق الأهرام، حدائق أكتوبر، والمنطقة الصناعية بأكتوبر.',
  areaEn: '6th of October, Sheikh Zayed, Hadayek Al Ahram, Hadayek October and the October industrial zone.'
};

/* الأقسام: كل قسم فيه مجموعات، وكل مجموعة فيها أصناف */
const CATEGORIES = [
  {
    id: 'meat',
    name: 'اللحوم', en: 'Meat',
    branchNav: true,
    tagline: 'فراخ، لحوم حمراء وأسماك',
    taglineEn: 'Chicken, red meat and fish',
    sandwichable: true,
    groups: [
      {
        name: 'فراخ', en: 'Chicken',
        items: [
          { id: 'chicken-burger',   name: 'برجر فراخ',     en: 'Chicken burger' },
          { id: 'chicken-kofta',    name: 'كفتة فراخ',     en: 'Chicken kofta' },
          { id: 'chicken-shawarma', name: 'شاورما فراخ',   en: 'Chicken shawarma' },
          { id: 'nuggets',          name: 'ناجتس',         en: 'Chicken nuggets' },
          { id: 'pane',             name: 'بانيه',         en: 'Breaded chicken cutlet' },
          { id: 'shish-tawook',     name: 'شيش طاووق',     en: 'Shish tawook' },
          { id: 'chicken-luncheon', name: 'لانشون فراخ',   en: 'Chicken luncheon' },
          { id: 'turkey',           name: 'تركي',          en: 'Turkey slices' }
        ]
      },
      {
        name: 'لحوم حمراء', en: 'Red meat',
        items: [
          { id: 'sausage',           name: 'سجق',              en: 'Sausage' },
          { id: 'kofta',             name: 'كفتة',             en: 'Kofta' },
          { id: 'kibbeh',            name: 'كبيبة',            en: 'Kibbeh' },
          { id: 'liver-alexandrian', name: 'كبدة إسكندراني',   en: 'Alexandrian liver' },
          { id: 'liver-fried',       name: 'كبدة مقلية',       en: 'Fried liver' },
          { id: 'beef-shawarma',     name: 'شاورما لحمة',      en: 'Beef shawarma' },
          { id: 'hawawshi-full',     name: 'رغيف حواوشي',      en: 'Hawawshi loaf', noBread: true },
          { id: 'hawawshi-half',     name: 'نصف رغيف حواوشي',  en: 'Half hawawshi', noBread: true },
          { id: 'hawawshi-mini',     name: 'ميني حواوشي',      en: 'Mini hawawshi', noBread: true },
          { id: 'sambousek',         name: 'سمبوسة لحمة مفرومة', en: 'Minced beef sambousek', noBread: true },
          { id: 'hot-dog',           name: 'سوسيس',            en: 'Sausage hot dog' },
          { id: 'pastirma',          name: 'بسطرمة',           en: 'Pastirma' },
          { id: 'luncheon',          name: 'لانشون',           en: 'Luncheon meat' }
        ]
      },
      {
        name: 'أسماك', en: 'Fish',
        items: [
          { id: 'shrimp',      name: 'جمبري',      en: 'Shrimp' },
          { id: 'calamari',    name: 'كاليماري',   en: 'Calamari' },
          { id: 'fish-fillet', name: 'سمك فيليه',  en: 'Fish fillet' },
          { id: 'tuna',        name: 'تونة',       en: 'Tuna' }
        ]
      }
    ]
  },
  {
    id: 'cheese',
    name: 'الجبن', en: 'Cheese',
    tagline: 'رومي، فلمنك، شيدر، بيضا، براميلي، لبنة',
    taglineEn: 'Roumi, flamank, cheddar, white, baramili, labneh',
    sandwichable: true,
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'cheese-roumy',    name: 'جبن رومي',     en: 'Roumi cheese' },
          { id: 'cheese-flamank',  name: 'جبن فلمنك',    en: 'Flamank cheese' },
          { id: 'cheese-cheddar',  name: 'جبن شيدر',     en: 'Cheddar cheese' },
          { id: 'cheese-white',    name: 'جبنة بيضا',    en: 'White cheese' },
          { id: 'cheese-baramili', name: 'جبنة براميلي', en: 'Baramili cheese' },
          { id: 'cheese-labneh',   name: 'جبنة لبنة',    en: 'Labneh' }
        ]
      }
    ]
  },
  {
    id: 'bread',
    short: 'خبز وأطباق', shortEn: 'Bread & plates',
    name: 'الخبز والأطباق', en: 'Bread and plates',
    tagline: 'فينو، كيذر، بلدي، سوري، توست والأطباق',
    taglineEn: 'Fino, kaiser, baladi, Syrian, toast and plates',
    groups: [
      {
        name: 'خبز', en: 'Bread',
        items: [
          { id: 'fino-medium',  name: 'فينو حجم متوسط',  en: 'Medium fino roll' },
          { id: 'fino-french',  name: 'فينو فرنساوي',    en: 'French fino roll' },
          { id: 'fino-petit',   name: 'فينو بيتي بان',   en: 'Petit pain fino' },
          { id: 'kaiser',       name: 'كيذر',            en: 'Kaiser roll' },
          { id: 'white-bread',  name: 'عيش أبيض',        en: 'White bread' },
          { id: 'baladi',       name: 'عيش أسمر بلدي',   en: 'Baladi brown bread' },
          { id: 'whole-grain',  name: 'عيش حبة كاملة',   en: 'Whole grain bread' },
          { id: 'syrian',       name: 'عيش سوري',        en: 'Syrian flatbread' },
          { id: 'white-small',  name: 'عيش أبيض صغير',   en: 'Small white roll' },
          { id: 'toast',        name: 'توست',            en: 'Toast slices' },
          { id: 'toast-shapes', name: 'توست أشكال',      en: 'Shaped toast' }
        ]
      },
      {
        name: 'أطباق', en: 'Plates',
        items: [
          { id: 'plate-small',  name: 'طبق صغير',  en: 'Small plate' },
          { id: 'plate-medium', name: 'طبق متوسط', en: 'Medium plate' },
          { id: 'plate-large',  name: 'طبق كبير',  en: 'Large plate' }
        ]
      }
    ]
  },
  {
    id: 'sides',
    short: 'البطاطس والفول', shortEn: 'Potato & beans',
    name: 'البطاطس والفول', en: 'Potato and beans',
    tagline: 'فول، طعمية، بطاطس وبيض',
    taglineEn: 'Fava beans, falafel, potato and eggs',
    sandwichable: true,
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'foul',          name: 'فول',               en: 'Fava beans' },
          { id: 'taameya',       name: 'طعمية',             en: 'Falafel' },
          { id: 'fries',         name: 'بطاطس بيوريه مهروسة', en: 'Mashed potato puree' },
          { id: 'fries-sticks',  name: 'بطاطس محمرة صوابع', en: 'Fried potato sticks' },
          { id: 'chips',         name: 'بطاطس شيبس',        en: 'Potato chips' },
          { id: 'boiled-egg',    name: 'بيض مسلوق',         en: 'Boiled egg' },
          { id: 'fried-egg',     name: 'بيض مقلي',          en: 'Fried egg' },
          { id: 'egg-pastirma',  name: 'بيض بالبسطرمة',     en: 'Egg with pastirma' },
          { id: 'baba-ghanoush', name: 'بابا غنوج',         en: 'Baba ghanoush' }
        ]
      }
    ]
  },
  {
    id: 'bakery',
    short: 'مخبوزات', shortEn: 'Bakery',
    name: 'مخبوزات الفرن', en: 'Bakery',
    tagline: 'كرواسون، باتيه، كيك، بقسماط',
    taglineEn: 'Croissant, puff pastry, cake, biscotti',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'cupcake-choco',    name: 'كب كيك شوكولاته',      en: 'Chocolate cupcake' },
          { id: 'cupcake',          name: 'كب كيك',               en: 'Cupcake' },
          { id: 'baskout-bajwa',    name: 'بقسماط بعجوة',         en: 'Date biscotti' },
          { id: 'baskout-malban',   name: 'بقسماط بملبن',         en: 'Turkish delight biscotti' },
          { id: 'croissant',        name: 'كرواسون ساده',         en: 'Plain croissant' },
          { id: 'croissant-choco',  name: 'كرواسون شيكولاته',     en: 'Chocolate croissant' },
          { id: 'croissant-cheese', name: 'كرواسون جبنه',         en: 'Cheese croissant' },
          { id: 'pate-white',       name: 'باتيه جبنه بيضا',      en: 'White cheese puff' },
          { id: 'pate-roumy',       name: 'باتيه جبنه رومي',      en: 'Roumi cheese puff' },
          { id: 'pate',             name: 'باتيه ساده',           en: 'Plain puff pastry' },
          { id: 'pate-pastirma',    name: 'باتيه جبنه و بسطرمه',  en: 'Cheese and pastirma puff' },
          { id: 'mini-pizza',       name: 'ميني بيتزا',           en: 'Mini pizza' },
          { id: 'donut',            name: 'دوناتس',               en: 'Donut' },
          { id: 'cookie',           name: 'كوكيز',                en: 'Cookie' },
          { id: 'baskout-plain',    name: 'بقسماط ساده',          en: 'Plain biscotti' },
          { id: 'cake',             name: 'كيك',                  en: 'Cake slice' },
          { id: 'cake-orange',      name: 'كيك برتقال',           en: 'Orange cake slice' }
        ]
      }
    ]
  },
  {
    id: 'pizza',
    name: 'البيتزا', en: 'Pizza',
    tagline: 'قطعة بيتزا بكل الأنواع',
    taglineEn: 'Pizza by the slice',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'pizza-tuna',    name: 'قطعة بيتزا تونه',         en: 'Tuna pizza slice' },
          { id: 'pizza-beef',    name: 'قطعة بيتزا لحمه',         en: 'Beef pizza slice' },
          { id: 'pizza-sausage', name: 'قطعة بيتزا سوسيس',        en: 'Sausage pizza slice' },
          { id: 'pizza-shrimp',  name: 'قطعة بيتزا جمبرى',        en: 'Shrimp pizza slice' },
          { id: 'pizza-chicken', name: 'قطعة بيتزا تشيكين رانش',  en: 'Chicken ranch pizza slice' }
        ]
      }
    ]
  },
  {
    id: 'fruits',
    short: 'فواكه', shortEn: 'Fruit',
    name: 'الفواكه', en: 'Fruit',
    tagline: 'فاكهة طازة',
    taglineEn: 'Fresh fruit',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'apple',      name: 'تفاح',       en: 'Apple' },
          { id: 'orange',     name: 'برتقال',     en: 'Orange' },
          { id: 'banana',     name: 'موز',        en: 'Banana' },
          { id: 'strawberry', name: 'فراوله',     en: 'Strawberry' },
          { id: 'mandarin',   name: 'يوسفي',      en: 'Mandarin' },
          { id: 'dates',      name: 'تمر',        en: 'Dates' },
          { id: 'kiwi',       name: 'كيوى',       en: 'Kiwi' },
          { id: 'pear',       name: 'كمثرى',      en: 'Pear' },
          { id: 'guava',      name: 'جوافه',      en: 'Guava' },
          { id: 'fruit-salad', name: 'فروت سلاط', en: 'Fruit salad' }
        ]
      }
    ]
  },
  {
    id: 'juices',
    name: 'العصائر', en: 'Juices',
    branchNav: true,
    tagline: 'فريش أو معلبات',
    taglineEn: 'Fresh or canned',
    groups: [
      {
        name: 'عصائر فريش', en: 'Fresh juices',
        items: [
          { id: 'juice-orange', name: 'برتقال', en: 'Orange juice' },
          { id: 'juice-lemon',  name: 'ليمون',  en: 'Lemon juice' },
          { id: 'juice-mango',  name: 'مانجا',  en: 'Mango juice' }
        ]
      },
      {
        name: 'عصائر معلبة', en: 'Canned juices',
        items: [
          { id: 'can-apple',           name: 'تفاح',           en: 'Apple juice' },
          { id: 'can-orange',          name: 'برتقال',         en: 'Orange juice' },
          { id: 'can-guava',           name: 'جوافه',          en: 'Guava juice' },
          { id: 'can-pear',            name: 'كمثرى',          en: 'Pear juice' },
          { id: 'can-mandarin',        name: 'يوسفي',          en: 'Mandarin juice' },
          { id: 'can-banana-milk',     name: 'موز باللبن',     en: 'Banana milk' },
          { id: 'can-choco-milk',      name: 'شيكولاته باللبن', en: 'Chocolate milk' },
          { id: 'can-date-milk',       name: 'تمر باللبن',     en: 'Date milk' },
          { id: 'can-strawberry-milk', name: 'فراوله باللبن',  en: 'Strawberry milk' }
        ]
      }
    ]
  },
  {
    id: 'dairy',
    short: 'منتجات ألبان', shortEn: 'Dairy',
    name: 'منتجات الألبان', en: 'Dairy',
    tagline: 'زبادي، أرز باللبن، أم علي',
    taglineEn: 'Yogurt, rice pudding, om ali',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'yogurt-fruit', name: 'زبادى فاكهه', en: 'Fruit yogurt' },
          { id: 'yogurt-plain', name: 'زبادى ساده',  en: 'Plain yogurt' },
          { id: 'rice-pudding', name: 'أرز باللبن',  en: 'Rice pudding' },
          { id: 'om-ali',       name: 'ام على',      en: 'Om Ali' }
        ]
      }
    ]
  },
  {
    id: 'salads',
    short: 'سلطات وصوصات', shortEn: 'Salads & sauces',
    name: 'السلطات والصوصات', en: 'Salads and sauces',
    tagline: 'خيار، جزر، سلطة، طحينة، كاتشب، كول سلو',
    taglineEn: 'Cucumber, carrot, salad, tahini, ketchup, coleslaw',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'cucumber',      name: 'خيار',          en: 'Cucumber' },
          { id: 'carrot',        name: 'جزر',           en: 'Carrot' },
          { id: 'cherry-tomato', name: 'طماطم شيرى',    en: 'Cherry tomato' },
          { id: 'green-salad',   name: 'سلطه خضراء',    en: 'Green salad' },
          { id: 'tahini',        name: 'طحينه',         en: 'Tahini dip' },
          { id: 'mayo',          name: 'مايونيز',       en: 'Mayonnaise' },
          { id: 'coleslaw',      name: 'كول سلو',       en: 'Coleslaw' },
          { id: 'ketchup',       name: 'كاتشب',         en: 'Ketchup' }
        ]
      }
    ]
  },
  {
    id: 'sweets',
    short: 'حلويات من ماركت', shortEn: 'Sweets',
    name: 'الحلويات من السوبر ماركت', en: 'Supermarket sweets',
    tagline: 'شيبس، شوكولاته، بسكويت، مصاصة',
    taglineEn: 'Chips, chocolate, biscuits, lollipop',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'gum',           name: 'لبان',              en: 'Chewing gum' },
          { id: 'candy',         name: 'بونبونى',           en: 'Candy' },
          { id: 'chocolate',     name: 'شيكولاته ساده',     en: 'Plain chocolate' },
          { id: 'lollipop',      name: 'مصاصه',             en: 'Lollipop' },
          { id: 'biscuit-choco', name: 'بسكويت بالشوكولاته', en: 'Chocolate biscuit' },
          { id: 'chips-bag',     name: 'شيبس',              en: 'Chips' },
          { id: 'cheetos',       name: 'شيتوس',             en: 'Cheese puffs' },
          { id: 'damti',         name: 'دمتى',              en: 'Damti cake bar' },
          { id: 'lik-rolls',     name: 'ليك رولز',          en: 'Lik rolls' },
          { id: 'jelly-cola',    name: 'جيلى كولا',         en: 'Jelly cola' },
          { id: 'todo',          name: 'تودو',              en: 'Todo wafer' },
          { id: 'molto',         name: 'مولتو',             en: 'Molto croissant' },
          { id: 'oreo',          name: 'اوريو',             en: 'Oreo cookies' }
        ]
      }
    ]
  },
  {
    id: 'water',
    name: 'المياه', en: 'Water',
    tagline: 'زجاجات مياه',
    taglineEn: 'Bottled water',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'water-250', name: 'زجاجه صغيره جدا', en: 'Small bottle (250 ml)' },
          { id: 'water-600', name: 'زجاجه صغيره',     en: 'Bottle (600 ml)' },
          { id: 'water-1l',  name: 'زجاجه لتر',       en: 'Bottle (1 litre)' }
        ]
      }
    ]
  },
  {
    id: 'ready',
    short: 'سندوتشات جاهزة', shortEn: 'Ready sandwiches',
    name: 'السندوتشات الجاهزة', en: 'Ready sandwiches',
    tagline: 'كل السندوتشات بالسلطه — حجم سندوتش موحد',
    taglineEn: 'All sandwiches come with salad — one standard size',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'rs-shawarma',      name: 'ساندوتش شاورما فراخ',   en: 'Chicken shawarma sandwich', bread: 'syrian' },
          { id: 'rs-beef-shawarma', name: 'ساندوتش شاورما لحمة',   en: 'Beef shawarma sandwich', bread: 'syrian' },
          { id: 'rs-liver',         name: 'ساندوتش كبدة إسكندراني', en: 'Alexandrian liver sandwich', bread: 'fino-petit' },
          { id: 'rs-taameya',       name: 'ساندوتش طعمية',         en: 'Falafel sandwich', bread: 'baladi' },
          { id: 'rs-foul',          name: 'ساندوتش فول',           en: 'Fava bean sandwich', bread: 'baladi' },
          { id: 'rs-fries',         name: 'ساندوتش بطاطس',         en: 'Fries sandwich', bread: 'fino-medium' },
          { id: 'rs-tuna',          name: 'ساندوتش تونة',          en: 'Tuna sandwich', bread: 'toast' },
          { id: 'rs-halloumi',      name: 'ساندوتش حلومي',         en: 'Halloumi sandwich', bread: 'kaiser' },
          { id: 'rs-roumy',         name: 'ساندوتش جبنة رومي',     en: 'Roumi cheese sandwich', bread: 'fino-medium' },
          { id: 'rs-sausage',       name: 'ساندوتش سجق',           en: 'Sausage sandwich', bread: 'fino-medium' },
          { id: 'rs-kofta',         name: 'ساندوتش كفتة',          en: 'Kofta sandwich', bread: 'baladi' },
          { id: 'rs-shish',         name: 'ساندوتش شيش طاووق',     en: 'Shish tawook sandwich', bread: 'syrian' },
          { id: 'rs-burger',        name: 'ساندوتش برجر فراخ',     en: 'Chicken burger sandwich', bread: 'kaiser' }
        ]
      }
    ]
  },
  {
    id: 'readybox',
    photo: 'lunch-box',
    short: 'لانش بوكس جاهز', shortEn: 'Ready lunch boxes',
    name: 'أصناف اللانش بوكس الجاهز', en: 'Ready lunch box sets',
    tagline: 'علب جاهزة تختارها وتعدّل فيها',
    taglineEn: 'Ready boxes you can pick and then edit',
    readyBoxes: true,
    groups: []
  }
];

/* ترتيب الأقسام في الفهرس بيتم هنا (٧ يمين / ٧ شمال) */
CATEGORIES.sort(function (a, b) {
  return SECTION_ORDER.indexOf(a.id) - SECTION_ORDER.indexOf(b.id);
});

/* العلب الجاهزة — كل علبة بتتفتح كعلبة جديدة تقدر تعدّل فيها */
const READY_BOXES = [
  {
    id: 'kids-1', name: 'علبة ١ — ساندوتش فراخ', en: 'Box 1 — Chicken sandwich',
    items: [{ id: 'pane', wrap: 'b:fino-medium' }, { id: 'juice-orange' }, { id: 'apple' }]
  },
  {
    id: 'kids-2', name: 'علبة ٢ — ساندوتش جبنة', en: 'Box 2 — Cheese sandwich',
    items: [{ id: 'cheese-cheddar', wrap: 'b:kaiser' }, { id: 'can-apple' }, { id: 'banana' }]
  },
  {
    id: 'kids-3', name: 'علبة ٣ — سجق وزبادي', en: 'Box 3 — Sausage and yogurt',
    items: [{ id: 'sausage', wrap: 'b:fino-medium' }, { id: 'yogurt-fruit' }, { id: 'water-600' }]
  },
  {
    id: 'kids-4', name: 'علبة ٤ — كفتة وسلطة', en: 'Box 4 — Kofta and salad',
    items: [{ id: 'kofta', wrap: 'b:baladi', salad: 'coleslaw' }, { id: 'orange' }, { id: 'water-600' }]
  },
  {
    id: 'kids-5', name: 'علبة ٥ — طعمية وفول', en: 'Box 5 — Falafel and beans',
    items: [{ id: 'taameya', wrap: 'b:baladi', salad: 'tahini' }, { id: 'foul', wrap: 'b:baladi' }, { id: 'cucumber' }]
  },
  {
    id: 'kids-6', name: 'علبة ٦ — تونة وتوست', en: 'Box 6 — Tuna and toast',
    items: [{ id: 'tuna', wrap: 'b:toast', salad: 'green-salad' }, { id: 'juice-lemon' }, { id: 'strawberry' }]
  },
  {
    id: 'kids-7', name: 'علبة ٧ — بطاطس وكيزر', en: 'Box 7 — Fries and kaiser',
    items: [{ id: 'fries', wrap: 'b:kaiser', salad: 'mayo' }, { id: 'juice-orange' }, { id: 'dates' }]
  },
  {
    id: 'kids-8', name: 'علبة ٨ — جبنة بيضا وحبة كاملة', en: 'Box 8 — White cheese and whole grain',
    items: [{ id: 'cheese-white', wrap: 'b:whole-grain' }, { id: 'cherry-tomato' }, { id: 'kiwi' }]
  },
  {
    id: 'kids-9', name: 'علبة ٩ — فطار مصري', en: 'Box 9 — Egyptian breakfast',
    items: [{ id: 'foul', wrap: 'b:baladi' }, { id: 'boiled-egg' }, { id: 'cheese-white', wrap: 'b:white-bread' }, { id: 'juice-lemon' }]
  },
  {
    id: 'kids-10', name: 'علبة ١٠ — حلو وفاكهة', en: 'Box 10 — Sweet and fruit',
    items: [{ id: 'croissant-choco' }, { id: 'juice-mango' }, { id: 'fruit-salad' }]
  }
];
