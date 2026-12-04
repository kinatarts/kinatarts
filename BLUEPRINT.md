# Blueprint Website Kinatarts — A Little Skyroom

Disusun: 4 Desember 2026
Pemilik: Kinata (Kinatarts)

## 0. Petunjuk untuk Claude Code
Pemilik web ini artist, bukan programmer. Jelaskan setiap langkah dengan bahasa sehari-hari dan tanya dulu kalau ada pilihan.

Saat diminta "Baca BLUEPRINT.md lalu bangun websitenya", kerjakan sekaligus tanpa berhenti di tengah:
1. Baca seluruh file ini. Folder `desain-kasar/` (berisi `index.html` dan `img/`) adalah acuan tampilan beranda yang sudah disetujui: buka dan tiru suasana, warna, huruf, dan semua geraknya. Salin bahan asli ke subfolder `bahan/` di proyek:
   - `D:\KINATA\Website\ASSET\` (karya: Anime Illustration, Live2d Model, Mascot Design, Preview Rigging, YCH Boba Book, YCH GTA 6)
   - `D:\KINATA\Website\DESKRIPSI & TOS\DESKRIPSI KINATARTS.docx` (harga, layanan, ToS)
   - `D:\KINATA\Website\REVIEW CLIENT\` (screenshot review klien)
   Kalau folder itu tidak bisa dibaca dari folder kerja, minta pemilik menyalinnya ke `bahan/` dan lanjutkan dengan gambar di `desain-kasar/img/` dulu.
2. Buat `README.md`, `CLAUDE.md`, dan `.gitignore`, lalu `git init`. Di `CLAUDE.md` tulis aturan ini: setiap selesai mengubah kode, perbarui `README.md`, `CLAUDE.md`, dan `BLUEPRINT.md` lalu commit. Sebelum sesi ditutup, atau saat pemilik bilang selesai, catat semua keputusan dan perubahan hari ini ke tiga file itu lalu commit, walaupun belum ada kode yang berubah. Kalau git belum terpasang, lewati git dan catat di README.md, jangan berhenti karena itu. Tidak boleh ada password, token, atau kunci API di file mana pun.
3. Bangun semua halaman di bagian 3 sebagai file terpisah di folder `site/`, dengan menu yang sama di setiap halaman dan beranda yang pendek. Link antarhalaman ditulis tanpa `.html` (misalnya `/gallery`, beranda `/`), dan semua halaman mengikuti `references/tampil-profesional.md` di skill bangun-website-code. HTML, CSS, dan JavaScript biasa yang bisa dibuka dengan klik dua kali, tanpa memasang apa pun. `bahan/` dan `desain-kasar/` tetap di luar `site/`. Gambar karya dikecilkan dan dikompres untuk web (lebar maksimal sekitar 1600px, format WebP atau JPG) dan disimpan di dalam `site/`, file aslinya tidak diubah. Jangan membuat file pengaturan hosting dulu, karena hosting di bagian 8 masih "belum ditentukan". Sebutkan di ringkasan akhir sebagai keputusan yang perlu diambil. Pakai gaya di bagian 6 dan aturan di `references/desain-dan-fitur.md` dari skill bangun-website-code: tampilan tidak boleh disederhanakan jadi template umum, dan fitur unggulan di bagian 5 ikut dibuat. Semua teks publik berbahasa Inggris, tanpa huruf Jepang. Pakai isi asli dari bagian 1, 4, dan 7. Bagian yang bahannya belum ada ditandai "belum ada" atau dengan kurung siku seperti `[@handle]`, tidak dikarang.
4. Commit di laptop. Belum perlu GitHub atau hosting.
5. Buka pratinjau di browser (boleh lewat server lokal sederhana kalau tersedia, supaya link tanpa `.html` bisa dicoba) dan jelaskan cara melihatnya.
6. Perbarui status Tahap 1 di bagian 9 dan Catatan perubahan, lalu tulis ringkasan pendek: apa yang dibuat, cara mengecek, dan apa yang perlu keputusan pemilik.

## 1. Brand dan tujuan
- Niche dan layanan: Live2D model (art dan rigging) untuk VTuber, mascot design, anime illustration, dan GTA 6 YCH.
- Model bisnis: komisi langsung lewat web. Ko-fi hanya pilihan bayar tambahan. VGen tidak disebut di web.
- Positioning satu kalimat: Live2D models and mascots full of colour and small details, made in a cheerful little skyroom.
- Pembeda dari studio lain: tema "A Little Skyroom" (Cheerful Sky × Japanese Editorial × Creative Workspace). Ruang kerja pribadi artist yang ceria, suka musik, langit, dan keindahan hal kecil. Model sheet Kinata sudah punya gaya editorial khas (nama besar, kotak ekspresi bernomor, warna latar cerah). Dari review klien: proaktif memberi update, komunikatif, menyesuaikan model dengan permintaan klien, dan membantu soal teknis.
- Fokus beranda: Live2D model dan Mascot. Ilustrasi dan YCH cukup disebut singkat dengan link ke halaman harga.
- Tindakan utama pengunjung: Start an order (isi brief di halaman order).
- Ukuran berhasil: belum ditentukan.

## 2. Pembeli
- Siapa: VTuber (pemula maupun yang ganti model), streamer, pemilik OC yang ingin model, maskot, atau ilustrasi.
- Datang dari mana: X/Twitter dan Discord, lalu Google.
- Yang mereka cari: contoh model Live2D dan maskot, harga yang jelas, cara order, dan bukti klien puas.
- Kata yang mereka ketik di Google: usulan di kolom Kata kunci bagian 3, menunggu persetujuan pemilik.
- Bahasa publik dan pasar: Inggris, pasar global, harga dalam USD.

## 3. Halaman
| Halaman | Isi | Tombol utama | Kata kunci utama dan pendukung (usulan) |
|---|---|---|---|
| Beranda | Hero langit dengan model Kina, awan bergerak, maskot melayang, Skyroom Radio. Bagian Live2D (pilih model, gambar besar atau video preview rigging). Bagian Mascot (6 karya). Satu review. Ajakan order dan sebutan singkat ilustrasi dan YCH | Start an order | live2d model commission · vtuber model artist, mascot design commission |
| Gallery | Semua karya dengan filter: Live2D, Mascot, Illustration, YCH. Klik untuk tampilan besar, bisa digeser di HP | Start an order | live2d vtuber model portfolio · mascot design portfolio |
| Commission Prices | Daftar harga lengkap keempat layanan, termasuk yang didapat dan add-on (bagian 4) | Start an order | live2d commission price · vtuber model rigging price |
| Commission Terms | ToS: Payment, Revisions, Turnaround, Refund (teks asli di bagian 4) | Start an order | vtuber commission terms of service |
| FAQ | Tanya jawab yang disusun dari ToS dan daftar harga. Draf, dicek pemilik | Start an order | live2d commission faq |
| The Skyroom (About) | Cerita singkat Kinata, gaya karya, suka musik dan langit, review klien lain, tautan X, Discord, Ko-fi | Start an order | vtuber artist kinata · kinatarts |
| Start an Order | Langkah order, form brief, status slot, cara bayar (PayPal atau kartu, Ko-fi opsional), kontak X dan Discord | Send my request | commission a vtuber model · order live2d model |

Alamat halaman: `/` (beranda), `/gallery`, `/commission-prices`, `/commission-terms`, `/faq`, `/the-skyroom`, `/start-an-order`. Nama di menu: Gallery, Prices, Terms, FAQ, The Skyroom, lalu tombol Start an order.

## 4. Layanan dan harga
Semua harga dalam USD, dari dokumen DESKRIPSI KINATARTS.

| Layanan | Harga | Yang didapat | Contoh karya |
|---|---|---|---|
| Mascot Design | Front $55 · Front and back $85 · Front, back and side $125 | JPG dan PNG transparan, commercial use. Desain maskot saja, belum siap rig (+Rigging $100). Add-on: Animation $80, Accessories (wings, horn, dll.) $15, Extra expression $10 each, PSD on request | Sakuno, Volty, Yuna, Ryuukaan, Sember, HanaKokka, Nyra, Lev Velichor, Majestic, Sister Anemone |
| Live2D Model, art only | Bust up $150 · Half body $250 · Full body $400 | Neutral + 3 facial expressions, JPG dan PNG transparan, artboard up to 6000px 300 DPI, Moc3 for rigging | Kina, Kizza, Velen, Valdwynn, Kaz, Pixel, Azriel, Calvin, Dutch, Karolis, Marggy, Ur Hand |
| Live2D Rigging | Basic (bust up) $165 · Standard (half body) $220 · Advance (full body) $300 · Add VBridger $300 | Add-on model: Extra expression +$30, Extra mascot/pet +$75, Extra hairstyle +$75, Extra outfit +$100, PSD on request, others can be requested | Video di Preview Rigging (Comp KIZA, Preview Song, Revisi) |
| Anime Illustration | Headshot $60 · Bust up $70 · Half body $80 · Full body $110 | JPG dan PNG transparan, full rendered, commercial use, unlimited revisions for sketch, pose dan ekspresi bisa diatur. Add-on: Additional character $60, Background simple $40, medium $80, complex from $130, Animation $80 | Ur Hand, Sister Anemone, Spidernado, Voltybat, Melurfith, Glitchedpixel |
| GTA 6 YCH | $45 | Minor edits (rambut, warna mata, fitur kecil), JPG dan PNG, commercial use, unlimited revision. Horn, telinga hewan, sayap, dan sejenisnya lewat add-on. Add-on: Accessories $15, Extra expression $10 each, Tattoo +$5 | Kryarc, Hikaru, Lucifin, Taddy, Azrielsakura |

YCH Boba Book ada di folder bahan tapi belum ada harganya, dan tidak dipasang di beranda. Harga dan tempatnya di Gallery: belum ditentukan, tanyakan ke pemilik.

Aturan order (teks asli ToS):
- Payment: 100% upfront payment before work begins. Extra fees may apply for additional details or major changes. (Dokumen asli menyebut "via Ko-fi". Karena pembayaran utama pindah ke web lewat PayPal atau kartu, kalimat ini perlu disetujui ulang pemilik.)
- Revisions: unlimited revisions during the sketch stage. Major changes after sketch approval may incur additional fees.
- Turnaround: regular commissions 1–2 weeks. Live2D models up to 1 month. TAT starts once payment and project details are confirmed. Rush orders may be available for an additional fee.
- Refund: all payments are strictly non refundable.

## 5. Fitur dan jalur order
| Fitur | Keterangan | Perlu simpan data? |
|---|---|---|
| Form brief order | Di `/start-an-order`: nama, email, kontak X atau Discord, layanan, ukuran atau paket, add-on, deskripsi karakter, link atau unggahan referensi, deadline. Layanan form (Tally atau Formspree) yang mendukung unggah file. Pilihan layanan form: belum ditentukan | Ya, di layanan form |
| Pembayaran PayPal dan kartu | Alur yang disarankan: klien kirim brief → Kinata cek dan konfirmasi total serta slot → klien bayar 100% di web lewat tombol atau link PayPal (kartu kredit atau debit bisa lewat PayPal tanpa akun). Ko-fi tetap ada sebagai pilihan. Tidak ada pemrosesan kartu di server sendiri. Akun PayPal Business dan tombolnya dibuat pemilik sendiri, Claude Code hanya memasang tombol atau link yang diberikan | Tidak, diurus PayPal |
| Status slot komisi | Baris "Commissions: OPEN / CLOSED · X slots left" di beranda dan halaman order, diubah lewat satu baris di satu file. Caranya ditulis di README.md | Tidak |
| Langkah order | 4 langkah: Choose → Send your brief → Pay → Sketch, revise, deliver | Tidak |
| Galeri dengan filter dan tampilan besar | Live2D, Mascot, Illustration, YCH. Setiap karya tetap tag `img` dengan alt | Tidak |
| Fitur unggulan 1: Skyroom Radio | Pemutar musik kecil di hero. Tombol Play/Pause, judul lagu, equalizer bergerak, dan maskot melayang lebih cepat saat musik diputar. Tidak pernah diputar otomatis. Musiknya pakai file lagu atau BGM milik pemilik. File musik: belum ada, jadi sementara pakai nada contoh dari Web Audio seperti di `desain-kasar/` | Tidak |
| Fitur unggulan 2: Langit yang hidup | Awan bergerak pelan, maskot (crop dari sheet Sakuno, Volty, Yuna) melayang, model di hero "bernapas", kartu maskot terangkat saat disentuh. Live2D di beranda: pilih nama model untuk ganti tampilan besar. Di web jadi, tampilan besar diganti video preview rigging yang diputar berulang tanpa suara. Semua gerak berhenti kalau perangkat pengunjung memakai pengaturan kurangi gerak | Tidak |
| Tautan kontak | X/Twitter dan Discord di header atau footer dan halaman order. Handle dan link: belum ada | Tidak |

## 6. Gaya visual
- Warna: biru langit #9ED8F5, kertas #FFFDF7, tinta navy #1E2A4A (teks dan garis), coral #E8604F (tombol utama), butter #FFD45C (sorotan dan tombol play), blush #FFE9E4 dan krem #FFF3C7 (latar bagian).
- Huruf: judul Dela Gothic One, isi Zen Maru Gothic (Google Fonts). Dipakai untuk teks Latin saja, tanpa huruf Jepang.
- Kesan: ceria, rapi seperti majalah, hangat seperti meja kerja.
- Contoh web artist yang disukai: belum ada.
- Arah desain: "cheerful, editorial, cosy". Warna diambil dari model sheet Kina dan latar sheet maskot. Elemen khas: jendela langit dengan awan bergerak, garis navy tebal 3px dengan sudut membulat, dan Skyroom Radio.
- Desain kasar yang disetujui: Versi 2 "Skyroom Radio" di folder `desain-kasar/`. Urutan beranda: header di atas langit → hero (status slot, judul "A little skyroom where characters learn to move.", intro, tombol, Skyroom Radio, model Kina dengan 3 maskot melayang) → Live2D models (pemilih model) → Mascots (6 kartu) → review Valdwynn dan ajakan order → footer.
- Catatan koreksi: teks bahasa Inggris saja, tanpa huruf Jepang. Beranda fokus Live2D dan Mascot. Tema langit dengan gerak dan musik.
- Nilai kedekatan terakhir (skala 1–10): belum diberikan.

## 7. Bahan
| Bahan | Status | Lokasi file |
|---|---|---|
| Karya Live2D (12 sheet) | Ada | `D:\KINATA\Website\ASSET\Live2d Model\` |
| Karya Mascot (10 sheet) | Ada | `D:\KINATA\Website\ASSET\Mascot Design\` |
| Anime Illustration (11) | Ada | `D:\KINATA\Website\ASSET\Anime Illustration\` |
| YCH GTA 6 (8) | Ada | `D:\KINATA\Website\ASSET\YCH GTA 6\` |
| YCH Boba Book (16) | Ada, belum ada harga | `D:\KINATA\Website\ASSET\YCH Boba Book\` |
| Video preview rigging (3, 62–225 MB) | Ada, perlu dikompres jadi loop pendek tanpa suara | `D:\KINATA\Website\ASSET\Preview Rigging\` |
| Harga, layanan, ToS | Ada | `D:\KINATA\Website\DESKRIPSI & TOS\DESKRIPSI KINATARTS.docx` |
| Review klien (35 screenshot) | Ada, dari Jun–Okt 2026. Kutip singkat, tanpa menyebut platform asalnya | `D:\KINATA\Website\REVIEW CLIENT\` |
| Logo dan foto profil | Belum ada (sementara memakai teks "Kinatarts") | — |
| Bio dan cerita About | Belum ada (draf dari blueprint ini, dicek pemilik) | — |
| FAQ | Belum ada (draf dari ToS, dicek pemilik) | — |
| File musik untuk Skyroom Radio | Belum ada | — |
| Handle X, link Discord, link Ko-fi, akun PayPal | Belum ada | — |

## 8. Teknologi dan tempat tayang
- Tingkat web: 2, statis dengan layanan (form brief dari layanan form, pembayaran lewat PayPal dan Ko-fi). Tidak perlu server sendiri.
- Yang mengganti isi: lewat Claude Code (belum ditanyakan, anggapan awal).
- Hosting: belum ditentukan. Pilihan yang ditawarkan di Tahap 7: Cloudflare Pages, Rumahweb (paket dengan SSH), atau VPS Hostinger.
- Akses Claude Code ke hosting: belum ditentukan.
- Email domain: belum ditentukan.
- Video: belum ditentukan. Video preview rigging dikompres dulu. Kalau memilih Cloudflare, video disematkan dari YouTube atau Vimeo.
- Domain: belum ada.
- Form dan fitur data: layanan form untuk brief (belum dipilih). Pembayaran di PayPal.
- Crawler AI: belum ditentukan. Usulan: izinkan pencarian AI, tolak pelatihan model. Googlebot tidak diblokir.

## 9. Rencana tahap
| No | Tahap | Status |
|---|---|---|
| 1 | Menyiapkan proyek dan semua halaman | Selesai 2026-12-04, menunggu dicek pemilik |
| 2 | Kerangka dan tampilan halaman lain | Belum |
| 3 | Isi halaman | Belum |
| 4 | Fitur (form brief, PayPal, galeri, Skyroom Radio, video rigging) | Belum |
| 5 | Rapi di HP | Belum |
| 6 | SEO dasar dan kecepatan | Belum |
| 7 | Tayang | Belum |
| 8 | Domain | Belum |
| 9 | Daftar ke Google dan cek indeks | Belum |
| 10 | Panduan merawat | Belum |

## 10. Catatan keputusan
- 2026-12-04 Tema "A Little Skyroom" dengan desain Versi 2 "Skyroom Radio" karena pemilik ingin tema langit dengan gerak dan musik.
- 2026-12-04 Semua teks publik berbahasa Inggris tanpa huruf Jepang, karena permintaan pemilik dan pasar global (USD).
- 2026-12-04 Beranda fokus Live2D dan Mascot, karena permintaan pemilik.
- 2026-12-04 Order dan pembayaran utama di web (PayPal atau kartu), Ko-fi opsional, kontak lewat X dan Discord, VGen tidak disebut, karena permintaan pemilik.
- 2026-12-04 Pembayaran lewat PayPal (tombol atau link), bukan pemrosesan kartu sendiri, supaya web tetap statis dan aman.

## 11. Catatan perubahan
- 2026-12-04 Blueprint dibuat dari chat. Desain kasar Versi 2 disimpan di `desain-kasar/`.
- 2026-12-04 Tahap 1 dikerjakan Claude Code: bahan disalin ke `bahan/`; 7 halaman + halaman 404 dibuat di `site/` (beranda, gallery, commission-prices, commission-terms, faq, the-skyroom, start-an-order) mengikuti desain kasar Versi 2; 82 gambar karya dikecilkan ke maksimal 1600px JPG (data tersembunyi ikut terhapus saat dikompres) di `site/works/`; menu dan footer disimpan di `bagian-bersama/` dan disalin ke semua halaman dengan `rakit.ps1`; pratinjau lokal lewat `pratinjau.ps1` (http://localhost:8080).
- 2026-12-04 Gambar disimpan sebagai JPG, belum WebP, karena laptop belum punya alat pembuat WebP. Bisa diubah ke WebP di Tahap 6.
- 2026-12-04 Video preview rigging belum dipasang karena laptop belum punya alat kompres video (ffmpeg). Beranda sementara memakai gambar model sheet.
- 2026-12-04 Tidak dipasang di Gallery (menunggu keputusan pemilik): YCH Boba Book (belum ada harga) dan `LAYOUT SKEB (2).png` (tampak seperti render 3D, perlu dicek apakah ini karya Kinata). Tiga gambar YCH GTA 6 tanpa nama klien (Luca, IMG_5292, FANART) dipasang dengan keterangan umum.
- 2026-12-04 Kalimat Payment di Terms ditulis "100% upfront payment before work begins" ditambah cara bayar PayPal/kartu atau Ko-fi. Menunggu persetujuan pemilik.
- 2026-12-04 Draf yang perlu dicek pemilik: cerita About, kutipan review (nama klien tidak disebut kecuali Valdwynn), dan 8 FAQ. Hak pakai komersial untuk Live2D belum ada di dokumen, jadi ditulis `[commercial use terms to be confirmed]`.
- 2026-12-04 Git dipasang atas persetujuan pemilik, repo lokal dibuat (cabang `main`), dan commit pertama disimpan. Folder `bahan/` tidak ikut masuk repo karena besar. Belum terhubung ke GitHub.
- 2026-12-04 Form brief belum tersambung ke layanan form (Tally atau Formspree belum dipilih). Saat dikirim, form menampilkan pesan agar klien menghubungi lewat X atau Discord.
