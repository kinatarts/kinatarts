# Pegangan untuk Claude Code — Kinatarts

## Pemilik
Kinata, artist (Live2D, maskot, ilustrasi), bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari, tanya dulu kalau ada pilihan, beri 2–3 opsi dengan saran. Kerjakan satu tahap sekali jalan, tunjukkan pratinjau, tunggu persetujuan, baru lanjut.

## Brand
- Konsep: **SORAOTO TOWN** (ソラオトタウン), kota kecil ilustrasi bergaya Jepang dengan 10 room. Nama room kreatif, label layanan selalu terlihat di bawahnya. Rincian di `BLUEPRINT.md`.
- Tagline: "⁺ your cheerful artist friend | drawing with love & endless music"
- Gaya bahasa: hangat, seperti ngobrol dengan teman artist, emoji sedikit. Sesekali >"<, T_T, U_U, 💜.
- Bahasa publik: Inggris. Huruf Jepang hanya sebagai hiasan kecil, tidak untuk isi. Harga USD. VGen tidak disebut di web.
- Warna dasar: langit #AFCBFF (gradasi #1F68D0 → #D6EEFB), Cloud White #F7F8FF, navy #2D3561 untuk teks dan garis, tombol utama coral #FF8A73 dengan teks navy, matcha #9CC26A untuk cangkir rating. Warna per room ada di `BLUEPRINT.md` bagian 6 dan di atas `site/soraoto.css`. Ceria dan beragam, tidak didominasi ungu.
- Huruf: Dela Gothic One (judul), Zen Maru Gothic (isi), dari Google Fonts.
- Elemen khas: garis navy 3px, sudut membulat, kertas bergaris dengan selotip, karya miring seperti polaroid, halftone tipis di judul kota, ♪ dan ✦ kecil. Tanpa ikon bintang di mana pun (rating memakai cangkir matcha).
- Tindakan utama: Start an Order (`/yet-to-come-station`).

