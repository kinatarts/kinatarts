# Kinatarts — Soraoto Town

Website portofolio dan jalur order untuk Kinata (Kinatarts), dibuat seperti kota kecil ilustrasi bernama **Soraoto Town** dengan 10 tempat. Layanan: Live2D model, rigging, mascot design, anime illustration (anime, couple, simple, Skeb), dan YCH (GTA 6, Boba Book). Teks publik berbahasa Inggris, harga dalam USD.

- Alamat web: belum tayang (hosting dan domain belum ditentukan)
- Hosting: belum ditentukan (pilihan di Tahap 7: Cloudflare Pages, Rumahweb dengan SSH, atau VPS Hostinger)
- Domain: belum ada
- Email domain: belum ada
- Git: terpasang (2.56.1) sejak 2026-12-04. Repo lokal di folder ini, cabang `main`, terhubung ke GitHub sejak 2026-12-19: https://github.com/kinatarts/kinatarts (remote `origin`). Login GitHub disimpan oleh Git Credential Manager di laptop. Untuk mengunggah perubahan berikutnya: `git push` (hanya dengan persetujuan pemilik). Nama penyimpan "Kinata" dengan email sementara `kinatarts@localhost` (hanya di repo ini); commit dengan email ini tidak tertaut ke akun GitHub, bisa diganti ke email noreply GitHub kalau mau.

**Web tayang:** https://kinatarts.pages.dev (Cloudflare Pages). Setiap push ke GitHub otomatis memperbarui web.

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
| `site/video/` | Video preview rigging Kina dan Calvin (dari `bahan/video-web/`, sekitar 30 detik, 720p, tanpa suara) dan gambar sampulnya, dipakai di Magic Shop Workshop |
| `site/music/` | Lagu tema `soraoto-mikrokosmos.ogg` (cadangan `.mp3`), placeholder buatan AI |
| `bagian-bersama/` | Menu atas (`header.html`, termasuk menu "Town map") dan footer (`footer.html`), sumber untuk semua halaman |
| `data/reviews.json` | 42 review klien (teks asli, jangan diubah), termasuk `tags` (pilihan klien seperti Professional, Great value). Sumber kartu review |
| `site/admin.html`, `site/admin.js` | Dashboard order `/admin` (hanya untuk pemilik, dikunci Cloudflare Access). Di laptop menampilkan data contoh |
| `functions/` | Kode server kecil untuk Cloudflare Pages: `api/order.js` (menerima brief) dan `api/admin/orders.js` (data untuk dashboard). Tidak jalan di pratinjau laptop |
| `lib/` | Alat bersama untuk `functions/`: `access.js` (memeriksa login Cloudflare Access), `util.js` |
| `db/schema.sql` | Susunan tabel order untuk database Cloudflare D1 |
| `apps-script/orders.gs` | Cadangan: penerima brief versi Google Sheet (tidak dipakai kalau memilih dashboard web) |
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
Teks ini muncul di bagian atas semua halaman. Kalau mengubahnya, ubah juga teks yang sama di `bagian-bersama/header.html` lalu jalankan `rakit.ps1` (teks itu yang tampil kalau JavaScript mati). Status sekarang (2026-12-19): "Commissions OPEN". Bisa juga minta ke Claude Code: "ubah status slot jadi OPEN, 3 slot".

## Cara mengganti karya, teks, dan harga
Minta ke Claude Code dengan bahasa biasa, misalnya:
- "Aku menambah model Live2D baru di ASSET\Live2d Model. Pasang di Euphoria Studio."
- "Ubah harga Mascot Front jadi $60."
- "Ganti tautan Discord di footer dengan link server baru."

Karya baru: taruh di subfolder ASSET yang sesuai, salin ke `bahan/ASSET`, lalu jalankan `powershell -ExecutionPolicy Bypass -File kompres.ps1`. Setelah itu gambar dipasang di halaman room (dengan teks alternatif).

