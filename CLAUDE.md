# Pegangan untuk Claude Code — Kinatarts

## Pemilik
Kinata, artist (Live2D, maskot, ilustrasi), bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari, tanya dulu kalau ada pilihan, beri 2–3 opsi dengan saran. Kerjakan satu tahap sekali jalan, tunjukkan pratinjau, tunggu persetujuan, baru lanjut.

## Brand
- Positioning: Live2D models and mascots full of colour and small details, made in a cheerful little skyroom.
- Tema "A Little Skyroom": langit ceria × editorial × meja kerja. Elemen khas: awan bergerak, garis navy 3px sudut membulat, Skyroom Radio.
- Bahasa publik: Inggris, tanpa huruf Jepang. Harga USD. VGen tidak disebut di web.
- Warna: langit #9ED8F5, kertas #FFFDF7, navy #1E2A4A, coral #E8604F (tombol utama), butter #FFD45C, blush #FFE9E4, krem #FFF3C7.
- Huruf: Dela Gothic One (judul), Zen Maru Gothic (isi), dari Google Fonts.
- Tindakan utama: Start an order (`/start-an-order`).

## Teknologi dan susunan
- HTML, CSS, JavaScript biasa, tanpa alat build. Yang tayang hanya `site/`.
- Link antarhalaman tanpa `.html` (`/gallery`, beranda `/`). Aset memakai alamat relatif (`works/...`, `skyroom.css`).
- Menu dan footer: sumbernya `bagian-bersama/`, salin ke semua halaman dengan `rakit.ps1`. Jangan memuat menu lewat JavaScript.
- Status slot: `site/slots.js`, satu baris.
- Gambar: dikompres dengan PowerShell (System.Drawing) ke JPG maksimal 1600px, file `-small` 640–720px. Asli tetap di `bahan/` (di-ignore git).
- Pratinjau: `pratinjau.ps1` (server PowerShell, http://localhost:8080). Git terpasang di `C:\Program Files\Git\cmd\git.exe` (kalau `git` belum dikenali di terminal lama, pakai alamat lengkap itu). Laptop belum punya Python, Node, ffmpeg.
- Harga ada di `commission-prices.html`, form `start-an-order.html` (atribut `data-price`), dan ringkasan di beranda/Gallery. Ubah semuanya sekaligus.

## Aturan
- Setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md`, lalu commit.
- Sebelum sesi ditutup, atau saat pemilik bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah.
- Kalau git belum terpasang, lewati commit dan catat di `README.md`. Jangan berhenti karena itu.
- Tidak boleh ada password, token, atau kunci API di file mana pun. Kunci rahasia hanya di pengaturan hosting atau `.env` (masuk `.gitignore`).
- Jangan mengarang harga, klaim, testimoni, atau handle. Yang belum ada ditulis dalam kurung siku, misalnya `[@handle]`.
- Jangan push ke GitHub atau unggah ke hosting tanpa persetujuan pemilik.
- Semua gerak harus berhenti saat pengunjung memakai pengaturan kurangi gerak. Skyroom Radio tidak pernah diputar otomatis.
