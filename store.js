/* SMOOTHCUT — data layer shared by the landing page (index.html) and the admin (admin.html).
   Demo build: content and orders live in this browser's localStorage.
   Production swap: replace load/save/orders/addOrder/setOrders with API calls; nothing else changes. */
(function () {
  const KEY = "smoothcut.content.v2";
  const OKEY = "smoothcut.orders.v2";

  const DEFAULTS = {
    product: {
      name: "سموذ كات من لاريما",
      tagline: "SMOOTHCUT by LAREMA · سكينة سانتوكو بنصل ستانلس ستيل",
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
        "نصل سانتوكو بفتحات جانبية تخلي الأكل ما يلزك بالسكينة",
        "فولاذ ستانلس مقاوم للصدأ، للحم والخضرة والفواكه",
        "مقبض أسود متين ويا رقبة ستيل متوازنة بالإيد",
        "مفحوصة وفق المواصفات الألمانية LFGB",
        "تجي بعلبة هدية مغناطيسية وكيس لاريما"
      ],
      images: ["img/p1.jpg", "img/p2.jpg", "img/p3.jpg", "img/p4.jpg", "img/p5.jpg"]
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
        { name: "الشيف ريم الجبوري", role: "شيف", quote: "", photo: "img/chef-reem.jpg" },
        { name: "الشيف كرار الساعدي", role: "شيف", quote: "", photo: "img/chef-karrar.jpg" },
        { name: "الشيف منير الحداد (أبو يوسف)", role: "شيف", quote: "", photo: "img/chef-munir.jpg" },
        { name: "الشيف زيد الربيعي", role: "شيف", quote: "", photo: "img/chef-zaid.jpg" }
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
      { k: "النوع", v: "سكينة سانتوكو" },
      { k: "النصل", v: "ستانلس ستيل بفتحات جانبية" },
      { k: "المقبض", v: "أسود ويا رقبة ستيل" },
      { k: "الفحص", v: "وفق المواصفات الألمانية LFGB" },
      { k: "التغليف", v: "علبة هدية مغناطيسية + كيس لاريما" }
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