Harga muncul di beberapa tempat: halaman room layanannya, `price-board.html`, kartu "Starting prices" di beranda, dan data estimator `site/harga.js`. Claude Code harus mengubah semuanya sekaligus. Sumber resmi harga: `bahan/DESKRIPSI & TOS/Price list and TOS.md`.

Kalau menu atau footer diubah, ubah di `bagian-bersama/` lalu jalankan `powershell -ExecutionPolicy Bypass -File rakit.ps1`.

Kalau review di `data/reviews.json` berubah, jalankan `powershell -ExecutionPolicy Bypass -File ulasan.ps1`. Review id 20 sengaja belum tampil (menyebut platform lama); daftar review yang ditahan ada di baris `$pending` di skrip itu. Tag pilihan klien (`tags`) tampil sebagai label kecil di bawah teks review; review tanpa tag tampil tanpa label.

**Mata uang:** pengunjung bisa memilih dari 157 mata uang di menu atas. Harga resmi dan pembayaran tetap USD; angka "≈" di sebelahnya hanya perkiraan dari kurs harian. Kamu cukup mengubah harga USD seperti biasa, perkiraannya ikut sendiri.

**Label di peta kota:** posisi tiap label ada di `site/index.html`, angka `--x` (kiri-kanan, 0 sampai 1440) dan `--y` (atas-bawah, 0 sampai 900) di baris `class="spot"`.

**Video rigging:** dua video di Magic Shop Workshop berputar sendiri tanpa suara dan berulang, dengan tombol kontrol. Kalau pengunjung memakai pengaturan kurangi gerak, video diam dan hanya gambar sampul yang tampil. Untuk mengganti video: taruh file baru di `site/video/` dengan nama yang sama (`rig-kina.mp4`, `rig-calvin.mp4`, sampul `.jpg`).

## Yang masih "belum ada"
- Jumlah slot komisi (status sekarang "Commissions OPEN" tanpa angka slot)
- Form review di web yang tersambung ke Sheet "Kinatarts Reviews" (perlu akun Cloudflare untuk Turnstile)
- Form brief otomatis + dashboard order `/admin`: kode siap, aktif setelah web tayang di Cloudflare Pages (langkah "Dashboard order" di bawah). Sampai itu web memakai cara lama (Copy my brief + DM)
- PayPal Smart Buttons: Client ID app "Kinatarts" terpasang 2026-12-23, menunggu tes pembayaran sungguhan
- Logo: diputuskan pemilik 2026-12-19 tetap memakai wordmark teks "Kinatarts", tidak perlu logo gambar

## Fitur yang sudah jalan (Tahap 4, putaran 1)
- **Opening:** muncul sekali per pengunjung di beranda, selalu ada tombol "Skip intro". Untuk melihatnya lagi di laptopmu: buka beranda, tekan F12 → Console, ketik `localStorage.removeItem('soraoto-opening-seen')`, lalu muat ulang halaman.
- **Music player:** tombol "♫ Play Music" di menu atas semua halaman. Tidak pernah menyala sendiri pada kunjungan pertama. Setelah pengunjung menyalakannya, status (nyala, volume, bisu, posisi lagu) diingat saat pindah halaman. Kalau browser menahan suara, player menampilkan "Tap ▶ to keep listening". Lagu diganti dengan menaruh file baru bernama sama di `site/music/`, lalu hapus tulisan "Music: placeholder theme" di `bagian-bersama/header.html` dan jalankan `rakit.ps1`.
- **Estimator harga:** di Yet To Come Station. Pilih layanan → ukuran → add-on (− dan +), total langsung muncul di tiket. Add-on "from" ditandai "starting estimate". Ringkasan tiket ikut terkirim bersama form brief (kolom `ticket` dan `estimate_usd`). Harga diambil dari `site/harga.js`.

