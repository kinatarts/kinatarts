// DATA HARGA untuk estimator di Yet To Come Station. Semua dalam USD.
// Kalau harga berubah, ubah juga di halaman room, price-board.html, dan kartu "Starting prices" di beranda.
// Sumber resmi: bahan/DESKRIPSI & TOS/Price list and TOS.md
//
// Format add-on: [nama, harga, "from" (true = harga mulai), jumlah maksimal]
var priceList = [
  { name: 'Live2D model art', room: 'Euphoria Studio',
    sizes: [['Bust up', 150], ['Half body', 250], ['Full body', 400]],
    addons: [['Extra expression', 30, false, 9], ['Extra mascot/pet', 75, false, 3], ['Extra hairstyle', 75, false, 3], ['Extra outfit', 100, false, 3],
             ['Basic rigging (bust up)', 165, false, 1], ['Standard rigging (half body)', 220, false, 1], ['Advance rigging (full body)', 300, false, 1], ['VBridger', 300, false, 1]] },
  { name: 'Rigging only', room: 'Magic Shop Workshop',
    sizes: [['Basic · bust up', 165], ['Standard · half body', 220], ['Advance · full body', 300]],
    addons: [['VBridger', 300, false, 1]] },
  { name: 'Mascot design', room: 'Anpanman Mascot Lab',
    sizes: [['Front', 55], ['Front and back', 85], ['Front, back and side', 125]],
    addons: [['Rigging', 100, false, 1], ['Animation', 80, false, 1], ['Accessories (wings, horn, etc.)', 15, false, 9], ['Extra expression', 10, false, 9]] },
  { name: 'Anime illustration', room: 'Serendipity Gallery',
    sizes: [['Headshot', 60], ['Bust up', 70], ['Half body', 80], ['Full body', 110]],
    addons: [['Additional character', 60, false, 5], ['Background simple', 40, false, 1], ['Background medium', 80, false, 1], ['Background complex', 130, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Couple illustration', room: 'Serendipity Gallery',
    sizes: [['2 bust up', 100], ['2 half body', 125], ['2 knee up', 160], ['2 full body', 185]],
    addons: [['Background simple', 40, false, 1], ['Background complex', 130, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Simple illustration', room: 'Serendipity Gallery',
    sizes: [['Headshot', 30], ['Bust up', 35], ['Half body', 45], ['Knee up', 50], ['Full body', 60]],
    addons: [['Background simple', 10, false, 1], ['Background complex', 20, true, 1], ['Animation', 80, false, 1]] },
  { name: 'Skeb illustration', room: 'Serendipity Gallery',
    sizes: [['Headshot', 35], ['Bust up', 40], ['Half body', 55], ['Full body', 80]],
    addons: [['Background simple', 40, false, 1], ['Background detail', 70, true, 1], ['Background complex', 130, false, 1], ['PSD file', 20, false, 1], ['Animated', 60, false, 1]] },
  { name: 'GTA 6 YCH', room: 'Paradise Corner',
    sizes: [['Base', 45]],
    addons: [['Accessories (wings, horn, etc.)', 15, false, 9], ['Extra expression', 10, false, 9], ['Tattoo', 5, false, 9]] },
  { name: 'YCH Boba Book', room: 'Paradise Corner',
    sizes: [['Base', 55]],
    addons: [['Accessories', 15, false, 9], ['Day and night light', 20, false, 1], ['Animation', 80, false, 1]] }
];
