# ZF STYLE — Fashion & Accessories

Website e-commerce demonstrasi B2C untuk ZF STYLE, UMKM fashion dan accessories. Dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript (ES6+), tanpa framework, npm, atau proses build.

## Fitur

### Halaman publik (`index.html`)
- Hero, tentang brand, koleksi produk, benefit, contoh testimoni, journal, dan footer.
- Filter produk berdasarkan kategori: Pakaian, Tas, dan Accessories.
- Responsive untuk desktop, tablet, dan mobile.
- Konten produk dan journal dibaca dari browser `localStorage`.
- Gambar demo menggunakan URL Unsplash; koneksi internet diperlukan untuk memuat font dan gambar eksternal.

### Admin (`admin.html`)
- Login demonstrasi: `admin` / `zfstyle123`.
- CRUD produk: tambah, lihat, ubah, dan hapus.
- CRUD journal/microblog: tambah, lihat, ubah, dan hapus.
- Data awal tersedia otomatis dan dapat diubah dari dashboard.
- Data tersimpan pada `localStorage` browser yang sedang digunakan.

> **Penting — batasan keamanan:** login admin hanya simulasi sisi browser. Username dan password dapat diperiksa dari kode sumber dan bukan autentikasi yang aman. `localStorage` bukan database dan data tidak tersinkron antarperangkat/browser. Jangan memasukkan data rahasia atau memakai konfigurasi ini untuk operasional toko sungguhan. Untuk produksi, gunakan backend/API, database, autentikasi server, validasi server, dan penyimpanan gambar yang sesuai.

## Struktur proyek

```text
zf-style-ecommerce/
├── index.html
├── admin.html
├── css/
│   └── style.css
├── js/
│   ├── store.js
│   ├── main.js
│   ├── motion.js
│   └── admin.js
├── vercel.json
├── netlify.toml
├── .nojekyll
└── README.md
```

## Menjalankan secara lokal

1. Ekstrak ZIP.
2. Buka `index.html` langsung di browser, atau jalankan static server dari folder proyek, misalnya:
   - Python: `python -m http.server 8000`
   - Buka `http://localhost:8000`.
3. Dashboard admin dapat dibuka melalui `admin.html` atau tautan Admin di footer.
4. Login dengan akun demo yang tercantum di halaman login.

Tidak perlu `npm install` atau build command.

## Pengelolaan data demo

- Produk dan journal disimpan pada `localStorage` dengan key `zfstyle_products_v1` dan `zfstyle_blogs_v1`.
- Menghapus data situs/browser akan menghapus data demo.
- Data dari admin akan tampil pada halaman publik jika dibuka di browser dan origin yang sama.
- Jika file dibuka langsung (`file://`), perilaku penyimpanan dapat berbeda antarbrowser. Static server lokal direkomendasikan untuk uji CRUD.

## Motion dan kompatibilitas

Three.js dimuat dari satu tag CDN pada `index.html` untuk ornamen 3D ringan. Jika CDN, WebGL, atau Three.js tidak tersedia, layout tetap berjalan dengan ornamen CSS. Preferensi `prefers-reduced-motion` dihormati. WebGPU tidak diwajibkan; efek dekoratif menggunakan fallback WebGL dan tidak memengaruhi fungsi toko.

## Deployment

### Vercel
1. Ekstrak ZIP dan unggah seluruh isi folder proyek ke repository GitHub, atau impor repository tersebut di Vercel.
2. Pilih framework preset **Other**.
3. Biarkan Build Command kosong / tanpa build.
4. Atur Output Directory ke `.` (root proyek) bila diminta.
5. Deploy. `vercel.json` mengaktifkan clean URLs.

### Netlify
1. Buka Netlify dan pilih **Add new site → Deploy manually**.
2. Drag & drop folder hasil ekstrak (isi proyek harus berada di root yang dipublish).
3. Alternatif: hubungkan repository GitHub.
4. Build command kosong; publish directory `.`. Konfigurasi ini juga tersedia di `netlify.toml`.

### GitHub Pages
1. Buat repository baru di GitHub.
2. Upload seluruh isi ZIP ke root repository, termasuk `.nojekyll`.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
6. Tunggu proses deployment dan buka URL GitHub Pages yang ditampilkan.
7. Asset menggunakan relative paths (`css/...`, `js/...`) agar dapat berjalan pada project site seperti `username.github.io/nama-repo/`.

## Catatan sebelum produksi

- Ganti alamat email contoh `hello@zfstyle.example` dan tautan Instagram dengan kontak resmi.
- Ganti foto, deskripsi, harga, stok, dan konten contoh dengan data produk asli.
- Testimoni saat ini adalah contoh demonstrasi, bukan ulasan terverifikasi.
- Tambahkan alur checkout, pembayaran, pengiriman, kebijakan privasi, dan backend sebelum menerima pesanan sungguhan.