## Pembayaran dan tautan sosial (Tahap 4, putaran 2)
- **Tautan:** X https://x.com/kinatarts, Ko-fi https://ko-fi.com/kinatarts, Discord (DM) https://discord.com/users/1386375317530214510. Tampil di footer semua halaman (sumber `bagian-bersama/footer.html`, lalu `rakit.ps1`), Mikrokosmos Room, Yet To Come Station, dan kotak review di Spring Day Garden.
- **Tombol PayPal (klasik):** di tiket "HOW PAYMENT WORKS" di Yet To Come Station. Membuka checkout PayPal di tab baru ke rusticsunsetstudio@gmail.com, USD, nominal dari estimator, nama pesanan dari pilihan estimator, dan kontak X/Discord klien di kolom "Contact". Email ini terlihat di kode web.
- **Tombol Ko-fi:** membuka halaman komisi `ko-fi.com/kinatarts/commissions`. Klien memilih komisi yang cocok dengan tiketnya; kalau tidak ada yang cocok, diminta DM dulu. Link Ko-fi di footer tetap ke halaman profil.
- **Kapan tombol aktif:** hanya setelah nama, email, kontak, cerita karakter terisi dan TOS dicentang. Kalau JavaScript mati, yang tampil hanya ajakan menghubungi lewat X atau Discord.
- **Brief:** form belum punya layanan pengirim. Klien menekan "Copy my brief" lalu mengirim brief lewat DM X atau Discord setelah membayar. Cocokkan dengan kolom "Contact" di notifikasi PayPal.
- Email PayPal dan alamat Ko-fi diubah di bagian atas blok "Pembayaran" di `site/soraoto.js` (`PAYPAL_EMAIL`, `KOFI_URL`).
- **Kartu tier di estimator:** perkiraan waktu (`time`) dan daftar "Every tier includes" (`includes`) tiap layanan ada di `site/harga.js`. Ubah di sana kalau isi paket atau waktu kerja berubah.
- **Refund (keputusan 2026-12-09):** full refund kalau pesanan tidak bisa diterima; non-refundable setelah pesanan diterima dan pengerjaan dimulai. Teksnya ada di `site/notice-board.html` (Refund policy dan FAQ "Can I get a refund?") dan di kotak centang TOS `site/yet-to-come-station.html`. Kalau aturan berubah, ubah ketiganya sekaligus dan juga `Price list and TOS.md`.

## Google Sheet review (dibuat 2026-12-19)
- Nama: **Kinatarts Reviews** di Google Drive-mu: https://docs.google.com/spreadsheets/d/1Mh2kynSErEiKSCrAidqLcERPk40IpgWMltpOUij7z2Y/edit
- Tab `Reviews`: 42 review dari `data/reviews.json` (41 Approved, id 20 Pending). Ubah kolom **Status** lewat dropdown: Approved (tampil), Pending (belum dicek), Hidden (disimpan tapi tidak tampil). Jangan ubah teks review klien.
- Tab `Cara pakai`: ringkasan jumlah review dan rata-rata cangkir yang dihitung otomatis, plus petunjuk singkat.
- Belum tersambung ke web: halaman Spring Day Memory Garden masih memakai `data/reviews.json` lewat `ulasan.ps1`. Langkah berikutnya: form review di web yang mengirim ke Sheet ini (Google Apps Script) dan web yang membaca baris Approved, plus Cloudflare Turnstile anti-spam.

## Dashboard order di web sendiri (pilihan pemilik 2026-12-19)
Brief dari tombol "Send my brief" disimpan di database Cloudflare D1, lalu kamu lihat dan kelola di `https://<alamat-web>/admin`. Isinya: daftar order terbaru, filter status (Open, New, Accepted, Paid, In progress, Done, Declined), pencarian, ganti status lewat dropdown, detail brief, catatan pribadi, tombol email ke klien, dan catatan pembayaran PayPal. Halaman `/admin` dan datanya dikunci **Cloudflare Access**: untuk masuk, login dengan akun Cloudflare pemilik. Tidak ada password di kode.

