/* ============================================================
   لانش بوكس — منطق الموقع (v3)
   الرئيسية ← فهرس ١٤ قسم (٧ يمين / ٧ شمال) ← القسم ← الفروع
   (اللحوم: فراخ / لحوم حمراء / أسماك — العصائر: فريش / معلبة)
   ← الأصناف ← اختيار العيش أو الطبق والسلطة ← العلب ← الفاتورة ← واتساب
   كل خطوة ليها رابط في الهيستوري، فزرار الرجوع في الموبايل بيرجع خطوة.
   عربي (افتراضي، RTL) / English (LTR)
   ============================================================ */

/* ============================================================
   ✏️  رقم الواتساب — المكان الوحيد اللي تغيّره
   بالصيغة الدولية بدون + وبدون مسافات (مثال: 201234567890)
   ============================================================ */
const LUNCHBOX_CONFIG = {
  whatsapp: '201000000000',
  businessAr: 'لانش بوكس',
  businessEn: 'LUNCH BOX'
};
/* ========================================================== */

(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };
  var app = $('#app');

  /* ---------------- الترجمة ---------------- */
  var I18N = {
    ar: {
      lang: 'ar',
      boxBtn: 'طلبك',
      heroTitle: 'علبة غداء المدرسة<br>جاهزة كل يوم',
      heroLead: 'اختار الأصناف، اختار العيش أو الطبق والسلطة، واعمل علبة أو أكتر — وإحنا نجهّزها ونوصلها لباب المدرسة.',
      ctaStart: 'ابدأ اختيار الأصناف',
      ctaOrder: 'شوف طلبك',
      badges: ['مكوّنات طازة كل يوم', 'تغليف آمن للطعام', 'توصيل للمدارس'],
      howTitle: 'بيشتغل إزاي؟',
      how: [
        { t: 'ابدأ اختيار الأصناف', d: 'دوس الزرار وتظهرلك الـ١٤ قسم. اللحوم والعصائر ليهم فروع: اللحوم (فراخ، لحوم حمراء، أسماك) والعصائر (فريش، معلبة).' },
        { t: 'اختار العيش والسلطة', d: 'في اللحوم والجبن والبطاطس بتختار العيش أو الطبق، وكل خبز ليه حجمه وسعره: الفينو الفرنساوي بياخد كمية أكبر من الرغيف العادي، والسلطة بتتسعّر مع السندوتش.' },
        { t: 'علبة أو أكتر', d: 'تقدر تعمل علب كتير في نفس الطلب، وتكرر نفس العلبة لعدد، وتنسخ محتوى علبة لعلبة جديدة وتعدّل فيها.' },
        { t: 'راجع وابعت', d: 'الفاتورة بتجمع كل علبة بمكوناتها وسعرها وسعراتها، وتقدر تلغي أي علبة منها، وتختار التوصيل والوقت، وبزرار واحد تبعت الطلب على واتساب.' }
      ],
      areaTitle: 'نطاق العمل',
      areaText: DELIVERY.areaAr,
      contactTitle: 'محتاج مساعدة؟',
      contactText: 'كلّمنا على واتساب وهنساعدك تختار العلبة المناسبة لابنك.',
      contactBtn: 'كلّمنا على واتساب',
      hours: 'الطلبات يوميًا من 6 صباحًا لـ 11 مساءً.',
      menuTitle: 'أقسام المنيو',
      menuSub: 'ادخل القسم تشوف أصنافه وصورها وأسعارها',
      itemsCount: function (n) { return n + ' صنف'; },
      priceFrom: function (p) { return 'من ' + p + ' ج.م'; },
      back: 'كل الأقسام',
      backBranches: 'كل الفروع',
      branchSub: 'اختار الفرع تشوف أصنافه',
      branchCount: function (n) { return n + ' صنف'; },
      hintSandwich: 'دوس على الصنف تختار العيش أو الطبق والسلطة — والسعر بيتحسب قدامك. الأسعار للقطعة الواحدة.',
      hintPlain: 'دوس على الصنف يتحط في العلبة. الأسعار للقطعة الواحدة.',
      hintDirect: 'السمبوسة والحواوشي بيتضافوا للعلبة على طول — من غير عيش ولا طبق.',
      hintPlates: 'كل طبق معاه ملعقة.',
      hintReadyBread: 'كل ساندوتش مكتوب جنبه العيش اللي اتعمل بيه.',
      readyHint: 'اختار علبة جاهزة تتفتح كعلبة جديدة تقدر تعدّل فيها.',
      openReady: 'افتح العلبة',
      sheetBread: 'العيش',
      sheetPlate: 'أطباق',
      sheetSalad: 'السلطة (من قسم السلطات والصوصات)',
      noSalad: 'بدون سلطة',
      noWrap: 'بدون عيش — الكمية لوحدها',
      add: 'أضف للعلبة',
      needPick: 'اختار العيش أو الطبق الأول',
      kcalUnit: 'سعرة',
      spoon: 'ملعقة',
      spoonShort: '+ ملعقة',
      portionWord: 'كمية',
      onBread: 'على',
      breakdown: 'تفصيل السعر',
      priceItem: 'الصنف',
      priceBread: 'العيش',
      pricePlate: 'الطبق',
      priceSalad: 'السلطة',
      lineTotal: 'الإجمالي',
      saladPriceNote: 'السلطة على السندوتش بسعر بسيط.',
      boxTitle: 'علبك',
      boxSub: 'كل علبة ليها أصنافها وسعرها — تقدر تعمل كذا علبة في نفس الطلب.',
      boxTab: 'علبة',
      addBox: 'أضف علبة جديدة',
      copyBox: 'انسخ محتوى العلبة',
      pasteBox: 'لصق في علبة جديدة',
      copied: 'محتوى العلبة اتنسخ',
      pasted: 'اتعملت علبة جديدة بمحتوى العلبة المنسوخة',
      sameQty: 'عدد العلب المتطابقة',
      boxEmpty: 'العلبة دي لسه فاضية — اختار أصناف من الأقسام.',
      boxItems: function (n) { return n + ' صنف'; },
      boxTotal: 'إجمالي العلبة',
      boxKcal: 'سعرات العلبة',
      clearBox: 'امسح العلبة',
      deleteBox: 'امسح العلبة من الطلب',
      goOrder: 'كمّل الطلب والفاتورة',
      emptyAll: 'لسه مفيش أصناف في أي علبة.',
      emptyCta: 'ابدأ اختيار الأصناف',
      invoiceTitle: 'الفاتورة',
      invoiceSub: 'دي آخر نسخة من طلبك — أي تعديل بيتحدّث هنا على طول.',
      deliveryTitle: 'التوصيل',
      mSchool: 'باب المدرسة',
      mHome: 'المنزل',
      mWork: 'العمل',
      timeLabel: 'وقت التوصيل',
      feeLabel: 'رسوم التوصيل',
      free: 'مجانًا',
      schoolFreeNote: 'باب المدرسة مجانًا من 7:00 لـ 8:30 صباحًا.',
      schoolPaidNote: 'الوقت ده خارج فترة المجاني (7:00 – 8:30)، فالرسوم 20 ج.م.',
      subtotal: 'إجمالي العلب',
      grandTotal: 'الإجمالي الكلي',
      kcalAll: 'إجمالي السعرات',
      qtyTimes: function (n) { return '× ' + n; },
      orderBtn: 'ابعت الطلب على واتساب',
      resendBtn: 'ابعت التعديلات تاني',
      backBoxes: 'ارجع للعلب',
      invEdit: 'تعديل العلبة',
      invRemove: 'الغاء العلبة',
      invEmpty: 'مفيش أي علبة في الفاتورة — أضف علبة أو ابدأ اختيار الأصناف.',
      addBoxFromInv: 'أضف علبة جديدة',
      sentNote: 'اتبعت على واتساب — دي آخر نسخة من الفاتورة.',
      sentChanged: 'الفاتورة اتعدلت بعد الإرسال — ابعتها تاني عشان اللي عندك يبقى آخر نسخة.',
      sentAt: function (t) { return 'وقت الإرسال ' + t; },
      added: function (s) { return s + ' اتضاف للعلبة'; },
      boxAdded: 'اتعملت علبة جديدة',
      boxRemoved: 'العلبة اتلغت من الفاتورة',
      waHello: 'مرحبًا لانش بوكس 👋',
      waIntro: 'عايز أطلب:',
      waBox: function (n) { return 'العلبة ' + n; },
      waSubtotal: 'إجمالي العلب',
      waDelivery: 'التوصيل',
      waTime: 'الوقت',
      waTotal: 'الإجمالي الكلي',
      waKcal: 'إجمالي السعرات',
      waSalad: 'سلطة',
      waSpoon: 'معاها ملعقة',
      footer: 'لانش بوكس — LUNCH BOX<br>علبة غداء المدرسة، بطعم البيت.',
      helpMsg: 'مرحبًا لانش بوكس 👋 عايز أستشير في اختيار علبة غداء.'
    },
    en: {
      lang: 'en',
      boxBtn: 'Order',
      heroTitle: 'The school lunch box<br>ready every day',
      heroLead: 'Pick your items, choose the bread or plate and the salad, then build one box or more. We make it fresh and deliver it to the school door.',
      ctaStart: 'Start picking items',
      ctaOrder: 'View your order',
      badges: ['Fresh ingredients daily', 'Food-safe packaging', 'School delivery'],
      howTitle: 'How it works',
      how: [
        { t: 'Start picking', d: 'Tap the button and all 14 sections appear. Meat and juices have branches: meat (chicken, red meat, fish) and juices (fresh, canned).' },
        { t: 'Choose bread and salad', d: 'In meat, cheese and potato sections you pick the bread or the plate. Every bread has its own size and price: the French fino takes a bigger portion than a normal roll, and salads are priced on the sandwich too.' },
        { t: 'One box or more', d: 'Build as many boxes as you need, repeat an identical box by quantity, and copy a box into a new one to edit.' },
        { t: 'Review and send', d: 'The invoice totals every box with its contents, price and calories, you can remove any box from it, you pick delivery and time, then send the order on WhatsApp in one tap.' }
      ],
      areaTitle: 'Service area',
      areaText: DELIVERY.areaEn,
      contactTitle: 'Need a hand?',
      contactText: 'Message us on WhatsApp and we will help you build the right box for your child.',
      contactBtn: 'Chat on WhatsApp',
      hours: 'Orders daily, 6 am to 11 pm.',
      menuTitle: 'Menu sections',
      menuSub: 'Open a section to see its items, pictures and prices',
      itemsCount: function (n) { return n + (n === 1 ? ' item' : ' items'); },
      priceFrom: function (p) { return 'from ' + p + ' EGP'; },
      back: 'All sections',
      backBranches: 'All branches',
      branchSub: 'Pick a branch to see its items',
      branchCount: function (n) { return n + (n === 1 ? ' item' : ' items'); },
      hintSandwich: 'Tap an item to choose its bread or plate and its salad — the price updates as you pick. Prices are per piece.',
      hintPlain: 'Tap an item to add it to the box. Prices are per piece.',
      hintDirect: 'Sambousa and hawawshi go straight into the box — no bread and no plate.',
      hintPlates: 'Every plate comes with a spoon.',
      hintReadyBread: 'Every sandwich shows the bread it is made with.',
      readyHint: 'Pick a ready box and it opens as a new box you can edit.',
      openReady: 'Open this box',
      sheetBread: 'Bread',
      sheetPlate: 'Plates',
      sheetSalad: 'Salad (from salads and sauces)',
      noSalad: 'No salad',
      noWrap: 'No bread — portion only',
      add: 'Add to box',
      needPick: 'Choose bread or a plate first',
      kcalUnit: 'kcal',
      spoon: 'spoon',
      spoonShort: '+ spoon',
      portionWord: 'portion',
      onBread: 'on',
      breakdown: 'Price breakdown',
      priceItem: 'Item',
      priceBread: 'Bread',
      pricePlate: 'Plate',
      priceSalad: 'Salad',
      lineTotal: 'Total',
      saladPriceNote: 'Salad on a sandwich is priced lightly.',
      boxTitle: 'Your boxes',
      boxSub: 'Every box has its own items and price — you can build several boxes in one order.',
      boxTab: 'Box',
      addBox: 'Add a new box',
      copyBox: 'Copy this box',
      pasteBox: 'Paste into a new box',
      copied: 'Box copied',
      pasted: 'A new box was created with the copied contents',
      sameQty: 'Identical boxes',
      boxEmpty: 'This box is empty — pick items from the sections.',
      boxItems: function (n) { return n + (n === 1 ? ' item' : ' items'); },
      boxTotal: 'Box total',
      boxKcal: 'Box calories',
      clearBox: 'Clear this box',
      deleteBox: 'Remove this box from the order',
      goOrder: 'Continue to the invoice',
      emptyAll: 'No items in any box yet.',
      emptyCta: 'Start picking items',
      invoiceTitle: 'Invoice',
      invoiceSub: 'This is the latest version of your order — any edit shows here straight away.',
      deliveryTitle: 'Delivery',
      mSchool: 'School door',
      mHome: 'Home',
      mWork: 'Work',
      timeLabel: 'Delivery time',
      feeLabel: 'Delivery fee',
      free: 'Free',
      schoolFreeNote: 'The school door is free between 7:00 and 8:30 AM.',
      schoolPaidNote: 'This time is outside the free window (7:00 – 8:30), so the fee is 20 EGP.',
      subtotal: 'Boxes subtotal',
      grandTotal: 'Grand total',
      kcalAll: 'Total calories',
      qtyTimes: function (n) { return '× ' + n; },
      orderBtn: 'Send the order on WhatsApp',
      resendBtn: 'Send the updates again',
      backBoxes: 'Back to the boxes',
      invEdit: 'Edit box',
      invRemove: 'Remove box',
      invEmpty: 'There is no box on the invoice — add one or start picking items.',
      addBoxFromInv: 'Add a new box',
      sentNote: 'Sent on WhatsApp — this is the latest version of the invoice.',
      sentChanged: 'The invoice changed after sending — send it again so the copy you have is the latest.',
      sentAt: function (t) { return 'Sent at ' + t; },
      added: function (s) { return s + ' added to the box'; },
      boxAdded: 'A new box was added',
      boxRemoved: 'The box was removed from the invoice',
      waHello: 'Hello LUNCH BOX 👋',
      waIntro: 'I would like to order:',
      waBox: function (n) { return 'Box ' + n; },
      waSubtotal: 'Boxes subtotal',
      waDelivery: 'Delivery',
      waTime: 'Time',
      waTotal: 'Grand total',
      waKcal: 'Total calories',
      waSalad: 'salad',
      waSpoon: 'with a spoon',
      footer: 'LUNCH BOX<br>School lunch, made at home.',
      helpMsg: 'Hello LUNCH BOX 👋 I would like some help choosing a lunch box.'
    }
  };

  var LANG_KEY = 'lunchbox_lang';
  var lang = 'ar';
  try { var saved = localStorage.getItem(LANG_KEY); if (saved === 'en' || saved === 'ar') lang = saved; } catch (e) {}

  function T() { return I18N[lang]; }
  function nm(o) { return lang === 'en' ? (o.en || o.name) : o.name; }
  function gn(g) { return lang === 'en' ? (g.en || g.name) : g.name; }
  function round05(n) { return Math.round(n * 2) / 2; }
  function moneyNum(n) { var v = round05(n); return (v % 1 === 0) ? String(v) : v.toFixed(1); }
  function money(n) { return lang === 'en' ? moneyNum(n) + ' EGP' : moneyNum(n) + ' ج.م'; }
  function kcalText(n) { return Math.round(n) + ' ' + T().kcalUnit; }

  /* ---------------- فهارس الأصناف ---------------- */
  var ITEMS = {}, CATBY = {}, READYBY = {};

  CATEGORIES.forEach(function (c) {
    CATBY[c.id] = c;
    c.groups.forEach(function (g, gi) {
      g.items.forEach(function (it) {
        ITEMS[it.id] = {
          id: it.id, name: it.name, en: it.en,
          cat: c.id, catName: c.name, catNameEn: c.en,
          gi: gi,
          sandwichable: !!c.sandwichable && !it.noBread,
          direct: !!it.noBread,
          bread: it.bread || '',
          isPlate: it.id.indexOf('plate-') === 0
        };
      });
    });
  });
  READY_BOXES.forEach(function (b) { READYBY[b.id] = b; });

  function catItems(c) { var a = []; c.groups.forEach(function (g) { a = a.concat(g.items); }); return a; }
  function priceOf(id) { var p = PRICING[id]; return p ? p.price : 0; }
  function kcalOf(id) { var p = PRICING[id]; return p ? p.kcal : 0; }
  function wrapId(wrap) { return wrap ? wrap.slice(2) : ''; }
  function portionOf(wrap) {
    if (!wrap) return 1;
    var m = BREAD_META[wrapId(wrap)];
    return m ? m.portion : 1;
  }
  function saladAddOf(id) { return (id && SALAD_ADD[id]) ? SALAD_ADD[id] : 0; }

  /* سعر الساندوتش = سعر العيش + (سعر الصنف × كمية الصنف اللي بياخدها الرغيف) + السلطة */
  function entryPrice(e) {
    var base = priceOf(e.id) * portionOf(e.wrap);
    var wrap = e.wrap ? priceOf(wrapId(e.wrap)) : 0;
    var sal = e.salad ? saladAddOf(e.salad) : 0;
    return round05(base + wrap + sal);
  }
  function entryKcal(e) {
    var base = kcalOf(e.id) * portionOf(e.wrap);
    var wrap = e.wrap ? kcalOf(wrapId(e.wrap)) : 0;
    var sal = e.salad ? kcalOf(e.salad) : 0;
    return Math.round(base + wrap + sal);
  }
  function wrapLabel(wrap) {
    if (!wrap) return '';
    var wid = wrapId(wrap), it = ITEMS[wid];
    var isPlate = wrap.charAt(0) === 'p';
    var name = it ? nm(it) : wid;
    if (!isPlate && lang === 'ar' && name.indexOf('عيش') !== 0) name = 'عيش ' + name;
    var p = portionOf(wrap);
    if (p !== 1) name += ' ×' + p;
    return name;
  }
  function saladLabel(id) {
    if (!id) return '';
    var it = ITEMS[id];
    return T().priceSalad + ': ' + (it ? nm(it) : id) + ' +' + money(saladAddOf(id));
  }
  function entryBits(e) {
    var bits = [];
    if (e.wrap) {
      bits.push(wrapLabel(e.wrap));
      if (e.wrap.charAt(0) === 'p') bits.push(T().spoon);
    }
    if (e.salad) bits.push(saladLabel(e.salad));
    var it = ITEMS[e.id];
    if (it && it.bread && ITEMS[it.bread]) bits.push(T().onBread + ' ' + nm(ITEMS[it.bread]));
    return bits;
  }

  /* ---------------- الطلب (علب متعددة) ---------------- */
  var KEY = 'lunchbox_order_v3';
  var OLD_KEY = 'lunchbox_order_v2';
  var CLIP_KEY = 'lunchbox_clip_v3';

  function uid() { return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function newBox() { return { id: uid(), items: [], qty: 1 }; }

  function loadOrder() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY) || 'null'); } catch (e) {}
    if (!o || !o.boxes || !o.boxes.length) o = { boxes: [newBox()], active: 0, delivery: { method: 'school', time: '07:30' } };
    o.boxes = o.boxes.filter(function (b) { return b && b.items; }).map(function (b) {
      b.items = (b.items || []).filter(function (e) { return e && ITEMS[e.id] && e.qty > 0; });
      b.qty = Math.max(1, Math.min(50, b.qty || 1));
      return b;
    });
    if (!o.boxes.length) o.boxes = [newBox()];
    o.active = Math.min(Math.max(0, o.active || 0), o.boxes.length - 1);
    o.delivery = o.delivery || { method: 'school', time: '07:30' };
    if (typeof o.active !== 'number') o.active = 0;
    return o;
  }
  var order = loadOrder();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(order)); } catch (e) {} }

  function activeBox() { return order.boxes[order.active] || order.boxes[0]; }
  function boxItems(b) { return b.items.reduce(function (n, e) { return n + e.qty; }, 0); }
  function boxTotal(b) { return round05(b.items.reduce(function (n, e) { return n + entryPrice(e) * e.qty; }, 0)); }
  function boxKcal(b) { return b.items.reduce(function (n, e) { return n + entryKcal(e) * e.qty; }, 0); }
  function allItems() { return order.boxes.reduce(function (n, b) { return n + boxItems(b); }, 0); }
  function allTotal() { return round05(order.boxes.reduce(function (n, b) { return n + boxTotal(b) * (b.qty || 1); }, 0)); }
  function allKcal() { return order.boxes.reduce(function (n, b) { return n + boxKcal(b) * (b.qty || 1); }, 0); }
  function fee() {
    var d = order.delivery;
    if (d.method === 'school' && d.time >= DELIVERY.schoolFreeFrom && d.time <= DELIVERY.schoolFreeTo) return 0;
    return DELIVERY.fee;
  }
  function grandTotal() { return round05(allTotal() + (allItems() ? fee() : 0)); }

  /* ---------------- أدوات ---------------- */
  function img(it, cls) {
    return '<img class="' + (cls || '') + '" src="images/items/' + it.id + '.svg" alt="' + nm(it) + '" loading="lazy">';
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2300);
  }
  function waUrl(text) { return 'https://wa.me/' + LUNCHBOX_CONFIG.whatsapp + '?text=' + encodeURIComponent(text); }
  function methodLabelFor(m) { return m === 'school' ? T().mSchool : m === 'home' ? T().mHome : T().mWork; }
  function boxName(i) { return T().boxTab + ' ' + (i + 1); }
  function arrow() { return lang === 'ar' ? '›' : '‹'; }
  function backLink(href, label) { return '<a class="back" href="' + href + '">' + arrow() + ' ' + label + '</a>'; }
  function clockText(ts) {
    var d = new Date(ts);
    var hh = ('0' + d.getHours()).slice(-2), mm = ('0' + d.getMinutes()).slice(-2);
    return hh + ':' + mm;
  }

  /* ---------------- الرئيسية ---------------- */
  function heroBlock() {
    var s = T();
    var n = allItems();
    return '<section class="hero">' +
      '<div class="hero-logo"><img src="images/logo.png" alt="LUNCH BOX"></div>' +
      '<h1>' + s.heroTitle + '</h1>' +
      '<p class="lead">' + s.heroLead + '</p>' +
      '<div class="hero-cta">' +
        '<a class="btn btn-red btn-lg" href="#/menu">' + s.ctaStart + '</a>' +
        (n ? '<a class="btn btn-ghost" href="#/order">' + s.ctaOrder + ' · ' + money(grandTotal()) + '</a>' : '') +
      '</div>' +
      '<ul class="badges">' + s.badges.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
      '</section>';
  }

  function homeView() {
    var s = T();
    return heroBlock() +
      '<section class="how"><h2>' + s.howTitle + '</h2>' +
        '<ol class="steps">' + s.how.map(function (h, i) {
          return '<li><span class="num">' + (i + 1) + '</span><h3>' + h.t + '</h3><p>' + h.d + '</p></li>';
        }).join('') + '</ol></section>' +
      '<section class="area"><h2>' + s.areaTitle + '</h2><p>' + s.areaText + '</p></section>' +
      '<section class="contact"><h2>' + s.contactTitle + '</h2><p>' + s.contactText + '</p>' +
        '<a class="btn btn-wa" href="' + waUrl(s.helpMsg) + '" target="_blank" rel="noopener">' + s.contactBtn + '</a>' +
        '<p class="hours">' + s.hours + '</p></section>';
  }

  /* ---------------- فهرس الأقسام: ٧ يمين و٧ شمال ---------------- */
  function menuView() {
    var s = T();
    var cards = CATEGORIES.map(function (c) {
      var thumbs, meta;
      if (c.readyBoxes) {
        thumbs = READY_BOXES.slice(0, 3).map(function (rb) { return img(ITEMS[rb.items[0].id], 'thumb'); }).join('');
        meta = '<small>' + READY_BOXES.length + ' ' + (lang === 'en' ? 'ready boxes' : 'علبة جاهزة') + '</small>';
      } else {
        var items = catItems(c);
        thumbs = items.slice(0, 3).map(function (it) { return img(ITEMS[it.id], 'thumb'); }).join('');
        if (c.branchNav) {
          meta = '<small>' + c.groups.map(gn).join(' · ') + '</small>';
        } else {
          var min = Math.min.apply(null, items.map(function (it) { return priceOf(it.id); }));
          meta = '<small>' + s.itemsCount(items.length) + ' · ' + s.priceFrom(moneyNum(min)) + '</small>';
        }
      }
      return '<a class="sec-card compact" href="#/s/' + c.id + '">' +
        '<div class="sec-thumbs">' + thumbs + '</div>' +
        '<div class="sec-meta"><b>' + (lang === 'en' ? c.en : c.name) + '</b>' + meta + '</div>' +
        '</a>';
    }).join('');
    return '<section class="view">' +
      backLink('#/', lang === 'ar' ? 'الرئيسية' : 'Home') +
      '<h1 class="view-title">' + s.menuTitle + '</h1>' +
      '<p class="view-sub">' + s.menuSub + '</p>' +
      '<div class="index-grid">' + cards + '</div></section>';
  }

  /* ---------------- فروع القسم (اللحوم / العصائر) ---------------- */
  function branchesView(c) {
    var s = T();
    var cards = c.groups.map(function (g, gi) {
      var items = g.items;
      var min = Math.min.apply(null, items.map(function (it) { return priceOf(it.id); }));
      var thumbs = items.slice(0, 3).map(function (it) { return img(ITEMS[it.id], 'thumb'); }).join('');
      return '<a class="branch-card" href="#/s/' + c.id + '/' + gi + '">' +
        '<div class="branch-thumbs">' + thumbs + '</div>' +
        '<div class="branch-meta"><b>' + gn(g) + '</b>' +
          '<small>' + s.branchCount(items.length) + ' · ' + s.priceFrom(moneyNum(min)) + '</small></div>' +
        '<span class="sec-go">' + arrow() + '</span></a>';
    }).join('');
    return '<section class="view">' +
      backLink('#/menu', s.back) +
      '<h1 class="view-title">' + (lang === 'en' ? c.en : c.name) + '</h1>' +
      '<p class="view-sub">' + s.branchSub + '</p>' +
      '<div class="branches">' + cards + '</div></section>';
  }

  /* ---------------- كارت الصنف ---------------- */
  function itemCard(it) {
    var o = ITEMS[it.id];
    var extra = '';
    if (o.bread && ITEMS[o.bread]) {
      extra = '<span class="item-bread">' + T().onBread + ' ' + nm(ITEMS[o.bread]) + '</span>';
    } else if (o.isPlate) {
      extra = '<span class="item-spoon"><img src="images/items/spoon.svg" alt="">' + T().spoon + '</span>';
    }
    var badge = o.direct ? '<span class="item-direct">+</span>' : '';
    return '<button type="button" class="item-card" data-item="' + it.id + '">' + badge + img(o, 'item-img') +
      '<span class="item-name">' + nm(o) + '</span>' + extra +
      '<span class="item-price">' + money(priceOf(it.id)) + '</span>' +
      '<span class="item-kcal">' + kcalText(kcalOf(it.id)) + '</span></button>';
  }

  /* ---------------- قسم / فرع ---------------- */
  function sectionView(catId, gi) {
    var c = CATBY[catId];
    if (!c) return menuView();
    if (c.readyBoxes) return readyBoxesView(c);
    var s = T();
    var multi = !!c.branchNav && c.groups.length > 1;
    if (multi && (gi === null || gi === undefined || isNaN(gi) || !c.groups[gi])) return branchesView(c);

    var groups = multi ? [c.groups[gi]] : c.groups;
    var hints = [c.sandwichable ? s.hintSandwich : s.hintPlain];
    if (catId === 'meat') hints.push(s.hintDirect);
    if (catId === 'bread') hints.push(s.hintPlates);
    if (catId === 'ready') hints.push(s.hintReadyBread);

    var bar = '';
    if (multi) {
      bar = '<div class="branchbar">' + c.groups.map(function (g, i) {
        return '<a class="' + (i === gi ? 'on' : '') + '" href="#/s/' + c.id + '/' + i + '">' + gn(g) + '</a>';
      }).join('') + '</div>';
    }

    var blocks = groups.map(function (g) {
      var head = gn(g) ? '<h3 class="group-name">' + gn(g) + '</h3>' : '';
      return '<div class="group">' + head + '<div class="items">' + g.items.map(itemCard).join('') + '</div></div>';
    }).join('');

    return '<section class="view">' +
      (multi ? backLink('#/s/' + c.id, s.backBranches) : backLink('#/menu', s.back)) +
      '<h1 class="view-title">' + (lang === 'en' ? c.en : c.name) + '</h1>' +
      '<p class="view-sub">' + hints.join('<br>') + '</p>' +
      bar + blocks +
      '<a class="btn btn-ghost view-box" href="#/box">' + s.boxTitle + ' (' + allItems() + ')</a>' +
      '</section>';
  }

  /* ---------------- العلب الجاهزة ---------------- */
  function readyBoxPrice(rb) {
    return round05(rb.items.reduce(function (n, e) { return n + entryPrice(e); }, 0));
  }
  function readyBoxesView(c) {
    var s = T();
    var cards = READY_BOXES.map(function (rb) {
      var comps = rb.items.map(function (e) {
        var it = ITEMS[e.id];
        return nm(it) + (e.wrap ? ' (' + wrapLabel(e.wrap) + ')' : '');
      }).join(' + ');
      return '<div class="ready-card">' +
        '<div class="ready-thumbs">' + rb.items.slice(0, 3).map(function (e) { return img(ITEMS[e.id], 'thumb'); }).join('') + '</div>' +
        '<div class="ready-meta"><b>' + (lang === 'en' ? rb.en : rb.name) + '</b><small>' + comps + '</small>' +
        '<span class="ready-price">' + money(readyBoxPrice(rb)) + '</span></div>' +
        '<button type="button" class="btn btn-red btn-sm" data-ready="' + rb.id + '">' + s.openReady + '</button>' +
        '</div>';
    }).join('');
    return '<section class="view">' +
      backLink('#/menu', s.back) +
      '<h1 class="view-title">' + (lang === 'en' ? c.en : c.name) + '</h1>' +
      '<p class="view-sub">' + s.readyHint + '</p>' +
      '<div class="ready-list">' + cards + '</div></section>';
  }

  /* ---------------- العلب ---------------- */
  function boxTabs() {
    var s = T();
    return '<div class="boxtabs">' + order.boxes.map(function (b, i) {
      return '<button type="button" class="btab' + (i === order.active ? ' on' : '') + '" data-box="' + i + '">' +
        boxName(i) + ' <span class="btab-n">' + boxItems(b) + '</span></button>';
    }).join('') + '<button type="button" class="btab add" data-addbox="1">+ ' + s.boxTab + '</button></div>';
  }

  function boxRow(e, i) {
    var it = ITEMS[e.id];
    var bits = entryBits(e);
    return '<div class="box-row">' +
      img(it, 'box-img') +
      '<div class="box-meta"><b>' + nm(it) + '</b>' +
        (bits.length ? '<small>' + bits.join(' · ') + '</small>' : '') +
        '<small class="kc">' + kcalText(entryKcal(e)) + '</small></div>' +
      '<div class="box-price">' + money(entryPrice(e) * e.qty) + '</div>' +
      '<div class="qty">' +
        '<button type="button" data-qty="-1" data-i="' + i + '" aria-label="-">−</button>' +
        '<span>' + e.qty + '</span>' +
        '<button type="button" data-qty="1" data-i="' + i + '" aria-label="+">+</button>' +
      '</div>' +
      '<button type="button" class="rm" data-del="' + i + '" aria-label="×">×</button>' +
      '</div>';
  }

  function boxView() {
    var s = T();
    var b = activeBox();
    var clip = null;
    try { clip = JSON.parse(localStorage.getItem(CLIP_KEY) || 'null'); } catch (e) {}
    var head = backLink('#/menu', s.back) +
      '<h1 class="view-title">' + s.boxTitle + '</h1>' +
      '<p class="view-sub">' + s.boxSub + '</p>' + boxTabs();

    if (!allItems()) {
      return '<section class="view">' + head +
        '<div class="empty"><p>' + s.emptyAll + '</p><a class="btn btn-red" href="#/menu">' + s.emptyCta + '</a></div></section>';
    }

    var panel = '<div class="box-panel">' +
      '<div class="box-head">' +
        '<b>' + boxName(order.active) + '</b>' +
        '<span class="box-head-n">' + s.boxItems(boxItems(b)) + '</span>' +
      '</div>' +
      '<div class="box-tools">' +
        '<div class="qtywrap"><small>' + s.sameQty + '</small>' +
          '<div class="qty"><button type="button" data-bqty="-1" aria-label="-">−</button><span>' + b.qty + '</span>' +
          '<button type="button" data-bqty="1" aria-label="+">+</button></div></div>' +
        '<button type="button" class="tool" data-copy="1">⧉ ' + s.copyBox + '</button>' +
        (clip && clip.length ? '<button type="button" class="tool" data-paste="1">📋 ' + s.pasteBox + '</button>' : '') +
      '</div>' +
      (b.items.length ? '<div class="box-list">' + b.items.map(boxRow).join('') + '</div>'
        : '<div class="empty small"><p>' + s.boxEmpty + '</p><a class="btn btn-ghost" href="#/menu">' + s.emptyCta + '</a></div>') +
      '<div class="box-totals"><span>' + s.boxTotal + '</span><b>' + money(boxTotal(b)) + '</b>' +
        '<span>' + s.boxKcal + '</span><b>' + kcalText(boxKcal(b)) + '</b></div>' +
      '<div class="box-actions">' +
        (b.items.length ? '<button type="button" class="linkbtn" data-clearbox="1">' + s.clearBox + '</button>' : '') +
        (order.boxes.length > 1 ? '<button type="button" class="linkbtn danger" data-delbox="1">' + s.deleteBox + '</button>' : '') +
      '</div></div>';

    var totals = '<div class="order-card">' +
      '<div class="totline"><span>' + s.subtotal + '</span><b>' + money(allTotal()) + '</b></div>' +
      '<div class="totline"><span>' + s.kcalAll + '</span><b>' + kcalText(allKcal()) + '</b></div>' +
      '<a class="btn btn-red btn-block" href="#/order">' + s.goOrder + '</a>' +
      '<button type="button" class="tool tool-add" data-addbox="1">+ ' + s.addBox + '</button>' +
      '</div>';

    return '<section class="view">' + head + panel + totals + '</section>';
  }

  /* ---------------- الفاتورة ---------------- */
  function sentStale() {
    if (!order.sent) return false;
    var d = order.delivery;
    return order.sent.total !== grandTotal() || order.sent.items !== allItems() ||
      order.sent.method !== d.method || order.sent.time !== d.time;
  }

  function invoiceView() {
    var s = T();
    var d = order.delivery;

    if (!allItems()) {
      return '<section class="view">' + backLink('#/box', s.backBoxes) +
        '<h1 class="view-title">' + s.invoiceTitle + '</h1>' +
        '<div class="empty"><p>' + s.invEmpty + '</p>' +
        '<a class="btn btn-red" href="#/menu">' + s.emptyCta + '</a></div></section>';
    }

    var banner = '';
    if (order.sent) {
      var stale = sentStale();
      banner = '<div class="sentbar' + (stale ? ' warn' : '') + '">' +
        '<span class="sb-ico">' + (stale ? '⚠' : '✓') + '</span>' +
        '<span>' + (stale ? s.sentChanged : s.sentNote) +
        '<small>' + s.sentAt(clockText(order.sent.at)) + '</small></span></div>';
    }

    var methods = ['school', 'home', 'work'].map(function (m) {
      return '<button type="button" class="mchip' + (d.method === m ? ' on' : '') + '" data-method="' + m + '">' + methodLabelFor(m) + '</button>';
    }).join('');
    var times = DELIVERY.times.map(function (t) {
      return '<option value="' + t + '"' + (d.time === t ? ' selected' : '') + '>' + t + '</option>';
    }).join('');

    var boxes = order.boxes.map(function (b, i) {
      var rows = b.items.map(function (e) {
        var it = ITEMS[e.id];
        var bits = entryBits(e);
        return '<div class="inv-row"><span class="inv-name">' + nm(it) + (e.qty > 1 ? ' ×' + e.qty : '') +
          (bits.length ? '<small>' + bits.join(' · ') + '</small>' : '') + '</span>' +
          '<span class="inv-kc">' + kcalText(entryKcal(e) * e.qty) + '</span>' +
          '<span class="inv-price">' + money(entryPrice(e) * e.qty) + '</span></div>';
      }).join('');
      return '<div class="inv-box">' +
        '<div class="inv-box-head">' +
          '<span class="inv-head-l"><b>' + boxName(i) + '</b>' +
          (b.qty > 1 ? '<span class="inv-qty">' + s.qtyTimes(b.qty) + '</span>' : '') + '</span>' +
          '<span class="inv-acts">' +
          '<button type="button" class="inv-edit" data-invedit="' + i + '">✎ ' + s.invEdit + '</button>' +
          '<button type="button" class="inv-del" data-invdel="' + i + '">× ' + s.invRemove + '</button>' +
          '</span>' +
        '</div>' +
        rows +
        '<div class="inv-box-foot"><span>' + (b.qty > 1 ? s.boxTotal + ' × ' + b.qty : s.boxTotal) + '</span><b>' + money(boxTotal(b) * b.qty) + '</b></div>' +
        '<div class="inv-box-foot sub"><span>' + (b.qty > 1 ? s.boxKcal + ' × ' + b.qty : s.boxKcal) + '</span><b>' + kcalText(boxKcal(b) * b.qty) + '</b></div>' +
        '</div>';
    }).join('');

    var feeNow = fee();
    var btnLabel = (order.sent && sentStale()) ? s.resendBtn : s.orderBtn;
    return '<section class="view">' +
      backLink('#/box', s.backBoxes) +
      '<h1 class="view-title">' + s.invoiceTitle + '</h1>' +
      '<p class="view-sub">' + s.invoiceSub + '</p>' +
      banner +
      '<div class="delivery">' +
        '<h3>' + s.deliveryTitle + '</h3>' +
        '<div class="mchips">' + methods + '</div>' +
        '<label class="timeline"><span>' + s.timeLabel + '</span><select id="timeSel">' + times + '</select></label>' +
        '<p class="fee-line"><span>' + s.feeLabel + '</span><b>' + (feeNow ? money(feeNow) : s.free) + '</b></p>' +
        '<p class="note">' + (d.method === 'school' ? (feeNow ? s.schoolPaidNote : s.schoolFreeNote) : s.schoolFreeNote) + '</p>' +
        '<p class="note area-note">' + s.areaTitle + ': ' + (lang === 'en' ? DELIVERY.areaEn : DELIVERY.areaAr) + '</p>' +
      '</div>' +
      boxes +
      '<div class="totals">' +
        '<div class="totline"><span>' + s.subtotal + '</span><b>' + money(allTotal()) + '</b></div>' +
        '<div class="totline"><span>' + s.feeLabel + '</span><b>' + (feeNow ? money(feeNow) : s.free) + '</b></div>' +
        '<div class="totline big"><span>' + s.grandTotal + '</span><b>' + money(grandTotal()) + '</b></div>' +
        '<div class="totline"><span>' + s.kcalAll + '</span><b>' + kcalText(allKcal()) + '</b></div>' +
        '<button type="button" class="btn btn-wa btn-block" id="orderBtn">' + btnLabel + '</button>' +
        '<button type="button" class="tool tool-add" data-addbox="1">+ ' + s.addBox + '</button>' +
      '</div></section>';
  }

  /* ---------------- شيت الاختيار ---------------- */
  var sheetItem = null, sheetWrap = null, sheetSalad = '';

  function openSheet(id) {
    var it = ITEMS[id];
    if (!it) return;
    if (sheetItem && sheetItem.id === id && !$('#sheet').hidden) return;
    sheetItem = it;
    sheetWrap = it.sandwichable ? null : 'none';
    sheetSalad = '';
    drawSheet();
    $('#sheet').hidden = false;
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    if (!$('#sheet').hidden) {
      $('#sheet').hidden = true;
      document.body.classList.remove('no-scroll');
    }
    sheetItem = null; sheetWrap = null; sheetSalad = '';
  }
  function closeSheetNav() {
    if (itemFromHash()) location.replace(baseHash());
    else closeSheet();
  }

  function wrapOption(wrap, label, isPlate) {
    var on = sheetWrap === wrap;
    var p = wrap === 'none' ? 1 : portionOf(wrap);
    var addP = wrap === 'none' ? 0 : priceOf(wrapId(wrap));
    var addK = wrap === 'none' ? 0 : kcalOf(wrapId(wrap));
    var price = round05(priceOf(sheetItem.id) * p + addP);
    var kcal = Math.round(kcalOf(sheetItem.id) * p + addK);
    return '<button type="button" class="wopt' + (on ? ' on' : '') + '" data-wrap="' + wrap + '">' +
      '<span class="wopt-n">' + label + (p !== 1 ? '<i class="wopt-x">×' + p + '</i>' : '') + '</span>' +
      '<span class="wopt-k">' + kcalText(kcal) + '</span>' +
      '<span class="wopt-p">' + money(price) + '</span>' +
      (isPlate ? '<span class="wopt-sp"><img src="images/items/spoon.svg" alt="">' + T().spoon + '</span>' : '') +
      '</button>';
  }

  function drawSheet() {
    var s = T();
    var it = sheetItem;
    if (!it) return;
    var body = '<div class="sheet-head">' + img(it, 'sheet-img') +
      '<div><h3 id="sheetTitle">' + nm(it) + '</h3>' +
      '<small>' + (lang === 'en' ? it.catNameEn : it.catName) + '</small>' +
      '<div class="sheet-price">' + money(priceOf(it.id)) + ' · ' + kcalText(kcalOf(it.id)) + '</div></div></div>';

    if (it.sandwichable) {
      body += '<p class="sheet-label">' + s.sheetBread + '</p><div class="wopts">';
      body += wrapOption('none', s.noWrap, false);
      BREAD_IDS.forEach(function (bid) {
        body += wrapOption('b:' + bid, nm(ITEMS[bid]), false);
      });
      body += '</div><p class="sheet-label">' + s.sheetPlate + '</p><div class="wopts">';
      PLATE_IDS.forEach(function (pid) {
        body += wrapOption('p:' + pid, nm(ITEMS[pid]), true);
      });
      body += '</div><p class="sheet-label">' + s.sheetSalad + '</p><div class="salad-chips">';
      body += '<button type="button" class="schip' + (sheetSalad === '' ? ' on' : '') + '" data-salad="">' + s.noSalad + '</button>';
      SALAD_IDS.forEach(function (sid) {
        body += '<button type="button" class="schip' + (sheetSalad === sid ? ' on' : '') + '" data-salad="' + sid + '">' +
          nm(ITEMS[sid]) + ' +' + moneyNum(saladAddOf(sid)) + '</button>';
      });
      body += '</div>';
    }

    var entry = { id: it.id, wrap: (it.sandwichable && sheetWrap && sheetWrap !== 'none') ? sheetWrap : '', salad: it.sandwichable ? sheetSalad : '', qty: 1 };
    var total = entryPrice(entry);
    var totalKcal = entryKcal(entry);
    var ready = !it.sandwichable || sheetWrap !== null;

    /* تفصيل السعر: الصنف + العيش/الطبق + السلطة */
    if (it.sandwichable && entry.wrap) {
      var wid = wrapId(entry.wrap), isPlate = entry.wrap.charAt(0) === 'p';
      var p = portionOf(entry.wrap);
      body += '<div class="brk"><div class="brk-h">' + s.breakdown + '</div>' +
        '<div><span>' + s.priceItem + ' — ' + nm(it) + (p !== 1 ? ' (' + s.portionWord + ' ×' + p + ')' : '') + '</span><b>' + money(priceOf(it.id) * p) + '</b></div>' +
        '<div><span>' + (isPlate ? s.pricePlate : s.priceBread) + ' — ' + nm(ITEMS[wid]) + '</span><b>' + money(priceOf(wid)) + '</b></div>' +
        (entry.salad ? '<div><span>' + s.priceSalad + ' — ' + nm(ITEMS[entry.salad]) + '</span><b>' + money(saladAddOf(entry.salad)) + '</b></div>' : '') +
        (isPlate ? '<div><span>' + s.spoon + '</span><b>' + s.free + '</b></div>' : '') +
        '<div class="b-tot"><span>' + s.lineTotal + '</span><b>' + money(total) + '</b></div>' +
        '</div>';
    }

    body += '<div class="sheet-foot"><div class="sheet-total"><b>' + money(total) + '</b><small>' + kcalText(totalKcal) + '</small></div>' +
      '<button type="button" class="btn btn-red sheet-add" id="sheetAdd"' + (ready ? '' : ' disabled') + '>' +
      (ready ? s.add : s.needPick) + '</button></div>';
    $('#sheetBody').innerHTML = body;
  }

  function addToBox() {
    var it = sheetItem;
    if (!it) return;
    var wrap = it.sandwichable ? (sheetWrap === 'none' ? '' : (sheetWrap || '')) : '';
    var salad = it.sandwichable ? sheetSalad : '';
    var b = activeBox();
    var found = null;
    b.items.forEach(function (e) { if (e.id === it.id && (e.wrap || '') === wrap && (e.salad || '') === (salad || '')) found = e; });
    if (found) found.qty += 1; else b.items.push({ id: it.id, wrap: wrap, salad: salad, qty: 1 });
    save();
    var bits = entryBits({ id: it.id, wrap: wrap, salad: salad, qty: 1 });
    var msg = T().added(nm(it) + (bits.length ? ' — ' + bits.join(' · ') : ''));
    closeSheetNav();
    renderChrome();
    toast(msg);
  }

  function addDirect(id) {
    var it = ITEMS[id];
    if (!it) return;
    var b = activeBox();
    var found = null;
    b.items.forEach(function (e) { if (e.id === id && !e.wrap && !e.salad) found = e; });
    if (found) found.qty += 1; else b.items.push({ id: id, wrap: '', salad: '', qty: 1 });
    save(); renderChrome();
    toast(T().added(nm(it)));
  }

  function addBox() {
    order.boxes.push(newBox());
    order.active = order.boxes.length - 1;
    save(); renderChrome();
    if (routeName() === 'order') app.innerHTML = invoiceView(); else app.innerHTML = boxView();
    toast(T().boxAdded);
  }

  function openReadyBox(id) {
    var rb = READYBY[id];
    if (!rb) return;
    var b = newBox();
    rb.items.forEach(function (e) {
      b.items.push({ id: e.id, wrap: e.wrap || '', salad: e.salad || '', qty: 1 });
    });
    order.boxes.push(b);
    order.active = order.boxes.length - 1;
    save();
    location.hash = '#/box';
    renderChrome();
    toast(T().boxAdded);
  }

  /* ---------------- نص الواتساب ---------------- */
  function orderText() {
    var s = T();
    var lines = [s.waHello, s.waIntro, ''];
    order.boxes.forEach(function (b, i) {
      if (!b.items.length) return;
      lines.push('▸ ' + s.waBox(i + 1) + (b.qty > 1 ? ' × ' + b.qty : ''));
      b.items.forEach(function (e) {
        var it = ITEMS[e.id];
        var line = '  • ' + nm(it);
        if (e.wrap) line += ' — ' + wrapLabel(e.wrap) + (e.wrap.charAt(0) === 'p' ? ' (' + s.waSpoon + ')' : '');
        if (e.salad) line += ' + ' + (ITEMS[e.salad] ? nm(ITEMS[e.salad]) : e.salad) + ' +' + money(saladAddOf(e.salad));
        if (it.bread && ITEMS[it.bread]) line += ' (' + s.onBread + ' ' + nm(ITEMS[it.bread]) + ')';
        if (e.qty > 1) line += ' ×' + e.qty;
        line += ' — ' + money(entryPrice(e) * e.qty);
        lines.push(line);
      });
      lines.push('  ' + s.boxTotal + ': ' + money(boxTotal(b) * b.qty) + '  |  ' + s.boxKcal + ': ' + kcalText(boxKcal(b) * b.qty));
      lines.push('');
    });
    lines.push(s.waSubtotal + ': ' + money(allTotal()));
    lines.push(s.waDelivery + ': ' + methodLabelFor(order.delivery.method) + ' — ' + (fee() ? money(fee()) : s.free));
    lines.push(s.waTime + ': ' + order.delivery.time);
    lines.push(s.waTotal + ': ' + money(grandTotal()));
    lines.push(s.waKcal + ': ' + kcalText(allKcal()));
    lines.push('');
    lines.push(s.areaTitle + ': ' + (lang === 'en' ? DELIVERY.areaEn : DELIVERY.areaAr));
    return lines.join('\n');
  }

  /* ---------------- الراوتر والهيدر ---------------- */
  function hashParts() {
    return (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(function (x) { return x !== ''; });
  }
  function baseHash() { return (location.hash || '#/').replace(/\/i\/[^\/]+$/, ''); }
  function itemFromHash() {
    var m = (location.hash || '').match(/\/i\/([^\/]+)$/);
    return m ? m[1] : null;
  }
  function routeName() {
    var p = hashParts();
    if (p[0] === 's') return 'section';
    if (p[0] === 'box') return 'box';
    if (p[0] === 'order') return 'order';
    if (p[0] === 'menu') return 'menu';
    return 'home';
  }

  function renderChrome() {
    var s = T(), n = allItems(), boxes = order.boxes.filter(function (b) { return b.items.length; }).length;
    $('#topCount').textContent = n;
    $('#boxBtnLabel').textContent = s.boxBtn;
    $('#brandName').textContent = lang === 'en' ? 'LUNCH BOX' : 'لانش بوكس';
    $('#brandSub').textContent = lang === 'en' ? 'لانش بوكس' : 'LUNCH BOX';
    $('#footText').innerHTML = s.footer;
    var rn = routeName();
    $('#stickyCount').textContent = n
      ? (lang === 'en' ? n + (n === 1 ? ' item · ' : ' items · ') + money(grandTotal()) : n + ' صنف · ' + money(grandTotal()))
      : (lang === 'en' ? 'Your order is empty' : 'طلبك فاضي');
    $('#stickyHint').textContent = n
      ? (lang === 'en' ? boxes + (boxes === 1 ? ' box' : ' boxes') + ' in this order' : boxes + ' علبة في الطلب')
      : (lang === 'en' ? 'Start picking items' : 'ابدأ اختيار الأصناف');
    var btn = $('#stickyBtn');
    if (rn === 'order') {
      btn.textContent = s.orderBtn; btn.className = 'btn btn-wa'; btn.disabled = !n;
    } else {
      btn.textContent = n ? s.goOrder : s.ctaStart;
      btn.className = 'btn btn-red'; btn.disabled = false;
    }
    var lb = document.querySelectorAll('#lang button');
    for (var i = 0; i < lb.length; i++) lb[i].setAttribute('aria-pressed', String(lb[i].getAttribute('data-lang') === lang));
    document.title = lang === 'en' ? 'LUNCH BOX — school lunch box' : 'لانش بوكس | LUNCH BOX — علبة غداء المدرسة';
  }

  function applyDir() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  var renderedBase = null;

  function renderRoute() {
    var p = hashParts();
    if (p[0] === 's' && p[1]) app.innerHTML = sectionView(p[1], p[2] !== undefined ? parseInt(p[2], 10) : null);
    else if (p[0] === 'menu') app.innerHTML = menuView();
    else if (p[0] === 'box') app.innerHTML = boxView();
    else if (p[0] === 'order') app.innerHTML = invoiceView();
    else app.innerHTML = homeView();
  }

  function route(force) {
    var base = baseHash();
    if (force || base !== renderedBase) {
      renderRoute();
      renderedBase = base;
      window.scrollTo(0, 0);
    }
    var iid = itemFromHash();
    if (iid) openSheet(iid); else closeSheet();
    renderChrome();
  }

  function setLang(next) {
    if (next !== 'ar' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyDir();
    closeSheet();
    route(true);
  }

  function sendOrder() {
    if (!allItems()) return;
    var text = orderText();
    window.open(waUrl(text), '_blank');
    order.sent = { at: Date.now(), items: allItems(), total: grandTotal(), method: order.delivery.method, time: order.delivery.time };
    save();
    app.innerHTML = invoiceView();
    renderChrome();
    window.scrollTo(0, 0);
  }

  /* ---------------- الأحداث ---------------- */
  app.addEventListener('click', function (e) {
    var item = e.target.closest('[data-item]');
    if (item) {
      var iid = item.getAttribute('data-item');
      var o = ITEMS[iid];
      if (!o) return;
      if (o.direct) { addDirect(iid); return; }
      location.hash = baseHash() + '/i/' + iid;
      return;
    }

    var ready = e.target.closest('[data-ready]');
    if (ready) { openReadyBox(ready.getAttribute('data-ready')); return; }

    var tab = e.target.closest('[data-box]');
    if (tab) { order.active = parseInt(tab.getAttribute('data-box'), 10); save(); app.innerHTML = boxView(); renderChrome(); return; }

    if (e.target.closest('[data-addbox]')) { addBox(); return; }

    var invEdit = e.target.closest('[data-invedit]');
    if (invEdit) {
      var ei = parseInt(invEdit.getAttribute('data-invedit'), 10);
      if (order.boxes[ei]) { order.active = ei; save(); }
      location.hash = '#/box';
      return;
    }

    var invDel = e.target.closest('[data-invdel]');
    if (invDel) {
      var idx = parseInt(invDel.getAttribute('data-invdel'), 10);
      order.boxes.splice(idx, 1);
      if (!order.boxes.length) order.boxes.push(newBox());
      if (order.active >= order.boxes.length) order.active = order.boxes.length - 1;
      if (order.active > idx) order.active -= 1;
      save();
      app.innerHTML = invoiceView();
      renderChrome();
      toast(T().boxRemoved);
      return;
    }

    var del = e.target.closest('[data-del]');
    if (del) {
      activeBox().items.splice(parseInt(del.getAttribute('data-del'), 10), 1);
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    var q = e.target.closest('[data-qty]');
    if (q) {
      var qi = parseInt(q.getAttribute('data-i'), 10);
      var qd = parseInt(q.getAttribute('data-qty'), 10);
      var list = activeBox().items;
      list[qi].qty = Math.max(1, Math.min(50, list[qi].qty + qd));
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    var bq = e.target.closest('[data-bqty]');
    if (bq) {
      var b = activeBox();
      b.qty = Math.max(1, Math.min(50, b.qty + parseInt(bq.getAttribute('data-bqty'), 10)));
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    if (e.target.closest('[data-copy]')) {
      try { localStorage.setItem(CLIP_KEY, JSON.stringify(activeBox().items)); } catch (err) {}
      app.innerHTML = boxView(); toast(T().copied); return;
    }
    if (e.target.closest('[data-paste]')) {
      var clip = [];
      try { clip = JSON.parse(localStorage.getItem(CLIP_KEY) || '[]'); } catch (err) {}
      if (!clip.length) return;
      var nb = newBox();
      nb.items = clip.map(function (x) { return { id: x.id, wrap: x.wrap || '', salad: x.salad || '', qty: x.qty || 1 }; });
      order.boxes.push(nb); order.active = order.boxes.length - 1;
      save(); app.innerHTML = boxView(); renderChrome(); toast(T().pasted); return;
    }
    if (e.target.closest('[data-clearbox]')) {
      activeBox().items = []; save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    if (e.target.closest('[data-delbox]')) {
      order.boxes.splice(order.active, 1);
      if (!order.boxes.length) order.boxes.push(newBox());
      order.active = Math.min(order.active, order.boxes.length - 1);
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    var m = e.target.closest('[data-method]');
    if (m) {
      order.delivery.method = m.getAttribute('data-method');
      save(); app.innerHTML = invoiceView(); renderChrome(); return;
    }
    if (e.target.closest('#orderBtn')) { sendOrder(); return; }
  });

  app.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'timeSel') {
      order.delivery.time = e.target.value;
      save(); app.innerHTML = invoiceView(); renderChrome();
    }
  });

  $('#sheet').addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeSheetNav(); return; }
    var w = e.target.closest('[data-wrap]');
    if (w) { sheetWrap = w.getAttribute('data-wrap'); drawSheet(); return; }
    var sc = e.target.closest('[data-salad]');
    if (sc) { sheetSalad = sc.getAttribute('data-salad'); drawSheet(); return; }
    if (e.target.closest('#sheetAdd')) addToBox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#sheet').hidden) closeSheetNav();
  });

  $('#lang').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });

  $('#stickyBtn').addEventListener('click', function () {
    if (routeName() === 'order') { if (allItems()) sendOrder(); }
    else location.hash = allItems() ? '#/order' : '#/menu';
  });

  window.addEventListener('hashchange', function () { route(false); });
  applyDir();
  route(true);
})();
