// DATA HARGA untuk estimator di Yet To Come Station. Semua dalam USD.
// Kalau harga berubah, ubah juga di halaman room, price-board.html, dan kartu "Starting prices" di beranda.
// Sumber resmi: bahan/DESKRIPSI & TOS/Price list and TOS.md
//
// Format add-on: [nama, harga, "from" (true = harga mulai), jumlah maksimal]
// time = perkiraan waktu kerja (tampil di kartu tier), includes = daftar "Every tier includes"
var priceList = [
  { name: 'Live2D model art', room: 'Euphoria Studio', time: 'Up to 1 month',
    sizes: [['Bust up', 150], ['Half body', 250], ['Full body', 400]],
    includes: ['Neutral + 3 facial expressions', 'JPG and PNG (with transparency)', 'Artboard up to 6000px, 300 DPI', 'Moc3 for rigging', 'Streaming use (merch license: +100% of model price)'],
    addons: [['Extra expression', 30, false, 9], ['Extra mascot/pet', 75, false, 3], ['Extra hairstyle', 75, false, 3], ['Extra outfit', 100, false, 3],
             ['Basic rigging (bust up)', 165, false, 1], ['Standard rigging (half body)', 220, false, 1], ['Advance rigging (full body)', 300, false, 1], ['VBridger', 300, false, 1]] },
  { name: 'Rigging only', room: 'Magic Shop Workshop', time: 'Up to 1 month',
    sizes: [['Basic · bust up', 165], ['Standard · half body', 220], ['Advance · full body', 300]],
    includes: ['Rigging for your Live2D model', 'VBridger available as an add-on ($300)'],
    addons: [['VBridger', 300, false, 1]] },
  { name: 'Mascot design', room: 'Anpanman Mascot Lab', time: '1–2 weeks',
    sizes: [['Front', 55], ['Front and back', 85], ['Front, back and side', 125]],
    includes: ['JPG and PNG (with transparency)', 'Commercial use'],
    addons: [['Rigging', 100, false, 1], ['Animation', 80, false, 1], ['Accessories (wings, horn, etc.)', 15, false, 9], ['Extra expression', 10, false, 9]] },
  { name: 'Anime illustration', room: 'Serendipity Gallery', time: '1–2 weeks',
    sizes: [['Headshot', 60], ['Bust up', 70], ['Half body', 80], ['Full body', 110]],
    includes: ['JPG and PNG (with transparency)', 'Full rendered', 'Commercial use', 'Unlimited revisions for sketch'],
    addons: [['Additional character', 60, false, 5], ['Background simple', 40, false, 1], ['Background medium', 80, false, 1], ['Background complex', 130, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Couple illustration', room: 'Serendipity Gallery', time: '1–2 weeks',
    sizes: [['2 bust up', 100], ['2 half body', 125], ['2 knee up', 160], ['2 full body', 185]],
    includes: ['JPG and PNG (with transparency)', 'Full rendered', 'Commercial use', 'Unlimited revisions for sketch'],
    addons: [['Background simple', 40, false, 1], ['Background complex', 130, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Simple illustration', room: 'Serendipity Gallery', time: '1–2 weeks',
    sizes: [['Headshot', 30], ['Bust up', 35], ['Half body', 45], ['Knee up', 50], ['Full body', 60]],
    includes: ['JPG and PNG (with transparency)', 'Full rendered', 'Commercial use', 'Unlimited revisions'],
    addons: [['Background simple', 10, false, 1], ['Background complex', 20, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Skeb illustration', room: 'Serendipity Gallery', time: '1–2 weeks',
    sizes: [['Headshot', 35], ['Bust up', 40], ['Half body', 55], ['Full body', 80]],
    includes: ['JPG and PNG (with transparency)', 'Full rendered', 'MP4/MOV for animated pieces', 'Commercial use'],
    addons: [['Background simple', 40, false, 1], ['Background detail', 70, true, 1], ['Background complex', 130, false, 1], ['PSD file', 20, false, 1], ['Animated', 60, false, 1]] },
  { name: 'GTA 6 YCH', room: 'Paradise Corner', time: '1–2 weeks',
    sizes: [['Base', 45]],
    includes: ['Minor edits: hairstyle, eye colour, small features', 'JPG and PNG', 'Commercial use', 'Unlimited revision'],
    addons: [['Accessories (wings, horn, etc.)', 15, false, 9], ['Extra expression', 10, false, 9], ['Tattoo', 5, false, 9]] },
  { name: 'YCH Boba Book', room: 'Paradise Corner', time: '1–2 weeks',
    sizes: [['Base', 55]],
    includes: ['JPG and PNG (with transparency)', 'Commercial use', 'Unlimited revisions', '3000 × 1000 px, custom sizes available'],
    addons: [['Accessories', 15, false, 9], ['Day and night light', 20, false, 1], ['Animation', 80, false, 1]] }
];
