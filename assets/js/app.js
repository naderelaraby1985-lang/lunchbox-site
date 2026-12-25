/* ============================================================
   لانش بوكس — منطق الموقع
   الرئيسية = فهرس الأقسام ← داخل القسم ← اختيار العيش ← العلبة ← واتساب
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
      boxBtn: 'العلبة',
      heroTitle: 'علبة غداء المدرسة<br>جاهزة كل يوم',
      heroLead: 'اختار القسم، اختار الصنف والعيش بتاعه، وراجع علبتك — وإحنا نجهّزها ونوصلها لابنك طازة.',
      ctaStart: 'ابدأ اختيار الأصناف',
      ctaBox: 'شوف علبتك',
      badges: ['مكوّنات طازة كل يوم', 'تغليف آمن للطعام', 'توصيل للمدارس'],
      indexTitle: 'أقسام المنيو',
      indexSub: 'ادخل القسم تشوف أصنافه بصورها',
      howTitle: 'بيشتغل إزاي؟',
      how: [
        { t: 'اختار القسم', d: 'لحوم، جبن، سندوتشات، بطاطس، عيش، مخبوزات، حلويات، عصائر وفواكه.' },
        { t: 'اختار الصنف والعيش', d: 'أول ما تدوس على الصنف تختار العيش بتاعه — فينو، كيزر، بلدي، أبيض… أو بدون عيش.' },
        { t: 'راجع واطلب', d: 'العلبة بتتجمّع قدامك بكل صنف وعيشه، وزرار واحد يبعت الطلب على واتساب مكتوب.' }
      ],
      contactTitle: 'محتاج مساعدة؟',
      contactText: 'كلّمنا على واتساب وهنساعدك تختار العلبة المناسبة لابنك.',
      contactBtn: 'كلّمنا على واتساب',
      hours: 'الطلبات يوميًا من 6 صباحًا لـ 11 مساءً.',
      back: 'كل الأقسام',
      hintBread: 'اختار الصنف، وبعدها اختار العيش بتاعه.',
      hintNoBread: 'دوس على الصنف يتحط في العلبة.',
      reviewBox: 'راجع علبتك',
      boxTitle: 'علبتك',
      boxSub: function (n) { return n + (n === 1 ? ' صنف' : ' أصناف') + ' — راجع كل صنف والعيش بتاعه قبل الطلب.'; },
      emptyText: 'لسه مفيش حاجة في العلبة.',
      emptyCta: 'اختار من الأقسام',
      orderTitle: 'الطلب بيتبعت على واتساب',
      orderText: 'هيتبعت لنا كل صنف مع العيش اللي اخترته، وهنأكد معاك الطلب والتوصيل.',
      orderBtn: 'اطلب على واتساب',
      clearBox: 'امسح العلبة',
      stickyEmpty: 'علبتك فاضية',
      stickyHintEmpty: 'اختار من الأقسام',
      stickyHint: 'راجع العلبة وابعت الطلب',
      stickyReview: 'راجع العلبة',
      boxCount: function (n) { return 'علبتك: ' + n + (n === 1 ? ' صنف' : ' أصناف'); },
      itemsCount: function (n) { return n === 1 ? 'صنف واحد' : n + ' أصناف'; },
      breadLabel: 'اختار العيش',
      add: 'أضف للعلبة',
      needBread: 'اختار العيش الأول',
      noBread: 'بدون عيش',
      breadPrefix: 'عيش ',
      added: function (n) { return n + ' اتضاف للعلبة'; },
      footer: 'لانش بوكس — LUNCH BOX<br>علبة غداء المدرسة، بطعم البيت.',
      waHello: 'مرحبًا لانش بوكس 👋',
      waIntro: 'عايز أطلب علبة غداء:',
      waTotal: function (n) { return 'الإجمالي: ' + n + ' صنف'; },
      helpMsg: 'مرحبًا لانش بوكس 👋 عايز أستشير في اختيار علبة غداء.'
    },
    en: {
      boxBtn: 'Box',
      heroTitle: 'The school lunch box<br>ready every day',
      heroLead: 'Pick a section, pick your item and its bread, then review your box. We make it fresh and deliver it to your child at school.',
      ctaStart: 'Start picking',
      ctaBox: 'View your box',
      badges: ['Fresh ingredients daily', 'Food-safe packaging', 'School delivery'],
      indexTitle: 'Menu sections',
      indexSub: 'Open a section to see every item with its picture',
      howTitle: 'How it works',
      how: [
        { t: 'Pick a section', d: 'Meat, cheese, sandwiches, hot sides, bread, bakery, sweets, juices and fruit.' },
        { t: 'Pick the item and its bread', d: 'Tap an item and choose its bread right there: fino, kaiser, baladi, white… or no bread.' },
        { t: 'Review and order', d: 'Your box builds up with every item and its bread, and one button sends the order to WhatsApp.' }
      ],
      contactTitle: 'Need a hand?',
      contactText: 'Message us on WhatsApp and we will help you build the right box for your child.',
      contactBtn: 'Chat on WhatsApp',
      hours: 'Orders daily, 6 am to 11 pm.',
      back: 'All sections',
      hintBread: 'Pick an item, then choose its bread.',
      hintNoBread: 'Tap an item to add it to the box.',
      reviewBox: 'Review your box',
      boxTitle: 'Your box',
      boxSub: function (n) { return n + (n === 1 ? ' item' : ' items') + ' — check each item and its bread before ordering.'; },
      emptyText: 'Your box is empty.',
      emptyCta: 'Browse the sections',
      orderTitle: 'Your order goes to WhatsApp',
      orderText: 'We receive every item with the bread you chose, then confirm the order and delivery with you.',
      orderBtn: 'Order on WhatsApp',
      clearBox: 'Clear the box',
      stickyEmpty: 'Your box is empty',
      stickyHintEmpty: 'Pick from the sections',
      stickyHint: 'Review your box and send the order',
      stickyReview: 'Review box',
      boxCount: function (n) { return 'Your box: ' + n + (n === 1 ? ' item' : ' items'); },
      itemsCount: function (n) { return n + (n === 1 ? ' item' : ' items'); },
      breadLabel: 'Choose your bread',
      add: 'Add to box',
      needBread: 'Choose bread first',
      noBread: 'No bread',
      breadPrefix: '',
      added: function (n) { return n + ' added to the box'; },
      footer: 'LUNCH BOX<br>School lunch, made at home.',
      waHello: 'Hello LUNCH BOX 👋',
      waIntro: 'I would like to order a lunch box:',
      waTotal: function (n) { return 'Total: ' + n + (n === 1 ? ' item' : ' items'); },
      helpMsg: 'Hello LUNCH BOX 👋 I would like some help choosing a lunch box.'
    }
  };

  var LANG_KEY = 'lunchbox_lang';
  var lang = 'ar';
  try { var saved = localStorage.getItem(LANG_KEY); if (saved === 'en' || saved === 'ar') lang = saved; } catch (e) {}

  function T() { return I18N[lang]; }
  function nm(o) { return lang === 'en' ? (o.en || o.name) : o.name; }

  /* ---------------- فهارس ---------------- */
  var ALL = {}, CATBY = {}, BREADBY = {};
  CATEGORIES.forEach(function (c) {
    CATBY[c.id] = c;
    c.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        ALL[it.id] = {
          id: it.id, name: it.name, en: it.en,
          cat: c.id, catName: c.name, catNameEn: c.en,
          breads: c.breads || null
        };
      });
    });
  });
  BREADS.forEach(function (b) { BREADBY[b.id] = b; });

  /* ---------------- العلبة ---------------- */
  var KEY = 'lunchbox_box_v1';
  function loadBox() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      return raw.filter(function (e) { return e && ALL[e.id] && e.qty > 0; });
    } catch (e) { return []; }
  }
  function saveBox() { try { localStorage.setItem(KEY, JSON.stringify(box)); } catch (e) {} }
  var box = loadBox();

  /* ---------------- أدوات ---------------- */
  function img(it, cls) {
    return '<img class="' + (cls || '') + '" src="images/items/' + it.id + '.jpg" alt="' + nm(it) +
      '" loading="lazy" onerror="this.onerror=null;this.src=\'images/items/' + it.id + '.svg\'">';
  }
  function breadLabel(id) {
    if (!id) return T().noBread;
    var b = BREADBY[id];
    return T().breadPrefix + (lang === 'en' ? (b ? b.en : id) : (b ? b.name : id));
  }
  function count() { return box.reduce(function (n, e) { return n + e.qty; }, 0); }

  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }

  function waUrl(text) { return 'https://wa.me/' + LUNCHBOX_CONFIG.whatsapp + '?text=' + encodeURIComponent(text); }

  function orderText() {
    var s = T();
    var lines = [s.waHello, s.waIntro, ''];
    box.forEach(function (e) {
      var it = ALL[e.id];
      var line = '• ' + nm(it);
      if (e.bread) line += ' — ' + breadLabel(e.bread);
      if (e.qty > 1) line += ' ×' + e.qty;
      lines.push(line);
    });
    lines.push('', s.waTotal(count()));
    return lines.join('\n');
  }

  /* ---------------- الواجهات ---------------- */
  function homeView() {
    var s = T();
    var cards = CATEGORIES.map(function (c) {
      var items = [];
      c.groups.forEach(function (g) { items = items.concat(g.items); });
      var thumbs = items.slice(0, 3).map(function (it) { return img(ALL[it.id], 'thumb'); }).join('');
      return '<a class="sec-card" href="#/s/' + c.id + '">' +
        '<div class="sec-thumbs">' + thumbs + '</div>' +
        '<div class="sec-meta"><b>' + (lang === 'en' ? c.en : c.name) + '</b>' +
        '<small>' + s.itemsCount(items.length) + ' · ' + (lang === 'en' ? c.taglineEn : c.tagline) + '</small></div>' +
        '<span class="sec-go">' + (lang === 'ar' ? '‹' : '›') + '</span></a>';
    }).join('');

    return '<section class="hero">' +
        '<div class="hero-logo"><img src="images/logo.png" alt="LUNCH BOX"></div>' +
        '<h1>' + s.heroTitle + '</h1>' +
        '<p class="lead">' + s.heroLead + '</p>' +
        '<div class="hero-cta"><a class="btn btn-red" href="#/s/meats">' + s.ctaStart + '</a>' +
        '<a class="btn btn-ghost" href="#/box">' + s.ctaBox + '</a></div>' +
        '<ul class="badges">' + s.badges.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
      '</section>' +
      '<section class="index">' +
        '<div class="sec-head"><h2>' + s.indexTitle + '</h2><p>' + s.indexSub + '</p></div>' +
        '<div class="index-grid">' + cards + '</div>' +
      '</section>' +
      '<section class="how">' +
        '<h2>' + s.howTitle + '</h2>' +
        '<ol class="steps">' + s.how.map(function (h, i) {
          return '<li><span class="num">' + (i + 1) + '</span><h3>' + h.t + '</h3><p>' + h.d + '</p></li>';
        }).join('') + '</ol>' +
      '</section>' +
      '<section class="contact">' +
        '<h2>' + s.contactTitle + '</h2>' +
        '<p>' + s.contactText + '</p>' +
        '<a class="btn btn-wa" href="' + waUrl(s.helpMsg) + '" target="_blank" rel="noopener">' + s.contactBtn + '</a>' +
        '<p class="hours">' + s.hours + '</p>' +
      '</section>';
  }

  function sectionView(id) {
    var c = CATBY[id];
    if (!c) return homeView();
    var s = T();

    var groups = c.groups.map(function (g) {
      var gname = lang === 'en' ? g.en : g.name;
      var head = gname ? '<h3 class="group-name">' + gname + '</h3>' : '';
      var cards = g.items.map(function (it) {
        return '<button type="button" class="item-card" data-item="' + it.id + '">' +
          img(ALL[it.id], 'item-img') +
          '<span class="item-name">' + nm(ALL[it.id]) + '</span>' +
          '<span class="item-add" aria-hidden="true">+</span>' +
          '</button>';
      }).join('');
      return '<div class="group">' + head + '<div class="items">' + cards + '</div></div>';
    }).join('');

    return '<section class="view">' +
      '<a class="back" href="#/">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
      '<h1 class="view-title">' + (lang === 'en' ? c.en : c.name) + '</h1>' +
      '<p class="view-sub">' + (c.breads ? s.hintBread : s.hintNoBread) + '</p>' +
      groups +
      '<a class="btn btn-ghost view-box" href="#/box">' + s.reviewBox + ' (' + count() + ')</a>' +
      '</section>';
  }

  function boxView() {
    var s = T();
    if (!box.length) {
      return '<section class="view">' +
        '<a class="back" href="#/">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
        '<h1 class="view-title">' + s.boxTitle + '</h1>' +
        '<div class="empty"><p>' + s.emptyText + '</p>' +
        '<a class="btn btn-red" href="#/">' + s.emptyCta + '</a></div></section>';
    }

    var rows = box.map(function (e, i) {
      var it = ALL[e.id];
      var sub = e.bread ? breadLabel(e.bread) : (it.breads ? s.noBread : '');
      return '<div class="box-row">' +
        img(it, 'box-img') +
        '<div class="box-meta"><b>' + nm(it) + '</b><small>' + sub + '</small></div>' +
        '<div class="qty">' +
          '<button type="button" data-qty="-1" data-i="' + i + '" aria-label="-">−</button>' +
          '<span>' + e.qty + '</span>' +
          '<button type="button" data-qty="1" data-i="' + i + '" aria-label="+">+</button>' +
        '</div>' +
        '<button type="button" class="rm" data-del="' + i + '" aria-label="×">×</button>' +
        '</div>';
    }).join('');

    return '<section class="view">' +
      '<a class="back" href="#/">' + (lang === 'ar' ? '›' : '‹') + ' ' + s.back + '</a>' +
      '<h1 class="view-title">' + s.boxTitle + '</h1>' +
      '<p class="view-sub">' + s.boxSub(count()) + '</p>' +
      '<div class="box-list">' + rows + '</div>' +
      '<div class="order-card">' +
        '<b>' + s.orderTitle + '</b><p>' + s.orderText + '</p>' +
        '<button type="button" class="btn btn-wa" id="orderBtn">' + s.orderBtn + '</button>' +
        '<button type="button" class="linkbtn" id="clearBox">' + s.clearBox + '</button>' +
      '</div></section>';
  }

  /* ---------------- شيت اختيار العيش ---------------- */
  var sheetItem = null, sheetBread = null;

  function openSheet(id) {
    var it = ALL[id];
    if (!it) return;
    sheetItem = it;
    sheetBread = it.breads ? null : '';
    drawSheet();
    $('#sheet').hidden = false;
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    $('#sheet').hidden = true;
    document.body.classList.remove('no-scroll');
    sheetItem = null; sheetBread = null;
  }
  function drawSheet() {
    var s = T();
    var it = sheetItem;
    var chips = '';
    if (it.breads) {
      var list = [NO_BREAD].concat(it.breads.map(function (b) { return BREADBY[b]; }));
      chips = '<p class="sheet-label">' + s.breadLabel + '</p><div class="bread-chips">' +
        list.map(function (b) {
          var label = lang === 'en' ? (b.en || b.name) : b.name;
          return '<button type="button" class="bchip" data-bread="' + b.id + '" aria-pressed="' + (sheetBread === b.id) + '">' + label + '</button>';
        }).join('') + '</div>';
    }
    var ready = !it.breads || sheetBread !== null;
    $('#sheetBody').innerHTML =
      '<div class="sheet-head">' + img(it, 'sheet-img') +
        '<div><h3 id="sheetTitle">' + nm(it) + '</h3><small>' + (lang === 'en' ? it.catNameEn : it.catName) + '</small></div></div>' +
      chips +
      '<button type="button" class="btn btn-red sheet-add" id="sheetAdd"' + (ready ? '' : ' disabled') + '>' +
        (ready ? s.add : s.needBread) + '</button>';
  }

  function addToBox() {
    var it = sheetItem;
    if (!it) return;
    var bread = it.breads ? (sheetBread || '') : '';
    var found = null;
    box.forEach(function (e) { if (e.id === it.id && e.bread === bread) found = e; });
    if (found) found.qty += 1; else box.push({ id: it.id, bread: bread, qty: 1 });
    saveBox();
    renderChrome();
    closeSheet();
    toast(T().added(nm(it) + (bread ? ' — ' + breadLabel(bread) : '')));
    if (routeName() === 'box') app.innerHTML = boxView();
  }

  /* ---------------- الهيدر/الشريط ---------------- */
  function routeName() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (h.indexOf('s/') === 0) return 'section';
    if (h === 'box') return 'box';
    return 'home';
  }

  function renderChrome() {
    var s = T(), n = count(), isBox = routeName() === 'box';
    $('#topCount').textContent = n;
    $('#boxBtnLabel').textContent = s.boxBtn;
    $('#brandName').textContent = lang === 'en' ? 'LUNCH BOX' : 'لانش بوكس';
    $('#brandSub').textContent = lang === 'en' ? 'لانش بوكس' : 'LUNCH BOX';
    $('#footText').innerHTML = s.footer;
    $('#stickyCount').textContent = n ? s.boxCount(n) : s.stickyEmpty;
    $('#stickyHint').textContent = n ? s.stickyHint : s.stickyHintEmpty;
    var btn = $('#stickyBtn');
    btn.textContent = isBox ? s.orderBtn : s.stickyReview;
    btn.className = 'btn ' + (isBox ? 'btn-wa' : 'btn-red');
    btn.disabled = isBox && !n;
    var langBtns = document.querySelectorAll('#lang button');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].setAttribute('aria-pressed', String(langBtns[i].getAttribute('data-lang') === lang));
    }
    document.title = lang === 'en'
      ? 'LUNCH BOX — school lunch box'
      : 'لانش بوكس | LUNCH BOX — علبة غداء المدرسة';
  }

  function applyDir() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function setLang(next) {
    if (next !== 'ar' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyDir();
    if (!$('#sheet').hidden) closeSheet();
    route();
  }

  /* ---------------- الراوتر ---------------- */
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (h.indexOf('s/') === 0) app.innerHTML = sectionView(h.slice(2));
    else if (h === 'box') app.innerHTML = boxView();
    else app.innerHTML = homeView();
    renderChrome();
    window.scrollTo(0, 0);
  }

  /* ---------------- الأحداث ---------------- */
  app.addEventListener('click', function (e) {
    var item = e.target.closest('[data-item]');
    if (item) { openSheet(item.getAttribute('data-item')); return; }

    var del = e.target.closest('[data-del]');
    if (del) {
      box.splice(parseInt(del.getAttribute('data-del'), 10), 1);
      saveBox(); app.innerHTML = boxView(); renderChrome(); return;
    }
    var q = e.target.closest('[data-qty]');
    if (q) {
      var i = parseInt(q.getAttribute('data-i'), 10);
      var d = parseInt(q.getAttribute('data-qty'), 10);
      box[i].qty = Math.max(1, Math.min(20, box[i].qty + d));
      saveBox(); app.innerHTML = boxView(); renderChrome(); return;
    }
    if (e.target.closest('#orderBtn')) {
      if (count()) window.open(waUrl(orderText()), '_blank');
      return;
    }
    if (e.target.closest('#clearBox')) {
      box = []; saveBox(); app.innerHTML = boxView(); renderChrome(); return;
    }
  });

  $('#sheet').addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeSheet(); return; }
    var chip = e.target.closest('.bchip');
    if (chip) { sheetBread = chip.getAttribute('data-bread'); drawSheet(); return; }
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
    if (routeName() === 'box') { if (count()) window.open(waUrl(orderText()), '_blank'); }
    else location.hash = '#/box';
  });

  window.addEventListener('hashchange', route);
  applyDir();
  route();
})();