Pratinjau tampilan di laptop: buka http://localhost:8080/admin (memakai data contoh, bukan order sungguhan). Fitur sungguhannya baru jalan setelah web tayang di Cloudflare Pages, karena laptop tidak bisa menjalankan `functions/`.

Cara memasang (sekali saja, dikerjakan bersama Claude Code saat Tahap 7):
1. Buat akun Cloudflare (gratis). **Workers & Pages → Create → Pages → Connect to Git**, pilih repo `kinatarts/kinatarts`. Build command: kosong. Build output directory: `site`. Root directory: kosong (supaya folder `functions/` ikut terbaca).
2. **Storage & Databases → D1 → Create**, beri nama `kinatarts`. Buka tab **Console**, tempel isi `db/schema.sql`, klik **Execute**.
3. Proyek Pages → **Settings → Bindings → Add → D1 database**. Variable name: `DB`, database: `kinatarts`.
4. Buka **Zero Trust** dari dasbor Cloudflare, pilih nama tim (misalnya `kinatarts`) dan paket Free. **Access → Applications → Add an application → Self-hosted**. Isi alamat web dengan dua path: `admin` dan `api/admin`. Policy: **Allow**, Include → **Emails** → emailmu. Login method: **Cloudflare** (bawaan; One-time PIN bisa ditambah di Zero Trust). Setelah disimpan, salin **Application Audience (AUD) Tag**.
5. Proyek Pages → **Settings → Variables and Secrets**, tambahkan (semuanya bukan rahasia): `ACCESS_TEAM` = nama tim dari langkah 4, `ACCESS_AUD` = AUD Tag, `ADMIN_EMAILS` = emailmu (boleh beberapa, pisahkan koma).
6. Minta Claude Code mengisi `ORDER_ENDPOINT = '/api/order'` di `site/soraoto.js`, lalu push.
7. Coba kirim satu brief di Yet To Come Station, lalu buka `/admin` dan pastikan order itu muncul.

**Notifikasi order baru di Discord:** setiap brief masuk, web mengirim pesan ke channel Discord pribadimu (Order ID, nama, tiket, perkiraan harga, link dashboard; email dan isi brief tidak ikut). Cara memasang: di server Discord pribadi, buka pengaturan channel → **Integrations → Webhooks → New Webhook → Copy Webhook URL**, lalu di Cloudflare proyek Pages → **Settings → Variables and Secrets → Add**, Type **Secret**, nama `DISCORD_WEBHOOK`, tempel alamatnya, Save, lalu deploy ulang. Alamat webhook itu rahasia: jangan ditulis di file atau chat. Kalau bocor, hapus webhook-nya di Discord dan buat yang baru. Kosong = tidak ada notifikasi, order tetap masuk.

**Halaman `/admin` terkunci sejak web tayang:** `functions/_middleware.js` menjawab "tidak ditemukan" (404) untuk siapa pun yang belum login lewat Cloudflare Access. Semua langkah di atas sudah terpasang 2026-12-23. Cara masuk: buka https://kinatarts.pages.dev/admin, klik tombol **Cloudflare**, lalu login dengan akun Cloudflare pemilik (berlaku 24 jam). Mengganti email: ubah di dua tempat, policy "Kinata only" di Zero Trust dan variabel `ADMIN_EMAILS` di proyek Pages, lalu deploy ulang. Contoh tampilan tetap ada di http://localhost:8080/admin. Alamat yang dijaga ada di `site/_routes.json`.

Pengaman tambahan: kalau satu saja pengaturan di langkah 5 kosong atau salah, data admin selalu ditolak (bukan terbuka). Formulir publik punya jebakan bot; Cloudflare Turnstile bisa ditambah nanti bersama form review.

## Cadangan: form brief ke Google Sheet "Kinatarts Orders"
Tidak dipakai selama memilih dashboard web. Disimpan kalau suatu saat ingin pindah ke Sheet.
Sheet: https://docs.google.com/spreadsheets/d/1c37GKgdd9RNlPBZAksrePT84VAVvxLNQMobjvKbMRy4/edit (tab `Orders` dan `Cara pakai`, zona waktu Asia/Jakarta). Skripnya ada di `apps-script/orders.gs`.

