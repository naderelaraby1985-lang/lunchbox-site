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
  whatsapp: '201026522031',        // رقم استلام الطلبات على واتساب (دولي بدون +)
  payNumber: '01026522031',        // رقم الإنستاباي / المحفظة اللي العميل بيحوّل عليه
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
      backBranches: 'كل الأصناف',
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
      editSent: 'تعديل على أوردر تم إرساله',
      editWindowNote: 'التعديلات بتتقبل لحد ساعتين قبل التسليم على الأقل.',
      welcomeTitle: 'ابدأ من جديد',
      welcomeSub: 'فيه أوردر لسه بتجهزه — تحب تكمل ولا تبدأ غيره؟',
      welcomeSubEmpty: 'اختار من اللي تحت وابدأ.',
      welcomeHistory: 'الطلبات السابقة',
      welcomeResume: 'تكملة اختيار الأصناف اللي اخترتها',
      welcomeUseOld: 'استخدام أوردر سابق والتعديل عليه',
      welcomeNew: 'اطلب أوردر جديد',
      welcomeEditSent: 'تعديل على اوردر تم إرساله فى نفس اليوم',
      welcomeCancel: 'إلغاء اوردر',
      cancelTitle: 'إلغاء أوردر',
      cancelSub: 'اختار الأوردر اللي عايز تلغيه — هيتسجل «ملغي» ويفضل في طلباتك السابقة.',
      cancelBtn: 'إلغاء الطلب',
      cancelConfirm: 'الطلب هيتسجل «ملغي» ويفضل في طلباتك السابقة.',
      cancelDone: 'الطلب اتلغى — ومسجل في طلباتك السابقة',
      cancelledBadge: 'ملغي',
      sentTodayEmpty: 'مفيش أوردرات اتبعتت النهاردة.',
      noDraft: 'لا يوجد أوردر لسه بتجهزه — اضغط «اطلب أوردر جديد» وابدأ.',
      noHist: 'لا يوجد أوردرات سابقة.',
      noTodayEdit: 'لا يوجد أوردر تم إرساله النهاردة تقدر تعدّل عليه.',
      noTodayCancel: 'لا يوجد أوردر تقدر تلغيه النهاردة.',
      sentTitle: 'أوردرات اتبعتت',
      sentSub: 'اختار الأوردر اللي عايز تعدّله — هيفتح في الفاتورة، تعدّل وتعيد الإرسال على نفس المحادثة.',
      amendOrder: 'عدّل الطلب',
      askTitle: 'تنبيه من لانش بوكس',
      askOk: 'حسنًا',
      askCancel: 'إلغاء',
      askIcon: '!',
      newOrderConfirm: 'هيبدأ أوردر جديد ويمسح اللي بتجهزه دلوقتي.',
      draftLine: function (n, b) { return n + ' صنف · ' + b + ' علبة'; },
      pickTitle: 'اختار أوردر سابق',
      pickSub: 'اختار طلب يفتح في الفاتورة وتعدّل أصنافه وتضيف عليه.',
      pickUse: 'افتح للتعديل',
      backBoxes: 'ارجع للعلب',
      invEdit: 'تعديل العلبة',
      invRemove: 'الغاء العلبة',
      addItems: 'أضف أصناف جديدة',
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
      boxWord: 'العلبة',
      ords: ['الأولى', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة'],
      stepOf: function (i, n) { return (i + 1) + ' من ' + n; },
      finishBox: function (name) { return 'انتهيت من ' + name; },
      continueBox: 'استكمال العلبة',
      editItem: 'تعديل',
      sentOkTitle: 'الطلب اتبعت على واتساب',
      sentOkBody: 'الطلب اتحفظ في طلباتك السابقة، والموقع بقى جاهز لأوردر جديد بعلبة فاضية.',
      sentAtLbl: 'وقت الإرسال',
      payLbl: 'الدفع',
      boxesCountLbl: 'عدد العلب',
      saveEdit: 'حفظ التعديل',
      finishOrder: 'انتهيت من الأوردر',
      addNewBox: 'إضافة علبة جديدة',
      repeatPrev: 'تكرار العلبة السابقة',
      repeatPrevOf: function (name) { return 'تكرار ' + name; },
      repeatPrevConfirm: 'محتوى العلبة الحالية هيتستبدل بالعلبة السابقة.',
      finishEmpty: 'العلبة دي فاضية — ضيف صنف الأول.',
      boxReady: function (name) { return name + ' اتجهزت — دي اللي بعدها'; },
      dupHint: 'العلبة اللي قبلها فيها أصناف — تحب تكررها؟',
      dupBtn: function (name) { return 'كرر ' + name; },
      dupDone: 'اتعملت نسخة من العلبة',
      prevBox: 'السابق',
      nextBox: 'التالي',
      restart: 'ابدأ من جديد',
      restartConfirm: 'هيتمسح كل اللي بتجهزه وترجع من الأول.',
      restartDone: 'العلب اتمسحت — طلباتك السابقة زي ما هي',
      history: 'طلباتك السابقة',
      historyShort: 'الطلبات السابقة',
      historySub: 'كل أوردر اتبعت على واتساب بيتحفظ هنا، لوحده عن العلب اللي بتجهزها.',
      historyEmpty: 'لسه مفيش طلبات محفوظة. أول أوردر تبعت على واتساب هيظهر هنا.',
      historyCount: function (n) { return n + ' طلب'; },
      orderNo: function (n) { return 'طلب #' + n; },
      boxesN: function (n) { return n + ' علبة'; },
      itemsN: function (n) { return n + ' صنف'; },
      repeat: 'كرر الطلب',
      repeatConfirm: 'العلب اللي بتجهزها هتتستبدل بالطلب ده، وهيتفتح في الفاتورة.',
      repeatDone: 'الطلب اتفتح في الفاتورة — عدّل اللي عايزه وابعته',
      delOrder: 'امسح',
      delOrderConfirm: 'الطلب هيتمسح من الـ history',
      delOrderDone: 'الطلب اتمسح',
      clearHistory: 'امسح كل الطلبات',
      clearHistoryConfirm: 'كل الطلبات المحفوظة هتتشال نهائي.',
      clearHistoryDone: 'الـ history اتمسح',
      viewHistory: 'شوف طلباتك السابقة',
      savedToHistory: 'الطلب اتحفظ في طلباتك السابقة.',
      orderTotal: 'الإجمالي',
      payTitle: 'الدفع',
      payWallet: 'إنستاباي / محفظة موبايل',
      payCash: 'كاش عند الاستلام',
      payNumberLabel: 'الرقم',
      payWalletNote: 'حوّل مبلغ الطلب على الرقم ده، وبعد التحويل ابعت صورة التحويل على نفس محادثة الواتساب اللي بعت عليها الطلب.',
      payCashNote: 'تدفع كاش للمندوب عند التسليم — من غير أي رسوم زيادة.',
      copyNum: 'انسخ الرقم',
      copiedNum: 'الرقم اتنسخ',
      waPay: 'الدفع',
      waPayWallet: function (n) { return 'إنستاباي / محفظة موبايل على ' + n + ' — هبعت صورة التحويل هنا'; },
      waPayCash: 'كاش عند الاستلام',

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
      backBranches: 'All items',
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
      editSent: 'Edit a sent order',
      editWindowNote: 'Edits are accepted up to at least 2 hours before delivery.',
      welcomeTitle: 'Start again',
      welcomeSub: 'You have an order in progress — continue it or start another?',
      welcomeSubEmpty: 'Pick one below to start.',
      welcomeHistory: 'Previous orders',
      welcomeResume: 'Continue the items you picked',
      welcomeUseOld: 'Use a previous order and edit it',
      welcomeNew: 'Order something new',
      welcomeEditSent: 'Edit an order sent today',
      welcomeCancel: 'Cancel an order',
      cancelTitle: 'Cancel an order',
      cancelSub: 'Pick the order to cancel — it is marked cancelled and stays in your previous orders.',
      cancelBtn: 'Cancel this order',
      cancelConfirm: 'The order is marked “Cancelled” and stays in your previous orders.',
      cancelDone: 'Order cancelled — kept in your previous orders',
      cancelledBadge: 'Cancelled',
      sentTodayEmpty: 'No orders were sent today.',
      noDraft: 'There is no order in progress — tap “Order something new” to start.',
      noHist: 'There are no previous orders.',
      noTodayEdit: 'No order was sent today that you can edit.',
      noTodayCancel: 'No order can be cancelled today.',
      sentTitle: 'Sent orders',
      sentSub: 'Pick the order you want to change — it opens on the invoice, you edit it and send the update on the same thread.',
      amendOrder: 'Edit this order',
      askTitle: 'Notice from LUNCH BOX',
      askOk: 'OK',
      askCancel: 'Cancel',
      askIcon: '!',
      newOrderConfirm: 'A new order starts and the one you are building is cleared.',
      draftLine: function (n, b) { return n + ' items · ' + b + ' boxes'; },
      pickTitle: 'Pick a previous order',
      pickSub: 'Pick an order and it opens on the invoice so you can edit its items and add more.',
      pickUse: 'Open for editing',
      backBoxes: 'Back to the boxes',
      invEdit: 'Edit box',
      invRemove: 'Remove box',
      addItems: 'Add new items',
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
      boxWord: 'Box',
      ords: ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'],
      stepOf: function (i, n) { return (i + 1) + ' of ' + n; },
      finishBox: function (name) { return 'Done with ' + name; },
      continueBox: 'Keep adding items',
      editItem: 'Edit',
      sentOkTitle: 'Order sent on WhatsApp',
      sentOkBody: 'The order is saved in your previous orders, and a fresh empty box is ready for a new one.',
      sentAtLbl: 'Sent at',
      payLbl: 'Payment',
      boxesCountLbl: 'Boxes',
      saveEdit: 'Save changes',
      finishOrder: 'Finish the order',
      addNewBox: 'Add a new box',
      repeatPrev: 'Repeat the previous box',
      repeatPrevOf: function (name) { return 'Repeat ' + name; },
      repeatPrevConfirm: 'The contents of this box are replaced with the previous box.',
      finishEmpty: 'This box is empty — add an item first.',
      boxReady: function (name) { return name + ' is done — here is the next one'; },
      dupHint: 'The previous box has items — copy it?',
      dupBtn: function (name) { return 'Copy ' + name; },
      dupDone: 'A copy of the box was made',
      prevBox: 'Previous',
      nextBox: 'Next',
      restart: 'Start over',
      restartConfirm: 'Everything you are building is cleared and you start over.',
      restartDone: 'Boxes cleared — your history is untouched',
      history: 'Your order history',
      historyShort: 'Order history',
      historySub: 'Every order sent on WhatsApp is kept here, separate from the boxes you are building.',
      historyEmpty: 'No saved orders yet. The first order you send on WhatsApp shows up here.',
      historyCount: function (n) { return n + (n === 1 ? ' order' : ' orders'); },
      orderNo: function (n) { return 'Order #' + n; },
      boxesN: function (n) { return n + (n === 1 ? ' box' : ' boxes'); },
      itemsN: function (n) { return n + (n === 1 ? ' item' : ' items'); },
      repeat: 'Repeat this order',
      repeatConfirm: 'The boxes you are building are replaced with this order, and it opens on the invoice.',
      repeatDone: 'The order opened on the invoice — change what you need and send it.',
      delOrder: 'Delete',
      delOrderConfirm: 'The order will be deleted from the history',
      delOrderDone: 'Order deleted',
      clearHistory: 'Clear all history',
      clearHistoryConfirm: 'Every saved order is deleted for good.',
      clearHistoryDone: 'History cleared',
      viewHistory: 'See your order history',
      savedToHistory: 'The order was saved in your history.',
      orderTotal: 'Total',
      payTitle: 'Payment',
      payWallet: 'InstaPay / mobile wallet',
      payCash: 'Cash on delivery',
      payNumberLabel: 'Number',
      payWalletNote: 'Transfer the order total to this number, then send the transfer receipt in the same WhatsApp thread as the order.',
      payCashNote: 'Pay the driver in cash on delivery — no extra fees.',
      copyNum: 'Copy number',
      copiedNum: 'Number copied',
      waPay: 'Payment',
      waPayWallet: function (n) { return 'InstaPay / mobile wallet to ' + n + ' — I will send the receipt here'; },
      waPayCash: 'Cash on delivery',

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
  /* الجرامات: كمية الحشو للسندوتش القياسي × نسبة العيش */
  function gramsOf(id) { return (typeof GRAMS !== 'undefined' && GRAMS[id]) ? GRAMS[id] : 0; }
  function gramsFor(id, wrap) {
    var g = gramsOf(id);
    return g ? Math.round(g * portionOf(wrap)) : 0;
  }
  function egp100Of(id) { var g = gramsOf(id); return g ? (priceOf(id) * 100 / g) : 0; }

  /* سعر الساندوتش = سعر العيش + (سعر الصنف × كمية الصنف اللي بياخدها الرغيف) + السلطة */
  function entryPrice(e) {
    /* السعر من الجرامات: (الجرام ÷ 100) × سعر الـ100 جم */
    var g = gramsFor(e.id, e.wrap);
    var base = g ? (g / 100) * egp100Of(e.id) : priceOf(e.id) * portionOf(e.wrap);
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
    var g = gramsFor(e.id, e.wrap);
    if (g) bits.push(g + ' جم');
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
    o.payment = o.payment || { method: 'cash' };
    if (o.sent && !o.sent.pay) o.sent.pay = 'cash';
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
  function asset(p) { return p + '?v=' + BUILD_VERSION; }

  function photoOf(id) {
    var k = (typeof PHOTOS !== 'undefined' && PHOTOS[id]) ? PHOTOS[id] : id;
    return k;
  }
  function photoImg(key, cls, alt) {
    return '<img class="' + (cls || '') + '" src="' + asset('images/items/' + key + '.jpg') + '" alt="' + (alt || '') + '" loading="lazy">';
  }
  function img(it, cls) {
    return '<img class="' + (cls || '') + '" src="' + asset('images/items/' + photoOf(it.id) + '.jpg') + '" alt="' + nm(it) + '" loading="lazy">';
  }
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2300);
  }
  /* ---------- مودال تأكيد بشكل الموقع (بدل نوافذ المتصفح) ---------- */
  var askCb = null;
  function closeAsk() {
    var m = $('#ask');
    if (!m || m.hidden) return;
    m.hidden = true;
    document.body.classList.remove('no-scroll');
    askCb = null;
  }
  function ask(opts) {
    var m = $('#ask');
    if (!m) { if (opts.onOk) opts.onOk(); return; }
    var s = T();
    $('#askIco').textContent = opts.icon || s.askIcon || '!';
    $('#askTitle').textContent = opts.title || s.askTitle;
    $('#askBody').textContent = opts.body || '';
    $('#askOk').textContent = opts.ok || s.askOk;
    $('#askCancel').textContent = opts.cancel || s.askCancel;
    askCb = opts.onOk || null;
    m.hidden = false;
    document.body.classList.add('no-scroll');
    setTimeout(function () { var b = $('#askOk'); if (b && b.focus) b.focus(); }, 30);
  }
  function waUrl(text) { return 'https://wa.me/' + LUNCHBOX_CONFIG.whatsapp + '?text=' + encodeURIComponent(text); }
  function methodLabelFor(m) { return m === 'school' ? T().mSchool : m === 'home' ? T().mHome : T().mWork; }
  /* الترتيب: الأولى، التانية… العاشرة، الحادية عشرة… العشرين، الحادية والعشرين… المائة */
  var ORD_AR_UNIT = ['الأولى', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة'];
  var ORD_AR_TEEN = ['الحادية', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'الثامنة', 'التاسعة'];
  var ORD_AR_TENS = ['العشرين', 'التلاتين', 'الأربعين', 'الخمسين', 'الستين', 'السبعين', 'التمانين', 'التسعين'];
  var ORD_AR_HUND = ['المائة', 'الميتين', 'التلاتمية', 'الأربعمية', 'الخمسمية', 'الستمية', 'السبعمية', 'التمانمية', 'التسعمية'];
  var ORD_EN_1_19 = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
                     'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  var ORD_EN_TENS = ['Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function arOrdinal(n) {
    if (!(n > 0)) return String(n);
    if (n < 10) return ORD_AR_UNIT[n - 1];
    if (n === 10) return 'العاشرة';
    if (n < 20) return ORD_AR_TEEN[n - 11] + ' عشرة';
    if (n < 100) {
      var t = Math.floor(n / 10), u = n % 10;
      return u ? ORD_AR_TEEN[u - 1] + ' و' + ORD_AR_TENS[t - 2] : ORD_AR_TENS[t - 2];
    }
    var h = Math.floor(n / 100), r = n % 100;
    if (h > 9) return String(n);
    return r ? arOrdinal(r) + ' و' + ORD_AR_HUND[h - 1] : ORD_AR_HUND[h - 1];
  }

  function enOrdinal(n) {
    if (!(n > 0)) return String(n);
    if (n < 20) return ORD_EN_1_19[n - 1];
    if (n < 100) {
      var t = Math.floor(n / 10), u = n % 10;
      return u ? ORD_EN_TENS[t - 2] + '-' + ORD_EN_1_19[u - 1] : ORD_EN_TENS[t - 2];
    }
    var h = Math.floor(n / 100), r = n % 100;
    if (h > 9) return String(n);
    var hw = ORD_EN_1_19[h - 1] + ' Hundred';
    return r ? hw + ' ' + enOrdinal(r) : hw;
  }

  function ordinalOf(n) { return lang === 'en' ? enOrdinal(n) : arOrdinal(n); }

  function boxName(i) {
    return T().boxWord + ' ' + ordinalOf(i + 1);
  }
  function arrow() { return lang === 'ar' ? '›' : '‹'; }
  function backLink(href, label) { return '<a class="back" href="' + href + '">' + arrow() + ' ' + label + '</a>'; }
  function copyText(txt) {
    var done = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt); done = true; }
    } catch (e) {}
    if (!done) {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e2) {}
    }
    toast(T().copiedNum);
  }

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
      '<div class="hero-logo"><img src="' + asset('images/logo.png') + '" alt="LUNCH BOX"></div>' +
      '<h1>' + s.heroTitle + '</h1>' +
      '<p class="lead">' + s.heroLead + '</p>' +
      '<div class="hero-cta">' +
        '<a class="btn btn-red btn-lg" href="#/menu">' + s.ctaStart + '</a>' +
        (n ? '<a class="btn btn-ghost" href="#/order">' + s.ctaOrder + ' · ' + money(grandTotal()) + '</a>' : '') +
      '</div>' +
      '<ul class="badges">' + s.badges.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
      '<div class="home-tools">' +
        '<a class="reset-pill hist-pill" href="#/history">' + s.historyShort + '</a>' +
        '<button type="button" class="reset-pill" data-restart="1">↺ ' + s.restart + '</button>' +
      '</div>' +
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
        '<p class="hours">' + s.hours + '</p></section>' +
      (loadHistory().length
        ? '<section class="area"><h2>' + s.history + '</h2><p>' + s.historyCount(loadHistory().length) +
          '</p><a class="btn btn-ghost" href="#/history">' + s.viewHistory + '</a></section>'
        : '');
  }

  /* ---------------- فهرس الأقسام: المهم فوق يمين والباقي شمال ---------------- */
  function sectionCard(c, featured) {
    var s = T();
    var thumbs, meta;
    if (c.readyBoxes) {
      thumbs = c.photo ? photoImg(c.photo, 'thumb', lang === 'en' ? c.en : c.name)
        : READY_BOXES.slice(0, featured ? 3 : 1).map(function (rb) { return img(ITEMS[rb.items[0].id], 'thumb'); }).join('');
      meta = '<small>' + READY_BOXES.length + ' ' + (lang === 'en' ? 'ready boxes' : 'علبة جاهزة') + '</small>';
    } else {
      var items = catItems(c);
      thumbs = items.slice(0, featured ? 3 : 1).map(function (it) { return img(ITEMS[it.id], 'thumb'); }).join('');
      if (c.branchNav) {
        meta = '<small>' + c.groups.map(gn).join(' · ') + '</small>';
      } else {
        var min = Math.min.apply(null, items.map(function (it) { return priceOf(it.id); }));
        meta = '<small>' + s.itemsCount(items.length) + ' · ' + s.priceFrom(moneyNum(min)) + '</small>';
      }
    }
    return '<a class="sec-card ' + (featured ? 'feat' : 'row') + '" href="#/s/' + c.id + '">' +
      '<div class="sec-thumbs">' + thumbs + '</div>' +
      '<div class="sec-meta"><b>' + (lang === 'en' ? c.en : c.name) + '</b>' + meta + '</div>' +
      '</a>';
  }

  /* كارت صغير لفهرس ٣ في الصف */
  function gridCard(c) {
    var s = T();
    var first = c.readyBoxes ? ITEMS[READY_BOXES[0].items[0].id] : ITEMS[catItems(c)[0].id];
    var lbl = lang === 'en' ? (c.shortEn || c.en) : (c.short || c.name);
    var pic = c.photo ? photoImg(c.photo, 'thumb', lbl) : img(first, 'thumb');
    return '<a class="cat-card" href="#/s/' + c.id + '">' +
      '<span class="sec-thumbs">' + pic + '</span>' +
      '<b>' + lbl + '</b></a>';
  }

  /* آخر أقسام بتتعرض كدوائر جنب بعض في صف بعرض الصفحة */
  function roundCard(c) {
    var s = T(), first, meta;
    if (c.readyBoxes) {
      first = c.photo ? photoImg(c.photo, 'round-img', lang === 'en' ? c.en : c.name) : img(ITEMS[READY_BOXES[0].items[0].id], 'round-img');
      meta = READY_BOXES.length + ' ' + (lang === 'en' ? 'ready boxes' : 'علبة جاهزة');
    } else {
      var items = catItems(c);
      first = img(ITEMS[items[0].id], 'round-img');
      if (c.branchNav) {
        meta = c.groups.map(gn).join(' · ');
      } else {
        var min = Math.min.apply(null, items.map(function (it) { return priceOf(it.id); }));
        meta = s.itemsCount(items.length) + ' · ' + s.priceFrom(moneyNum(min));
      }
    }
    return '<a class="round-card" href="#/s/' + c.id + '">' +
      '<span class="round-circle">' + first + '</span>' +
      '<b>' + (lang === 'en' ? (c.shortEn || c.en) : (c.short || c.name)) + '</b>' +
      '<small>' + meta + '</small></a>';
  }

  function menuView() {
    var s = T();
    /* آخر صف: السندوتشات الجاهزة + اللانش بوكس الجاهز، والباقي شبكة ٣ في الصف */
    var closing = CATEGORIES.filter(function (c) { return c.id === 'ready' || c.id === 'readybox'; });
    var main = CATEGORIES.filter(function (c) { return closing.indexOf(c) === -1; });
    return '<section class="view">' +
      backLink('#/', lang === 'ar' ? 'الرئيسية' : 'Home') +
      '<h1 class="view-title">' + s.menuTitle + '</h1>' +
      '<p class="view-sub">' + s.menuSub + '</p>' +
      '<div class="cat-grid">' + main.map(gridCard).join('') + '</div>' +
      '<div class="cats-last">' + closing.map(roundCard).join('') + '</div>' +
      '</section>';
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
      extra = '<span class="item-spoon"><img src="' + asset('images/items/spoon.svg') + '" alt="">' + T().spoon + '</span>';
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
      boxCtaBar() + bar + blocks +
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

  /* ---------------- العلب: خطوة بخطوة ---------------- */
  function histLink() { return '<a href="#/history">' + T().historyShort + '</a>'; }

  function boxStepper() {
    var s = T(), n = order.boxes.length, i = order.active;
    return '<div class="stepper">' +
      '<button type="button" class="stepnav" data-boxnav="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="' + s.prevBox + '">' + (lang === 'ar' ? '›' : '‹') + '</button>' +
      '<div class="stepinfo"><b>' + boxName(i) + '</b><small>' + s.stepOf(i, n) + '</small></div>' +
      '<button type="button" class="stepnav" data-boxnav="1"' + (i >= n - 1 ? ' disabled' : '') + ' aria-label="' + s.nextBox + '">' + (lang === 'ar' ? '‹' : '›') + '</button>' +
      '</div>';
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
      (it.sandwichable ? '<button type="button" class="ed" data-edit="' + i + '" aria-label="' + T().editItem + '">✎</button>' : '') +
      '<button type="button" class="rm" data-del="' + i + '" aria-label="×">×</button>' +
      '</div>';
  }

  /* شريط المرحلة الثابت — بيظهر في صفحة العلب وصفحات الأصناف */
  function boxCtaBar() {
    var s = T(), b = activeBox(), idx = order.active;
    if (!allItems()) return '';
    var prevHas = idx > 0 && order.boxes[idx - 1] && order.boxes[idx - 1].items.length;
    /* التكرار بيظهر بس بعد ما تخلص علبة والعلبة الجديدة لسه فاضية */
    var showRepeat = !b.items.length && prevHas;
    return '<div class="box-cta">' +
      '<div class="box-cta-row box-cta-row3">' +
      (b.items.length
        ? '<button type="button" class="btn btn-red" data-finish="1">' + s.finishBox(boxName(idx)) + '</button>'
        : '<button type="button" class="btn btn-ghost" data-finish="1" disabled>' + s.finishBox(boxName(idx)) + '</button>') +
      '<button type="button" class="btn btn-ghost" data-finishorder="1">' + s.finishOrder + '</button>' +
      '<a class="btn ' + (b.items.length ? 'btn-ghost' : 'btn-red') + '" href="#/menu">' + s.continueBox + '</a>' +
      '</div>' +
      (showRepeat
        ? '<div class="box-cta-row box-cta-row2">' +
            '<button type="button" class="btn btn-ghost" data-repeatprev="' + (idx - 1) + '">' +
              s.repeatPrevOf(boxName(idx - 1)) + '</button>' +
          '</div>'
        : '') +
      '</div>';
  }

  function boxView() {
    var s = T();
    var b = activeBox();
    var n = order.boxes.length;
    var idx = order.active;
    var clip = null;
    try { clip = JSON.parse(localStorage.getItem(CLIP_KEY) || 'null'); } catch (e) {}

    var head = backLink('#/menu', s.back) +
      '<div class="view-head">' +
        '<h1 class="view-title">' + s.boxTitle + '</h1>' +
        '<div class="head-tools">' +
          '<a class="reset-pill hist-pill" href="#/history">' + s.historyShort + '</a>' +
          '<button type="button" class="reset-pill" data-restart="1" aria-label="' + s.restart + '">↺ ' + s.restart + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="view-sub">' + s.boxSub + '</p>';

    if (!allItems()) {
      return '<section class="view">' + head +
        '<div class="empty"><p>' + s.emptyAll + '</p><a class="btn btn-red" href="#/menu">' + s.emptyCta + '</a>' +
        '<div class="foot-links">' + histLink() + '</div></div></section>';
    }

    var dup = '';
    if (!b.items.length && idx > 0 && order.boxes[idx - 1] && order.boxes[idx - 1].items.length) {
      dup = '<div class="duphint"><span>' + s.dupHint + '</span>' +
        '<button type="button" class="tool" data-dup="' + (idx - 1) + '">⧉ ' + s.dupBtn(boxName(idx - 1)) + '</button></div>';
    }

    var panel = '<div class="box-panel">' +
      '<div class="box-head">' +
        '<b>' + boxName(idx) + '</b>' +
        '<span class="box-head-n">' + s.boxItems(boxItems(b)) + '</span>' +
      '</div>' +
      '<div class="box-tools">' +
        '<div class="qtywrap"><small>' + s.sameQty + '</small>' +
          '<div class="qty"><button type="button" data-bqty="-1" aria-label="-">−</button><span>' + b.qty + '</span>' +
          '<button type="button" data-bqty="1" aria-label="+">+</button></div></div>' +
        (b.items.length ? '<button type="button" class="tool" data-copy="1">⧉ ' + s.copyBox + '</button>' : '') +
        (clip && clip.length ? '<button type="button" class="tool" data-paste="1">📋 ' + s.pasteBox + '</button>' : '') +
      '</div>' +
      (b.items.length ? '<div class="box-list">' + b.items.map(boxRow).join('') + '</div>'
        : '<div class="empty small"><p>' + s.boxEmpty + '</p><a class="btn btn-ghost" href="#/menu">' + s.emptyCta + '</a></div>') +
      '<div class="box-totals"><span>' + s.boxTotal + '</span><b>' + money(boxTotal(b)) + '</b>' +
        '<span>' + s.boxKcal + '</span><b>' + kcalText(boxKcal(b)) + '</b></div>' +
      '<div class="box-actions">' +
        (b.items.length ? '<button type="button" class="linkbtn" data-clearbox="1">' + s.clearBox + '</button>' : '') +
        (n > 1 ? '<button type="button" class="linkbtn danger" data-delbox="1">' + s.deleteBox + '</button>' : '') +
      '</div></div>';

    var links = '<div class="foot-links"><a href="#/order">' + s.invoiceTitle + ' · ' + money(allTotal()) + '</a>' + histLink() + '</div>';

    return '<section class="view">' + head + boxCtaBar() + boxStepper() + dup + panel + links + '</section>';
  }

  /* ---------------- تاريخ الطلبات ---------------- */
  var HKEY = 'lunchbox_history_v4';

  function loadHistory() {
    try { var h = JSON.parse(localStorage.getItem(HKEY) || '[]'); return Array.isArray(h) ? h : []; } catch (e) { return []; }
  }
  function saveHistory(h) { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 60))); } catch (e) {} }

  function snapshotOrder() {
    return {
      id: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      at: Date.now(),
      boxes: order.boxes.filter(function (b) { return b.items.length; }).map(function (b) {
        return {
          qty: b.qty || 1,
          items: b.items.map(function (e) { return { id: e.id, wrap: e.wrap || '', salad: e.salad || '', qty: e.qty || 1 }; })
        };
      }),
      delivery: { method: order.delivery.method, time: order.delivery.time },
      payment: { method: (order.payment && order.payment.method) || 'cash' },
      items: allItems(), total: grandTotal(), kcal: allKcal()
    };
  }
  function pushHistory() {
    var h = loadHistory();
    var snap = snapshotOrder();
    h.unshift(snap);
    saveHistory(h);
    return snap;
  }

  function dateText(ts) {
    var d = new Date(ts);
    var days = lang === 'ar' ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
                             : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = lang === 'ar' ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
                               : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var hh = ('0' + d.getHours()).slice(-2), mm = ('0' + d.getMinutes()).slice(-2);
    return days[d.getDay()] + ' ' + d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() + ' — ' + hh + ':' + mm;
  }

  function isToday(ts) {
    var a = new Date(ts), b = new Date();
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function lastRoute() {
    try { return localStorage.getItem(LAST_ROUTE_KEY) || '#/box'; } catch (e) { return '#/box'; }
  }

  function welcomeView() {
    var s = T();
    var hasDraft = allItems() > 0;
    return '<section class="view">' +
      '<h1 class="view-title">' + s.welcomeTitle + '</h1>' +
      '<p class="view-sub">' + (hasDraft ? s.welcomeSub : s.welcomeSubEmpty) + '</p>' +
      '<div class="welcome-card">' +
        '<button type="button" class="wbtn primary" data-start="new"><span class="wb-ico">＋</span><b>' + s.welcomeNew + '</b></button>' +
        '<button type="button" class="wbtn" data-start="resume"><span class="wb-ico">▶</span><b>' + s.welcomeResume + '</b></button>' +
        '<button type="button" class="wbtn" data-start="old"><span class="wb-ico">⧉</span><b>' + s.welcomeUseOld + '</b></button>' +
        '<button type="button" class="wbtn" data-start="sent"><span class="wb-ico">✎</span><b>' + s.welcomeEditSent + '</b></button>' +
        '<button type="button" class="wbtn" data-start="cancel"><span class="wb-ico">✕</span><b>' + s.welcomeCancel + '</b></button>' +
        '<div class="start-msg" id="startMsg" role="status" aria-live="polite" hidden></div>' +
        '<a class="wlink" href="#/history">' + s.welcomeHistory + '</a>' +
      '</div></section>';
  }

  function startMsg(txt) {
    var el = document.getElementById('startMsg');
    if (!el) { toast(txt); return; }
    el.textContent = txt;
    el.hidden = false;
    try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
  }

  function startAction(kind) {
    var s = T(), hist = loadHistory();
    var hasHist = hist.some(function (o) { return !o.cancelled; });
    var hasToday = hist.some(function (o) { return !o.cancelled && isToday(o.at); });
    if (kind === 'new') { newOrder(); return; }
    if (kind === 'resume') {
      if (allItems()) location.hash = lastRoute(); else startMsg(s.noDraft);
      return;
    }
    if (kind === 'old') { if (hasHist) location.hash = '#/pick'; else startMsg(s.noHist); return; }
    if (kind === 'sent') { if (hasToday) location.hash = '#/sent'; else startMsg(s.noTodayEdit); return; }
    if (kind === 'cancel') { if (hasToday) location.hash = '#/cancel'; else startMsg(s.noTodayCancel); return; }
  }

  function newOrder() {
    var s = T();
    if (!allItems()) return startNewOrder();
    ask({ body: s.newOrderConfirm, onOk: startNewOrder });
  }

  function startNewOrder() {
    order.boxes = [newBox()];
    order.active = 0;
    order.delivery = { method: 'school', time: '07:30' };
    order.payment = { method: 'cash' };
    delete order.sent;
    save();
    location.hash = '#/menu';
  }

  var pickKind = null;

  function historyView() {
    var s = T();
    var h = loadHistory();
    var isPick = pickKind === 'pick', isSent = pickKind === 'sent', isCancel = pickKind === 'cancel';
    var head = backLink(isPick || isSent || isCancel ? '#/welcome' : '#/menu', s.back) +
      '<h1 class="view-title">' + (isPick ? s.pickTitle : isSent ? s.sentTitle : isCancel ? s.cancelTitle : s.history) + '</h1>' +
      '<p class="view-sub">' + (isPick ? s.pickSub : isSent ? s.sentSub : isCancel ? s.cancelSub : s.historySub) + '</p>';
    /* في وضع الاختيار بنعرض كل الطلبات السابقة */
    if (isSent || isCancel) h = h.filter(function (o) { return !o.cancelled && isToday(o.at); });

    if (!h.length) {
      return '<section class="view">' + head +
        '<div class="hist-empty">' + ((isSent || isCancel) ? s.sentTodayEmpty : s.historyEmpty) + '</div>' +
        '<div class="foot-links"><a href="#/welcome">' + s.back + '</a></div></section>';
    }

    var top = '<div class="hist-top"><span class="hist-date">' + s.historyCount(h.length) + '</span>' +
      '<button type="button" class="linkbtn danger" data-histclear="1">' + s.clearHistory + '</button></div>';

    var cards = h.map(function (o, oi) {
      var boxes = (o.boxes || []).map(function (b, bi) {
        var rows = (b.items || []).map(function (e) {
          var it = ITEMS[e.id];
          if (!it) return '';
          var bits = entryBits(e);
          return '<li><span>' + nm(it) + (e.qty > 1 ? ' ×' + e.qty : '') +
            (bits.length ? ' <i style="font-style:normal;color:#9AA0B0">' + bits.join(' · ') + '</i>' : '') + '</span>' +
            '<span class="hist-price">' + money(entryPrice(e) * e.qty) + '</span></li>';
        }).join('');
        return '<div class="hist-box"><b>' + boxName(bi) + '</b><ul>' + rows + '</ul></div>';
      }).join('');
      return '<div class="hist-card' + (o.cancelled ? ' cancelled' : '') + '">' +
        (o.cancelled ? '<div class="hist-cancel-badge">' + s.cancelledBadge + '</div>' : '') +
        '<div class="hist-head"><b>' + s.orderNo(h.length - oi) + '</b>' +
          '<span class="hist-date">' + dateText(o.at) + '</span>' +
          '<span class="hist-total">' + money(o.total) + '</span></div>' +
        '<div class="hist-meta">' + s.boxesN((o.boxes || []).length) + ' · ' + s.itemsN(o.items) + ' · ' +
          methodLabelFor(o.delivery.method) + ' ' + o.delivery.time + ' · ' +
          ((o.payment && o.payment.method === 'wallet') ? s.payWallet : s.payCash) + ' · ' + kcalText(o.kcal) + '</div>' +
        '<div class="hist-boxes">' + boxes + '</div>' +
        '<div class="hist-actions">' +
          (isCancel
            ? '<button type="button" class="tool danger" data-histcancel="' + o.id + '">✕ ' + s.cancelBtn + '</button>'
            : '<button type="button" class="tool primary" data-histrepeat="' + o.id + '">' +
              (isSent ? '✎ ' + s.amendOrder : isPick ? '⧉ ' + s.pickUse : '↺ ' + s.repeat) + '</button>') +
          '<button type="button" class="tool danger" data-histdel="' + o.id + '">' + s.delOrder + '</button>' +
        '</div></div>';
    }).join('');

    return '<section class="view">' + head + top + cards + '</section>';
  }

  /* ---------------- الفاتورة ---------------- */
  function sentStale() {
    if (!order.sent) return false;
    var d = order.delivery;
    return order.sent.total !== grandTotal() || order.sent.items !== allItems() ||
      order.sent.method !== d.method || order.sent.time !== d.time ||
      order.sent.pay !== ((order.payment && order.payment.method) || 'cash');
  }

  function invoiceView() {
    var s = T();
    var d = order.delivery;

    if (!allItems()) {
      if (order.sent) {
        var sn = order.sent;
        return '<section class="view">' + backLink('#/menu', s.back) +
          '<h1 class="view-title">' + s.invoiceTitle + '</h1>' +
          '<div class="sent-card">' +
            '<div class="sent-ok">✓</div>' +
            '<b>' + s.sentOkTitle + '</b>' +
            '<p>' + s.sentOkBody + '</p>' +
            '<div class="sent-lines">' +
              '<span>' + s.grandTotal + '</span><b>' + money(sn.total) + '</b>' +
              '<span>' + s.boxesCountLbl + '</span><b>' + s.boxesN(sn.boxes || 0) + '</b>' +
              '<span>' + s.payLbl + '</span><b>' + (sn.pay === 'wallet' ? s.payWallet : s.payCash) + '</b>' +
              '<span>' + s.sentAtLbl + '</span><b>' + clockText(sn.at) + '</b>' +
            '</div>' +
            '<div class="sentbar"><span class="sb-ico">✓</span><span>' + s.savedToHistory +
              ' <a href="#/history">' + s.viewHistory + '</a></span></div>' +
            '<a class="btn btn-red" href="#/menu">' + s.emptyCta + '</a>' +
          '</div></section>';
      }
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
        '<small>' + s.sentAt(clockText(order.sent.at)) + '</small>' +
        '<small>' + s.savedToHistory + ' <a href="#/history">' + s.viewHistory + '</a></small></span></div>';
    }

    var methods = ['school', 'home', 'work'].map(function (m) {
      return '<button type="button" class="mchip' + (d.method === m ? ' on' : '') + '" data-method="' + m + '">' + methodLabelFor(m) + '</button>';
    }).join('');
    var times = DELIVERY.times.map(function (t) {
      return '<option value="' + t + '"' + (d.time === t ? ' selected' : '') + '>' + t + '</option>';
    }).join('');

    var boxes = order.boxes.map(function (b, i) {
      if (!b.items.length) return '';
      var rows = b.items.map(function (e, j) {
        var it = ITEMS[e.id];
        var bits = entryBits(e);
        return '<div class="inv-row"><span class="inv-name">' + nm(it) +
          (bits.length ? '<small>' + bits.join(' · ') + '</small>' : '') + '</span>' +
          '<span class="inv-kc">' + kcalText(entryKcal(e) * e.qty) + '</span>' +
          '<span class="inv-qc">' +
            '<button type="button" data-invqty="-1" data-b="' + i + '" data-j="' + j + '" aria-label="-">−</button>' +
            '<b>' + e.qty + '</b>' +
            '<button type="button" data-invqty="1" data-b="' + i + '" data-j="' + j + '" aria-label="+">+</button>' +
            '<button type="button" class="inv-rowdel" data-invrowdel="1" data-b="' + i + '" data-j="' + j + '" aria-label="×">×</button>' +
          '</span>' +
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

    var payM = (order.payment && order.payment.method === 'wallet') ? 'wallet' : 'cash';
    var payBlock = '<div class="delivery">' +
      '<h3>' + s.payTitle + '</h3>' +
      '<div class="mchips">' +
        '<button type="button" class="mchip' + (payM === 'wallet' ? ' on' : '') + '" data-pay="wallet">' + s.payWallet + '</button>' +
        '<button type="button" class="mchip' + (payM === 'cash' ? ' on' : '') + '" data-pay="cash">' + s.payCash + '</button>' +
      '</div>' +
      (payM === 'wallet'
        ? '<div class="payrow"><span class="pay-lbl">' + s.payNumberLabel + '</span>' +
            '<b class="pay-num" id="payNum">' + LUNCHBOX_CONFIG.payNumber + '</b>' +
            '<button type="button" class="tool" data-copynum="1">⧉ ' + s.copyNum + '</button></div>' +
            '<p class="note">' + s.payWalletNote + '</p>'
        : '<p class="note">' + s.payCashNote + '</p>') +
      '</div>';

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
      payBlock +
      boxes +
      '<div class="totals">' +
        '<div class="totline"><span>' + s.subtotal + '</span><b>' + money(allTotal()) + '</b></div>' +
        '<div class="totline"><span>' + s.feeLabel + '</span><b>' + (feeNow ? money(feeNow) : s.free) + '</b></div>' +
        '<div class="totline big"><span>' + s.grandTotal + '</span><b>' + money(grandTotal()) + '</b></div>' +
        '<div class="totline"><span>' + s.kcalAll + '</span><b>' + kcalText(allKcal()) + '</b></div>' +
        '<button type="button" class="btn btn-wa btn-block" id="orderBtn">' + btnLabel + '</button>' +
        (order.sent ? '<p class="edit-note">⏱ ' + s.editWindowNote + '</p>' : '') +
        '<a class="tool tool-add" href="#/menu">+ ' + s.addItems + '</a>' +
        '<button type="button" class="tool tool-add" data-addbox="1">+ ' + s.addBox + '</button>' +
        '<div class="foot-links">' + histLink() + '</div>' +
      '</div></section>';
  }

  /* ---------------- شيت الاختيار ---------------- */
  var sheetItem = null, sheetWrap = null, sheetSalad = '', editIndex = null;

  function openSheet(id) {
    var it = ITEMS[id];
    if (!it) return;
    if (sheetItem && sheetItem.id === id && !$('#sheet').hidden) return;
    sheetItem = it;
    sheetWrap = it.sandwichable ? null : 'none';
    sheetSalad = '';
    if (editIndex !== null) {
      var eb = activeBox(), en = eb.items[editIndex];
      if (en && en.id === id) {
        sheetWrap = en.wrap || 'none';
        sheetSalad = en.salad || '';
      } else { editIndex = null; }
    }
    drawSheet();
    $('#sheet').hidden = false;
    document.body.classList.add('no-scroll');
  }
  function closeSheet() {
    if (!$('#sheet').hidden) {
      $('#sheet').hidden = true;
      document.body.classList.remove('no-scroll');
    }
    sheetItem = null; sheetWrap = null; sheetSalad = ''; editIndex = null;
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
      (gramsFor(sheetItem.id, wrap) ? '<span class="wopt-g">' + gramsFor(sheetItem.id, wrap) + ' جم</span>' : '') +
      '<span class="wopt-k">' + kcalText(kcal) + '</span>' +
      '<span class="wopt-p">' + money(price) + '</span>' +
      (isPlate ? '<span class="wopt-sp"><img src="' + asset('images/items/spoon.svg') + '" alt="">' + T().spoon + '</span>' : '') +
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
      (ready ? (editIndex !== null ? s.saveEdit : s.add) : s.needPick) + '</button></div>';
    $('#sheetBody').innerHTML = body;
  }

  function addToBox() {
    var it = sheetItem;
    if (!it) return;
    var wrap = it.sandwichable ? (sheetWrap === 'none' ? '' : (sheetWrap || '')) : '';
    var salad = it.sandwichable ? sheetSalad : '';
    var b = activeBox();
    var found = null;
    if (editIndex !== null) {
      var en = b.items[editIndex];
      if (en && en.id === it.id) { en.wrap = wrap; en.salad = salad; found = en; }
      editIndex = null;
    }
    if (!found) {
      b.items.forEach(function (e) { if (e.id === it.id && (e.wrap || '') === wrap && (e.salad || '') === (salad || '')) found = e; });
      if (found) found.qty += 1; else b.items.push({ id: it.id, wrap: wrap, salad: salad, qty: 1 });
    }
    save();
    var bits = entryBits({ id: it.id, wrap: wrap, salad: salad, qty: 1 });
    var msg = T().added(nm(it) + (bits.length ? ' — ' + bits.join(' · ') : ''));
    closeSheetNav();
    /* إعادة رسم الصفحة عشان شريط المرحلة يظهر/يتحدّث على طول */
    if (routeName() === 'section' || routeName() === 'box') renderRoute();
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
    save();
    if (routeName() === 'section' || routeName() === 'box') renderRoute();
    renderChrome();
    toast(T().added(nm(it)));
  }

  function addBox() {
    order.boxes.push(newBox());
    order.active = order.boxes.length - 1;
    save();
    if (routeName() === 'box') { app.innerHTML = boxView(); renderChrome(); }
    else location.hash = '#/box';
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
    lines.push(s.waPay + ': ' + (order.payment && order.payment.method === 'wallet'
      ? s.waPayWallet(LUNCHBOX_CONFIG.payNumber)
      : s.waPayCash));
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
    if (p[0] === 'history') return 'history';
    if (p[0] === 'menu') return 'menu';
    if (p[0] === 'welcome') return 'welcome';
    if (p[0] === 'pick') return 'pick';
    if (p[0] === 'sent') return 'sent';
    if (p[0] === 'cancel') return 'cancel';
    return 'home';
  }

  function renderChrome() {
    var s = T(), n = allItems(), boxes = order.boxes.filter(function (b) { return b.items.length; }).length;
    $('#topCount').textContent = boxes;
    $('#boxBtnLabel').textContent = s.boxBtn;
    $('#brandName').textContent = lang === 'en' ? 'LUNCH BOX' : 'لانش بوكس';
    $('#brandSub').textContent = lang === 'en' ? 'لانش بوكس' : 'LUNCH BOX';
    $('#footText').innerHTML = s.footer;
    var rn = routeName();
    var tb = document.querySelector('.topbar');
    if (tb) document.documentElement.style.setProperty('--topbar-h', tb.offsetHeight + 'px');
    if (rn === 'box' && n) {
      /* في صفحة العلب: الشريط السفلي بيعرض الإجمالي الجاري اللي بيتحدّث مع كل صنف */
      $('#stickyCount').textContent = (lang === 'en' ? 'Grand total · ' : 'الإجمالي الكلي · ') + money(grandTotal());
      $('#stickyHint').textContent = boxName(order.active) + ' · ' + T().stepOf(order.active, order.boxes.length);
    } else {
      $('#stickyCount').textContent = n
        ? (lang === 'en' ? n + (n === 1 ? ' item · ' : ' items · ') + money(grandTotal()) : n + ' صنف · ' + money(grandTotal()))
        : (lang === 'en' ? 'Your order is empty' : 'طلبك فاضي');
      $('#stickyHint').textContent = n
        ? (lang === 'en' ? boxes + (boxes === 1 ? ' box' : ' boxes') + ' in this order' : boxes + ' علبة في الطلب')
        : (lang === 'en' ? 'Start picking items' : 'ابدأ اختيار الأصناف');
    }
    var btn = $('#stickyBtn');
    if (rn === 'order') {
      btn.textContent = n ? s.orderBtn : s.ctaStart;
      btn.className = n ? 'btn btn-wa' : 'btn btn-red';
      btn.disabled = false;
    } else if (rn === 'box') {
      /* في صفحة العلب الشريط السفلي إجمالي بس — كل الأزرار فوق في شريط المرحلة */
      btn.textContent = s.ctaStart;
      btn.className = 'btn btn-red'; btn.disabled = false;
    } else {
      btn.textContent = n ? s.goOrder : s.ctaStart;
      btn.className = 'btn btn-red'; btn.disabled = false;
    }
    /* الزرار تحت بيختفي في صفحة العلب (المحتوى فيه أصناف) — الإجمالي بس هو اللي بيفضل */
    btn.style.display = (rn === 'box' && n) ? 'none' : '';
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
    pickKind = null;
    if (p[0] === 's' && p[1]) app.innerHTML = sectionView(p[1], p[2] !== undefined ? parseInt(p[2], 10) : null);
    else if (p[0] === 'menu') app.innerHTML = menuView();
    else if (p[0] === 'box') app.innerHTML = boxView();
    else if (p[0] === 'order') app.innerHTML = invoiceView();
    else if (p[0] === 'history') app.innerHTML = historyView();
    else if (p[0] === 'welcome') app.innerHTML = welcomeView();
    else if (p[0] === 'pick') { pickKind = 'pick'; app.innerHTML = historyView(); }
    else if (p[0] === 'sent') { pickKind = 'sent'; app.innerHTML = historyView(); }
    else if (p[0] === 'cancel') { pickKind = 'cancel'; app.innerHTML = historyView(); }
    else app.innerHTML = homeView();
  }

  var LAST_ROUTE_KEY = 'lunchbox_last_route_v4';
  function route(force) {
    var base = baseHash();
    if (force || base !== renderedBase) {
      renderRoute();
      renderedBase = base;
      window.scrollTo(0, 0);
    }
    var rnNow = routeName();
    if (rnNow !== 'welcome' && rnNow !== 'pick' && rnNow !== 'sent' && rnNow !== 'cancel') {
      try { localStorage.setItem(LAST_ROUTE_KEY, base); } catch (e) {}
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

    /* كل إرسال بيتحفظ في الـ history — وإعادة إرسال نفس الطلب بتحدّث وقت آخر إرسال بس */
    var snap = null;
    /* تعديل أوردر قديم: بنحدّث نفس الطلب في السجل (نفس رقم الطلب) */
    if (order.amendId) {
      var h0 = loadHistory();
      for (var k = 0; k < h0.length; k++) {
        if (h0[k].id === order.amendId) {
          var s2 = snapshotOrder();
          h0[k] = { id: order.amendId, at: Date.now(), boxes: s2.boxes, delivery: s2.delivery,
                    payment: s2.payment, items: s2.items, total: s2.total, kcal: s2.kcal };
          saveHistory(h0); snap = h0[k]; break;
        }
      }
    }
    if (!snap && order.sent && order.sent.histId && !sentStale()) {
      var h = loadHistory();
      for (var i = 0; i < h.length; i++) {
        if (h[i].id === order.sent.histId) { h[i].at = Date.now(); saveHistory(h); snap = h[i]; break; }
      }
    }
    if (!snap) snap = pushHistory();
    delete order.amendId;

    var payNow = (order.payment && order.payment.method) || 'cash';
    order.sent = {
      at: snap.at, items: snap.items, total: snap.total, boxes: (snap.boxes || []).length,
      method: order.delivery.method, time: order.delivery.time,
      pay: payNow, histId: snap.id
    };
    /* الطلب اتبعت — نبدأ من جديد بعلبة فاضية (طلباتك السابقة زي ما هي) */
    order.boxes = [newBox()];
    order.active = 0;
    save();
    if (routeName() === 'order') { app.innerHTML = invoiceView(); renderChrome(); window.scrollTo(0, 0); }
    else location.hash = '#/order';
  }

  /* ---------------- خطوات العلبة: انتهيت / كرر / ابدأ من جديد ---------------- */
  function finishBox() {
    var s = T(), b = activeBox(), idx = order.active, n = order.boxes.length;
    if (!b.items.length) { toast(s.finishEmpty); return; }
    /* العلبة اللي بعدها: لو مفيش، بنعمل واحدة جديدة — ومش بنروح للفاتورة أبدًا من هنا */
    if (idx === n - 1) order.boxes.push(newBox());
    order.active = idx + 1;
    save(); showBoxView();
    toast(s.boxReady(boxName(idx)));
  }

  /* لو إنت في صفحة تانية، ارجع لصفحة العلب بالراوتر بدل ما ترسمها فوق */
  function showBoxView() {
    if (routeName() === 'box') { app.innerHTML = boxView(); renderChrome(); }
    else location.hash = '#/box';
  }

  /* خلصت علبة — تقدر تنهي الأوردر كله أو تضيف علبة جديدة */
  function finishOrder() {
    var i = order.active;
    if (order.boxes.length > 1 && !order.boxes[i].items.length) {
      order.boxes.splice(i, 1);
      order.active = Math.max(0, Math.min(i, order.boxes.length - 1));
      save();
    }
    location.hash = '#/order';
  }

  function duplicateBox(from) {
    var src = order.boxes[from];
    if (!src) return;
    var b = activeBox();
    b.items = src.items.map(function (e) { return { id: e.id, wrap: e.wrap || '', salad: e.salad || '', qty: e.qty || 1 }; });
    save(); showBoxView();
    toast(T().dupDone);
  }

  function restartOrder() {
    var s = T();
    ask({ body: s.restartConfirm, onOk: doRestartOrder });
  }

  function doRestartOrder() {
    var s = T();
    order.boxes = [newBox()];
    order.active = 0;
    order.delivery = { method: 'school', time: '07:30' };
    order.payment = { method: 'cash' };
    delete order.sent;
    save();
    if (routeName() === 'box') { app.innerHTML = boxView(); renderChrome(); }
    else location.hash = '#/box';
    toast(s.restartDone);
  }

  function repeatOrder(id) {
    var s = T();
    if (allItems()) {
      ask({ body: s.repeatConfirm, onOk: function () { applyHistoryOrder(id); } });
      return;
    }
    applyHistoryOrder(id);
  }

  function applyHistoryOrder(id) {
    var s = T();
    var amend = pickKind === 'sent' || pickKind === 'pick';
    var h = loadHistory(), o = null;
    for (var i = 0; i < h.length; i++) if (h[i].id === id) o = h[i];
    if (!o) return;
    order.boxes = (o.boxes || []).map(function (b) {
      return {
        id: uid(), qty: b.qty || 1,
        items: (b.items || []).filter(function (e) { return ITEMS[e.id]; })
          .map(function (e) { return { id: e.id, wrap: e.wrap || '', salad: e.salad || '', qty: e.qty || 1 }; })
      };
    });
    if (!order.boxes.length) order.boxes = [newBox()];
    order.active = 0;
    order.delivery = { method: o.delivery.method, time: o.delivery.time };
    order.payment = { method: (o.payment && o.payment.method) || 'cash' };
    if (amend) {
      /* تعديل أوردر مرسل: بنحافظ على رابطه بالطلب الأصلي عشان إعادة الإرسال تحدّثه */
      order.amendId = o.id;
      order.sent = {
        at: o.at, items: o.items, total: o.total, boxes: (o.boxes || []).length,
        method: o.delivery.method, time: o.delivery.time,
        pay: (o.payment && o.payment.method) || 'cash', histId: o.id
      };
    } else {
      delete order.sent;
    }
    save();
    location.hash = '#/order';
    toast(s.repeatDone);
  }

  function cancelOrder(id) {
    var s = T();
    ask({ body: s.cancelConfirm, onOk: function () { doCancelOrder(id); } });
  }

  function doCancelOrder(id) {
    var s = T();
    var h = loadHistory();
    for (var i = 0; i < h.length; i++) if (h[i].id === id) h[i].cancelled = true;
    saveHistory(h);
    app.innerHTML = historyView();
    renderChrome();
    toast(s.cancelDone);
  }

  function deleteHistoryEntry(id) {
    var s = T();
    ask({ body: s.delOrderConfirm, onOk: function () { doDeleteHistoryEntry(id); } });
  }

  function doDeleteHistoryEntry(id) {
    var s = T();
    saveHistory(loadHistory().filter(function (o) { return o.id !== id; }));
    app.innerHTML = historyView();
    toast(s.delOrderDone);
  }

  function clearHistoryAll() {
    var s = T();
    ask({ body: s.clearHistoryConfirm, onOk: doClearHistoryAll });
  }

  function doClearHistoryAll() {
    var s = T();
    saveHistory([]);
    app.innerHTML = historyView();
    toast(s.clearHistoryDone);
  }

  /* ---------------- شاشة اللوجو ---------------- */
  (function splash() {
    var el = $('#splash');
    if (!el) return;
    var gone = false;
    function done() {
      if (gone) return;
      gone = true;
      el.classList.add('gone');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 60);
    }
    el.addEventListener('animationend', function (e) { if (e.animationName === 'splashOut') done(); });
    setTimeout(done, 2200); /* أمان لو الأنيميشن ما اشتغلتش */
  })();

  /* ---------------- الأحداث ---------------- */
  document.addEventListener('click', function (e) {
    if (e.target.closest('#askOk')) { var cb = askCb; closeAsk(); if (cb) cb(); return; }
    if (e.target.closest('#askCancel') || e.target.closest('[data-askcancel]')) { closeAsk(); return; }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAsk(); });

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

    if (e.target.closest('[data-finish]')) { finishBox(); return; }
    if (e.target.closest('[data-finishorder]')) { finishOrder(); return; }
    var edt = e.target.closest('[data-edit]');
    if (edt) {
      var ei = parseInt(edt.getAttribute('data-edit'), 10);
      var ebx = activeBox();
      if (ebx.items[ei]) { editIndex = ei; location.hash = baseHash() + '/i/' + ebx.items[ei].id; }
      return;
    }

    var rpb = e.target.closest('[data-repeatprev]');
    if (rpb) {
      var pi = parseInt(rpb.getAttribute('data-repeatprev'), 10);
      if (pi >= 0 && order.boxes[pi] && order.boxes[pi].items.length && pi !== order.active) {
        if (!order.boxes[order.active].items.length) duplicateBox(pi);
        else ask({ body: T().repeatPrevConfirm, onOk: function () { duplicateBox(pi); } });
      }
      return;
    }

    var bn = e.target.closest('[data-boxnav]');
    if (bn) {
      var dir = parseInt(bn.getAttribute('data-boxnav'), 10);
      order.active = Math.max(0, Math.min(order.boxes.length - 1, order.active + dir));
      save(); app.innerHTML = boxView(); renderChrome(); return;
    }

    var dupBtn = e.target.closest('[data-dup]');
    if (dupBtn) { duplicateBox(parseInt(dupBtn.getAttribute('data-dup'), 10)); return; }

    var stBtn = e.target.closest('[data-start]');
    if (stBtn) { startAction(stBtn.getAttribute('data-start')); return; }
    if (e.target.closest('[data-neworder]')) { newOrder(); return; }
    if (e.target.closest('[data-restart]')) { restartOrder(); return; }

    var hr = e.target.closest('[data-histrepeat]');
    if (hr) { repeatOrder(hr.getAttribute('data-histrepeat')); return; }

    var hc = e.target.closest('[data-histcancel]');
    if (hc) { cancelOrder(hc.getAttribute('data-histcancel')); return; }

    var hd = e.target.closest('[data-histdel]');
    if (hd) { deleteHistoryEntry(hd.getAttribute('data-histdel')); return; }

    if (e.target.closest('[data-histclear]')) { clearHistoryAll(); return; }

    if (e.target.closest('[data-addbox]')) { addBox(); return; }

    var iq = e.target.closest('[data-invqty]');
    if (iq) {
      var bi = parseInt(iq.getAttribute('data-b'), 10), ji = parseInt(iq.getAttribute('data-j'), 10);
      var dl = parseInt(iq.getAttribute('data-invqty'), 10);
      var bx = order.boxes[bi];
      if (bx && bx.items[ji]) {
        bx.items[ji].qty = Math.max(1, (bx.items[ji].qty || 1) + dl);
        save(); app.innerHTML = invoiceView(); renderChrome();
      }
      return;
    }

    var ird = e.target.closest('[data-invrowdel]');
    if (ird) {
      var rbi = parseInt(ird.getAttribute('data-b'), 10), rji = parseInt(ird.getAttribute('data-j'), 10);
      var rbx = order.boxes[rbi];
      if (rbx && rbx.items[rji]) {
        rbx.items.splice(rji, 1);
        save();
        if (!allItems()) location.hash = '#/box';
        else { app.innerHTML = invoiceView(); renderChrome(); }
      }
      return;
    }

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
    var payBtn = e.target.closest('[data-pay]');
    if (payBtn) {
      order.payment = { method: payBtn.getAttribute('data-pay') };
      save(); app.innerHTML = invoiceView(); renderChrome(); return;
    }
    if (e.target.closest('[data-copynum]')) { copyText(LUNCHBOX_CONFIG.payNumber); return; }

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
    var rn = routeName();
    if (rn === 'order') { if (allItems()) sendOrder(); else location.hash = '#/menu'; return; }
    if (rn === 'box') { if (allItems()) finishOrder(); else location.hash = '#/menu'; return; }
    location.hash = allItems() ? '#/order' : '#/menu';
  });

  window.addEventListener('hashchange', function () { route(false); });
  applyDir();
  /* لو فيه أوردر لسه بتجهزه، أول حاجة بتظهر هي شاشة «ابدأ من جديد» */
  /* شاشة البداية بأزرارها الخمسة ثابتة أول ما الموقع يفتح */
  try { history.replaceState(null, '', '#/welcome'); } catch (e) { location.hash = '#/welcome'; }
  route(true);
})();