## Teknologi dan susunan
- HTML, CSS, JavaScript biasa, tanpa alat build. Yang tayang hanya `site/`.
- Link antarhalaman tanpa `.html` (`/euphoria-studio`, beranda `/`). Aset memakai alamat relatif (`works/...`, `soraoto.css`).
- Menu dan footer: sumbernya `bagian-bersama/`, salin ke semua halaman dengan `rakit.ps1`. Jangan memuat menu lewat JavaScript.
- Status slot: `site/slots.js`, satu baris, sekarang "Commissions OPEN" (jumlah slot belum ditentukan, jangan dikarang). Teks cadangan yang sama ada di `bagian-bersama/header.html`; ubah keduanya lalu `rakit.ps1`.
- Video rigging: `site/video/` (Kina, Calvin; Kizza tidak dipakai), disalin dari `bahan/video-web/`. Tag `<video data-autoplay muted loop playsinline controls preload="metadata">` tanpa atribut autoplay; `soraoto.js` memutarnya hanya kalau pengunjung tidak memakai kurangi gerak.
- Papan nama gedung di peta kota cukup satu kata pendek (EUPHORIA, MAGIC SHOP, MASCOT LAB, STATION, PARADISE + YCH, ABOUT ME, NOTICE, GALLERY, PRICE, REVIEWS), tanpa tulisan berjalan. Nama lengkap room ada di label bercahaya. Posisi label = `--x`/`--y` (titik tengah, koordinat gambar 1440x900) di tiap `.spot` di `index.html`; penyesuaian tablet (<=1000px) di `soraoto.css`. Label tidak boleh menutupi papan nama.
- Dashboard order (pilihan pemilik 2026-12-19): web sendiri di Cloudflare Pages. `functions/api/order.js` (POST publik, simpan ke D1 binding `DB`, Order ID `KNT-yyMMdd-XXXX` tanggal Jakarta, honeypot `website`, `action=paid` mengisi kolom payment) dan `functions/api/admin/orders.js` (GET daftar, PATCH status/note) dengan `lib/access.js` (cek JWT Cloudflare Access: `ACCESS_TEAM`, `ACCESS_AUD`, `ADMIN_EMAILS`; kosong = tolak). Tabel di `db/schema.sql`. Halaman `site/admin.html` + `admin.js` (noindex; online dijaga `functions/_middleware.js`: tanpa login Access yang sah dijawab 404, rutenya di `site/_routes.json`; di localhost atau `?demo` memakai data contoh). Status: New, Accepted, Paid, In progress, Done, Declined. `ORDER_ENDPOINT` diisi `'/api/order'` hanya setelah Pages + D1 + Access terpasang (README "Dashboard order"); sebelum itu tetap kosong. Pratinjau laptop tidak menjalankan `functions/`.
- Cadangan (tidak dipakai): `ORDER_ENDPOINT` = Web app URL Apps Script dari `apps-script/orders.gs` yang ditempel pemilik di Sheet "Kinatarts Orders" (https://docs.google.com/spreadsheets/d/1c37GKgdd9RNlPBZAksrePT84VAVvxLNQMobjvKbMRy4/edit, tab `Orders`, kolom tetap: Received at, Order ID, Status, Name, Email, X / Discord, Service, Ticket, Estimate (USD), Character, References, Payment, Note). Kosong = cara lama (Copy my brief + DM). Terisi = brief dikirim, Order ID `KNT-yyMMdd-XXXX`, form dikunci, tombol bayar menyala; gagal kirim = kembali ke cara lama. Locale Sheet in_ID/id_ID: rumus pakai titik koma.
- Smart Buttons: `PAYPAL_CLIENT_ID` di `site/soraoto.js` (kosong = tombol klasik). SDK dimuat hanya kalau terisi; `custom_id` = Order ID; setelah bayar web mengirim `action=paid` ke `ORDER_ENDPOINT` (kolom payment di dashboard, hanya catatan, cocokkan dengan PayPal). Uji tampilan boleh sementara dengan client-id `sb`, jangan di-commit.
- Hak pakai komersial Live2D: streaming boleh (termasuk monetisasi), merchandise +100% harga model (Notice Board, Euphoria Studio, `harga.js`, `Price list and TOS.md`). Logo: tetap wordmark teks.
- Pembayaran: tombol PayPal klasik (cmd=_xclick, `PAYPAL_EMAIL` di `site/soraoto.js`) dan Ko-fi di Yet To Come Station, aktif hanya kalau brief lengkap dan TOS dicentang. Brief disalin klien ("Copy my brief") lalu dikirim lewat DM, sampai ada layanan form. Smart Buttons PayPal menunggu Client ID. Refund: full refund kalau pesanan tidak bisa diterima, non-refundable setelah diterima dan dikerjakan (Notice Board + centang TOS di Yet To Come Station).
- Tautan sosial: X `https://x.com/kinatarts`, Ko-fi `https://ko-fi.com/kinatarts`, Discord DM `https://discord.com/users/1386375317530214510`. Discord adalah profil, bukan server; tulis "Discord (DM me)".
- Gambar: `kompres.ps1` (PowerShell System.Drawing) mengubah `bahan/ASSET` ke JPG maksimal 1600px + `-small` 680px di `site/works/<jenis>/`. Asli tetap di `bahan/` (di-ignore git). `bahan/ASSET` harus sama persis dengan `D:\KINATA\Website\ASSET`; ASSET asli tidak boleh diubah.
- Review: `data/reviews.json` → `ulasan.ps1` menulis kartu di `spring-day-memory-garden.html` di antara penanda `REVIEW:START/END`. Jumlah dan rata-rata dihitung skrip, tidak ditulis manual. Teks review tidak boleh diubah. Field `tags` tampil sebagai label kecil (`.rv-tags`). Di Tahap 4 sumbernya pindah ke Google Sheet "Kinatarts Reviews" di Drive pemilik (https://docs.google.com/spreadsheets/d/1Mh2kynSErEiKSCrAidqLcERPk40IpgWMltpOUij7z2Y/edit): tab `Reviews` (kolom ID, Date, Name, Service, Matcha cups (1-5), Review, Tags, Image link, Status, Note; Status = Approved/Pending/Hidden, hanya Approved yang tampil) dan tab `Cara pakai`. Locale Sheet id_ID, jadi rumus memakai titik koma (;). Web belum membaca Sheet ini.
- Skrip `.ps1` harus berisi huruf ASCII saja (PowerShell 5.1 salah membaca simbol seperti ♡ dan ·). Pakai kode HTML (`&#9825;`, `&middot;`) kalau perlu.
- Opening: `site/opening.js`, hanya di beranda, diingat lewat `localStorage` kunci `soraoto-opening-seen`. Music player dan estimator ada di `site/soraoto.js`; status musik diingat di kunci `soraoto-music`. Lagu diputar lewat Web Audio API (AudioBufferSourceNode, loop) dari `site/music/`, coba `.ogg` dulu lalu `.mp3`.
- Web tayang: https://kinatarts.pages.dev (Cloudflare Pages, proyek `kinatarts`). Setiap push ke `main` langsung tayang, jadi push = publikasi dan perlu persetujuan pemilik. Halaman baru jangan diawali huruf "a" tanpa mengecek `site/_routes.json`.
- Pratinjau: `pratinjau.ps1` (server PowerShell, http://localhost:8080), atau `.claude/launch.json` nama `pratinjau`. Git terpasang di `C:\Program Files\Git\cmd\git.exe`. Laptop belum punya Python, Node, ffmpeg.
- Harga ada di halaman room layanannya, `price-board.html`, kartu "Starting prices" di beranda, dan `site/harga.js` (estimator, juga berisi `time` dan `includes` untuk kartu tier). Ubah semuanya sekaligus. Sumber resmi: `bahan/DESKRIPSI & TOS/Price list and TOS.md`.

## Aturan
- Setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md`, lalu commit.
- Sebelum sesi ditutup, atau saat pemilik bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah.
- Kalau git belum terpasang, lewati commit dan catat di `README.md`. Jangan berhenti karena itu.
- Tidak boleh ada password, token, atau kunci API di file mana pun. Client ID PayPal dan site key Turnstile boleh (publik); secret key hanya di pengaturan hosting atau `.env` (masuk `.gitignore`).
- Jangan mengarang harga, klaim, testimoni, atau handle. Yang belum ada ditulis dalam kurung siku, misalnya `[@handle]`.
- Jangan push ke GitHub atau unggah ke hosting tanpa persetujuan pemilik. Repo GitHub: `https://github.com/kinatarts/kinatarts` (remote `origin`, cabang `main`). Login lewat Git Credential Manager; kalau perlu login ulang, jalankan `git push` di Terminal panel pemilik (`run_in_terminal`) supaya jendela login bisa muncul.
- Semua gerak harus berhenti saat pengunjung memakai pengaturan kurangi gerak. Lagu tema tidak pernah diputar otomatis.
- Nama room terinspirasi judul lagu BTS: jangan memakai lirik, logo, artwork, atau aset resmi.
