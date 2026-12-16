/* SMOOTHCUT — data layer shared by the landing page (index.html) and the admin (admin.html).
   Demo build: content and orders live in this browser's localStorage.
   Production swap: replace load/save/orders/addOrder/setOrders with API calls; nothing else changes. */
(function () {
  const KEY = "smoothcut.content.v4";
  const OKEY = "smoothcut.orders.v2";

  const DEFAULTS = {
    product: {
      name: "سموذ كات من لاريما",
      tagline: "SMOOTHCUT by LAREMA · سكينة سانتوكو من فولاذ ألماني",
      price: 39000,
      oldPrice: 0,
      deliveryFee: 5000,
      rating: 4.9,
      reviewsCount: 0,
      stockLeft: 7,
      stockTotal: 40,
      maxQty: 5,
      delivery: "التوصيل لكل المحافظات بـ 5,000 د.ع",
      features: [
        "فولاذ ألماني 1.4116 مقاوم للصدأ",
        "فتحات Granton تقلل التصاق الشرائح بالنصل",
        "نصل 7 إنش للتقطيع والتشريح والفرم بسكينة وحدة",
        "مفحوصة حسب المعيار الألماني LFGB لسلامة ملامسة الطعام",
        "بوكس مغناطيسي مبطن بالمخمل ويا كيس هدية"
      ],
      description: "صُنعت SMOOTHCUT من فولاذ ألماني 1.4116 مقاوم للصدأ، بصلابة 56 HRC، حتى تجمع بين حدّة تدوم وسهولة بالعناية. نصلها بطول 7 إنش، وبتصميم السانتوكو الياباني، يعني سكينة وحدة تقص وتشرح وتفرم بنفس الدقة.\n\nعلى جانبي النصل فتحات Granton تمنع الشرايح من اللزگ، فيمشي التقطيع ناعم من أول حركة لآخرها. وبوزن 227 غرام، تحسها ثابتة بإيدك بدون ما تتعبك، ومقبضها المصمم بعناية يخلي كل مسكة مريحة.\n\nاجتازت SMOOTHCUT فحص المعيار الألماني LFGB لسلامة ملامسة الطعام، وتوصلك ببوكس فاخر مبطن بالمخمل ويا كيس هدية. فهي جاهزة لمطبخك، أو لشخص يستاهل.",
      images: ["img/p1.jpg", "img/demo-video.mp4", "img/p2.jpg", "img/p3.jpg", "img/p4.jpg", "img/p5.jpg"]
    },
    urgency: {
      showViewers: true,
      viewersMin: 10,
      viewersMax: 15,
      showHighDemand: true,
      highDemandText: "عليها طلب عالي",
      showStock: true,
      showDiscount: false
    },
    chefs: {
      show: true,
      eyebrow: "بمطابخ المحترفين",
      title: "شيفات يثقون بلاريما ويستخدمون السكينة",
      items: [
        { name: "الشيف ريم الجبوري", role: "", quote: "", photo: "img/chef-reem.jpg" },
        { name: "الشيف كرار الساعدي", role: "", quote: "", photo: "img/chef-karrar.jpg" },
        { name: "الشيف منير الحداد (أبو يوسف)", role: "", quote: "", photo: "img/chef-munir.jpg" },
        { name: "الشيف زيد الربيعي", role: "", quote: "", photo: "img/chef-zaid.jpg" }
      ]
    },
    reviews: {
      show: true,
      eyebrow: "آراء الزبائن",
      title: "شنو كالوا اللي جربوها",
      items: [
        { name: "أم علي", gov: "بغداد", stars: 5, title: "تقطع بدون ضغط", text: "قطعت بيها لحم وخضرة، ناعمة وما تلزك بيها الطماطة." },
        { name: "حسين كاظم", gov: "البصرة", stars: 5, title: "هدية مرتبة", text: "اشتريتها هدية لأخوي، العلبة والكيس فخمين ووصلت سالمة." },
        { name: "زهراء محمد", gov: "النجف", stars: 4, title: "خفيفة ومتوازنة", text: "المسكة مريحة وما تتعب الإيد حتى لو طولت بالمطبخ." },
        { name: "مصطفى عادل", gov: "أربيل", stars: 5, title: "تستاهل سعرها", text: "وصلت بيومين، والحدة من أول استخدام واضحة." }
      ]
    },
    specs: [
      { k: "الفولاذ", v: "ألماني 1.4116 مقاوم للصدأ، نفس النوع اللي تستخدمه أشهر البراندات الألمانية" },
      { k: "الصلابة", v: "56 ± 2 HRC · توازن بين حد يدوم وسكينة سهلة الشحذ" },
      { k: "طول النصل", v: "7 إنش (حوالي 18 سم)" },
      { k: "التصميم", v: "سانتوكو ياباني · للتقطيع والتشريح والفرم" },
      { k: "الفتحات", v: "Granton جانبية تقلل التصاق الشرائح بالنصل" },
      { k: "الوزن", v: "227 غرام" },
      { k: "المقبض", v: "إطار ستيل ويا حشوة سودة وبرشامة مزخرفة" },
      { k: "الفحص", v: "المعيار الألماني LFGB لسلامة ملامسة الطعام، وتقرير الفحص متوفر للاطلاع" },
      { k: "التغليف", v: "بوكس مغناطيسي مبطن بالمخمل ويا كيس هدية" }
    ],
    faq: [
      { q: "شلون أدفع؟", a: "الدفع نقداً عند الاستلام." },
      { q: "كم سعر التوصيل؟", a: "5,000 د.ع لكل المحافظات." },
      { q: "تصلح للبيت لو بس للمطاعم؟", a: "للثنين. مصممة للشغل اليومي، بالبيت وبالمطبخ المحترف." },
      { q: "شلون أحافظ عليها؟", a: "اغسلها بالإيد ونشفها مباشرة، وخليها بعلبتها. لا تحطها بغسالة الصحون." }
    ],
    form: { askGov: true, askQty: true },
    contact: { whatsapp: "9647700000000", sendToWhatsapp: true },
    site: { demoBanner: true }
  };

  const clone = o => JSON.parse(JSON.stringify(o));
  const merge = (base, over) => {
    if (Array.isArray(base) || typeof base !== "object" || base === null) return over === undefined ? base : over;
    const out = { ...base };
    for (const k in over || {}) out[k] = (k in base) ? merge(base[k], over[k]) : over[k];
    return out;
  };

  const DEMO_ORDERS = (() => {
    const now = Date.now(), h = 3600e3;
    const rows = [
      ["حيدر عبد الكريم", "07712345678", "بغداد", "الكرادة، قرب ساحة الحرية", 1, "new", 0.4],
      ["نور الهدى سامي", "07801234567", "البصرة", "العشار، شارع الوطني", 2, "new", 2.1],
      ["مرتضى فاضل", "07901112233", "النجف", "حي الأمير، قرب الجامعة", 1, "confirmed", 5.5],
      ["رسل محمد", "07723456789", "بغداد", "المنصور، شارع 14 رمضان", 1, "shipped", 26],
      ["كرار علي", "07834567890", "كربلاء", "حي الحسين، قرب المستشفى", 3, "delivered", 50],
      ["آية حسين", "07745678901", "أربيل", "عينكاوة، الشارع الرئيسي", 1, "cancelled", 74]
    ];
    return rows.map((r, i) => ({
      id: "D" + (1001 + i), demo: true, name: r[0], phone: r[1], gov: r[2], addr: r[3],
      qty: r[4], fee: DEFAULTS.product.deliveryFee, total: r[4] * DEFAULTS.product.price + DEFAULTS.product.deliveryFee, status: r[5], at: now - r[6] * h
    }));
  })();

  const read = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };

  window.SC = {
    DEFAULTS: clone(DEFAULTS),
    load() { return merge(clone(DEFAULTS), read(KEY, {})); },
    save(data) { localStorage.setItem(KEY, JSON.stringify(data)); },
    reset() { localStorage.removeItem(KEY); },
    orders() { return read(OKEY, null) || clone(DEMO_ORDERS); },
    setOrders(list) { localStorage.setItem(OKEY, JSON.stringify(list)); },
    addOrder(o) {
      const list = this.orders();
      const n = list.reduce((m, x) => Math.max(m, parseInt(String(x.id).replace(/\D/g, "")) || 0), 1000) + 1;
      const order = { id: "S" + n, status: "new", at: Date.now(), ...o };
      list.unshift(order); this.setOrders(list); return order;
    },
    resetOrders() { localStorage.removeItem(OKEY); },
    KEY, OKEY,
    fmt: n => Number(n || 0).toLocaleString("en-US"),
    STATUS: {
      new: ["جديد", "#f5b942"], confirmed: ["مؤكد", "#60a5fa"], shipped: ["بالطريق", "#a78bfa"],
      delivered: ["تم التسليم", "#34d399"], cancelled: ["ملغي", "#71717a"]
    },
    GOVS: ["بغداد","البصرة","نينوى","أربيل","النجف","كربلاء","السليمانية","دهوك","كركوك","بابل","الأنبار","ديالى","ذي قار","ميسان","واسط","صلاح الدين","القادسية","المثنى","حلبجة"]
  };
})();
