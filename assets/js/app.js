/* ============================================================
   لانش بوكس — منطق الموقع
   الرئيسية ← «ابدأ اختيار الأصناف» ← فهرس الأقسام ← القسم ←
   اختيار العيش/الطبق + السلطة ← العلب (علبة أو أكتر) ← الفاتورة ← واتساب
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
        { t: 'ابدأ اختيار الأصناف', d: 'دوس الزرار وتظهرلك كل الأقسام: لحوم، جبن، خبز، بطاطس وفول، مخبوزات، بيتزا، فواكه، عصائر، ألبان، سلطات، حلويات، مياه، سندوتشات جاهزة وعلب جاهزة.' },
        { t: 'اختار العيش والسلطة', d: 'في اللحوم والجبن والبطاطس بتختار العيش أو الطبق وسعره بيتحسب معاه، وتختار السلطة من قسم السلطات.' },
        { t: 'علبة أو أكتر', d: 'تقدر تعمل علب كتير في نفس الطلب، وتكرر نفس العلبة لعدد، وتنسخ محتوى علبة لعلبة جديدة وتعدّل فيها.' },
        { t: 'راجع وابعت', d: 'الفاتورة بتجمع كل علبة بمكوناتها وسعرها وسعراتها، وتختار التوصيل والوقت، وبزرار واحد تبعت الطلب على واتساب.' }
      ],
      areaTitle: 'نطاق العمل',
      areaText: DELIVERY.areaAr,
      contactTitle: 'محتاج مساعدة؟',
      contactText: 'كلّمنا على واتساب وهنساعدك تختار العلبة المناسبة لابنك.',
      contactBtn: 'كلّمنا على واتساب',
      hours: 'الطلبات يوميًا من 6 صباحًا لـ 11 مساءً.',
      menuTitle: 'أقسام المنيو',
      menuSub: 'ادخل القسم تشوف أصنافه وصورها وأسعارها',
      itemsCount: function (n) { return n + (n === 1 ? ' صنف' : ' صنف'); },
      priceFrom: function (p) { return 'من ' + p + ' ج.م'; },
      back: 'كل الأقسام',
      hintSandwich: 'دوس على الصنف تختار العيش أو الطبق والسلطة — والسعر بيتحسب قدامك. الأسعار للقطعة الواحدة.',
      hintPlain: 'دوس على الصنف يتحط في العلبة. الأسعار للقطعة الواحدة.',
      readyHint: 'اختار علبة جاهزة تتفتح كعلبة جديدة تقدر تعدّل فيها.',
      openReady: 'افتح العلبة',
      sheetBread: 'العيش',
      sheetPlate: 'أطباق',
      sheetSalad: 'السلطة (من قسم السلطات)',
      noSalad: 'بدون سلطة',
      noWrap: 'بدون عيش — الكمية لوحدها',
      add: 'أضف للعلبة',
      needPick: 'اختار العيش أو الطبق الأول',
      kcalUnit: 'سعرة',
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
      boxItems: function (n) { return n + (n === 1 ? ' صنف' : ' صنف'); },
      boxTotal: 'إجمالي العلبة',
      boxKcal: 'سعرات العلبة',
      clearBox: 'امسح العلبة',
      deleteBox: 'امسح العلبة من الطلب',
      goOrder: 'كمّل الطلب والفاتورة',
      emptyAll: 'لسه مفيش أصناف في أي علبة.',
      emptyCta: 'ابدأ اختيار الأصناف',
      invoiceTitle: 'الفاتورة',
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
      backBoxes: 'ارجع للعلب',
      added: function (s) { return s + ' اتضاف للعلبة'; },
      boxAdded: 'اتعملت علبة جديدة',
      waHello: 'مرحبًا لانش بوكس 👋',
      waIntro: 'عايز أطلب:',
      waBox: function (n) { return 'العلبة ' + n; },
      waSubtotal: 'إجمالي العلب',
      waDelivery: 'التوصيل',
      waTime: 'الوقت',
      waTotal: 'الإجمالي الكلي',
      waKcal: 'إجمالي السعرات',
      waSalad: 'سلطة',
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
        { t: 'Start picking', d: 'Tap the button and every section appears: meat, cheese, bread, potato and beans, bakery, pizza, fruit, juices, dairy, salads, sweets, water, ready sandwiches and ready boxes.' },
        { t: 'Choose bread and salad', d: 'In meat, cheese and potato sections you pick the bread or the plate and its price is added, then you pick the salad from the salads section.' },
        { t: 'One box or more', d: 'Build as many boxes as you need, repeat an identical box by quantity, and copy a box into a new one to edit.' },
        { t: 'Review and send', d: 'The invoice totals every box with its contents, price and calories; you pick delivery and time, then send the order on WhatsApp in one tap.' }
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
      hintSandwich: 'Tap an item to choose its bread or plate and its salad — the price updates as you pick. Prices are per piece.',
      hintPlain: 'Tap an item to add it to the box. Prices are per piece.',
      readyHint: 'Pick a ready box and it opens as a new box you can edit.',
      openReady: 'Open this box',
      sheetBread: 'Bread',
      sheetPlate: 'Plates',
      sheetSalad: 'Salad (from the salads section)',
      noSalad: 'No salad',
      noWrap: 'No bread — portion only',
      add: 'Add to box',
      needPick: 'Choose bread or a plate first',
      kcalUnit: 'kcal',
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
      backBoxes: 'Back to the boxes',
      added: function (s) { return s + ' added to the box'; },
      boxAdded: 'A new box was added',
      waHello: 'Hello LUNCH BOX 👋',
      waIntro: 'I would like to order:',
      waBox: function (n) { return 'Box ' + n; },
      waSubtotal: 'Boxes subtotal',
      waDelivery: 'Delivery',
      waTime: 'Time',
      waTotal: 'Grand total',
      waKcal: 'Total calories',
      waSalad: 'salad',
      footer: 'LUNCH BOX<br>School lunch, made at home.',
      helpMsg: 'Hello LUNCH BOX 👋 I would like some help choosing a lunch box.'
    }
  };

  var LANG_KEY = 'lunchbox_lang';
  var lang = 'ar';
  try { var saved = localStorage.getItem(LANG_KEY); if (saved === 'en' || saved === 'ar') lang = saved; } catch (e) {}

  function T() { return I18N[lang]; }
  function nm(o) { return lang === 'en' ? (o.en || o.name) : o.name; }
  function money(n) { return lang === 'en' ? n + ' EGP' : n + ' ج.م'; }
  function kcalText(n) { return n + ' ' + T().kcalUnit; }

  /* ---------------- فهارس الأصناف ---------------- */
  var ITEMS = {}, CATBY = {}, READYBY = {};
  CATEGORIES.forEach(function (c) {
    CATBY[c.id] = c;
    c.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        ITEMS[it.id] = {
          id: it.id, name: it.name, en: it.en,
          cat: c.id, catName: c.name, catNameEn: c.en,
          sandwichable: !!c.sandwichable
        };
      });
    });
  });
  READY_BOXES.forEach(function (b) { READYBY[b.id] = b; });

  function priceOf(id) { var p = PRICING[id]; return p ? p.price : 0; }
  function kcalOf(id) { var p = PRICING[id]; return p ? p.kcal : 0; }
  function wrapId(wrap) { return wrap ? wrap.slice(2) : ''; }
  function entryPrice(e) { return priceOf(e.id) + priceOf(wrapId(e.wrap)); }
  function entryKcal(e) { return kcalOf(e.id) + kcalOf(wrapId(e.wrap)); }
  function wrapLabel(wrap) {
    if (!wrap) return '';
    var it = ITEMS[wrapId(wrap)];
    var pre = wrap.charAt(0) === 'p' ? '' : (lang === 'ar' ? 'عيش ' : '');
    return pre + (it ? nm(it) : wrapId(wrap));
  }
  function saladLabel(id) {
    if (!id) return '';
    var it = ITEMS[id];
    return (lang === 'ar' ? 'سلطة ' : '') + (it ? nm(it) : id);
  }

  /* ---------------- الطلب (علب متعددة) ---------------- */
  var KEY = 'lunchbox_order_v2';
  var CLIP_KEY = 'lunchbox_clip_v2';

  function uid() { return 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function newBox() { return { id: uid(), items: [], qty: 1 }; }

  function loadOrder() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!o || !o.boxes || !o.boxes.length) o = { boxes: [newBox()], active: 0, delivery: { method: 'school', time: '07:30' } };
    o.boxes = o.boxes.filter(function (b) { return b && b.items; }).map(function (b) {
      b.items = (b.items || []).filter(function (e) { return e && ITEMS[e.id] && e.qty > 0; });
      b.qty = Math.max(1, Math.min(50, b.qty || 1));
      return b;
    });
    if (!o.boxes.length) o.boxes = [newBox()];
    o.active = Math.min(Math.max(0, o.active || 0), o.boxes.length - 1);
    o.delivery = o.delivery || { method: 'school', time: '07:30' };
    return o;
  }
  var order = loadOrder();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(order)); } catch (e) {} }

  function activeBox() { return order.boxes[order.active] || order.boxes[0]; }
  function boxItems(b) { return b.items.reduce(function (n, e) { return n + e.qty; }, 0); }
  function boxTotal(b) { return b.items.reduce(function (n, e) { return n + entryPrice(e) * e.qty; }, 0); }
  function boxKcal(b) { return b.items.reduce(function (n, e) { return n + entryKcal(e) * e.qty; }, 0); }
  function allItems() { return order.boxes.reduce(function (n, b) { return n + boxItems(b); }, 0); }
  function allTotal() { return order.boxes.reduce(function (n, b) { return n + boxTotal(b); }, 0); }
  function allKcal() { return order.boxes.reduce(function (n, b) { return n + boxKcal(b); }, 0); }
  function fee() {
    var d = order.delivery;
    if (d.method === 'school' && d.time >= DELIVERY.schoolFreeFrom && d.time <= DELIVERY.schoolFreeTo) return 0;
    return DELIVERY.fee;
  }
  function grandTotal() { return allTotal() + (allItems() ? fee() : 0); }

  /* ---------------- أدوات ---------------- */
  function img(it, cls) {
    return '<img class="' + (cls || '') + '" src="images/items/' + it.id + '.jpg" alt="' + nm(it) +
      '" loading="lazy" onerror="this.onerror=null;this.src=\'images/items/' + it.id + '.svg\'">';
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2100);
  }
  function waUrl(text) { return 'https://wa.me/' + LUNCHBOX_CONFIG.whatsapp + '?text=' + encodeURIComponent(text); }
  function methodLabel(m) { return m === 'school' ? T().mSchool : m === 'home' ? T().mHome : T().mWork; }
  function methodLabelFor(m) { return m === 'school' ? T().mSchool : m === 'home' ? T().mHome : T().mWork; }
  function boxName(i) { return T().boxTab + ' ' + (i + 1); }

  /* ---------------- الرئيسية ---------------- */
  function heroBlock(compact) {
    var s = T();
    var n = allItems();
    return '<section class="hero' + (compact ? ' hero-sm' : '') + '">' +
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
    return heroBlock(false) +
      '<section class="how"><h2>' + s.howTitle + '</h2>' +
        '<ol class="steps">' + s.how.map(function (h, i) {
          return '<li><span class="num">' + (i + 1) + '</span><h3>' + h.t + '</h3><p>' + h.d + '</p></li>';
        }).join('') + '</ol></section>' +
      '<section class="area"><h2>' + s.areaTitle + '</h2><p>' + s.areaText + '</p></section>' +
      '<section class="contact"><h2>' + s.contactTitle + '</h2><p>' + s.contactText + '</p>' +
        '<a class="btn btn-wa" href="' + waUrl(s.helpMsg) + '" target="_blank" rel="noopener">' + s.contactBtn + '</a>' +
        '<p class="hours">' + s.hours + '</p></section>';
  }

  /* ---------------- فهرس الأقسام ---------------- */
  function menuView() {
    var s = T();
    var cards = CATEGORIES.map(function (c) {
      if (c.readyBoxes) {
        var thumbs = READY_BOXES.slice(0, 3).map(function (rb) { return img(ITEMS[rb.items[0].id], 'thumb'); }).join('');
        return '<a class="sec-card" href="#/s/' + c.id + '">' +
          '<div class="sec-thumbs">' + thumbs + '</div>' +
          '<div class="sec-meta"><b>' + (lang === 'en' ? c.en : c.name) + '</b>' +
          '<small>' + (lang === 'en' ? c.taglineEn : c.tagline) + '</small></div>' +
          '<span class="sec-go">' + (lang === 'ar' ? '‹' : '›') + '</span></a>';
      }
      var items = [];
      c.groups.forEach(function (g) { items = items.concat(g.items); });
      var min = Math.min.apply(null, items.map(function (it) { return priceOf(it.id); }));
      var thumbs = items.slice(0, 3).map(function (it) { return img(ITEMS[it.id], 'thumb'); }).join('');
      return '<a class="sec-card" href="#/s/' + c.id + '">' +
        '<div class="sec-thumbs">' + thumbs + '</div>' +
        '<div class="sec-meta"><b>' + (lang === 'en' ? c.en : c.name) + '</b>' +
        '<small>' + s.itemsCount(items.length) + ' · ' + s.priceFrom(min) + '</small></div>' +
        '<span class="sec-go">' + (lang === 'ar' ? '‹' : '›') + '</span></a>';
    }).join('');
    return '<section class="view">' +
      '<a class="back" href="#/">' + (lang === 'ar' ? '›' : '‹') + ' ' + (lang === 'ar' ? 'الرئيسية' : 'Home') + '</a>' +
      '<h1 class="view-title">' + s.menuTitle + '</h1>' +
      '<p class="view-sub">' + s.menuSub + '</p>' +
      '<div class="index-grid">' + cards + '</div></section>';
  }

  /* ---------------- قسم ---------------- */
  function sectionView(id) {
    var c = CATBY[id];
    if (!c) return menuView();
    var s = T();
    if (c.readyBoxes) return readyBoxesView(c);

    var groups = c.groups.map(function (g) {
      var gname = lang === 'en' ? g.en : g.name;
      var head = gname ? '<h3 class="group-name">' + gname + '</h3>' : '';
      var cards = g.items.map(function (it) {
        var o = ITEMS[it.id];
        return '<button type="button" class="item-card" data-item="' + it.id + '">' +
          img(o, 'item-img') +
          '<span class="item-name">' + nm(o) + '</span>' +
          '<span class="item-price">' + money(priceOf(it.id)) + '</span>' +
          '<span class="item-kcal">' + kcalText(kcalOf(it.id)) + '</span>' +
          '</button>';
      }).join('');
      return '<div class="group">' + head + '<div class="items">' + cards + '</div></div>';
    }).join('');

    return '<section class="view">' +
      '<a class="back" href="#/menu">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
      '<h1 class="view-title">' + (lang === 'en' ? c.en : c.name) + '</h1>' +
      '<p class="view-sub">' + (c.sandwichable ? s.hintSandwich : s.hintPlain) + '</p>' +
      groups +
      '<a class="btn btn-ghost view-box" href="#/box">' + s.boxTitle + ' (' + allItems() + ')</a>' +
      '</section>';
  }

  function readyBoxPrice(rb) {
    return rb.items.reduce(function (n, e) { return n + priceOf(e.id) + priceOf(wrapId(e.wrap || '')); }, 0);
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
      '<a class="back" href="#/menu">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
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
    var bits = [];
    if (e.wrap) bits.push(wrapLabel(e.wrap));
    if (e.salad) bits.push(saladLabel(e.salad));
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
    var head =
      '<a class="back" href="#/menu">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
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
  function invoiceView() {
    var s = T();
    if (!allItems()) {
      return '<section class="view"><a class="back" href="#/box">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.backBoxes + '</a>' +
        '<h1 class="view-title">' + s.invoiceTitle + '</h1>' +
        '<div class="empty"><p>' + s.emptyAll + '</p><a class="btn btn-red" href="#/menu">' + s.emptyCta + '</a></div></section>';
    }
    var d = order.delivery;
    var methods = ['school', 'home', 'work'].map(function (m) {
      return '<button type="button" class="mchip' + (d.method === m ? ' on' : '') + '" data-method="' + m + '">' + methodLabelFor(m) + '</button>';
    }).join('');
    var times = DELIVERY.times.map(function (t) {
      return '<option value="' + t + '"' + (d.time === t ? ' selected' : '') + '>' + t + '</option>';
    }).join('');

    var boxes = order.boxes.map(function (b, i) {
      var rows = b.items.map(function (e) {
        var it = ITEMS[e.id];
        var bits = [];
        if (e.wrap) bits.push(wrapLabel(e.wrap));
        if (e.salad) bits.push(saladLabel(e.salad));
        return '<div class="inv-row"><span class="inv-name">' + nm(it) + (e.qty > 1 ? ' ×' + e.qty : '') +
          (bits.length ? '<small>' + bits.join(' · ') + '</small>' : '') + '</span>' +
          '<span class="inv-kc">' + kcalText(entryKcal(e) * e.qty) + '</span>' +
          '<span class="inv-price">' + money(entryPrice(e) * e.qty) + '</span></div>';
      }).join('');
      return '<div class="inv-box">' +
        '<div class="inv-box-head"><b>' + boxName(i) + '</b>' +
        (b.qty > 1 ? '<span class="inv-qty">' + s.qtyTimes(b.qty) + '</span>' : '') + '</div>' +
        rows +
        '<div class="inv-box-foot"><span>' + (b.qty > 1 ? s.boxTotal + ' × ' + b.qty : s.boxTotal) + '</span><b>' + money(boxTotal(b) * b.qty) + '</b></div>' +
        '<div class="inv-box-foot sub"><span>' + (b.qty > 1 ? s.boxKcal + ' × ' + b.qty : s.boxKcal) + '</span><b>' + kcalText(boxKcal(b) * b.qty) + '</b></div>' +
        '</div>';
    }).join('');

    var feeNow = fee();
    return '<section class="view">' +
      '<a class="back" href="#/box">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.backBoxes + '</a>' +
      '<h1 class="view-title">' + s.invoiceTitle + '</h1>' +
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
        '<button type="button" class="btn btn-wa btn-block" id="orderBtn">' + s.orderBtn + '</button>' +
      '</div></section>';
  }

  /* ---------------- شيت الاختيار ---------------- */
  var sheetItem = null, sheetWrap = null, sheetSalad = '';

  function openSheet(id) {
    var it = ITEMS[id];
    if (!it) return;
    sheetItem = it;
    sheetWrap = it.sandwichable ? null : 'none';
    sheetSalad = '';
    drawSheet();
    $('#sheet').hidden = false;
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    $('#sheet').hidden = true;
    document.body.classList.remove('no-scroll');
    sheetItem = null; sheetWrap = null; sheetSalad = '';
  }
  function wrapOption(wrap, label, addPrice, addKcal) {
    var on = sheetWrap === wrap;
    return '<button type="button" class="wopt' + (on ? ' on' : '') + '" data-wrap="' + wrap + '">' +
      '<span class="wopt-n">' + label + '</span>' +
      '<span class="wopt-p">' + money(priceOf(sheetItem.id) + addPrice) + '</span>' +
      '<span class="wopt-k">' + kcalText(kcalOf(sheetItem.id) + addKcal) + '</span>' +
      '</button>';
  }
  function drawSheet() {
    var s = T();
    var it = sheetItem;
    var body = '<div class="sheet-head">' + img(it, 'sheet-img') +
      '<div><h3 id="sheetTitle">' + nm(it) + '</h3>' +
      '<small>' + (lang === 'en' ? it.catNameEn : it.catName) + '</small>' +
      '<div class="sheet-price">' + money(priceOf(it.id)) + ' · ' + kcalText(kcalOf(it.id)) + '</div></div></div>';

    if (it.sandwichable) {
      body += '<p class="sheet-label">' + s.sheetBread + '</p><div class="wopts">';
      body += wrapOption('none', s.noWrap, 0, 0);
      BREAD_IDS.forEach(function (bid) {
        var b = ITEMS[bid];
        body += wrapOption('b:' + bid, nm(b), priceOf(bid), kcalOf(bid));
      });
      body += '</div><p class="sheet-label">' + s.sheetPlate + '</p><div class="wopts">';
      PLATE_IDS.forEach(function (pid) {
        var p = ITEMS[pid];
        body += wrapOption('p:' + pid, nm(p), priceOf(pid), kcalOf(pid));
      });
      body += '</div><p class="sheet-label">' + s.sheetSalad + '</p><div class="salad-chips">';
      body += '<button type="button" class="schip' + (sheetSalad === '' ? ' on' : '') + '" data-salad="">' + s.noSalad + '</button>';
      SALAD_IDS.forEach(function (sid) {
        body += '<button type="button" class="schip' + (sheetSalad === sid ? ' on' : '') + '" data-salad="' + sid + '">' + nm(ITEMS[sid]) + '</button>';
      });
      body += '</div>';
    }

    var total = priceOf(it.id) + (sheetWrap && sheetWrap.indexOf(':') > -1 ? priceOf(wrapId(sheetWrap)) : 0);
    var totalKcal = kcalOf(it.id) + (sheetWrap && sheetWrap.indexOf(':') > -1 ? kcalOf(wrapId(sheetWrap)) : 0) + (sheetSalad ? kcalOf(sheetSalad) : 0);
    var ready = !it.sandwichable || sheetWrap !== null;
    body += '<div class="sheet-foot"><div class="sheet-total"><b>' + money(total) + '</b><small>' + kcalText(totalKcal) + '</small></div>' +
      '<button type="button" class="btn btn-red sheet-add" id="sheetAdd"' + (ready ? '' : ' disabled') + '>' +
      (ready ? s.add : s.needPick) + '</button></div>';
    $('#sheetBody').innerHTML = body;
  }

  function addToBox() {
    var it = sheetItem;
    if (!it) return;
    var wrap = it.sandwichable ? (sheetWrap === 'none' ? '' : sheetWrap) : '';
    var salad = it.sandwichable ? sheetSalad : '';
    var b = activeBox();
    var found = null;
    b.items.forEach(function (e) { if (e.id === it.id && e.wrap === wrap && (e.salad || '') === (salad || '')) found = e; });
    if (found) found.qty += 1; else b.items.push({ id: it.id, wrap: wrap, salad: salad, qty: 1 });
    save();
    renderChrome();
    closeSheet();
    var bits = [];
    if (wrap) bits.push(wrapLabel(wrap));
    if (salad) bits.push(saladLabel(salad));
    toast(T().added(nm(it) + (bits.length ? ' — ' + bits.join(' · ') : '')));
    if (routeName() === 'box') app.innerHTML = boxView();
    if (routeName() === 'order') app.innerHTML = invoiceView();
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
    save(); renderChrome();
    location.hash = '#/box';
    app.innerHTML = boxView();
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
        if (e.wrap) line += ' — ' + wrapLabel(e.wrap);
        if (e.salad) line += ' + ' + saladLabel(e.salad);
        if (e.qty > 1) line += ' ×' + e.qty;
        line += ' — ' + money(entryPrice(e) * e.qty);
        lines.push(line);
      });
      lines.push('  ' + s.boxTotal + ': ' + money(boxTotal(b) * b.qty) + '  |  ' + s.boxKcal + ': ' + kcalText(boxKcal(b) * b.qty));
      lines.push('');
    });
    lines.push(s.waSubtotal + ': ' + money(allTotal()));
    lines.push(s.waDelivery + ': ' + methodLabel(order.delivery.method) + ' — ' + (fee() ? money(fee()) : s.free));
    lines.push(s.waTime + ': ' + order.delivery.time);
    lines.push(s.waTotal + ': ' + money(grandTotal()));
    lines.push(s.waKcal + ': ' + kcalText(allKcal()));
    lines.push('');
    lines.push(s.areaTitle + ': ' + (lang === 'en' ? DELIVERY.areaEn : DELIVERY.areaAr));
    return lines.join('\n');
  }

  /* ---------------- الراوتر والهيدر ---------------- */
  function routeName() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (h.indexOf('s/') === 0) return 'section';
    if (h === 'box') return 'box';
    if (h === 'order') return 'order';
    if (h === 'menu') return 'menu';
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
      ? (lang === 'en' ? n + ' items · ' + money(grandTotal()) : n + ' صنف · ' + money(grandTotal()))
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

  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (h.indexOf('s/') === 0) app.innerHTML = sectionView(h.slice(2));
    else if (h === 'menu') app.innerHTML = menuView();
    else if (h === 'box') app.innerHTML = boxView();
    else if (h === 'order') app.innerHTML = invoiceView();
    else app.innerHTML = homeView();
    renderChrome();
    window.scrollTo(0, 0);
  }

  function setLang(next) {
    if (next !== 'ar' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyDir();
    if (!$('#sheet').hidden) closeSheet();
    route();
  }

  /* ---------------- الأحداث ---------------- */
  app.addEventListener('click', function (e) {
    var item = e.target.closest('[data-item]');
    if (item) { openSheet(item.getAttribute('data-item')); return; }

    var ready = e.target.closest('[data-ready]');
    if (ready) { openReadyBox(ready.getAttribute('data-ready')); return; }

    var tab = e.target.closest('[data-box]');
    if (tab) { order.active = parseInt(tab.getAttribute('data-box'), 10); save(); app.innerHTML = boxView(); renderChrome(); return; }

    if (e.target.closest('[data-addbox]')) { addBox(); return; }

    var del = e.target.closest('[data-del]');
    if (del) {
      activeBox().items.splice(parseInt(del.getAttribute('data-del'), 10), 1);
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }
    var q = e.target.closest('[data-qty]');
    if (q) {
      var i = parseInt(q.getAttribute('data-i'), 10);
      var d = parseInt(q.getAttribute('data-qty'), 10);
      var list = activeBox().items;
      list[i].qty = Math.max(1, Math.min(50, list[i].qty + d));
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
      nb.items = clip.map(function (e) { return { id: e.id, wrap: e.wrap || '', salad: e.salad || '', qty: e.qty || 1 }; });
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
    if (e.target.closest('#orderBtn')) {
      if (allItems()) window.open(waUrl(orderText()), '_blank');
      return;
    }
  });

  app.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'timeSel') {
      order.delivery.time = e.target.value;
      save(); app.innerHTML = invoiceView(); renderChrome();
    }
  });

  $('#sheet').addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeSheet(); return; }
    var w = e.target.closest('[data-wrap]');
    if (w) { sheetWrap = w.getAttribute('data-wrap'); drawSheet(); return; }
    var sc = e.target.closest('[data-salad]');
    if (sc) { sheetSalad = sc.getAttribute('data-salad'); drawSheet(); return; }
    if (e.target.closest('#sheetAdd')) addToBox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet();
  });

  $('#lang').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });

  $('#stickyBtn').addEventListener('click', function () {
    if (routeName() === 'order') { if (allItems()) window.open(waUrl(orderText()), '_blank'); }
    else location.hash = allItems() ? '#/order' : '#/menu';
  });

  window.addEventListener('hashchange', route);
  applyDir();
  route();
})();
