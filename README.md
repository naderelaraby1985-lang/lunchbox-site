# لانش بوكس — LUNCH BOX

موقع علبة غداء المدرسة: الصفحة الأولى فيها البراند وزرار **«ابدأ اختيار الأصناف»**. تدوس الزرار تظهر كل الأقسام، تدخل القسم تختار الصنف، وكل صنف في اللحوم والجبن والبطاطس بتحتار معاه العيش أو الطبق والسلطة. تجمّع علبة أو أكتر، وفي الآخر فاتورة كاملة بالتوصيل، وبزرار واحد تبعت الطلب على واتساب مكتوب.

عربي بالكامل (RTL) و **English** (LTR) بمفتاح لغة في الهيدر.

كل حاجة محلية: مفيش أي CDN ولا خطوط من الإنترنت، فبيشتغل أوفلاين وسريع.

---

## 1) الملفات

```
lunchbox-site/
├── index.html              الصفحة الوحيدة
├── README.md               الملف ده
├── assets/
│   ├── css/styles.css      التنسيقات
│   └── js/
│       ├── data.js         الأقسام + الأصناف + جدول الأسعار والسعرات + التوصيل + العلب الجاهزة
│       └── app.js          المنطق + رقم الواتساب + نصوص الواجهة
└── images/
    ├── logo.png            اللوجو
    ├── favicon.png         أيقونة التاب
    └── items/              140 رسمة SVG — واحدة لكل صنف
```

---

## 2) تشغيل ونشر الموقع

- **على جهازك:** افتح `index.html` بدبل كليك في أي متصفح.
- **على النت:** ارفع محتويات الفولدر على أي استضافة ملفات ثابتة.

### أسهل طريقة (Netlify Drop)
1. افتح `app.netlify.com/drop`.
2. اسحب فولدر `lunchbox-site` كله وارميه في الصفحة.
3. هيديك لينك زي `lunchbox.netlify.app` تقدر تربط عليه دومين.

### بدائل
- **GitHub Pages:** ارفع محتويات الفولدر على الريبو وفعّل Pages من Settings.
- **استضافة عادية (cPanel / FTP):** ارفع المحتويات جوه `public_html`.

> مهم: `index.html` لازم يبقى في الجذر، مش جوه فولدر زيادة.

---

## 3) رقم الواتساب — المكان الوحيد اللي تغيّره

`assets/js/app.js` أول الملف:

```js
const LUNCHBOX_CONFIG = {
  whatsapp: '201000000000',   // ← رقمك هنا
  businessAr: 'لانش بوكس',
  businessEn: 'LUNCH BOX'
};
```

- الرقم بالصيغة الدولية **بدون + وبدون مسافات** (مثال: `201234567890`).
- **الرقم الحالي مؤقت — لازم تغيّره قبل النشر.**

---

## 4) الأسعار والسعرات الحرارية — جدول واحد

كل الأسعار والسعرات في `assets/js/data.js` جوه كتلة واحدة اسمها `PRICING`:

```js
const PRICING = {
  'sausage': { price: 12, kcal: 200 },
  'kofta':   { price: 18, kcal: 220 },
  ...
};
```

- `price` = سعر **القطعة الواحدة** بالجنيه (الساندوتش أو الطبق سعره = سعر القطعة + سعر العيش/الطبق).
- `kcal` = سعرات القطعة الواحدة.
- **كل الأرقام الحالية تقديرية من السوق المصري** — عدّلها بأسعارك الحقيقية من نفس الجدول، والموقع كله (الكروت، العلبة، الفاتورة، رسالة الواتساب) بيتحدّث لوحده.

### سعر العيش والأطباق
نفس الجدول فيه أسعار الخبز (`fino-medium`، `kaiser`، `baladi` …) والأطباق (`plate-small`، `plate-medium`، `plate-large`).
مثال: سجق 12 + فينو متوسط 4 = الساندوتش يظهر للزبون 16 ج.م.

### التوصيل
```js
const DELIVERY = {
  fee: 20,                 // للمنزل أو العمل
  schoolFreeFrom: '07:00', // باب المدرسة مجانًا من
  schoolFreeTo: '08:30',   // لحد
  ...
};
```
- باب المدرسة **مجانًا من 7:00 لـ 8:30 صباحًا**.
- بره الفترة دي، أو للمنزل أو العمل: 20 ج.م.
- نطاق العمل مكتوب في نفس الكتلة (`areaAr` / `areaEn`) وبيظهر في الرئيسية وفي الفاتورة ورسالة الواتساب.

