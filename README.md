# لانش بوكس — LUNCH BOX

موقع علبة غداء المدرسة: الصفحة الأولى فهرس أقسام، تدخل القسم تختار الأصناف، وكل صنف تختار عيشه وقت الاختيار، والعلبة بتتجمّع لحد ما تبعت الطلب على واتساب مكتوب.

عربي بالكامل (RTL) و**English** (LTR) بمفتاح لغة في الهيدر — والاختيار بيفضل محفوظ.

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
│       ├── data.js         الأقسام والأصناف وأنواع العيش (عربي + English)
│       └── app.js          المنطق + رقم الواتساب
└── images/
    ├── logo.png            اللوجو
    ├── favicon.png         أيقونة التاب
    └── items/              57 رسمة SVG — واحدة لكل صنف
```

---

## 2) تشغيل ونشر الموقع

- **على جهازك:** افتح `index.html` بدبل كليك في أي متصفح.
- **على النت:** ارفع الفولدر على أي استضافة (ملفات ثابتة: HTML + CSS + JS، مش محتاج سيرفر ولا قاعدة بيانات).

### أسهل طريقة (Netlify Drop)
1. افتح `app.netlify.com/drop`.
2. اسحب فولدر `lunchbox-site` كله وارميه في الصفحة.
3. هياخد ثواني ويديك لينك زي `lunchbox.netlify.app`.
4. تربط دومين خاص بعد كده من Domain settings لو حبيت.

### بدائل
- **GitHub Pages:** ريبو جديد، ارفع محتويات الفولدر، وفعّل Pages من Settings.
- **استضافة عادية (cPanel / FTP):** ارفع محتويات الفولدر جوه `public_html`.

> مهم: ارفع **محتويات** الفولدر (يعني `index.html` يبقى في الجذر)، مش الفولدر كطبقة زيادة.

---

## 3) رقم الواتساب — المكان الوحيد اللي تغيّره

افتح `assets/js/app.js` وأول حاجة في الملف:

```js
const LUNCHBOX_CONFIG = {
  whatsapp: '201000000000',   // ← رقمك هنا
  businessAr: 'لانش بوكس',
  businessEn: 'LUNCH BOX'
};
```

- اكتب الرقم بالصيغة الدولية **بدون + وبدون مسافات** (مثال: `201234567890`).
- **الرقم الحالي مؤقت (201000000000) — لازم تغيّره قبل النشر.**

---

## 4) صور حقيقية مكان الرسومات

كل صنف له رسمة SVG في `images/items/` باسم الـ id. عشان تحط صورة حقيقية:

1. سمّي الصورة بنفس اسم الـ id بامتداد `.jpg` (مثال: `sausage.jpg`).
2. حطها في نفس الفولدر `images/items/`.
3. خلاص — الموقع بيقرأ الـ `.jpg` الأول، ولو مش موجود بيرجع للرسمة تلقائيًا.

**نصايح:** صورة مربعة (400×400)، خلفية بيضاء أو شفافة، والأكل في نص الصورة.

> ملاحظة: لو الصورة لسه مش موجودة، المتصفح بيسجل `404` في الـ Console — طبيعي ومش بيأثر على حاجة.

### أسماء الملفات لكل صنف (57 صنف)

| القسم | الصنف | English | اسم الملف |
|---|---|---|---|
| اللحوم | سجق | Sausage | `sausage.jpg` |
| اللحوم | كبدة | Beef liver | `liver.jpg` |
| اللحوم | برجر لحمة | Beef burger | `beef-burger.jpg` |
| اللحوم | كفتة | Kofta | `kofta.jpg` |
| اللحوم | فراخ بانيه | Breaded chicken cutlet | `pane.jpg` |
| اللحوم | فراخ ستريبس | Chicken strips | `strips.jpg` |
| اللحوم | برجر فراخ | Chicken burger | `chicken-burger.jpg` |
| الجبن | جبنة بيضاء | White cheese | `cheese-white.jpg` |
| الجبن | جبنة رومي | Roumi cheese | `cheese-roumy.jpg` |
| الجبن | جبنة شيدر | Cheddar | `cheese-cheddar.jpg` |
| الجبن | جبنة موتزاريلا | Mozzarella | `cheese-mozzarella.jpg` |
| الجبن | جبنة كريمي | Cream cheese | `cheese-creamy.jpg` |
| السندوتشات | ساندوتش شاورما فراخ | Chicken shawarma sandwich | `sand-shawarma.jpg` |
| السندوتشات | ساندوتش شيش طاووق | Shish tawook sandwich | `sand-shish.jpg` |
| السندوتشات | ساندوتش كبدة إسكندراني | Alexandrian liver sandwich | `sand-kibda.jpg` |
| السندوتشات | ساندوتش تونة | Tuna sandwich | `sand-tuna.jpg` |
| السندوتشات | ساندوتش بسطرمة بالبيض | Pastirma and egg sandwich | `sand-pastirma.jpg` |
| السندوتشات | ساندوتش حلومي مشوي | Grilled halloumi sandwich | `sand-halloumi.jpg` |
| السندوتشات | ساندوتش بطاطس | Fries sandwich | `sand-fries.jpg` |
| السندوتشات | ساندوتش طعمية | Falafel sandwich | `sand-taameya.jpg` |
| البطاطس والأصناف الساخنة | بطاطس | French fries | `fries.jpg` |
| البطاطس والأصناف الساخنة | فول | Fava beans | `foul.jpg` |
| البطاطس والأصناف الساخنة | طعمية | Falafel | `taameya.jpg` |
| البطاطس والأصناف الساخنة | مسقعة | Moussaka | `moussaka.jpg` |
| البطاطس والأصناف الساخنة | بيض مقلي | Fried egg | `fried-egg.jpg` |
| البطاطس والأصناف الساخنة | بيض مسلوق | Boiled egg | `boiled-egg.jpg` |
| العيش | توست | Toast | `toast.jpg` |
| العيش | فينو | Fino roll | `fino.jpg` |
| العيش | عيش أبيض | White bread | `white-bread.jpg` |
| العيش | عيش بلدي | Baladi flatbread | `baladi.jpg` |
| العيش | عيش سوري | Syrian flatbread | `syrian.jpg` |
| العيش | كايزر | Kaiser roll | `kaiser.jpg` |
| المخبوزات | بقسماط بعجوة | Date biscotti | `baskout-bajwa.jpg` |
| المخبوزات | بقسماط بملبن | Turkish delight biscotti | `baskout-malban.jpg` |
| المخبوزات | باتيه | Puff pastry | `pate.jpg` |
| المخبوزات | كرواسون | Croissant | `croissant.jpg` |
| المخبوزات | دانش بالشوكولاتة | Chocolate danish | `danish.jpg` |
| المخبوزات | سينابون | Cinnamon roll | `cinnamon-roll.jpg` |
| الحلويات | بسكويت سادة | Plain biscuit | `biscuit-plain.jpg` |
| الحلويات | بسكويت بالشوكولاتة | Chocolate biscuit | `biscuit-choco.jpg` |
| الحلويات | كيكة | Cake slice | `cake.jpg` |
| الحلويات | مصاصة | Lollipop | `lollipop.jpg` |
| الحلويات | بونبوني | Candy | `candy.jpg` |
| العصائر | عصير برتقال فريش | Fresh orange juice | `juice-orange.jpg` |
| العصائر | عصير مانجو فريش | Fresh mango juice | `juice-mango.jpg` |
| العصائر | عصير تفاح فريش | Fresh apple juice | `juice-apple.jpg` |
| العصائر | عصير برتقال معلب | Canned orange juice | `can-orange.jpg` |
| العصائر | عصير مانجو معلب | Canned mango juice | `can-mango.jpg` |
| العصائر | عصير تفاح كرتون | Apple juice box | `box-apple.jpg` |
| الفواكه | تفاحة | Apple | `apple.jpg` |
| الفواكه | موزة | Banana | `banana.jpg` |
| الفواكه | برتقالة | Orange | `orange.jpg` |
| الفواكه | عنب | Grapes | `grapes.jpg` |
| الفواكه | بطيخ | Watermelon | `watermelon.jpg` |
| الفواكه | فراولة | Strawberry | `strawberry.jpg` |
| الفواكه | مانجو | Mango | `mango.jpg` |
| الفواكه | تمر | Dates | `dates.jpg` |

---

## 5) تعديل الأصناف والأقسام

كل حاجة في `assets/js/data.js`:

```js
{ id: 'sausage', name: 'سجق', en: 'Sausage' }
```

- `id`: اسم ملف الصورة في `images/items` (إنجليزي صغير بشرطات، ولو غيّرته غيّر اسم الصورة).
- `name` / `en`: الاسم بالعربي والإنجليزي.
- تضيف صنف: سطر جديد + صورته في `images/items`.
- تضيف قسم: كائن جديد في `CATEGORIES` بنفس الشكل (`id`, `name`, `en`, `tagline`, `taglineEn`, `groups`).

### العيش
أنواع العيش في أول `data.js` (`fino` (فينو / Fino roll)، `kaiser` (كيزر / Kaiser roll)، `baladi` (بلدي / Baladi flatbread)، `white-bread` (أبيض / White bread)، `syrian` (سوري / Syrian flatbread)، `toast` (توست / Toast)). القسم اللي فيه `breads` بيظهر للزائر اختيار العيش مع كل صنف + «بدون عيش». حاليًا: اللحوم، الجبن، السندوتشات. عايز العيش يظهر كمان مع البطاطس أو الفول أو الطعمية؟ ضيف السطر ده للقسم:

```js
breads: ['fino', 'kaiser', 'baladi', 'white-bread', 'syrian', 'toast'],
```

### الأسعار
الموقع حاليًا **من غير أسعار** (مفيش أرقام مخترعة). لو عايز تعرض سعر لكل صنف، قوللي وأنا أضيفه في الكروت وفي ملخص العلبة وفي رسالة الواتساب.

---

## 6) اللغة

- الافتراضي عربي (RTL). مفتاح `عربي / EN` في الهيدر بيحوّل الموقع كله إنجليزي (LTR) — الواجهة وأسماء الأقسام والأصناف وأنواع العيش.
- الاختيار محفوظ في المتصفح، ورسالة الواتساب بتتبعت بلغة الزائر.
- نصوص الواجهة في `app.js` جوه `I18N`، وأسماء الأصناف في `data.js`.

---

## 7) الهوية

- الاسم: **لانش بوكس** / **LUNCH BOX**، واللوجو هو `images/logo.png`.
- الألوان من اللوجو: أحمر `#EB2023`، أصفر `#FECD18`، كحلي `#0A1B47`، وخلفية كريمي `#FFF8EE`.
- أي تعديل في الألوان من أول `styles.css` (قسم `:root`).

---

## 8) حاجات صغيرة مفيدة

- **العلبة محفوظة** في المتصفح، فلو قفل الصفحة وفتحها تاني هتلاقي اختياراته زي ما هي.
- كل صنف في العلبة ليه زرار + و − للعدد، وزرار × للحذف.
- زر «امسح العلبة» في صفحة العلبة.
- الموقع بيتعرض كويس من موبايل 360px لحد الشاشات الكبيرة.
