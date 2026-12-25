/* ============================================================
   لانش بوكس — بيانات الموقع (عربي / English)
   كل صنف له id ثابت، وصورته في images/items/<id>.svg
   ============================================================ */

/* أنواع العيش اللي تظهر لما تختار صنف */
const BREADS = [
  { id: 'fino',        name: 'فينو',  en: 'Fino roll' },
  { id: 'kaiser',      name: 'كيزر',  en: 'Kaiser roll' },
  { id: 'baladi',      name: 'بلدي',  en: 'Baladi flatbread' },
  { id: 'white-bread', name: 'أبيض',  en: 'White bread' },
  { id: 'syrian',      name: 'سوري',  en: 'Syrian flatbread' },
  { id: 'toast',       name: 'توست',  en: 'Toast' }
];

const NO_BREAD = { id: '', name: 'بدون عيش', en: 'No bread' };

/* الأقسام: كل قسم فيه مجموعات، وكل مجموعة فيها أصناف */
const CATEGORIES = [
  {
    id: 'meats',
    name: 'اللحوم', en: 'Meat',
    tagline: 'سجق، كبدة، برجر، كفتة وفراخ',
    taglineEn: 'Sausage, liver, burgers, kofta and chicken',
    breads: ['fino', 'kaiser', 'baladi', 'white-bread', 'syrian', 'toast'],
    groups: [
      {
        name: 'لحوم', en: 'Beef',
        items: [
          { id: 'sausage',     name: 'سجق',       en: 'Sausage' },
          { id: 'liver',       name: 'كبدة',      en: 'Beef liver' },
          { id: 'beef-burger', name: 'برجر لحمة', en: 'Beef burger' },
          { id: 'kofta',       name: 'كفتة',      en: 'Kofta' }
        ]
      },
      {
        name: 'الفراخ', en: 'Chicken',
        items: [
          { id: 'pane',           name: 'فراخ بانيه',   en: 'Breaded chicken cutlet' },
          { id: 'strips',         name: 'فراخ ستريبس',  en: 'Chicken strips' },
          { id: 'chicken-burger', name: 'برجر فراخ',    en: 'Chicken burger' }
        ]
      }
    ]
  },
  {
    id: 'cheese',
    name: 'الجبن', en: 'Cheese',
    tagline: 'بيضاء، رومي، شيدر، موتزاريلا، كريمي',
    taglineEn: 'White, roumi, cheddar, mozzarella, cream',
    breads: ['fino', 'kaiser', 'baladi', 'white-bread'],
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'cheese-white',      name: 'جبنة بيضاء',      en: 'White cheese' },
          { id: 'cheese-roumy',      name: 'جبنة رومي',       en: 'Roumi cheese' },
          { id: 'cheese-cheddar',    name: 'جبنة شيدر',       en: 'Cheddar' },
          { id: 'cheese-mozzarella', name: 'جبنة موتزاريلا',  en: 'Mozzarella' },
          { id: 'cheese-creamy',     name: 'جبنة كريمي',      en: 'Cream cheese' }
        ]
      }
    ]
  },
  {
    id: 'sandwiches',
    name: 'السندوتشات', en: 'Sandwiches',
    tagline: 'سندوتشات جاهزة بالعيش اللي تختاره',
    taglineEn: 'Ready sandwiches with the bread you pick',
    breads: ['fino', 'kaiser', 'baladi', 'white-bread', 'syrian', 'toast'],
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'sand-shawarma', name: 'ساندوتش شاورما فراخ',       en: 'Chicken shawarma sandwich' },
          { id: 'sand-shish',    name: 'ساندوتش شيش طاووق',         en: 'Shish tawook sandwich' },
          { id: 'sand-kibda',    name: 'ساندوتش كبدة إسكندراني',    en: 'Alexandrian liver sandwich' },
          { id: 'sand-tuna',     name: 'ساندوتش تونة',              en: 'Tuna sandwich' },
          { id: 'sand-pastirma', name: 'ساندوتش بسطرمة بالبيض',     en: 'Pastirma and egg sandwich' },
          { id: 'sand-halloumi', name: 'ساندوتش حلومي مشوي',        en: 'Grilled halloumi sandwich' },
          { id: 'sand-fries',    name: 'ساندوتش بطاطس',             en: 'Fries sandwich' },
          { id: 'sand-taameya',  name: 'ساندوتش طعمية',             en: 'Falafel sandwich' }
        ]
      }
    ]
  },
  {
    id: 'hot',
    name: 'البطاطس والأصناف الساخنة', en: 'Hot sides',
    tagline: 'بطاطس، فول، طعمية، مسقعة، بيض',
    taglineEn: 'Fries, fava beans, falafel, moussaka, eggs',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'fries',      name: 'بطاطس',      en: 'French fries' },
          { id: 'foul',       name: 'فول',        en: 'Fava beans' },
          { id: 'taameya',    name: 'طعمية',      en: 'Falafel' },
          { id: 'moussaka',   name: 'مسقعة',      en: 'Moussaka' },
          { id: 'fried-egg',  name: 'بيض مقلي',   en: 'Fried egg' },
          { id: 'boiled-egg', name: 'بيض مسلوق',  en: 'Boiled egg' }
        ]
      }
    ]
  },
  {
    id: 'bread',
    name: 'العيش', en: 'Bread',
    tagline: 'توست، فينو، أبيض، بلدي، سوري، كايزر',
    taglineEn: 'Toast, fino, white, baladi, Syrian, kaiser',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'toast',       name: 'توست',      en: 'Toast' },
          { id: 'fino',        name: 'فينو',      en: 'Fino roll' },
          { id: 'white-bread', name: 'عيش أبيض',  en: 'White bread' },
          { id: 'baladi',      name: 'عيش بلدي',  en: 'Baladi flatbread' },
          { id: 'syrian',      name: 'عيش سوري',  en: 'Syrian flatbread' },
          { id: 'kaiser',      name: 'كايزر',     en: 'Kaiser roll' }
        ]
      }
    ]
  },
  {
    id: 'bakery',
    name: 'المخبوزات', en: 'Bakery',
    tagline: 'الفرن الأفرنجي: بقسماط، باتيه، كرواسون',
    taglineEn: 'Date biscotti, puff pastry, croissant',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'baskout-bajwa',  name: 'بقسماط بعجوة',      en: 'Date biscotti' },
          { id: 'baskout-malban', name: 'بقسماط بملبن',      en: 'Turkish delight biscotti' },
          { id: 'pate',           name: 'باتيه',             en: 'Puff pastry' },
          { id: 'croissant',      name: 'كرواسون',           en: 'Croissant' },
          { id: 'danish',         name: 'دانش بالشوكولاتة',  en: 'Chocolate danish' },
          { id: 'cinnamon-roll',  name: 'سينابون',           en: 'Cinnamon roll' }
        ]
      }
    ]
  },
  {
    id: 'sweets',
    name: 'الحلويات', en: 'Sweets',
    tagline: 'بسكويت، كيكة، مصاصة، بونبوني',
    taglineEn: 'Biscuits, cake, lollipop, candy',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'biscuit-plain', name: 'بسكويت سادة',           en: 'Plain biscuit' },
          { id: 'biscuit-choco', name: 'بسكويت بالشوكولاتة',    en: 'Chocolate biscuit' },
          { id: 'cake',          name: 'كيكة',                  en: 'Cake slice' },
          { id: 'lollipop',      name: 'مصاصة',                 en: 'Lollipop' },
          { id: 'candy',         name: 'بونبوني',               en: 'Candy' }
        ]
      }
    ]
  },
  {
    id: 'juices',
    name: 'العصائر', en: 'Juices',
    tagline: 'فريش أو معلبات',
    taglineEn: 'Fresh or canned',
    groups: [
      {
        name: 'فريش', en: 'Fresh',
        items: [
          { id: 'juice-orange', name: 'عصير برتقال فريش', en: 'Fresh orange juice' },
          { id: 'juice-mango',  name: 'عصير مانجو فريش',  en: 'Fresh mango juice' },
          { id: 'juice-apple',  name: 'عصير تفاح فريش',   en: 'Fresh apple juice' }
        ]
      },
      {
        name: 'معلبات وكرتون', en: 'Canned and cartons',
        items: [
          { id: 'can-orange', name: 'عصير برتقال معلب',  en: 'Canned orange juice' },
          { id: 'can-mango',  name: 'عصير مانجو معلب',   en: 'Canned mango juice' },
          { id: 'box-apple',  name: 'عصير تفاح كرتون',   en: 'Apple juice box' }
        ]
      }
    ]
  },
  {
    id: 'fruits',
    name: 'الفواكه', en: 'Fruit',
    tagline: 'فاكهة الموسم طازة',
    taglineEn: 'Fresh seasonal fruit',
    groups: [
      {
        name: '', en: '',
        items: [
          { id: 'apple',      name: 'تفاحة',   en: 'Apple' },
          { id: 'banana',     name: 'موزة',    en: 'Banana' },
          { id: 'orange',     name: 'برتقالة', en: 'Orange' },
          { id: 'grapes',     name: 'عنب',     en: 'Grapes' },
          { id: 'watermelon', name: 'بطيخ',    en: 'Watermelon' },
          { id: 'strawberry', name: 'فراولة',  en: 'Strawberry' },
          { id: 'mango',      name: 'مانجو',   en: 'Mango' },
          { id: 'dates',      name: 'تمر',     en: 'Dates' }
        ]
      }
    ]
  }
];
