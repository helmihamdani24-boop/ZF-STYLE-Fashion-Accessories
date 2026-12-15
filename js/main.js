document.addEventListener("DOMContentLoaded", () => {
  const store = window.ZFStore;
  const grid = document.getElementById("productGrid");
  const blogGrid = document.getElementById("blogGrid");
  let activeCategory = "Semua";
  const esc = store.escapeHTML;
  function renderProducts() {
    const products = store.getProducts().filter(p => activeCategory === "Semua" || p.category === activeCategory);
    if (!products.length) { grid.innerHTML = '<div class="empty-state">Belum ada produk pada kategori ini.</div>'; return; }
    grid.innerHTML = products.map(p => `<article class="product-card">
      <div class="product-image"><img loading="lazy" src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.style.opacity='.15';this.parentElement.insertAdjacentHTML('beforeend','<span class=\\'product-label\\'>Gambar tidak tersedia</span>')"><span class="product-label">${esc(p.tag || p.category)}</span></div>
      <div class="product-info"><div class="product-meta"><span>${esc(p.category)}</span><span>${Number(p.stock)||0} tersedia</span></div><h3>${esc(p.name)}</h3><div class="product-price">${store.formatPrice(p.price)}</div><p class="product-desc">${esc(p.description)}</p></div>
    </article>`).join("");
  }
  function renderBlogs() {
    const blogs = store.getBlogs();
    if (!blogs.length) { blogGrid.innerHTML = '<div class="empty-state">Belum ada journal terbaru.</div>'; return; }
    blogGrid.innerHTML = blogs.slice(0,3).map(b => `<article class="journal-card"><div class="journal-image"><img loading="lazy" src="${esc(b.image)}" alt="${esc(b.title)}"></div><div class="journal-content"><p class="eyebrow">${esc(b.category)}</p><h3>${esc(b.title)}</h3><span class="journal-date">${esc(b.date || "ZF STYLE JOURNAL")}</span><p>${esc(b.excerpt)}</p></div></article>`).join("");
  }
  document.getElementById("categoryFilters").addEventListener("click", e => {
    const btn = e.target.closest("[data-category]"); if (!btn) return;
    activeCategory = btn.dataset.category;
    document.querySelectorAll(".filter-chip").forEach(el => el.classList.toggle("active", el === btn));
    renderProducts();
  });
  const toggle = document.getElementById("menuToggle"), nav = document.getElementById("mainNav");
  toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); }));
  document.getElementById("year").textContent = new Date().getFullYear();
  renderProducts(); renderBlogs();
  window.addEventListener("storage", e => { if ([ "zfstyle_products_v1", "zfstyle_blogs_v1" ].includes(e.key)) { renderProducts(); renderBlogs(); } });
});