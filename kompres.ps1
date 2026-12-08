# Mengecilkan karya dari bahan/ASSET ke site/works (JPG maksimal 1600px + versi -small 680px).
# Data tersembunyi di gambar (lokasi, kamera, dll.) ikut terhapus karena gambar digambar ulang.
# Jalankan:  powershell -ExecutionPolicy Bypass -File kompres.ps1
# Karya baru: taruh di subfolder ASSET yang sesuai, salin ke bahan/ASSET, lalu jalankan skrip ini.
Add-Type -AssemblyName System.Drawing
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $here 'bahan\ASSET'
$out  = Join-Path $here 'site\works'

# Subfolder ASSET -> folder di site/works
$folders = [ordered]@{
  'Live2d Model'                         = 'live2d'
  'Mascot Design'                        = 'mascot'
  'Anime Illustration\Illustrations'     = 'anime'
  'Anime Illustration\Couple Illustration' = 'couple'
  'Anime Illustration\Simple Color'      = 'simple'
  'Anime Illustration\SKEB'              = 'skeb'
  'YCH GTA 6'                            = 'gta6'
  'YCH Boba Book'                        = 'boba'
}
# Nama file khusus (kalau nama asli terlalu panjang atau berisi catatan pribadi)
$rename = @{
  'Sketch Anime Illustration RimiEcho - IKMA S3 OPTIMASI' = 'rimi-echo-sketch'
  'Vsilvermoon-skets-rev1(1)' = 'vsilvermoon'
}

$jpg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$prm = New-Object System.Drawing.Imaging.EncoderParameters 1
$prm.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 84L

function Save-Resized($img, [int]$max, [string]$path) {
  $scale = [Math]::Min(1.0, $max / [double][Math]::Max($img.Width, $img.Height))
  $w = [int][Math]::Round($img.Width * $scale); $h = [int][Math]::Round($img.Height * $scale)
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.Clear([System.Drawing.Color]::FromArgb(255, 247, 248, 255))   # Cloud White di bawah bagian transparan
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($img, 0, 0, $w, $h)
  $bmp.Save($path, $jpg, $prm)
  $g.Dispose(); $bmp.Dispose()
  "$w x $h"
}

foreach ($f in $folders.Keys) {
  $dest = Join-Path $out $folders[$f]
  New-Item -ItemType Directory -Force $dest | Out-Null
  Get-ChildItem (Join-Path $src $f) -File | Where-Object { $_.Extension -match '^\.(png|jpe?g)$' } | ForEach-Object {
    $base = $_.BaseName.Trim()
    if ($rename.ContainsKey($base)) { $slug = $rename[$base] }
    else {
      $s = $base -replace ' Model$', ''
      $slug = ($s.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')
    }
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    $big = Save-Resized $img 1600 (Join-Path $dest "$slug.jpg")
    $null = Save-Resized $img 680 (Join-Path $dest "$slug-small.jpg")
    $img.Dispose()
    "$($folders[$f])/$slug.jpg  $big"
  }
}
