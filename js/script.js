/* =========================================================
   VTUBER LOUNGE - script.js
   File JavaScript utama, dipakai di semua halaman.
   Semua fitur di sini murni JavaScript vanilla (tanpa
   framework) dan hanya bekerja di sisi frontend (tidak ada
   database/server).

   Isi file ini:
   1. Navbar mobile (hamburger menu)
   2. Highlight menu navbar yang aktif
   3. Tahun otomatis di footer
   4. Filter kategori (dipakai di agencies, members, schedule, media)
   5. Modal/lightbox gambar (dipakai di fanart)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    highlightActiveNav();
    setFooterYear();
    initOshiForm();
    initFilterButtons();
    initFanartModal();
});

/* ---------- 1. NAVBAR MOBILE ---------- */
function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var links = document.querySelector(".nav-links");

    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
        links.classList.toggle("is-open");
    });
}

/* ---------- 2. HIGHLIGHT MENU AKTIF ---------- */
function highlightActiveNav() {
    // ambil nama file halaman saat ini, contoh: "index.html"
    var path = window.location.pathname.split("/").pop();
    if (path === "") path = "index.html";

    var links = document.querySelectorAll(".nav-links a");
    links.forEach(function (link) {
        var href = link.getAttribute("href");
        if (href === path) {
            link.classList.add("active");
        }
    });
}

/* ---------- 3. TAHUN OTOMATIS DI FOOTER ---------- */
function setFooterYear() {
    var yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ---------- 4. FILTER KATEGORI ----------
   Setiap halaman yang punya filter harus:
   - punya tombol dengan class "filter-btn" dan atribut data-filter="xxx"
   - punya item konten dengan atribut data-category="xxx"
   Tombol dengan data-filter="all" akan menampilkan semua item.
*/
function initFilterButtons() {
    var filterBar = document.querySelector(".filter-bar");
    if (!filterBar) return;

    var buttons = filterBar.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll("[data-category]");

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            // update tampilan tombol aktif
            buttons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");

            var selected = btn.getAttribute("data-filter");

            items.forEach(function (item) {
                var category = item.getAttribute("data-category");
                if (selected === "all" || category === selected) {
                    item.classList.remove("is-hidden");
                } else {
                    item.classList.add("is-hidden");
                }
            });
        });
    });
}

/* ---------- 5. MODAL / LIGHTBOX FANART ----------
   Setiap gambar fanart yang bisa diklik punya class "gallery-item"
   dengan data-title, data-artist, data-character.
   Modal menggunakan elemen dengan id "fanartModal".
*/
function initFanartModal() {
    var modal = document.getElementById("fanartModal");
    if (!modal) return;

    var modalImg = modal.querySelector(".modal-img");
    var modalTitle = modal.querySelector(".modal-title");
    var modalArtist = modal.querySelector(".modal-artist");
    var closeBtn = modal.querySelector(".modal-close");

    var galleryItems = document.querySelectorAll(".gallery-item");

    galleryItems.forEach(function (item) {
        item.addEventListener("click", function () {
            var img = item.querySelector("img");

            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalTitle.textContent = item.getAttribute("data-title") || "";
            modalArtist.textContent = item.getAttribute("data-artist") || "";

            modal.classList.remove("is-hidden");
        });
    });

    function closeModal() {
        modal.classList.add("is-hidden");
    }

    closeBtn.addEventListener("click", closeModal);

    // tutup modal kalau klik di area gelap luar kotak
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // tutup modal dengan tombol Escape
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

/* ---------- 6. FORM PILIH OSHI (halaman Members) ----------
   Form ini hanya menampilkan kembali isian pengunjung di halaman.
   Tidak ada data yang dikirim ke server atau disimpan (tanpa database).
*/
function initOshiForm() {
    var form = document.getElementById("oshiForm");
    if (!form) return;   // halaman lain tidak punya form ini
 
    var errorBox = document.getElementById("formError");
    var resultBox = document.getElementById("oshiResult");
 
    // saat tombol Kirim ditekan
    form.addEventListener("submit", function (e) {
        e.preventDefault();   // cegah halaman reload
 
        // ambil isian pengunjung
        var name = document.getElementById("visitorName").value.trim();
        var oshi = form.querySelector('input[name="oshi"]:checked');
        var reason = document.getElementById("reason").value;
        var wantInfo = document.getElementById("wantInfo").checked;
        var message = document.getElementById("message").value.trim();
 
        // validasi sederhana: nama, oshi, dan alasan wajib diisi
        if (name === "" || oshi === null || reason === "") {
            errorBox.textContent = "Mohon isi nama, pilih oshi, dan pilih alasan dulu ya.";
            errorBox.classList.remove("is-hidden");
            resultBox.classList.add("is-hidden");
            return;
        }
 
        errorBox.classList.add("is-hidden");
 
        // tampilkan hasil (pakai textContent supaya aman dari kode HTML yang diketik pengunjung)
        document.getElementById("resultName").textContent = name;
        document.getElementById("resultOshi").textContent = oshi.value;
        document.getElementById("resultReason").textContent = reason;
 
        document.getElementById("resultInfo").textContent = wantInfo
            ? "Kamu ingin mendapat info jadwal live oshi (hanya contoh, tidak ada notifikasi yang dikirim)."
            : "Kamu tidak memilih info jadwal live.";
 
        // baris pesan hanya tampil kalau pengunjung mengisinya
        var messageLine = document.getElementById("resultMessageLine");
        if (message === "") {
            messageLine.classList.add("is-hidden");
        } else {
            document.getElementById("resultMessage").textContent = message;
            messageLine.classList.remove("is-hidden");
        }
 
        resultBox.classList.remove("is-hidden");
    });
 
    // saat tombol Reset ditekan: sembunyikan hasil dan pesan error
    form.addEventListener("reset", function () {
        errorBox.classList.add("is-hidden");
        resultBox.classList.add("is-hidden");
    });
}