Kode web sudah siap, tapi baru aktif setelah skripnya dipasang. Caranya (sekali saja, sekitar 5 menit):
1. Buka Sheet "Kinatarts Orders", lalu menu **Extensions → Apps Script**.
2. Hapus isi `Code.gs`, tempel seluruh isi `apps-script/orders.gs`, lalu klik **Save** (ikon disket).
3. Klik **Deploy → New deployment**. Di "Select type" pilih **Web app**. Execute as: **Me**. Who has access: **Anyone**. Klik **Deploy**.
4. Google minta izin: klik **Authorize access**, pilih akunmu. Kalau muncul "Google hasn't verified this app", klik **Advanced → Go to ... (unsafe)**. Ini aman karena skripnya buatanmu sendiri, dan izinnya hanya untuk menulis ke Sheet ini dan mengirim email ke dirimu sendiri.
5. Salin **Web app URL** (berakhiran `/exec`) dan kirim ke Claude Code. URL itu ditaruh di `ORDER_ENDPOINT` di `site/soraoto.js`. URL ini bukan rahasia.

Setelah aktif: klien menekan "Send my brief", lalu brief masuk sebagai baris baru (Status **New**) dengan Order ID seperti `KNT-261219-AB12`, dan kamu dapat email pemberitahuan. Form lalu terkunci, Order ID tampil di tiket, dan tombol bayar menyala. Order ID ikut terkirim ke catatan PayPal, jadi gampang dicocokkan. Kalau pengiriman gagal, klien otomatis diarahkan ke cara lama (Copy my brief + DM).

Kalau skrip diubah nanti: Deploy → Manage deployments → ikon pensil → Version: **New version** → Deploy (URL tetap sama).

## PayPal Smart Buttons
**Terpasang 2026-12-23** dengan app Live "Kinatarts" di akun PayPal Business pemilik. Uang masuk ke akun itu. App `MyApp_Ko_fi` dan `MyApp_VGen_Co` di akun yang sama milik layanan lain, jangan dihapus. Kalau tombol resmi gagal dimuat, web otomatis kembali ke tombol PayPal klasik. Langkah di bawah hanya untuk mengganti akun.
Kode sudah siap di `site/soraoto.js` (`PAYPAL_CLIENT_ID`). Selama masih kosong, web memakai tombol PayPal klasik. Untuk mengaktifkannya:
1. Pastikan akun PayPal penerima sudah jadi akun **Business** (bisa di-upgrade gratis dari pengaturan akun PayPal).
2. Buka https://developer.paypal.com, login dengan akun itu, lalu buka **Apps & Credentials**. Pilih tab **Live** (bukan Sandbox), lalu **Create App** (atau pakai "Default Application").
3. Salin **Client ID** dan kirim ke Claude Code. Client ID memang publik dan aman ditaruh di web. **Jangan kirim "Secret"**, karena itu tidak dibutuhkan.

Setelah aktif: di tiket muncul tombol kuning "Pay with PayPal" dan hitam "Debit or Credit Card", nominal dan Order ID terisi otomatis, dan kolom Payment di dashboard order terisi setelah klien membayar. Tetap cocokkan dengan notifikasi PayPal sebelum mulai kerja. Kalau tombol resmi gagal dimuat, tombol klasik muncul sebagai cadangan.

## Hak pakai komersial Live2D (keputusan 2026-12-19)
Streaming dan konten (termasuk stream bermonetisasi) boleh. Merchandise dengan model perlu biaya lisensi tambahan 100% dari harga model. Teksnya ada di Notice Board (aturan + FAQ), Euphoria Studio (daftar Includes + catatan), `site/harga.js` (includes Live2D), dan `bahan/DESKRIPSI & TOS/Price list and TOS.md`.
