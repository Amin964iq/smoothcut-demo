/* SMOOTHCUT — data layer shared by the landing page (index.html) and the admin (admin.html).
   Demo build: content and orders live in this browser's localStorage.
   Production swap: replace load/save/orders/addOrder/setOrders with API calls; nothing else changes. */
(function () {
  const KEY = "smoothcut.content.v1";
  const OKEY = "smoothcut.orders.v1";

  const DEFAULTS = {
    product: {
      name: "سكينة الشيف SMOOTHCUT",
      tagline: "قطع ناعم من أول مرة… وتبقى حادة.",
      price: 45000,
      oldPrice: 60000,
      rating: 4.9,
      reviewsCount: 0,
      stockLeft: 7,
      stockTotal: 40,
      maxQty: 5,
      delivery: "التوصيل لكل المحافظات · الدفع عند الاستلام",
      features: [
        "نصل فولاذ مقاوم للصدأ، يقطع اللحم والخضرة بدون ضغط",
        "حدّة تدوم، ما تحتاج سن كل أسبوع",
        "مقبض متوازن ما يزلق حتى لو إيدك مبلولة",
        "تجي بعلبة هدية جاهزة"
      ],
      images: ["img/knife.jpg", "img/knife-cut.jpg", "img/knife-box.jpg"]
    },
    urgency: {
      showViewers: true,
      viewersMin: 10,
      viewersMax: 15,
      showHighDemand: true,
      highDemandText: "عليها طلب عالي",
      showStock: true,
      showDiscount: true
    },
    chefs: {
      show: true,
      eyebrow: "بمطابخ المحترفين",
      title: "شيفات يثقون بلاريما ويستخدمون SMOOTHCUT",
      items: [
        { name: "أحمد الرديني", role: "شيف تنفيذي", quote: "أول سكينة أستخدمها وما ترجعني للمسن كل يوم.", photo: "img/chef-1.jpg" },
        { name: "سارة كمال", role: "شيف حلويات", quote: "خفيفة بالإيد، وأقطع بيها ساعات بدون تعب.", photo: "img/chef-2.jpg" },
        { name: "علي حسن", role: "شيف مشويات", quote: "تقطع اللحم شرايح نظيفة من أول ضربة.", photo: "img/chef-3.jpg" },
        { name: "مصطفى جاسم", role: "صاحب مطعم", quote: "صارت السكينة الأساسية بمطبخنا.", photo: "img/chef-4.jpg" },
        { name: "زينب علاء", role: "مدربة طبخ", quote: "أنصح بيها طلابي، حادة وآمنة بالمسكة.", photo: "img/chef-5.jpg" }
      ]
    },
    specs: [
      { k: "طول النصل", v: "20 سم" },
      { k: "نوع الفولاذ", v: "ستانلس ستيل عالي الكربون" },
      { k: "الصلابة", v: "56 HRC" },
      { k: "المقبض", v: "مقبض أسود مطفي ومسامير ستيل" },
      { k: "الوزن", v: "210 غرام" },
      { k: "ويا العلبة", v: "سكينة + غطاء نصل + علبة هدية" }
    ],
    faq: [
      { q: "شلون أدفع؟", a: "الدفع نقداً عند الاستلام، تفحص السكينة وبعدين تدفع." },
      { q: "كم يوم ياخذ التوصيل؟", a: "بغداد عادةً خلال يوم إلى يومين، وباقي المحافظات من يومين لثلاثة." },
      { q: "تصلح للبيت لو بس للمطاعم؟", a: "للثنين. مصممة للشغل اليومي، بالبيت وبالمطبخ المحترف." },
      { q: "شلون أحافظ عليها؟", a: "اغسلها بالإيد ونشفها مباشرة، وخليها بغطاها. لا تحطها بغسالة الصحون." }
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
      qty: r[4], total: r[4] * DEFAULTS.product.price, status: r[5], at: now - r[6] * h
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
