document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id), store = window.ZFStore, esc = store.escapeHTML;
  const loginPanel = $("loginPanel"), dashboard = $("dashboard"), dialog = $("editDialog");
  let currentType = "product", editingId = null;
  function toast(message) { const el=$("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); }
  function showDashboard() { loginPanel.classList.add("hidden"); dashboard.classList.remove("hidden"); renderAll(); }
  $("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const user=$("username").value.trim(), pass=$("password").value;
    if (user === "admin" && pass === "zfstyle123") { sessionStorage.setItem("zfstyle_demo_login","yes"); $("loginError").textContent=""; showDashboard(); }
    else $("loginError").textContent="Username atau password belum sesuai.";
  });
  $("logoutBtn").addEventListener("click", () => { sessionStorage.removeItem("zfstyle_demo_login"); dashboard.classList.add("hidden"); loginPanel.classList.remove("hidden"); $("password").value=""; });
  if (sessionStorage.getItem("zfstyle_demo_login")==="yes") showDashboard();
  function renderAll(){renderProducts();renderBlogs();$("statProducts").textContent=store.getProducts().length;$("statBlogs").textContent=store.getBlogs().length;}
  function renderProducts(){
    const list=store.getProducts();
    $("adminProductList").innerHTML=list.length?list.map(p=>`<article class="admin-row"><img src="${esc(p.image)}" alt=""><div><h3>${esc(p.name)}</h3><p>${esc(p.category)} · ${store.formatPrice(p.price)} · Stok ${Number(p.stock)||0}</p></div><div class="row-actions"><button class="small-action" data-edit="${esc(p.id)}" data-type="product">Edit</button><button class="small-action delete" data-delete="${esc(p.id)}" data-type="product">Hapus</button></div></article>`).join(""):'<div class="empty-state">Belum ada produk. Tambahkan produk pertama.</div>';
  }
  function renderBlogs(){
    const list=store.getBlogs();
    $("adminBlogList").innerHTML=list.length?list.map(b=>`<article class="admin-row"><img src="${esc(b.image)}" alt=""><div><h3>${esc(b.title)}</h3><p>${esc(b.category)} · ${esc(b.date||"")}</p></div><div class="row-actions"><button class="small-action" data-edit="${esc(b.id)}" data-type="blog">Edit</button><button class="small-action delete" data-delete="${esc(b.id)}" data-type="blog">Hapus</button></div></article>`).join(""):'<div class="empty-state">Belum ada artikel. Tambahkan journal pertama.</div>';
  }
  document.querySelectorAll(".admin-tab").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".admin-tab").forEach(x=>x.classList.toggle("active",x===btn));
    $("productsPanel").classList.toggle("hidden",btn.dataset.tab!=="products");$("blogsPanel").classList.toggle("hidden",btn.dataset.tab!=="blogs");
  }));
  function openEditor(type,id=null){
    currentType=type;editingId=id;const isProduct=type==="product";const item=id?(isProduct?store.getProducts():store.getBlogs()).find(x=>x.id===id):null;
    $("dialogEyebrow").textContent=id?"EDIT CONTENT":"NEW CONTENT";$("dialogTitle").textContent=(id?"Edit ":"Tambah ")+(isProduct?"produk":"artikel");
    $("productFields").classList.toggle("hidden",!isProduct);$("blogFields").classList.toggle("hidden",isProduct);$("formError").textContent="";
    if(isProduct){$("itemName").value=item?.name||"";$("itemCategory").value=item?.category||"Pakaian";$("itemPrice").value=item?.price??"";$("itemImage").value=item?.image||"";$("itemDescription").value=item?.description||"";$("itemTag").value=item?.tag||"";$("itemStock").value=item?.stock??10;}
    else{$("blogTitle").value=item?.title||"";$("blogCategory").value=item?.category||"STYLE NOTES";$("blogImage").value=item?.image||"";$("blogExcerpt").value=item?.excerpt||"";}
    dialog.showModal();
  }
  $("addProductBtn").addEventListener("click",()=>openEditor("product"));$("addBlogBtn").addEventListener("click",()=>openEditor("blog"));
  $("closeDialog").addEventListener("click",()=>dialog.close());$("cancelDialog").addEventListener("click",()=>dialog.close());
  $("editForm").addEventListener("submit",e=>{
    e.preventDefault();let list, item;
    if(currentType==="product"){
      list=store.getProducts();item={id:editingId||"p"+Date.now(),name:$("itemName").value.trim(),category:$("itemCategory").value,price:Number($("itemPrice").value),image:$("itemImage").value.trim(),description:$("itemDescription").value.trim(),tag:$("itemTag").value.trim()||"ZF STYLE",stock:Number($("itemStock").value)||0};
      if(!item.image.startsWith("https://")&&!item.image.startsWith("http://")){$("formError").textContent="URL gambar harus diawali http:// atau https://.";return;}
      list=editingId?list.map(x=>x.id===editingId?item:x):[item,...list];
      if(!store.saveProducts(list)){$("formError").textContent="Penyimpanan browser penuh atau tidak tersedia.";return;}
    }else{
      list=store.getBlogs();item={id:editingId||"b"+Date.now(),title:$("blogTitle").value.trim(),category:$("blogCategory").value.trim(),image:$("blogImage").value.trim(),excerpt:$("blogExcerpt").value.trim(),date:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"long",year:"numeric"})};
      if(!item.image.startsWith("https://")&&!item.image.startsWith("http://")){$("formError").textContent="URL gambar harus diawali http:// atau https://.";return;}
      list=editingId?list.map(x=>x.id===editingId?item:x):[item,...list];
      if(!store.saveBlogs(list)){$("formError").textContent="Penyimpanan browser penuh atau tidak tersedia.";return;}
    }
    dialog.close();renderAll();toast("Perubahan berhasil disimpan di browser.");
  });
  document.body.addEventListener("click",e=>{
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
    if(edit)openEditor(edit.dataset.type,edit.dataset.edit);
    if(del){const type=del.dataset.type,id=del.dataset.delete;if(!confirm("Hapus item ini? Tindakan ini tidak dapat dibatalkan."))return;
      if(type==="product")store.saveProducts(store.getProducts().filter(x=>x.id!==id));else store.saveBlogs(store.getBlogs().filter(x=>x.id!==id));renderAll();toast("Item berhasil dihapus.");
    }
  });
});