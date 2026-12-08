# Kinatarts — Soraoto Town

Website portofolio dan jalur order untuk Kinata (Kinatarts), dibuat seperti kota kecil ilustrasi bernama **Soraoto Town** dengan 10 tempat. Layanan: Live2D model, rigging, mascot design, anime illustration (anime, couple, simple, Skeb), dan YCH (GTA 6, Boba Book). Teks publik berbahasa Inggris, harga dalam USD.

- Alamat web: belum tayang (hosting dan domain belum ditentukan)
- Hosting: belum ditentukan (pilihan di Tahap 7: Cloudflare Pages, Rumahweb dengan SSH, atau VPS Hostinger)
- Domain: belum ada
- Email domain: belum ada
- Git: terpasang (2.56.1) sejak 2026-12-04. Repo lokal di folder ini, cabang `main`, belum terhubung ke GitHub. Nama penyimpan "Kinata" dengan email sementara `kinatarts@localhost` (hanya di repo ini, ganti sebelum dihubungkan ke GitHub).

## Peta halaman
| Tempat | Layanan | Alamat | File |
|---|---|---|---|
| Soraoto Town | Beranda, peta kota | `/` | `site/index.html` |
| Euphoria Studio | Live2D Model | `/euphoria-studio` | `site/euphoria-studio.html` |
| Magic Shop Workshop | Rigging Model | `/magic-shop-workshop` | `site/magic-shop-workshop.html` |
| Serendipity Gallery | Anime Illustration (4 tab) | `/serendipity-gallery` | `site/serendipity-gallery.html` |
| Anpanman Mascot Lab | Mascot Design | `/mascot-lab` | `site/mascot-lab.html` |
| Paradise Corner | Other Services, YCH (2 tab) | `/paradise-corner` | `site/paradise-corner.html` |
| Price Board | Commission Price List | `/price-board` | `site/price-board.html` |
| Notice Board | Terms of Service + FAQ | `/notice-board` | `site/notice-board.html` |
| Mikrokosmos Room | About Kinata | `/mikrokosmos-room` | `site/mikrokosmos-room.html` |
| Spring Day Memory Garden | Client Reviews | `/spring-day-memory-garden` | `site/spring-day-memory-garden.html` |
| Yet To Come Station | Order Desk · Start an Order | `/yet-to-come-station` | `site/yet-to-come-station.html` |

Alamat lama dari Tahap 1 (`/gallery`, `/commission-prices`, `/commission-terms`, `/faq`, `/the-skyroom`, `/start-an-order`) masih ada sebagai halaman kecil yang langsung membawa pengunjung ke room barunya. Cara ini jalan di hosting mana pun.

## Isi folder
| Folder / file | Isi |
|---|---|
| `site/` | Semua file yang nanti tayang. Hanya folder ini yang diunggah ke hosting |
| `site/works/` | Gambar karya ukuran web (maksimal 1600px), satu subfolder per jenis: `live2d`, `mascot`, `anime`, `couple`, `simple`, `skeb`, `gta6`, `boba`. File `-small` (680px) dipakai di halaman |
| `site/soraoto.css`, `site/soraoto.js` | Tampilan dan gerak (awan, kelopak, zoom peta, tab, tombol review) |
| `site/slots.js` | Satu baris status slot komisi |
| `site/harga.js` | Data harga untuk estimator di Yet To Come Station |
| `site/opening.js` | Opening beranda (sekali per pengunjung) |
| `site/music/` | Lagu tema `soraoto-mikrokosmos.ogg` (cadangan `.mp3`), placeholder buatan AI |
| `bagian-bersama/` | Menu atas (`header.html`, termasuk menu "Town map") dan footer (`footer.html`), sumber untuk semua halaman |
| `data/reviews.json` | 42 review klien (teks asli, jangan diubah). Sumber kartu review |
| `rakit.ps1` | Menyalin menu dan footer ke semua halaman |
| `ulasan.ps1` | Menyusun kartu review, jumlah, dan rata-rata cangkir matcha dari `data/reviews.json` |
| `kompres.ps1` | Mengecilkan karya dari `bahan/ASSET` ke `site/works` |
| `pratinjau.ps1` | Menjalankan pratinjau di laptop |
| `bahan/` | Salinan bahan asli (sama persis dengan folder ASSET, plus musik, harga, brief, review). Tidak tayang, tidak masuk git |
| `desain-kasar-soraoto/` | Desain kasar Versi 4 (Soraoto Town) yang disetujui. Tidak tayang |
| `desain-kasar/` | Desain kasar lama Versi 2 (Skyroom). Arsip saja |