### جدول الأسعار الكامل (140 صنف) — للمراجعة والتعديل
| القسم | الصنف | English | ملف الصورة | السعر (ج.م) | السعرات |
|---|---|---|---|---|---|
| اللحوم — فراخ | برجر فراخ | Chicken burger | `chicken-burger.jpg` | 18 | 190 |
| اللحوم — فراخ | كفتة فراخ | Chicken kofta | `chicken-kofta.jpg` | 16 | 170 |
| اللحوم — فراخ | شاورما فراخ | Chicken shawarma | `chicken-shawarma.jpg` | 18 | 180 |
| اللحوم — فراخ | ناجتس | Chicken nuggets | `nuggets.jpg` | 15 | 160 |
| اللحوم — فراخ | بانيه | Breaded chicken cutlet | `pane.jpg` | 20 | 200 |
| اللحوم — فراخ | شيش طاووق | Shish tawook | `shish-tawook.jpg` | 20 | 190 |
| اللحوم — فراخ | لانشون فراخ | Chicken luncheon | `chicken-luncheon.jpg` | 8 | 90 |
| اللحوم — فراخ | تركي | Turkey slices | `turkey.jpg` | 10 | 80 |
| اللحوم — لحوم حمراء | سجق | Sausage | `sausage.jpg` | 12 | 200 |
| اللحوم — لحوم حمراء | كفتة | Kofta | `kofta.jpg` | 18 | 220 |
| اللحوم — لحوم حمراء | كبيبة | Kibbeh | `kibbeh.jpg` | 15 | 180 |
| اللحوم — لحوم حمراء | كبدة إسكندراني | Alexandrian liver | `liver-alexandrian.jpg` | 18 | 160 |
| اللحوم — لحوم حمراء | كبدة مقلية | Fried liver | `liver-fried.jpg` | 15 | 170 |
| اللحوم — لحوم حمراء | شاورما لحمة | Beef shawarma | `beef-shawarma.jpg` | 20 | 210 |
| اللحوم — لحوم حمراء | رغيف حواوشي | Hawawshi loaf | `hawawshi-full.jpg` | 30 | 420 |
| اللحوم — لحوم حمراء | نصف رغيف حواوشي | Half hawawshi | `hawawshi-half.jpg` | 18 | 230 |
| اللحوم — لحوم حمراء | ميني حواوشي | Mini hawawshi | `hawawshi-mini.jpg` | 10 | 140 |
| اللحوم — لحوم حمراء | سمبوسة لحمة مفرومة | Minced beef sambousek | `sambousek.jpg` | 10 | 120 |
| اللحوم — لحوم حمراء | سوسيس | Sausage hot dog | `hot-dog.jpg` | 10 | 150 |
| اللحوم — لحوم حمراء | بسطرمة | Pastirma | `pastirma.jpg` | 12 | 110 |
| اللحوم — لحوم حمراء | لانشون | Luncheon meat | `luncheon.jpg` | 8 | 90 |
| اللحوم — أسماك | جمبري | Shrimp | `shrimp.jpg` | 35 | 140 |
| اللحوم — أسماك | كاليماري | Calamari | `calamari.jpg` | 28 | 160 |
| اللحوم — أسماك | سمك فيليه | Fish fillet | `fish-fillet.jpg` | 25 | 180 |
| اللحوم — أسماك | تونة | Tuna | `tuna.jpg` | 18 | 130 |
| الجبن | جبن رومي | Roumi cheese | `cheese-roumy.jpg` | 12 | 90 |
| الجبن | جبن فلمنك | Flamank cheese | `cheese-flamank.jpg` | 10 | 80 |
| الجبن | جبن شيدر | Cheddar cheese | `cheese-cheddar.jpg` | 10 | 85 |
| الجبن | جبنة بيضا | White cheese | `cheese-white.jpg` | 8 | 70 |
| الجبن | جبنة براميلي | Baramili cheese | `cheese-baramili.jpg` | 12 | 90 |
| الجبن | جبنة لبنة | Labneh | `cheese-labneh.jpg` | 8 | 60 |
| الخبز — خبز | فينو حجم متوسط | Medium fino roll | `fino-medium.jpg` | 4 | 130 |
| الخبز — خبز | فينو فرنساوي | French fino roll | `fino-french.jpg` | 6 | 160 |
| الخبز — خبز | فينو بيتي بان | Petit pain fino | `fino-petit.jpg` | 3 | 90 |
| الخبز — خبز | كيذر | Kaiser roll | `kaiser.jpg` | 5 | 150 |
| الخبز — خبز | عيش أبيض | White bread | `white-bread.jpg` | 3 | 120 |
| الخبز — خبز | عيش أسمر بلدي | Baladi brown bread | `baladi.jpg` | 3 | 140 |
| الخبز — خبز | عيش حبة كاملة | Whole grain bread | `whole-grain.jpg` | 5 | 130 |
| الخبز — خبز | عيش سوري | Syrian flatbread | `syrian.jpg` | 5 | 160 |
| الخبز — خبز | عيش أبيض صغير | Small white roll | `white-small.jpg` | 2 | 80 |
| الخبز — خبز | توست | Toast slices | `toast.jpg` | 4 | 70 |
| الخبز — خبز | توست أشكال | Shaped toast | `toast-shapes.jpg` | 6 | 90 |
| الخبز — أطباق | طبق صغير | Small plate | `plate-small.jpg` | 5 | 0 |
| الخبز — أطباق | طبق متوسط | Medium plate | `plate-medium.jpg` | 8 | 0 |
| الخبز — أطباق | طبق كبير | Large plate | `plate-large.jpg` | 12 | 0 |
| البطاطس والفول والطعمية | فول | Fava beans | `foul.jpg` | 8 | 120 |
| البطاطس والفول والطعمية | طعمية | Falafel | `taameya.jpg` | 6 | 90 |
| البطاطس والفول والطعمية | بطاطس مقليه | French fries | `fries.jpg` | 10 | 190 |
| البطاطس والفول والطعمية | بطاطس محمرة صوابع | Fried potato sticks | `fries-sticks.jpg` | 10 | 180 |
| البطاطس والفول والطعمية | بطاطس شيبس | Potato chips | `chips.jpg` | 8 | 150 |
| البطاطس والفول والطعمية | بيض مسلوق | Boiled egg | `boiled-egg.jpg` | 6 | 70 |
| البطاطس والفول والطعمية | بيض مقلي | Fried egg | `fried-egg.jpg` | 8 | 90 |
| البطاطس والفول والطعمية | بيض بالبسطرمة | Egg with pastirma | `egg-pastirma.jpg` | 12 | 130 |
| البطاطس والفول والطعمية | بابا غنوج | Baba ghanoush | `baba-ghanoush.jpg` | 10 | 80 |
| مخبوزات الفرن | كب كيك شوكولاته | Chocolate cupcake | `cupcake-choco.jpg` | 12 | 210 |
| مخبوزات الفرن | كب كيك | Cupcake | `cupcake.jpg` | 10 | 180 |
| مخبوزات الفرن | بقسماط بعجوة | Date biscotti | `baskout-bajwa.jpg` | 10 | 120 |
| مخبوزات الفرن | بقسماط بملبن | Turkish delight biscotti | `baskout-malban.jpg` | 10 | 130 |
| مخبوزات الفرن | كرواسون ساده | Plain croissant | `croissant.jpg` | 10 | 200 |
| مخبوزات الفرن | كرواسون شيكولاته | Chocolate croissant | `croissant-choco.jpg` | 12 | 240 |
| مخبوزات الفرن | كرواسون جبنه | Cheese croissant | `croissant-cheese.jpg` | 12 | 230 |
| مخبوزات الفرن | باتيه جبنه بيضا | White cheese puff | `pate-white.jpg` | 12 | 180 |
| مخبوزات الفرن | باتيه جبنه رومي | Roumi cheese puff | `pate-roumy.jpg` | 14 | 200 |
| مخبوزات الفرن | باتيه ساده | Plain puff pastry | `pate.jpg` | 10 | 160 |
| مخبوزات الفرن | باتيه جبنه و بسطرمه | Cheese and pastirma puff | `pate-pastirma.jpg` | 14 | 210 |
| مخبوزات الفرن | ميني بيتزا | Mini pizza | `mini-pizza.jpg` | 15 | 220 |
| مخبوزات الفرن | دوناتس | Donut | `donut.jpg` | 10 | 230 |
| مخبوزات الفرن | كوكيز | Cookie | `cookie.jpg` | 8 | 120 |
| مخبوزات الفرن | بقسماط ساده | Plain biscotti | `baskout-plain.jpg` | 8 | 110 |
| مخبوزات الفرن | كيك | Cake slice | `cake.jpg` | 15 | 250 |
| مخبوزات الفرن | كيك برتقال | Orange cake slice | `cake-orange.jpg` | 15 | 230 |
| البيتزا | قطعة بيتزا تونه | Tuna pizza slice | `pizza-tuna.jpg` | 25 | 250 |
| البيتزا | قطعة بيتزا لحمه | Beef pizza slice | `pizza-beef.jpg` | 25 | 280 |
| البيتزا | قطعة بيتزا سوسيس | Sausage pizza slice | `pizza-sausage.jpg` | 22 | 240 |
| البيتزا | قطعة بيتزا جمبرى | Shrimp pizza slice | `pizza-shrimp.jpg` | 30 | 260 |
| البيتزا | قطعة بيتزا تشيكين رانش | Chicken ranch pizza slice | `pizza-chicken.jpg` | 25 | 270 |
| الفواكه | تفاح | Apple | `apple.jpg` | 10 | 70 |
| الفواكه | برتقال | Orange | `orange.jpg` | 7 | 60 |
| الفواكه | موز | Banana | `banana.jpg` | 8 | 90 |
| الفواكه | فراوله | Strawberry | `strawberry.jpg` | 15 | 45 |
| الفواكه | يوسفي | Mandarin | `mandarin.jpg` | 7 | 40 |
| الفواكه | تمر | Dates | `dates.jpg` | 8 | 80 |
| الفواكه | كيوى | Kiwi | `kiwi.jpg` | 10 | 45 |
| الفواكه | كمثرى | Pear | `pear.jpg` | 10 | 80 |
| الفواكه | جوافه | Guava | `guava.jpg` | 8 | 60 |
| الفواكه | فروت سلاط | Fruit salad | `fruit-salad.jpg` | 20 | 120 |
| العصائر — عصائر فريش | موز باللبن | Banana milkshake | `juice-banana-milk.jpg` | 20 | 180 |
| العصائر — عصائر فريش | برتقال | Orange juice | `juice-orange.jpg` | 15 | 120 |
| العصائر — عصائر فريش | فراوله باللبن | Strawberry milkshake | `juice-strawberry-milk.jpg` | 20 | 170 |
| العصائر — عصائر فريش | تمر باللبن | Date milkshake | `juice-date-milk.jpg` | 20 | 170 |
| العصائر — عصائر فريش | جوافه باللبن | Guava milkshake | `juice-guava-milk.jpg` | 18 | 160 |
| العصائر — عصائر فريش | ليمون | Lemon juice | `juice-lemon.jpg` | 12 | 90 |
| العصائر — عصائر معلبة | تفاح | Apple juice | `can-apple.jpg` | 12 | 110 |
| العصائر — عصائر معلبة | برتقال | Orange juice | `can-orange.jpg` | 12 | 110 |
| العصائر — عصائر معلبة | جوافه | Guava juice | `can-guava.jpg` | 12 | 110 |
| العصائر — عصائر معلبة | كمثرى | Pear juice | `can-pear.jpg` | 12 | 110 |
| العصائر — عصائر معلبة | يوسفي | Mandarin juice | `can-mandarin.jpg` | 12 | 110 |
| العصائر — عصائر معلبة | موز باللبن | Banana milk | `can-banana-milk.jpg` | 15 | 150 |
| العصائر — عصائر معلبة | شيكولاته باللبن | Chocolate milk | `can-choco-milk.jpg` | 15 | 160 |
| العصائر — عصائر معلبة | تمر باللبن | Date milk | `can-date-milk.jpg` | 15 | 150 |
| العصائر — عصائر معلبة | فراوله باللبن | Strawberry milk | `can-strawberry-milk.jpg` | 15 | 150 |
| منتجات الألبان | زبادى فاكهه | Fruit yogurt | `yogurt-fruit.jpg` | 8 | 130 |
| منتجات الألبان | زبادى ساده | Plain yogurt | `yogurt-plain.jpg` | 6 | 90 |
| منتجات الألبان | أرز باللبن | Rice pudding | `rice-pudding.jpg` | 10 | 180 |
| منتجات الألبان | ام على | Om Ali | `om-ali.jpg` | 20 | 320 |
| الخضروات و السلطات | خيار | Cucumber | `cucumber.jpg` | 5 | 15 |
| الخضروات و السلطات | جزر | Carrot | `carrot.jpg` | 5 | 20 |
| الخضروات و السلطات | طماطم شيرى | Cherry tomato | `cherry-tomato.jpg` | 8 | 20 |
| الخضروات و السلطات | سلطه خضراء | Green salad | `green-salad.jpg` | 10 | 40 |
| الخضروات و السلطات | طحينه | Tahini dip | `tahini.jpg` | 8 | 90 |
| الخضروات و السلطات | مايونيز | Mayonnaise | `mayo.jpg` | 5 | 60 |
| الخضروات و السلطات | كول سلو | Coleslaw | `coleslaw.jpg` | 8 | 80 |
| الحلويات من السوبر ماركت | لبان | Chewing gum | `gum.jpg` | 3 | 5 |
| الحلويات من السوبر ماركت | بونبونى | Candy | `candy.jpg` | 3 | 20 |
| الحلويات من السوبر ماركت | شيكولاته ساده | Plain chocolate | `chocolate.jpg` | 10 | 130 |
| الحلويات من السوبر ماركت | مصاصه | Lollipop | `lollipop.jpg` | 3 | 25 |
| الحلويات من السوبر ماركت | بسكويت بالشوكولاته | Chocolate biscuit | `biscuit-choco.jpg` | 8 | 120 |
| الحلويات من السوبر ماركت | شيبس | Chips | `chips-bag.jpg` | 10 | 160 |
| الحلويات من السوبر ماركت | شيتوس | Cheese puffs | `cheetos.jpg` | 10 | 160 |
| الحلويات من السوبر ماركت | دمتى | Damti cake bar | `damti.jpg` | 5 | 90 |
| الحلويات من السوبر ماركت | ليك رولز | Lik rolls | `lik-rolls.jpg` | 5 | 90 |
| الحلويات من السوبر ماركت | جيلى كولا | Jelly cola | `jelly-cola.jpg` | 5 | 70 |
| الحلويات من السوبر ماركت | تودو | Todo wafer | `todo.jpg` | 15 | 180 |
| الحلويات من السوبر ماركت | مولتو | Molto croissant | `molto.jpg` | 15 | 220 |
| الحلويات من السوبر ماركت | اوريو | Oreo cookies | `oreo.jpg` | 10 | 140 |
| المياه | زجاجه صغيره جدا | Small bottle (250 ml) | `water-250.jpg` | 3 | 0 |
| المياه | زجاجه صغيره | Bottle (600 ml) | `water-600.jpg` | 5 | 0 |
| المياه | زجاجه لتر | Bottle (1 litre) | `water-1l.jpg` | 8 | 0 |
| سندوتشات جاهزه | ساندوتش شاورما فراخ | Chicken shawarma sandwich | `rs-shawarma.jpg` | 30 | 420 |
| سندوتشات جاهزه | ساندوتش شاورما لحمة | Beef shawarma sandwich | `rs-beef-shawarma.jpg` | 35 | 460 |
| سندوتشات جاهزه | ساندوتش كبدة إسكندراني | Alexandrian liver sandwich | `rs-liver.jpg` | 25 | 380 |
| سندوتشات جاهزه | ساندوتش طعمية | Falafel sandwich | `rs-taameya.jpg` | 15 | 320 |
| سندوتشات جاهزه | ساندوتش فول | Fava bean sandwich | `rs-foul.jpg` | 12 | 300 |
| سندوتشات جاهزه | ساندوتش بطاطس | Fries sandwich | `rs-fries.jpg` | 15 | 340 |
| سندوتشات جاهزه | ساندوتش تونة | Tuna sandwich | `rs-tuna.jpg` | 25 | 380 |
| سندوتشات جاهزه | ساندوتش حلومي | Halloumi sandwich | `rs-halloumi.jpg` | 25 | 400 |
| سندوتشات جاهزه | ساندوتش جبنة رومي | Roumi cheese sandwich | `rs-roumy.jpg` | 20 | 360 |
| سندوتشات جاهزه | ساندوتش سجق | Sausage sandwich | `rs-sausage.jpg` | 20 | 400 |
| سندوتشات جاهزه | ساندوتش كفتة | Kofta sandwich | `rs-kofta.jpg` | 25 | 430 |
| سندوتشات جاهزه | ساندوتش شيش طاووق | Shish tawook sandwich | `rs-shish.jpg` | 30 | 420 |

