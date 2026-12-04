# Kinatarts — A Little Skyroom

Website portofolio dan jalur order untuk Kinata (Kinatarts): Live2D model, mascot design, anime illustration, dan GTA 6 YCH. Teks publik berbahasa Inggris, harga dalam USD.

- Alamat web: belum tayang (hosting dan domain belum ditentukan)
- Hosting: belum ditentukan (pilihan di Tahap 7: Cloudflare Pages, Rumahweb dengan SSH, atau VPS Hostinger)
- Domain: belum ada
- Email domain: belum ada
- Git: terpasang (2.56.1) sejak 2026-12-04. Repo lokal di folder ini, cabang `main`, belum terhubung ke GitHub. Nama penyimpan "Kinata" dengan email sementara `kinatarts@localhost` (hanya di repo ini, ganti sebelum dihubungkan ke GitHub).

## Isi folder
| Folder / file | Isi |
|---|---|
| `site/` | Semua file yang nanti tayang. Hanya folder ini yang diunggah ke hosting |
| `site/works/` | Gambar karya ukuran web (maksimal 1600px). File `-small` dipakai untuk kartu dan galeri |
| `site/slots.js` | Satu baris status slot komisi |
| `site/skyroom.css`, `site/skyroom.js` | Tampilan dan gerak (awan, Skyroom Radio, galeri, form) |
| `bagian-bersama/` | Menu (`header.html`) dan footer (`footer.html`), sumber untuk semua halaman |
| `rakit.ps1` | Menyalin menu dan footer ke semua halaman |
| `pratinjau.ps1` | Menjalankan pratinjau di laptop |
| `bahan/` | Salinan bahan asli (karya resolusi penuh, video, dokumen harga, review). Tidak tayang |
| `desain-kasar/` | Desain kasar Versi 2 yang disetujui. Tidak tayang |

## Cara melihat pratinjau
1. Buka PowerShell di folder ini, lalu jalankan:
   `powershell -ExecutionPolicy Bypass -File pratinjau.ps1`
2. Buka http://localhost:8080 di browser. Menu seperti `/gallery` bekerja di sini persis seperti nanti setelah tayang.
3. Tekan Ctrl+C di PowerShell untuk berhenti.

Membuka `site/index.html` dengan klik dua kali juga bisa untuk melihat tampilan, tapi pindah halaman lewat menu hanya bekerja lewat pratinjau atau setelah tayang.

## Cara mengganti status slot komisi
Buka `site/slots.js` dan ubah teks di antara tanda kutip, misalnya:
`var commissionStatus = "Commissions: OPEN · 3 slots left";`
Teks ini muncul di beranda dan halaman Start an order. Bisa juga minta ke Claude Code: "ubah status slot jadi OPEN, 3 slot".

## Cara mengganti karya, teks, dan harga
Minta ke Claude Code dengan bahasa biasa, misalnya:
- "Tambahkan model Live2D baru bernama X dari file `bahan/...` ke Gallery."
- "Ubah harga Mascot Front jadi $60 di halaman Prices dan form order."
- "Ganti [@handle] dengan handle X saya: @..."

Harga muncul di tiga tempat: `commission-prices.html`, form di `start-an-order.html` (termasuk angka perkiraan), dan ringkasan di beranda/Gallery. Claude Code harus mengubah semuanya sekaligus.

Kalau menu atau footer diubah, ubah di `bagian-bersama/` lalu jalankan `powershell -ExecutionPolicy Bypass -File rakit.ps1`.

## Yang masih "belum ada"
- Handle X, link Discord, link Ko-fi, link PayPal (tertulis dalam kurung siku di web)
- Layanan form untuk brief order (Tally atau Formspree)
- File musik untuk Skyroom Radio (sementara nada contoh dari browser)
- Video preview rigging versi web (perlu dikompres)
- Logo dan foto profil (sementara teks "Kinatarts")
- Harga YCH Boba Book