## Cara melihat pratinjau
1. Buka PowerShell di folder ini, lalu jalankan:
   `powershell -ExecutionPolicy Bypass -File pratinjau.ps1`
2. Buka http://localhost:8080 di browser. Alamat seperti `/euphoria-studio` bekerja di sini persis seperti nanti setelah tayang.
3. Tekan Ctrl+C di PowerShell untuk berhenti.

Membuka `site/index.html` dengan klik dua kali juga bisa untuk melihat tampilan, tapi pindah halaman hanya bekerja lewat pratinjau atau setelah tayang.

## Cara mengganti status slot komisi
Buka `site/slots.js` dan ubah teks di antara tanda kutip, misalnya:
`var commissionStatus = "Commissions OPEN · 3 slots left";`
Teks ini muncul di bagian atas semua halaman. Bisa juga minta ke Claude Code: "ubah status slot jadi OPEN, 3 slot".

## Cara mengganti karya, teks, dan harga
Minta ke Claude Code dengan bahasa biasa, misalnya:
- "Aku menambah model Live2D baru di ASSET\Live2d Model. Pasang di Euphoria Studio."
- "Ubah harga Mascot Front jadi $60."
- "Ganti [@handle] dengan handle X saya: @..."

Karya baru: taruh di subfolder ASSET yang sesuai, salin ke `bahan/ASSET`, lalu jalankan `powershell -ExecutionPolicy Bypass -File kompres.ps1`. Setelah itu gambar dipasang di halaman room (dengan teks alternatif).

Harga muncul di beberapa tempat: halaman room layanannya, `price-board.html`, kartu "Starting prices" di beranda, dan data estimator `site/harga.js`. Claude Code harus mengubah semuanya sekaligus. Sumber resmi harga: `bahan/DESKRIPSI & TOS/Price list and TOS.md`.

Kalau menu atau footer diubah, ubah di `bagian-bersama/` lalu jalankan `powershell -ExecutionPolicy Bypass -File rakit.ps1`.

Kalau review di `data/reviews.json` berubah, jalankan `powershell -ExecutionPolicy Bypass -File ulasan.ps1`. Review id 20 sengaja belum tampil (menyebut platform lama); daftar review yang ditahan ada di baris `$pending` di skrip itu.

## Yang masih "belum ada"
- Handle X, link Discord, link Ko-fi, link PayPal (tertulis dalam kurung siku di web)
- Fitur Tahap 4 yang belum: tombol bayar PayPal/Ko-fi, form review + Google Sheet, video rigging
- Layanan form untuk brief order (sementara form menampilkan pesan agar klien menghubungi lewat X atau Discord)
- Video preview rigging versi web (perlu alat kompres video)
- Hak pakai komersial untuk Live2D model (tertulis `[commercial use terms to be confirmed]`)
- Logo (sementara wordmark teks "Kinatarts")

## Fitur yang sudah jalan (Tahap 4, putaran 1)
- **Opening:** muncul sekali per pengunjung di beranda, selalu ada tombol "Skip intro". Untuk melihatnya lagi di laptopmu: buka beranda, tekan F12 → Console, ketik `localStorage.removeItem('soraoto-opening-seen')`, lalu muat ulang halaman.
- **Music player:** tombol "♫ Play Music" di menu atas semua halaman. Tidak pernah menyala sendiri pada kunjungan pertama. Setelah pengunjung menyalakannya, status (nyala, volume, bisu, posisi lagu) diingat saat pindah halaman. Kalau browser menahan suara, player menampilkan "Tap ▶ to keep listening". Lagu diganti dengan menaruh file baru bernama sama di `site/music/`, lalu hapus tulisan "Music: placeholder theme" di `bagian-bersama/header.html` dan jalankan `rakit.ps1`.
- **Estimator harga:** di Yet To Come Station. Pilih layanan → ukuran → add-on (− dan +), total langsung muncul di tiket. Add-on "from" ditandai "starting estimate". Ringkasan tiket ikut terkirim bersama form brief (kolom `ticket` dan `estimate_usd`). Harga diambil dari `site/harga.js`.
