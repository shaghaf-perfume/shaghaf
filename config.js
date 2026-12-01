// عدّل هنا فقط: الاسم، الألوان، رقم واتساب، المنتجات
// المنتجات والأسعار من ملف البراند الذي أرسله أحمد. "unconfirmed" = غير مؤكد
// لإضافة صور منتج: ضع الصور في مجلد img ثم اكتب img: صورة الكارت و gallery: [قائمة كل الصور] داخل المنتج
window.STORE = {
  name: "شغف للعطور",
  nameEn: "SHAGHAF PERFUMES",
  tagline: "لكل شخصية عطر، ولكل عطر حكاية",
    heroSub: "",
  heroImage: "img/hero-bg.jpg", // صورة خلفية الهيرو
  formKey: "7f0d4821-7650-4681-a670-443aeb1c9735", // مفتاح Web3Forms للطلب من الموقع (يوصل على الإيميل)
  phone: "01094876267", // رقم الاتصال فقط (بدون واتساب)
  whatsapp: ["201041804505"], // أرقام واتساب الطلبات بصيغة دولية بدون +
  about: "شغف هو براند عطور يقدم مجموعة مختارة من الروائح المميزة، تجمع بين الأناقة والفخامة وتنوع الأذواق.",
  currency: "جنيه",
  shippingNote: "التوصيل لجميع محافظات مصر. مصاريف الشحن حسب المحافظة ويتحملها العميل.",
  concentration: "Extrait de Parfum",
  colors: { bg: "#0d0d0d", card: "#1a1a1a", gold: "#c9a24b", text: "#f3ede0" },
  logo: "img/logo.jpg", // رابط الشعار (لم يصل بعد)
  products: [
    { id: 1, name: "ياقوت", en: "YAKOOT", desc: "فخامة تلفت الانتباه", price: 290, oldPrice: 380, size: "50 مل", accent: "#8a1c2b", img: "img/yakoot-box.jpg", gallery: ["img/yakoot-card.jpg","img/yakoot-box.jpg","img/yakoot-hero.jpg","img/yakoot-diag.jpg","img/yakoot-man.jpg","img/yakoot-label.jpg"] },
    { id: 2, name: "جولدن ستورم", en: "GOLDEN STORM", desc: "دفء وأناقة وحضور", price: 320, oldPrice: 430, size: "50 مل", accent: "#d4af37", img: "img/gs-box.jpg", gallery: ["img/gs-card.jpg","img/gs-box.jpg","img/gs-vanilla.jpg","img/gs-lavender-wood.jpg","img/gs-tilted.jpg","img/gs-sea.jpg","img/gs-desert.jpg","img/gs-wood.jpg"] },
    { id: 3, name: "فينوم", en: "VENOM", desc: "الغموض ليه جاذبية", price: 270, oldPrice: 330, size: "50 مل", accent: "#555555", img: "img/venom-box.jpg", gallery: ["img/venom-card.jpg","img/venom-box.jpg","img/venom-noir.jpg","img/venom-splash.jpg","img/venom-aurora.jpg","img/venom-roses.jpg","img/venom-rain.jpg","img/venom-ice.jpg","img/venom-label.jpg"] },
    { id: 4, name: "فولكانو", en: "VOLCANO", desc: "لما العود يقابل الجرأة", price: 220, oldPrice: 300, size: "50 مل", accent: "#c2571a", img: "img/volcano-box.jpg", gallery: ["img/volcano-card.jpg","img/volcano-box.jpg","img/volcano-oud.jpg","img/volcano-wood.jpg","img/volcano-coal.jpg","img/volcano-claws.jpg","img/volcano-label.jpg"] },
    { id: 5, name: "سهرة", en: "SAHRA", desc: "لكل لحظة مميزة عطر", price: 280, oldPrice: 350, size: "50 مل", accent: "#e6d3a3", img: "img/sahra-box.jpg", gallery: ["img/sahra-card.jpg","img/sahra-steps.jpg","img/sahra-watch.jpg","img/sahra-box.jpg","img/sahra-fruit.jpg","img/sahra-water.jpg","img/sahra-pool.jpg","img/sahra-label.jpg"] }
  ]
};