---

## 5) العيش والأطباق والسلطات

- `BREAD_IDS` — أنواع العيش اللي تظهر تحت كل صنف في اللحوم والجبن والبطاطس (11 نوع من قسم الخبز).
- `PLATE_IDS` — الأطباق (صغير، متوسط، كبير).
- `SALAD_IDS` — أنواع السلطة اللي بتظهر لما تختار سندوتش (من قسم الخضروات والسلطات).

كل صنف في الأقسام التلاتة دي بيفتح شيت فيه: العيش بأسعاره، الأطباق بأسعارها، ثم نوع السلطة. السلطة **مضافة مجانًا** مع الساندوتش (سعراتها بتتحسب). عايز تخليها بفلوس؟ قوللي وأنا أضيف سعرها.

---

## 6) العلب الجاهزة

`READY_BOXES` في `data.js` — عشر علب جاهزة (قسم لانش بوكس الأطفال). كل علبة قايمة أصناف، ولما الزبون يفتحها بتتفتح كعلبة جديدة يقدر يمسح أو يزوّد فيها. سعرها = مجموع أصنافها.

---

## 7) صور حقيقية مكان الرسومات

كل صنف له رسمة SVG في `images/items/` باسم الـ id. عشان تحط صورة حقيقية:

1. سمّي الصورة بنفس اسم الـ id بامتداد `.jpg` (مثال: `sausage.jpg`).
2. حطها في نفس الفولدر `images/items/`.
3. خلاص — الموقع بيقرأ الـ `.jpg` الأول، ولو مش موجود بيرجع للرسمة تلقائيًا.

