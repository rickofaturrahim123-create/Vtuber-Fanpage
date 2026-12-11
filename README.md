# VTuber Lounge

Portal informasi dan fanpage non-resmi seputar dunia VTuber. Project ini dibuat untuk tugas mata kuliah Pemrograman Web.

## A. Nama Project

**VTuber Lounge**

## B. Deskripsi

VTuber Lounge adalah website yang berfungsi sebagai portal informasi/fanpage mengenai dunia VTuber secara umum — bukan website resmi milik satu agensi atau talent tertentu. Website ini menyajikan informasi seperti agensi VTuber, daftar talent, jadwal streaming, galeri fanart, dan kumpulan video/clip, seluruhnya sebagai konten statis.

Website ini **bukan** website resmi dari Hololive, Nijisanji, VShojo, Phase Connect, atau agensi/talent manapun yang disebutkan. Semua nama yang digunakan hanya sebagai contoh informasi umum (fan content) untuk keperluan pembelajaran.

## C. Tujuan

Project ini dibuat sebagai latihan penerapan HTML, CSS, dan JavaScript dalam membangun website multi-halaman yang:
- terstruktur rapi,
- saling terhubung lewat navigasi,
- memiliki tampilan modern namun tetap sederhana,
- memiliki interaksi frontend dasar tanpa memerlukan backend atau database.

## D. Teknologi yang Digunakan

### HTML
Digunakan untuk membangun struktur dan konten setiap halaman:
- struktur halaman (`header`, `nav`, `main`/`section`, `footer`)
- navbar
- section dan artikel konten
- card (agensi, member, fanart, media)
- gallery
- tabel schedule
- footer

### CSS
Satu file (`css/style.css`) digunakan di semua halaman agar tampilan konsisten. CSS mengatur:
- warna (dark purple, hitam, gold, putih/abu muda)
- layout (grid, card, container)
- typography
- responsive design (media query)
- hover effect (card, tombol, link)
- styling modal/lightbox
- navbar (termasuk tampilan mobile)
- spacing antar elemen

### JavaScript
Satu file (`js/script.js`) digunakan di semua halaman untuk interaksi frontend:
- filter kategori (Agencies, Members, Schedule, Media)
- modal/lightbox gambar (Fanart)
- navigasi mobile (hamburger menu)
- menampilkan tahun otomatis di footer
- highlight menu navbar yang sedang aktif

JavaScript di sini **hanya bekerja di sisi frontend (browser)**. Tidak ada koneksi ke server, API eksternal, atau database apapun — semua data (daftar agensi, member, jadwal, fanart, media) ditulis langsung sebagai konten statis di HTML.

## Halaman-Halaman Website

### `index.html` — Home
Halaman utama berisi navbar, hero/banner sambutan, pengenalan singkat VTuber Lounge, highlight beberapa agensi pilihan, jadwal live terdekat, dan highlight video, ditutup dengan footer.

### `agencies.html` — VTuber Agencies
Menampilkan daftar agensi VTuber (contoh: Hololive, Nijisanji, VShojo, Phase Connect, serta dua agensi lokal fiktif) dalam bentuk card, dengan filter kategori Indonesia / Japan / International.

### `members.html` — VTuber Members
Menampilkan daftar talent VTuber contoh dalam bentuk card (nama, agensi, bahasa, deskripsi singkat, status), dengan filter berdasarkan bahasa.

### `schedule.html` — Streaming Schedule
Menampilkan tabel jadwal streaming mingguan (data statis), dengan filter berdasarkan hari.

### `fanart.html` — Fanart Gallery
Menampilkan galeri fanart dalam bentuk grid card. Setiap gambar dapat diklik untuk membuka modal/lightbox yang menampilkan gambar lebih besar beserta judul dan nama artist.

### `media.html` — VTuber Media
Menampilkan kumpulan video/clip/highlight dalam bentuk grid card dengan thumbnail, dengan filter berdasarkan kategori (Gaming, Karaoke, Funny Moments, Highlights).

## Struktur Folder & Kode

```
vtuber-lounge/
│
├── index.html
├── agencies.html
├── members.html
├── schedule.html
├── fanart.html
├── media.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── logo/        -> logo lounge & logo agensi
│   ├── members/     -> avatar/foto talent
│   ├── fanart/       -> gambar fanart
│   └── media/       -> thumbnail video/clip
│
└── README.md
```

**Hubungan antar file:** setiap halaman HTML memanggil `css/style.css` yang sama lewat tag `<link>`, sehingga tampilan seluruh website konsisten hanya dengan satu file CSS. Setiap halaman juga memanggil `js/script.js` yang sama lewat tag `<script>` di akhir `<body>`, sehingga fitur interaktif (filter, modal, navbar mobile, tahun otomatis) bekerja di semua halaman tanpa harus menulis ulang kode JavaScript.

