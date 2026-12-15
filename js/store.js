(function () {
  "use strict";
  const KEYS = { products: "zfstyle_products_v1", blogs: "zfstyle_blogs_v1" };
  const seedProducts = [
    {id:"p1",name:"Linen Everyday Shirt",category:"Pakaian",price:189000,image:"https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=80",description:"Kemeja ringan untuk tampilan effortless sepanjang hari.",tag:"EVERYDAY",stock:12},
    {id:"p2",name:"The Weekend Tote",category:"Tas",price:229000,image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",description:"Tas praktis dengan ruang yang cukup untuk aktivitasmu.",tag:"BEST PICK",stock:8},
    {id:"p3",name:"Soft Form Blouse",category:"Pakaian",price:175000,image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80",description:"Siluet sederhana dengan sentuhan feminin.",tag:"NEW IN",stock:10},
    {id:"p4",name:"Minimalist Shoulder Bag",category:"Tas",price:259000,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",description:"Teman serbaguna untuk agenda dari pagi hingga malam.",tag:"FAVORITE",stock:6},
    {id:"p5",name:"Everyday Scarf",category:"Accessories",price:79000,image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80",description:"Aksen kecil untuk membuat outfit lebih berkarakter.",tag:"DETAILS",stock:15},
    {id:"p6",name:"Classic Outer",category:"Pakaian",price:215000,image:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",description:"Outer ringan yang mudah dipadukan dengan koleksi dasar.",tag:"TIMELESS",stock:7},
    {id:"p7",name:"Daily Pouch",category:"Accessories",price:69000,image:"https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=800&q=80",description:"Simpan barang kecil agar tetap rapi dan mudah ditemukan.",tag:"SMALL THING",stock:20},
    {id:"p8",name:"City Mini Bag",category:"Tas",price:199000,image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",description:"Ukuran ringkas dengan karakter yang kuat.",tag:"NEW IN",stock:5}
  ];
  const seedBlogs = [
    {id:"b1",title:"3 Cara Membuat Outfit Basic Terlihat Lebih Menarik",category:"STYLE NOTES",image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",excerpt:"Mulai dari permainan layer, pemilihan warna, hingga accessories kecil yang memberi sentuhan berbeda.",date:"15 Desember 2026"},
    {id:"b2",title:"Tas Andalan untuk Menemani Aktivitas Harian",category:"THE DAILY EDIT",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",excerpt:"Kenali hal sederhana yang bisa dipertimbangkan saat memilih tas untuk rutinitasmu.",date:"10 Desember 2026"},
    {id:"b3",title:"Temukan Warna yang Mewakili Gaya Personalmu",category:"INSPIRATION",image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",excerpt:"Eksplorasi palet warna yang membuat koleksi pakaian terasa lebih mudah dipadukan.",date:"04 Desember 2026"}
  ];
  function read(key, seed) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) { localStorage.setItem(key, JSON.stringify(seed)); return seed.slice(); }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : seed.slice();
    } catch (error) { console.error("ZF STYLE storage read error:", error); return seed.slice(); }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.error("ZF STYLE storage write error:", error); return false; }
  }
  window.ZFStore = {
    getProducts: () => read(KEYS.products, seedProducts),
    saveProducts: value => write(KEYS.products, value),
    getBlogs: () => read(KEYS.blogs, seedBlogs),
    saveBlogs: value => write(KEYS.blogs, value),
    formatPrice: value => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0),
    escapeHTML: value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
  };
})();