**نصايح:** صورة مربعة (400×400)، خلفية بيضاء أو شفافة، والأكل في نص الصورة.

---

## 8) تعديل الأصناف والأقسام

كل حاجة في `assets/js/data.js`:

```js
{ id: 'sausage', name: 'سجق', en: 'Sausage' }
```

- `id`: اسم ملف الصورة (إنجليزي صغير بشرطات)، ولو غيّرته غيّر اسم الصورة.
- تضيف صنف: سطر جديد + صورته + سطر في `PRICING`.
- تضيف قسم: كائن جديد في `CATEGORIES` بنفس الشكل (`id`, `name`, `en`, `tagline`, `taglineEn`, `groups`)، وضيف `sandwichable: true` لو عايز العيش والسلطة يظهروا مع أصنافه.

---

## 9) اللغة

- الافتراضي عربي (RTL). مفتاح `عربي / EN` بيحوّل الموقع كله إنجليزي (LTR) — الواجهة والأقسام والأصناف والعيش والسلطات والفاتورة ورسالة الواتساب.
- الاختيار محفوظ في المتصفح.
- نصوص الواجهة في `app.js` جوه `I18N`، وأسماء الأصناف في `data.js`.

---

## 10) الهوية

- الاسم: **لانش بوكس** / **LUNCH BOX**، واللوجو هو `images/logo.png`.
- الألوان من اللوجو: أحمر `#EB2023`، أصفر `#FECD18`، كحلي `#0A1B47`، وخلفية كريمي `#FFF8EE`.
- أي تعديل في الألوان من أول `styles.css` (قسم `:root`).

---

## 11) حاجات صغيرة مفيدة

- **الطلب كله محفوظ** في المتصفح: العلل والأصناف والتوصيل — لو قفل الصفحة ورجع هيلاقيهم زي ما هما.
- كل علبة ليها: عدد العلب المتطابقة، نسخ محتواها، لصقها في علبة جديدة، مسحها.
- كل صنف في العلبة ليه + و − للعدد وزرار × للحذف.
- الموقع بيتعرض كويس من 360px لحد الشاشات الكبيرة.