> Catatan gambar: folder `images/` berisi nama-nama file placeholder (misalnya `images/members/vtuber-01.jpg`, `images/fanart/fanart-01.jpg`). Ganti file-file tersebut dengan gambar asli bila tersedia; nama file tidak perlu diubah karena sudah dirujuk oleh HTML.

## Penjelasan Desain

- **Dark background (hitam/dark purple):** dipilih untuk memberikan kesan modern dan sesuai dengan konsep virtual entertainment/VTuber yang sering identik dengan suasana malam dan panggung digital.
- **Gold/kuning sebagai aksen:** dipakai pada judul, tombol, border, dan highlight supaya ada kontras yang jelas terhadap background gelap, sekaligus memberi kesan "premium" tanpa membuat halaman jadi ramai.
- **Putih/abu muda untuk teks:** dipilih agar teks tetap nyaman dibaca di atas background gelap.
- **Card, gallery, navbar:** digunakan karena cocok untuk menampilkan banyak informasi (agensi, member, fanart, media) secara rapi dan mudah dipindai oleh pengunjung.
- **Responsive layout:** memastikan website tetap nyaman dibuka dari desktop maupun smartphone, karena pengunjung sebuah fanpage biasanya mengakses dari berbagai perangkat.

## Cara Menjalankan

1. Download/extract folder project `vtuber-lounge`.
2. Buka folder project tersebut.
3. Buka file `index.html` langsung menggunakan browser (double click, atau klik kanan → Open with → browser pilihan).
4. Jelajahi halaman lain melalui menu navbar di bagian atas.

Website ini **tidak membutuhkan**:
- MySQL
- XAMPP
- database apapun
- Node.js
- backend/server

Jika menggunakan ekstensi **Live Server** di VS Code, ini hanya opsi tambahan agar reload lebih cepat saat development, dan bukan sebuah kewajiban — website tetap bisa dijalankan hanya dengan membuka `index.html` langsung di browser.

## Kemungkinan Pertanyaan Presentasi

**1. Kenapa menggunakan HTML?**
HTML digunakan untuk membangun struktur dan konten website: judul, paragraf, navbar, card, tabel jadwal, gallery, dan footer.

**2. Apa fungsi CSS?**
CSS digunakan untuk mengatur tampilan dan layout website, seperti warna, posisi elemen (grid/card), typography, efek hover, tampilan modal, dan tampilan responsive di berbagai ukuran layar.

**3. Apa fungsi JavaScript?**
JavaScript digunakan untuk memberikan interaksi pada sisi frontend, seperti filter kategori, modal/lightbox gambar, menu navigasi mobile, dan menampilkan tahun secara otomatis di footer.

**4. Apakah website menggunakan database?**
Tidak. Seluruh konten (agensi, member, jadwal, fanart, media) ditulis langsung sebagai data statis di dalam HTML/JavaScript, sehingga tidak membutuhkan database.

**5. Kenapa tidak menggunakan database?**
Karena website ini hanya berfungsi sebagai portal informasi. Tidak ada sistem login, transaksi, upload data oleh pengguna, maupun penyimpanan data pengguna yang membutuhkan database.

**6. Bagaimana halaman saling terhubung?**
Semua halaman terhubung menggunakan hyperlink `<a href="...">` pada navbar yang sama di setiap halaman, serta beberapa tombol/link tambahan di dalam konten (misalnya tombol "Explore VTubers" di halaman Home).

**7. Apa fungsi responsive design?**
Agar website tetap nyaman dilihat dan digunakan di berbagai ukuran layar, mulai dari desktop, laptop, tablet, hingga smartphone. Pada layar kecil, navbar berubah menjadi menu hamburger dan card disusun ulang menjadi satu kolom.

**8. Mengapa menggunakan JavaScript jika tidak menggunakan database?**
Karena JavaScript tidak hanya digunakan untuk berhubungan dengan database. Di website ini, JavaScript dipakai untuk interaksi frontend murni, seperti menyaring (filter) konten yang ditampilkan, membuka modal gambar, membuka/menutup menu mobile, dan mengubah isi elemen halaman (misalnya tahun di footer) secara otomatis.

**9. Apakah website ini website resmi VTuber?**
Tidak. Website ini adalah project fan-made/non-official yang dibuat untuk pembelajaran pemrograman web. Nama agensi dan talent yang digunakan hanya sebagai contoh informasi umum.

**10. Apa kelebihan project ini?**
- Sederhana dan mudah dipahami, termasuk saat presentasi.
- Responsive di berbagai ukuran layar.
- Memiliki 6 halaman yang saling terhubung dengan navigasi yang konsisten.
- Dibangun dengan HTML, CSS, dan JavaScript murni (tanpa framework).
- Tidak membutuhkan database atau backend.
- Memiliki beberapa fitur frontend interaktif (filter dan modal gambar) yang benar-benar berguna bagi pengunjung.
