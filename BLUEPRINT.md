# Blueprint Website Kinatarts — SORAOTO TOWN

Disusun: 4 Desember 2026 · Diperbarui: 16 Desember 2026 (konsep Soraoto Town, pembayaran, refund, video, review)
Pemilik: Kinata (Kinatarts)

## 0. Petunjuk untuk Claude Code
Pemilik web ini artist, bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan.

Konsep web sudah berubah dari "A Little Skyroom" (Versi 2, yang dibangun di Tahap 1) menjadi **SORAOTO TOWN**: kota kecil ilustrasi bergaya Jepang dengan 10 tempat yang bisa dikunjungi. Saat diminta melanjutkan dengan blueprint ini, kerjakan berurutan dan tunjukkan rencana dulu:
1. Baca seluruh file ini, lalu baca acuan desain:
   - `desain-kasar-soraoto/Versi4.dc.html`: desain kasar yang disetujui. Ini file desain dari kanvas Claude (format Design Component), bukan halaman siap pakai. Pakai sebagai acuan: gambar kota (SVG), warna, huruf, teks, animasi (CSS keyframes), logika estimator harga, review, dan music player ada di dalamnya. Gambar di file itu memakai alamat `/_blob/...` yang tidak bisa dibuka di laptop; pakai karya asli dari `bahan/`.
   - `D:\KINATA\Website\DESKRIPSI & TOS\Soraoto Town brief.md`: brief lengkap dari pemilik.
   - `D:\KINATA\Website\DESKRIPSI & TOS\Price list and TOS.md`: harga, add-on, dan TOS terbaru. Menggantikan `DESKRIPSI KINATARTS.docx`.
   - `D:\KINATA\Website\REVIEW CLIENT\reviews.json`: 42 review klien yang sudah diketik ulang dari screenshot. Jangan ubah teksnya.
   - `D:\KINATA\Website\MUSIC\`: lagu tema "Soraoto Mikrokosmos — Town Theme" (loop 60 detik; pakai `.ogg`, cadangan `.mp3`).
2. Salin ulang `D:\KINATA\Website\ASSET\` ke `bahan/` supaya sama persis (nama file dan subfolder sudah diubah pemilik), hapus file lama di `bahan/` yang sudah tidak ada di ASSET. File asli di ASSET tidak boleh diubah.
3. Tunjukkan rencana perubahan `site/` per halaman dalam tabel (halaman lama yang diganti, dihapus, atau dialihkan), lalu tunggu persetujuan pemilik sebelum mengubah kode.
4. Setelah disetujui, bangun ulang `site/` sesuai bagian 3, 5, dan 6. Tetap HTML, CSS, dan JavaScript biasa tanpa instalasi. Menu dan footer tetap lewat `bagian-bersama/` dan `rakit.ps1`.
5. Setiap selesai mengubah kode: perbarui `README.md`, `CLAUDE.md`, dan Catatan perubahan di file ini, lalu commit. Tidak boleh ada password, token, secret, atau kunci API di file mana pun. Client ID PayPal dan site key Turnstile boleh, karena memang publik; secret key tidak boleh.
6. Buka pratinjau lewat `pratinjau.ps1` dan tulis ringkasan: apa yang dibuat, cara mengecek, dan apa yang perlu keputusan pemilik.

## 1. Brand dan tujuan
- Niche dan layanan: Live2D model (art dan rigging) untuk VTuber, mascot design, anime illustration (anime, couple, simple, skeb), YCH (GTA 6 dan Boba Book).
- Model bisnis: komisi langsung lewat web dengan estimasi harga dan pembayaran PayPal (kartu juga bisa) atau Ko-fi. VGen tidak disebut di web.
- Tagline: "⁺ your cheerful artist friend | drawing with love & endless music"
- Kepribadian: ceria dan ekspresif, ramah, pendengar yang baik, rendah hati tapi percaya diri, profesional saat komisi, sedikit jahil dengan klien yang sudah akrab. Suka biru dan ungu, langit indah, alam, musik tenang, dan matcha.
- Gaya bahasa teks web: hangat dan seperti ngobrol dengan teman artist. Ekspresif tapi tidak berlebihan, emoji sedikit. Sesekali pakai >"<, T_T, U_U, dan 💜.
- Pembeda: web berupa kota kecil ilustrasi yang bisa dijelajahi, dengan opening seperti masuk ke dunia anime, dialog dari Kina, lagu tema sendiri, dan review dengan rating cangkir matcha.
- Tindakan utama pengunjung: Start an Order (Yet To Come Station).
- Ukuran berhasil: belum ditentukan.

## 2. Pembeli
- Siapa: VTuber (pemula maupun yang ganti model), streamer, pemilik OC yang ingin model, maskot, ilustrasi, logo, atau banner.
- Datang dari mana: X/Twitter dan Discord, lalu Google.
- Yang mereka cari: contoh karya, harga yang jelas, cara order dan bayar, dan bukti klien puas.
- Bahasa publik dan pasar: Inggris, pasar global, harga dalam USD. Aksen teks Jepang hanya sebagai hiasan kecil (misalnya ソラオトタウン), tidak untuk isi.

## 3. Halaman (10 room + kota)
Setiap room adalah halaman sungguhan dengan alamat sendiri supaya bisa ditemukan Google dan dibagikan. Peta kota dan efek zoom hanya lapisan pengalaman di atasnya. Label layanan selalu terlihat di bawah nama room.

| Room (nama kreatif) | Label layanan | Alamat | Isi | Kata kunci (usulan) |
|---|---|---|---|---|
| Soraoto Town (beranda) | — | `/` | Opening (sekali per pengunjung, bisa Skip), dialog Kina, peta kota dengan 10 tempat. Di HP berubah jadi daftar kartu | live2d model commission · vtuber model artist |
| EUPHORIA STUDIO | Live2D Model | `/euphoria-studio` | 12 model sheet, harga art, includes, add-on | live2d model commission |
| MAGIC SHOP WORKSHOP | Rigging Model | `/magic-shop-workshop` | Video preview rigging (Kina, Kizza, Calvin), harga rigging dan VBridger | live2d rigging commission |
| SERENDIPITY GALLERY | Anime Illustration | `/serendipity-gallery` | 4 tab: Anime, Couple, Simple, Skeb, masing-masing dengan karya dan harganya | anime illustration commission · couple illustration commission |
| MIKROKOSMOS ROOM | About Kinata | `/mikrokosmos-room` | Kepribadian, cara kerja, tautan X, Discord, Ko-fi | vtuber artist kinata · kinatarts |
| PARADISE CORNER | Other Services | `/paradise-corner` | 2 tab: GTA 6 YCH (8 karya) dan Boba Book YCH (14 karya) | gta 6 ych · boba book ych |
| NOTICE BOARD | Terms of Service | `/notice-board` | TOS lengkap dan FAQ pendek | commission terms of service |
| ANPANMAN MASCOT LAB | Mascot Design | `/mascot-lab` | 10 maskot, harga, add-on | mascot design commission |
| YET TO COME STATION | Order Desk · Start an Order | `/yet-to-come-station` | Estimator harga, form brief, persetujuan TOS, tombol bayar PayPal dan Ko-fi | commission a vtuber model |
| PRICE BOARD | Commission Price List | `/price-board` | Ringkasan semua harga mulai | live2d commission price |
| SPRING DAY MEMORY GARDEN | Client Reviews | `/spring-day-memory-garden` | Ringkasan, kartu review, rating cangkir matcha, form review | kinatarts reviews |

Nama room terinspirasi judul lagu BTS sebagai referensi halus. Jangan memakai lirik, logo, artwork album, atau aset resmi. Nama "ANPANMAN MASCOT LAB" juga nama karakter anak-anak Jepang yang terdaftar sebagai merek, dan room ini menjual jasa maskot. Pemilik sudah diberi tahu risikonya; nama ditampilkan sesuai keputusan pemilik, tetapi alamat halaman memakai `/mascot-lab` yang netral. Alternatif kalau pemilik berubah pikiran: "Hero Mascot Lab".

Halaman lama dari Tahap 1 (`/gallery`, `/commission-prices`, `/commission-terms`, `/faq`, `/the-skyroom`, `/start-an-order`) dialihkan ke room yang sesuai.

## 4. Layanan dan harga
Sumber resmi: `D:\KINATA\Website\DESKRIPSI & TOS\Price list and TOS.md` (8 Desember 2026). Ringkasan harga mulai, dalam USD:

| Layanan | Harga | Folder karya |
|---|---|---|
| Mascot Design | Front $55 · Front and back $85 · Front, back and side $125 | `Mascot Design` |
| Live2D Model (art only) | Bust up $150 · Half body $250 · Full body $400 | `Live2d Model` |
| Live2D Rigging | Basic $165 · Standard $220 · Advance $300 · VBridger $300 | `Preview Rigging` |
| Anime Illustration | Headshot $60 · Bust up $70 · Half body $80 · Full body $110 | `Anime Illustration/Illustrations` |
| Couple Illustration | 2 bust up $100 · 2 half body $125 · 2 knee up $160 · 2 full body $185 | `Anime Illustration/Couple Illustration` |
| Simple Illustration | Headshot $30 · Bust up $35 · Half body $45 · Knee up $50 · Full body $60 | `Anime Illustration/Simple Color` |
| Skeb Illustration | Headshot $35 · Bust up $40 · Half body $55 · Full body $80 | `Anime Illustration/SKEB` |
| GTA 6 YCH | $45 | `YCH GTA 6` |
| YCH Boba Book | $55 | `YCH Boba Book` |

Includes, details, dan add-on setiap layanan: lihat file sumber. TOS: 100% upfront via PayPal or Ko-fi before work begins; unlimited revisions during sketch; regular 1–2 weeks, Live2D up to 1 month; full refund if the request can't be accepted, non-refundable once accepted and work starts.

## 5. Fitur dan jalur order
| Fitur | Keterangan | Data disimpan di |
|---|---|---|
| Opening | Jalan perumahan Jepang 2.5D (berlapis, bergeser mengikuti kursor), langit biru, gunung, kereta lewat, tiang listrik, vending machine, zebra cross, kelopak berjatuhan. Tombol "Walk into town" → kamera maju → pintu shoji terbuka → dialog Kina (1 kalimat, teks muncul huruf demi huruf). Hanya sekali per pengunjung (diingat di browser); kunjungan berikutnya langsung ke peta kota. Selalu ada tombol Skip intro | Browser pengunjung |
| Peta kota | Pusat kota bergaya Tokyo: gedung berwarna dengan papan nama tiap room, billboard Euphoria dan Magic Shop, ticker Serendipity, pesawat lewat, awan. Label tiap room bercahaya dan berdenyut; klik → zoom ke tempat itu → buka halaman room. Di HP (di bawah 760px) peta diganti daftar 10 kartu | — |
| Header | Wordmark Kinatarts + tagline, status "Commissions [OPEN/CLOSED] · [X] slots left" (diubah di satu file, caranya di README), tombol ♫ Play Music, tombol Start an Order | — |
| Music player | Tombol kecil "♫ Play Music", tidak pernah autoplay. Play/pause, mute, slider volume, gelombang dan ✦ bergerak saat diputar. Lagu `Soraoto Mikrokosmos (loop).ogg` diputar lewat Web Audio API (AudioBufferSourceNode, loop = true) supaya tanpa jeda. Status (nyala, volume) diingat saat pindah halaman, tapi tidak menyala sendiri pada kunjungan pertama. Lagu ini dibuat oleh AI (Claude), jadi tulis keterangan kecil "Music: placeholder theme" di dekat player sampai diganti lagu buatan manusia | Browser pengunjung |
| Estimator harga | Di Yet To Come Station: pilih layanan → ukuran → add-on (tombol − dan +) → total estimasi langsung. Add-on "from" ditandai "starting estimate". Data harga dari bagian 4 disimpan di satu file data supaya gampang diubah | — |
| Pembayaran | Form brief (nama, email, kontak X/Discord, cerita karakter, link referensi), centang persetujuan TOS, lalu tombol PayPal resmi (JS SDK, kartu juga bisa, nominal dari estimator) dan link Ko-fi. Ringkasan tiket dan brief dikirim ke email pemilik lewat layanan form. Belum diputuskan: lihat bagian 10 soal refund | PayPal, Ko-fi, layanan form |
| Review | Data awal dari `reviews.json` (42 review; 41 tampil, review id 20 berstatus Pending karena menyebut "Vgen service"). Ringkasan "X happy memories and counting!" dan rata-rata cangkir dihitung dari review yang disetujui, tidak pernah ditulis manual. Rating cangkir matcha 1–5 (terisi hijau matcha, sisanya garis), tanpa ikon bintang di mana pun. Kartu review tampil 9 dulu lalu "Show more memories". Form review: nama, layanan, rating cangkir, teks, gambar opsional, honeypot, Cloudflare Turnstile, cek duplikat. Teks ajakan dan tombol "Send My Little Review ♡" sesuai brief | Google Sheet (lihat bawah) |
| Kelola review tanpa kode | Kiriman form masuk ke Google Sheet dengan kolom Status. Pemilik mengubah Status jadi Approved, mengedit, atau menghapus baris di Sheet. Web hanya menampilkan baris Approved. Review lama dari `reviews.json` dimasukkan ke Sheet yang sama | Google Sheet |
| Video rigging | 2 video baru dari pemilik (Kina, Calvin), sudah tanpa watermark. Versi web siap pakai di `bahan/video-web/` (`rig-kina.mp4` 4,7 MB dan `rig-calvin.mp4` 3,4 MB, sekitar 30 detik, 720p, tanpa suara, dengan poster `.jpg`). Diputar autoplay, muted, loop, playsinline, controls; tidak autoplay kalau pengunjung memakai pengurangan gerak. Video Kizza dikeluarkan dulu (file bersihnya masih ada di `bahan/video-web/rig-kizza.mp4`) | — |
| Dashboard order | Brief dari "Send my brief" disimpan ke database, pemilik melihat dan mengelolanya di `/admin` (daftar, filter status, cari, ganti status, detail brief, catatan pribadi, catatan bayar). Login lewat Cloudflare Access (akun Cloudflare pemilik). Aktif setelah tayang di Cloudflare Pages | Cloudflare D1 |
| Gerak | Semua animasi berhenti kalau pengunjung memakai pengaturan kurangi gerak | — |

## 6. Gaya visual
- Kesan: ceria, berwarna-warni, ilustratif, editorial Jepang, bersih dan mudah dibaca. Bukan template korporat, tanpa glassmorphism berat.
- Warna dasar: langit biru (#AFCBFF, gradasi #1F68D0 → #D6EEFB), Cloud White #F7F8FF, tinta navy #2D3561 untuk teks dan garis, tombol utama coral #FF8A73 dengan teks navy.
- Warna per room: Euphoria #8FC1FF/#CFE4FF · Magic Shop #7FD8B5/#BFF0DA · Mascot Lab #FFB38A/#FFE3D1 · Price Board #FFD55C/#FFF1B8 · Serendipity #FFE58A/#FFF6CC · Paradise #FF9F8E/#FFE0D9 · Mikrokosmos #BCA2E5/#E2D6FA · Notice Board #7FCFE6/#D3F1F8 · Spring Day #FFB7D0/#FFE6EF · Yet To Come #B9CB92/#E4EFCD. Matcha #9CC26A untuk cangkir rating.
- Huruf: judul Dela Gothic One, isi Zen Maru Gothic.
- Elemen khas: garis navy 3px, sudut membulat, panel room seperti kertas bergaris dengan selotip, karya ditempel miring seperti polaroid, halftone tipis di judul kota, not ♪ dan ✦ kecil.
- Pemilik meminta warna lebih ceria dan tidak hanya ungu (8 Desember 2026).

## 7. Bahan
| Bahan | Status | Lokasi |
|---|---|---|
| Live2D (12), Mascot (10) | Ada | `ASSET\Live2d Model`, `ASSET\Mascot Design` |
| Anime Illustration (16, 4 subfolder) | Ada | `ASSET\Anime Illustration\...` |
| YCH GTA 6 (8), YCH Boba Book (14, nama klien) | Ada | `ASSET\YCH GTA 6`, `ASSET\YCH Boba Book` |
| Video rigging (2: Kina, Calvin) | Ada, tanpa watermark | `ASSET\Preview Rigging`; versi web di `kinatarts\bahan\video-web` |
| Harga dan TOS | Ada | `DESKRIPSI & TOS\Price list and TOS.md` |
| Brief Soraoto Town | Ada | `DESKRIPSI & TOS\Soraoto Town brief.md` |
| Review (42) | Ada | `REVIEW CLIENT\reviews.json` (+ screenshot asli) |
| Lagu tema | Ada (placeholder buatan AI) | `MUSIC\` |
| Logo | Tidak dipakai: pemilik memutuskan tetap wordmark teks (2026-12-19) | — |
| X/Twitter | Ada | https://x.com/kinatarts (@kinatarts) |
| Ko-fi | Ada | https://ko-fi.com/kinatarts |
| Discord | Ada (profil, untuk DM) | https://discord.com/users/1386375317530214510 |
| Email PayPal penerima | Ada | rusticsunsetstudio@gmail.com (email ini akan terlihat di kode web kalau memakai tombol PayPal klasik) |
| Client ID PayPal (untuk tombol resmi dengan pilihan kartu) | Belum ada, menunggu akun PayPal Business | — |
| Jumlah slot | Belum ada (status tampil "Commissions OPEN" tanpa angka) | — |
| Ilustrasi kota buatan pemilik (lapisan PNG) | Opsional, belum ada. Kalau ada, menggantikan gambar kota SVG | — |

## 8. Teknologi dan tempat tayang
- Tingkat web: 2, statis dengan layanan luar (PayPal, Ko-fi, layanan form, Google Sheet untuk review, Cloudflare Turnstile). Tidak perlu server sendiri.
- Hosting: TAYANG di https://kinatarts.pages.dev sejak 2026-12-23, otomatis diperbarui setiap push ke `main`. Cloudflare Pages (dipilih 2026-12-19 bersama dashboard order: Pages Functions + D1 + Cloudflare Access, semuanya paket gratis). Build output `site`, folder `functions/` di akar repo.
- Domain: `kinatarts.pages.dev` (gratis); domain sendiri belum ada.
- Crawler AI: usulan izinkan pencarian AI, tolak pelatihan model. Googlebot tidak diblokir.

## 9. Rencana tahap
| No | Tahap | Status |
|---|---|---|
| 1 | Menyiapkan proyek dan semua halaman | Selesai 2026-12-04 (konsep lama Versi 2) |
| 2 | Bangun ulang ke konsep Soraoto Town (kota, 10 room, header, gaya) | Selesai 2026-12-08 (digabung dengan Tahap 3) |
| 3 | Isi halaman (harga baru, karya dari subfolder baru, teks bergaya Kinata) | Selesai 2026-12-08, menunggu cek pemilik |
| 4 | Fitur (estimator, PayPal/Ko-fi, review + Google Sheet, music player, video rigging, opening sekali) | Sebagian: opening, music player, estimator selesai 2026-12-08; PayPal klasik, Ko-fi, tautan sosial selesai 2026-12-09; video rigging, papan nama peta, tag review selesai 2026-12-19; Sheet review dibuat, Smart Buttons siap (menunggu Client ID), dashboard order `/admin` siap (menunggu Cloudflare Pages + D1 + Access) 2026-12-19 |
| 5 | Rapi di HP | Belum |
| 6 | SEO dasar dan kecepatan | Belum |
| 7 | Tayang | Belum |
| 8 | Domain | Belum |
| 9 | Daftar ke Google dan cek indeks | Belum |
| 10 | Panduan merawat | Belum |

## 10. Catatan keputusan
- 2026-12-04 Tema awal "A Little Skyroom", Versi 2, dibangun di Tahap 1.
- 2026-12-05 Opening diganti menjadi kota anime 2.5D dengan gaya cahaya ala film anime (inspirasi gaya saja, tanpa memakai adegan atau gambar dari film). Pilihan room dibuat sebagai kota, bukan ruangan.
- 2026-12-05 Video rigging dimasukkan; watermark VGen akan diganti pemilik.
- 2026-12-08 Konsep resmi menjadi SORAOTO TOWN sesuai brief pemilik: 10 room bernama kreatif dengan label layanan, header baru, gaya bahasa Kinata. Aksen teks Jepang boleh sebagai hiasan kecil.
- 2026-12-08 Warna dibuat lebih ceria dan beragam, tidak didominasi ungu.
- 2026-12-08 Harga dan TOS baru (termasuk Couple, Simple, Skeb; Boba Book $55; bayar via PayPal or Ko-fi).
- 2026-12-08 Lagu tema dibuat AI sebagai placeholder. Klaim "no AI" di web khusus untuk karya gambar ("All artwork is hand-drawn by Kinata").
- 2026-12-08 Review memakai rating cangkir matcha; teks review asli dipertahankan; username ditampilkan hanya kalau ada di sumber; layanan diisi hanya kalau disebut klien.
- 2026-12-09 Brief sampai ke pemilik lewat DM: klien menekan "Copy my brief", membayar, lalu mengirim brief lewat X atau Discord (pilihan A). Kontak klien ikut tercatat di PayPal (kolom Contact). Dipakai sampai ada layanan form.
- 2026-12-09 Refund diputuskan (opsi a): full refund kalau pemilik tidak bisa menerima pesanan; non-refundable setelah pesanan diterima dan pengerjaan dimulai.
- 2026-12-19 Dashboard order di web sendiri (`/admin`), bukan Google Sheet: memasang Apps Script di Sheet terhalang banyak akun Google di Edge, dan pemilik ingin dashboard yang dibuka dari web. Konsekuensi: hosting Cloudflare Pages, dan fitur ini baru hidup saat tayang. Skrip Sheet disimpan sebagai cadangan.
- Belum diputuskan: tetap memakai nama "Anpanman" atau ganti.

## 11. Catatan perubahan
- 2026-12-04 Blueprint dibuat dari chat. Desain kasar Versi 2 disimpan di `desain-kasar/`.
- 2026-12-04 Tahap 1 dikerjakan Claude Code: bahan disalin ke `bahan/`; 7 halaman + halaman 404 dibuat di `site/` (beranda, gallery, commission-prices, commission-terms, faq, the-skyroom, start-an-order) mengikuti desain kasar Versi 2; 82 gambar karya dikecilkan ke maksimal 1600px JPG (data tersembunyi ikut terhapus saat dikompres) di `site/works/`; menu dan footer disimpan di `bagian-bersama/` dan disalin ke semua halaman dengan `rakit.ps1`; pratinjau lokal lewat `pratinjau.ps1` (http://localhost:8080).
- 2026-12-04 Gambar disimpan sebagai JPG, belum WebP, karena laptop belum punya alat pembuat WebP. Bisa diubah ke WebP di Tahap 6.
- 2026-12-04 Video preview rigging belum dipasang karena laptop belum punya alat kompres video (ffmpeg). Beranda sementara memakai gambar model sheet.
- 2026-12-04 Tidak dipasang di Gallery (menunggu keputusan pemilik): YCH Boba Book (belum ada harga) dan `LAYOUT SKEB (2).png`. Tiga gambar YCH GTA 6 tanpa nama klien dipasang dengan keterangan umum.
- 2026-12-04 Kalimat Payment di Terms ditulis "100% upfront payment before work begins" ditambah cara bayar PayPal/kartu atau Ko-fi. Menunggu persetujuan pemilik.
- 2026-12-04 Draf yang perlu dicek pemilik: cerita About, kutipan review, dan 8 FAQ. Hak pakai komersial untuk Live2D belum ada di dokumen, jadi ditulis `[commercial use terms to be confirmed]`.
- 2026-12-04 Git dipasang atas persetujuan pemilik, repo lokal dibuat (cabang `main`), dan commit pertama disimpan. Folder `bahan/` tidak ikut masuk repo karena besar. Belum terhubung ke GitHub.
- 2026-12-04 Form brief belum tersambung ke layanan form. Saat dikirim, form menampilkan pesan agar klien menghubungi lewat X atau Discord.
- 2026-12-08 Blueprint diperbarui dari chat ke konsep Soraoto Town. Desain kasar Versi 4 disimpan di `desain-kasar-soraoto/Versi4.dc.html`. Pemilik mengganti nama file dan subfolder di ASSET; `LAYOUT SKEB (2).png` dan Boba Book 2 dan 3 sudah dihapus pemilik. Bahan baru: `Price list and TOS.md`, `Soraoto Town brief.md`, `reviews.json`, folder `MUSIC`.
- 2026-12-08 Claude Code membaca blueprint Soraoto Town, desain kasar Versi 4, brief, harga dan TOS baru, dan `reviews.json`. Isi `kinatarts-soraoto.zip` sama persis dengan file yang sudah ada di folder. `bahan/ASSET` disamakan dengan `ASSET` (63 file; 37 file lama yang sudah tidak ada di ASSET dihapus dari `bahan/`, ASSET asli tidak diubah). Folder `MUSIC` serta file harga, brief, dan review terbaru ikut disalin ke `bahan/`. Rencana perubahan `site/` ditunjukkan ke pemilik, menunggu persetujuan.
- 2026-12-08 Pemilik menyetujui rencana perubahan `site/`. Tahap 2 dan 3 dikerjakan sekaligus karena bahan dan harga sudah lengkap. Fitur (opening, music player, estimator, PayPal/Ko-fi, form review + Google Sheet, video rigging) ditunda ke Tahap 4.
- 2026-12-08 `site/` dibangun ulang ke Soraoto Town: beranda dengan judul kota, peta kota SVG dari desain Versi 4 (label 10 room bercahaya, klik → kamera mendekat → halaman room; di bawah 760px diganti 10 kartu), sapaan Kina, dan kartu "Starting prices"; 10 halaman room dengan kertas bergaris, selotip, karya miring seperti polaroid, harga, includes, dan add-on dari `Price list and TOS.md`; 404 baru. Menu atas berisi wordmark + tagline, status slot, menu "Town map" (tanpa JavaScript), dan tombol Start an Order. `skyroom.css`/`skyroom.js` diganti `soraoto.css`/`soraoto.js`.
- 2026-12-08 Alamat lama Tahap 1 diganti halaman pengalihan kecil (noindex + canonical): `/gallery` → `/serendipity-gallery`, `/commission-prices` → `/price-board`, `/commission-terms` → `/notice-board`, `/faq` → `/notice-board#faq`, `/the-skyroom` → `/mikrokosmos-room`, `/start-an-order` → `/yet-to-come-station`.
- 2026-12-08 60 gambar karya dikompres ulang dari `bahan/ASSET` lewat skrip baru `kompres.ps1` ke `site/works/<live2d|mascot|anime|couple|simple|skeb|gta6|boba>/`. Folder gambar lama dihapus. Bagian transparan PNG diberi latar Cloud White. File `Sketch Anime Illustration RimiEcho - IKMA S3 OPTIMASI` diberi nama web `rimi-echo-sketch`.
- 2026-12-08 Review: `reviews.json` disalin ke `data/reviews.json`; skrip `ulasan.ps1` menyusun 41 kartu (id 20 ditahan), ringkasan "41 happy memories and counting!" dan rata-rata 5.0/5 cangkir dihitung otomatis. 9 kartu tampil dulu, sisanya lewat "Show more memories". Form review belum ada (Tahap 4); sementara ada ajakan mengirim review lewat X atau Discord.
- 2026-12-08 Yet To Come Station: langkah order, form brief (nama, email, kontak, layanan, cerita karakter, link referensi, centang TOS, honeypot) dan info pembayaran. Form belum tersambung; saat dikirim muncul pesan agar klien menghubungi lewat X atau Discord.
- 2026-12-08 Disesuaikan dari desain kasar: ikon bintang di taman Spring Day diganti bunga; warna gedung mengikuti warna tiap room. Magic Shop sementara memakai model sheet Kina, Kizza, Calvin dengan keterangan video menyusul. FAQ diperbarui untuk layanan baru (Couple, Simple, Skeb, Boba Book); hak pakai komersial Live2D tetap `[commercial use terms to be confirmed]`.
- 2026-12-08 `pratinjau.ps1` diperbaiki (tidak berhenti saat ada permintaan HEAD) dan bisa melayani `.ogg`, `.mp3`, `.json`. Ditambah `.claude/launch.json`. Dicek: 136 tautan dan gambar terbuka, semua halaman pas di lebar HP 375px tanpa geser ke samping, tab dan tombol review bekerja, tanpa error di console.
- 2026-12-08 Masih perlu keputusan pemilik: cara kompres video rigging (pasang ffmpeg lewat winget, kirim video pendek, atau tunda), refund sebelum brief dicek, dan nama "Anpanman".
- 2026-12-08 Tahap 4 dimulai (putaran 1: opening, music player, estimator). Selesai sebagian karena batas pemakaian sesi: opening sekali per pengunjung sudah dipasang di beranda (`opening.js`, gaya di `soraoto.css`, diingat lewat `soraoto-opening-seen` di browser), lagu disalin ke `site/music/`, data estimator dibuat di `site/harga.js`, dan tombol player ditambahkan ke `bagian-bersama/header.html` (belum dirakit ke halaman). Belum: kode music player dan estimator di `soraoto.js`, gayanya, form Yet To Come memakai estimator, menjalankan `rakit.ps1`, dan pengecekan di pratinjau.
- 2026-12-08 Tahap 4 putaran 1 selesai. Music player di menu atas semua halaman (`soraoto.js`, gaya di `soraoto.css`): tombol "♫ Play Music", play/pause, bisu, slider volume (disembunyikan di HP), gelombang dan ✦ bergerak saat diputar, keterangan "Music: placeholder theme". Tidak pernah autoplay pada kunjungan pertama; status dan posisi lagu diingat saat pindah halaman, dan kalau browser menahan suara muncul "Tap ▶ to keep listening". Estimator di Yet To Come Station memakai `harga.js` (layanan → ukuran → add-on − dan +, batas jumlah per add-on, "starting estimate" untuk add-on "from"); ringkasan dan total ikut masuk form brief sebagai kolom tersembunyi. Pilihan layanan lama di form hanya muncul kalau JavaScript mati. Dicek di pratinjau: opening berjalan sampai dialog 3 baris lalu tertutup dan tidak muncul lagi, lagu menyala dan lanjut dari detik yang sama di halaman lain, contoh estimator Anime full body + 2 karakter + background complex = $360 starting estimate, pas di HP 375px, tanpa error. Belum dicek: opening di lebar HP dan dengan pengaturan kurangi gerak (aturan CSS sudah ada).
- 2026-12-08 Sisa Tahap 4: video rigging (perlu keputusan alat kompres), pembayaran PayPal/Ko-fi dan layanan form brief (perlu akun PayPal Business, link Ko-fi, layanan form, dan keputusan refund), form review + Google Sheet + Turnstile (perlu akun Google dan Cloudflare).
- 2026-12-09 Pemilik memberikan email PayPal dan tautan X, Ko-fi, Discord (bagian 7). Desain kasar Versi 4 diperbarui: tier ditampilkan sebagai kartu harga ala VGen (harga, estimasi waktu, "Every tier includes"), tombol PayPal membuka checkout PayPal klasik dengan nominal dan rincian pesanan dari estimator, tombol Ko-fi membuka ko-fi.com/kinatarts, dan tautan sosial tampil di judul kota, Mikrokosmos Room, dan Yet To Come Station. Rencana: pakai tombol PayPal klasik dulu, lalu ganti ke Smart Buttons (JS SDK) setelah pemilik punya Client ID.
- 2026-12-09 Tahap 4 putaran 2 selesai: pembayaran dan kontak. Di Yet To Come Station, tiket "HOW PAYMENT WORKS" berisi tombol PayPal klasik (cmd=_xclick ke rusticsunsetstudio@gmail.com, USD, nominal dan nama pesanan dari estimator, kontak klien di kolom Contact, tab baru), tombol Ko-fi ke ko-fi.com/kinatarts dengan pengingat nominal, dan tombol "Copy my brief". Semua tombol aktif hanya setelah brief lengkap dan TOS dicentang. Pesan setelah form dikirim mengarahkan klien menyalin brief dan mengirimnya lewat DM. Tautan X, Ko-fi, dan Discord (DM) menggantikan semua penanda `[@handle]`, `[server link]`, `[link]`, `[PayPal link]`, `[Ko-fi link]` di footer semua halaman, Mikrokosmos Room, Yet To Come Station, dan Spring Day Garden. Dicek di pratinjau: tombol mati sebelum TOS dicentang dan mati lagi kalau centang dilepas, contoh Anime Full body + 2 karakter = PayPal amount 230.00 dengan item "Kinatarts - Anime illustration - Full body + 2x Additional character", salin brief berhasil, pas di HP 375px, tanpa error. Pembayaran sungguhan di PayPal belum dicoba. Status slot masih penanda karena jumlah slot belum ada.
- 2026-12-09 Keputusan refund (opsi a) diambil pemilik: TOS ditambah "If I can't accept your request, you'll get a full refund" dan "Once I accept your request and start working, payments are non-refundable". `Price list and TOS.md` dan desain kasar Versi 4 (Notice Board, centang TOS di Yet To Come Station) sudah diperbarui. Perlu diterapkan ke `site/`.
- 2026-12-09 Pemilik mengirim `Kinatarts Website New.zip`; isinya (blueprint, desain kasar Versi 4, harga dan TOS, brief, reviews, lagu) sama persis dengan file yang sudah ada. Salinan `Price list and TOS.md` di `bahan/` diperbarui. Keputusan refund diterapkan ke `site/`: Refund policy dan FAQ di Notice Board, serta kalimat centang TOS di Yet To Come Station. Dicek di pratinjau, tanpa error.
- 2026-12-09 Kartu tier ala VGen dipasang di estimator Yet To Come Station: langkah 2 jadi "Choose a tier", tiap ukuran tampil sebagai kartu (nama, harga besar, perkiraan waktu), kartu terpilih berwarna hijau mint dengan bayangan navy, dan di bawahnya kotak "Every tier includes" per layanan. Data `time` dan `includes` ditambahkan ke `site/harga.js` dari `Price list and TOS.md` (Rigging only tidak punya daftar includes di sumber, jadi ditulis "Rigging for your Live2D model" dan "VBridger available as an add-on ($300)"). Di HP kartu tampil 2 per baris. Dicek di pratinjau: Anime illustration Full body = $110, pas di 375px tanpa geser ke samping, tanpa error.
- 2026-12-12 Desain kasar Versi 4: papan nama gedung di peta kota dirapikan supaya tidak keluar dari papan. Papan cukup satu kata pendek (EUPHORIA, MAGIC SHOP, MASCOT LAB, STATION, PARADISE + YCH, ABOUT ME, NOTICE, GALLERY, PRICE, REVIEWS); tulisan berjalan Serendipity dihapus; bintang di halte diganti bunga. Nama lengkap room tetap di label bercahaya. Perlu diterapkan ke `site/`.
- 2026-12-16 Pemilik mengganti video di `ASSET\Preview Rigging` dengan versi baru tanpa watermark (Kina, Calvin; Kizza dihapus dari folder). Versi web dibuat ulang di `bahan/video-web/` dan desain kasar Versi 4 diperbarui. Perlu diterapkan ke Magic Shop Workshop.
- 2026-12-16 Profil VGen pemilik berstatus suspended, jadi review tidak bisa diambil ulang dari VGen. `reviews.json` ditambah field `tags` (pilihan klien seperti Professional, Great value, dan seterusnya) dari 42 screenshot; 2 review tanpa tag, 1 review (id 7) tag-nya terpotong di screenshot. Nama tetap hanya yang terlihat di screenshot (14); sisanya "Anonymous client", sesuai keputusan pemilik. Tag tampil sebagai label kecil di kartu review. Perlu diterapkan ke `site/`.
- 2026-12-19 Pemilik mengirim `kinatarts-soraoto.zip`; isinya sama persis dengan file yang sudah ada, kecuali `reviews.json` versi bertag yang disalin ke `data/reviews.json` (teks, nama, tanggal, rating tidak berubah). Tiga perubahan diterapkan ke `site/`: (1) papan nama gedung di peta kota beranda jadi satu kata pendek sesuai desain 2026-12-12, tulisan berjalan Serendipity diganti tulisan diam GALLERY (bunga di halte sudah ada sejak Tahap 2); (2) Magic Shop Workshop memakai 2 video rigging (Kina, Calvin) dari `site/video/` menggantikan model sheet Kina, Kizza, Calvin dan kalimat 'on their way', diputar otomatis tanpa suara, berulang, dengan kontrol, dan tidak berputar sendiri kalau pengunjung memakai kurangi gerak; (3) `ulasan.ps1` menambahkan tag pilihan klien sebagai label kecil di 38 kartu review (3 review tanpa tag). Dicek di pratinjau: papan nama pas di papannya, kedua video berputar di desktop dan HP 375px, 41 review dan rata-rata 5.0 tetap dihitung skrip, tanpa geser ke samping di HP, tanpa error di console. Belum dicek langsung dengan pengaturan kurangi gerak menyala.
- 2026-12-19 Atas permintaan pemilik, repo dihubungkan ke GitHub `https://github.com/kinatarts/kinatarts` (remote `origin`) dan cabang `main` diunggah (400 objek, sekitar 40 MB). Pemilik login sendiri lewat jendela Git Credential Manager. Folder `bahan/` tidak ikut terunggah (di-ignore). Belum ada hosting yang tersambung.
- 2026-12-19 Pemilik membuka komisi: status di menu atas semua halaman jadi "Commissions OPEN" (`site/slots.js` dan `bagian-bersama/header.html`, lalu `rakit.ps1`). Jumlah slot belum ditentukan, jadi tidak ditulis angka. Dicek di pratinjau.
- 2026-12-19 Atas permintaan pemilik, Google Sheet "Kinatarts Reviews" dibuat di Drive pemilik (https://docs.google.com/spreadsheets/d/1Mh2kynSErEiKSCrAidqLcERPk40IpgWMltpOUij7z2Y/edit). Tab `Reviews` berisi 42 review dari `data/reviews.json` dengan kolom ID, Date, Name, Service, Matcha cups (1-5), Review, Tags, Image link, Status, Note; 41 Approved dan id 20 Pending (beserta catatannya). Status memakai dropdown Approved/Pending/Hidden berwarna, baris judul dibekukan, dan ada filter. Tab `Cara pakai` berisi petunjuk dan ringkasan otomatis (41 Approved, rata-rata 5 cangkir, cocok dengan web). Teks review tidak diubah. Web belum membaca Sheet ini; sambungan form review + Apps Script + Turnstile masih Tahap 4.
- 2026-12-19 Pemilik memperbaiki Sheet review (nama id 7 Azrielsakura; layanan id 8, 10, 32-42 diisi atau diperjelas, ejaan "YCH Booba Book Halloween" sesuai keputusan pemilik). Perubahan nama dan layanan disalin ke `data/reviews.json` lalu `ulasan.ps1` dijalankan: 15 review bernama, 21 kartu tampil dengan label layanan, teks review tidak berubah.
- 2026-12-19 Hak pakai komersial Live2D diputuskan pemilik: streaming dan konten boleh (termasuk monetisasi), merchandise perlu biaya lisensi 100% dari harga model. Diterapkan ke Notice Board (aturan baru + FAQ, penanda `[commercial use terms to be confirmed]` hilang), Euphoria Studio, `harga.js`, dan salinan `Price list and TOS.md` di `bahan/` (file asli di `D:\KINATA\Website\DESKRIPSI & TOS` belum diubah). Logo diputuskan tetap wordmark teks.
- 2026-12-19 Form brief otomatis (pilihan pemilik: Google Sheet). Sheet "Kinatarts Orders" dibuat di Drive pemilik (tab Orders dengan dropdown Status New/Accepted/Paid/In progress/Done/Declined berwarna, tab Cara pakai, zona waktu Asia/Jakarta). Skrip `apps-script/orders.gs` (doPost: jebakan bot, cek isian, kunci tulis, Order ID, email pemberitahuan ke pemilik, pencegah rumus; markPaid untuk catatan pembayaran) menunggu dipasang pemilik. `soraoto.js`: `ORDER_ENDPOINT` dan `PAYPAL_CLIENT_ID` (keduanya kosong, jadi web tetap memakai cara lama sampai diisi). Smart Buttons memakai PayPal JS SDK dengan tombol kartu, klasik sebagai cadangan. Dicek di pratinjau dengan server tiruan dan client-id uji `sb` (tidak di-commit): brief terkirim, Order ID tampil, form terkunci, tombol PayPal + Debit or Credit Card muncul dan menyala, gagal kirim kembali ke cara lama, cara lama tetap jalan saat kosong, pas di HP 375px, tanpa error. Pembayaran sungguhan dan skrip Apps Script belum dicoba.
- 2026-12-19 Pemasangan Apps Script di Sheet "Kinatarts Orders" gagal dibuka ("tidak dapat membuka file", `authuser=1`, banyak akun Google di Edge). Pemilik memilih dashboard order di web sendiri. Dibuat: `db/schema.sql` (tabel orders D1), `functions/api/order.js` (terima brief, Order ID, jebakan bot, catatan bayar PayPal), `functions/api/admin/orders.js` + `lib/access.js` (daftar dan ubah status/catatan, hanya dengan token Cloudflare Access yang sah dan email di `ADMIN_EMAILS`), `site/admin.html` + `site/admin.js` + gaya `.adm-*` di `soraoto.css` (noindex, data contoh di localhost). `ORDER_ENDPOINT` tetap kosong sampai Pages + D1 + Access dipasang (panduan di README). Dicek di pratinjau dengan data contoh: kartu, filter dan hitungan, ganti status, buka brief, cari, tanpa geser ke samping di HP 375px, tanpa error. `functions/` belum bisa dicoba (perlu Cloudflare).
- 2026-12-23 Label bercahaya di peta kota digeser supaya tidak menutupi papan nama gedung. Posisinya sekarang memakai koordinat gambar (`--x`, `--y`), jadi tetap pas saat peta terpotong di layar pendek, dan label pinggir digeser ke dalam di tablet. Dicek di pratinjau dari lebar 765 sampai 1920px: tidak ada label yang menutupi tulisan papan, label lain, atau keluar dari peta; klik label tetap zoom lalu membuka room; di HP tetap daftar kartu.
- 2026-12-23 Pemilik mulai memasang Cloudflare Pages (repo `kinatarts/kinatarts`, cabang `main`, output `site`, nama proyek `kinatarts`, alamat `kinatarts.pages.dev`). Atas permintaan pemilik, `/admin` dikunci sebelum web tayang: `functions/_middleware.js` + `site/_routes.json` menjawab 404 untuk semua yang tidak punya token Cloudflare Access yang sah, termasuk saat Access belum dipasang. Diuji di browser dengan tiruan: tanpa login, tanda tangan palsu, token kedaluwarsa, email lain, aplikasi lain, dan `alg none` semuanya ditolak; pemilik lolos. Penerima brief dan API admin juga lolos uji tiruan; belum dicoba di Cloudflare sungguhan.
- 2026-12-23 Web tayang di https://kinatarts.pages.dev (persetujuan pemilik). Dicek langsung: 11 halaman utama 200, alamat lama terbuka, alamat asal 404, `/admin` 404, API admin 401, file di luar `site/` tidak terbuka. Ditemukan `/%61dmin` masih menampilkan kerangka dashboard (tanpa data); ditutup dengan memperluas `site/_routes.json` ke `/a*` dan `/%*`.
- 2026-12-23 Database D1 `kinatarts` dibuat, tabel `orders` dan indeksnya terpasang, binding `DB` tersimpan di proyek Pages (aktif di deployment berikutnya). Login admin: pemilik memilih Cloudflare Access; aktivasi Zero Trust Free ($0) meminta kartu atau PayPal dan sedang diisi pemilik.
- 2026-12-23 Peta kota di layar lebar tidak lagi memotong billboard (laporan pemilik). Yang boleh terpotong hanya langit kosong di atas dan ujung jalan di bawah. Dicek di 7 ukuran, 375 sampai 2560px.
- 2026-12-23 Pilihan mata uang di menu atas (permintaan pemilik): 157 mata uang, perkiraan "≈" di sebelah setiap harga USD, pembayaran tetap USD. Dicek dengan EUR, IDR, dan USD di desktop dan HP 375px, estimator dan tiket ikut berubah, nominal bayar dan isi brief tetap USD, dan web kembali ke USD kalau kurs tidak bisa diambil.
- 2026-12-23 Tombol "Pay on Ko-fi" langsung ke halaman komisi Ko-fi (permintaan pemilik), petunjuknya diganti dari mengetik nominal menjadi memilih komisi yang cocok. Isi halaman komisi belum bisa dicek otomatis (Ko-fi memblokir bot), pemilik mengeceknya sendiri.
- 2026-12-23 Zero Trust Free aktif. Login admin dipasang: aplikasi Access "Kinatarts Admin" menjaga `/admin` dan `/api/admin`, hanya satu email pemilik yang boleh masuk, lewat tombol login "Cloudflare" (bukan kode email). Pengaturan `ACCESS_TEAM`, `ACCESS_AUD`, `ADMIN_EMAILS` tersimpan di Pages dan `ORDER_ENDPOINT` diisi `/api/order`; tayang di hari yang sama (commit 930a2be). Dicek dari luar: `/admin` meminta login, halaman publik tetap terbuka. Brief percobaan dari form online berhasil dan mendapat Order ID (KNT-261223-TUNN, nama "TEST"). Pemilik sudah login dan order TEST muncul di dashboard. Belum ada: tes pembayaran sungguhan.
- 2026-12-23 Notifikasi order baru ke Discord dibuat (permintaan pemilik). Diuji dengan Discord tiruan: normal, tanpa webhook, alamat palsu, Discord menolak, jaringan putus, jebakan bot, brief tidak lengkap. Order selalu tersimpan walau notifikasi gagal. Webhook dibuat pemilik dan tersimpan sebagai secret `DISCORD_WEBHOOK`; tayang ulang di hari yang sama. Brief percobaan online (KNT-261223-TR8D) memunculkan pesan di Discord pemilik.
- 2026-12-23 Dialog Kina di opening dipersingkat dari 3 layar teks menjadi 1 kalimat dan muncul lebih cepat (masukan mentor: terlalu lama). Dicek di desktop, HP 375px, dan mode kurangi gerak.
- 2026-12-23 Tombol PayPal resmi dipasang (pilihan pemilik) memakai app Live "Kinatarts". Tombol PayPal dan Debit/Credit Card tampil di laptop. Diuji dengan PayPal tiruan: berhasil, kartu ditolak, koneksi putus saat bayar (klien diminta tidak membayar dua kali), gagal di awal (kembali ke tombol klasik). Jendela bayar asli dan pembayaran sungguhan belum dites.
