# Pratinjau web di laptop, supaya link tanpa .html (misalnya /gallery) bisa dicoba.
# Jalankan:  powershell -ExecutionPolicy Bypass -File pratinjau.ps1
# Lalu buka http://localhost:8080 di browser. Tekan Ctrl+C untuk berhenti.
param([int]$Port = 8080)
$root = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) 'site'
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8';
  '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'; '.webp'='image/webp'; '.svg'='image/svg+xml';
  '.mp4'='video/mp4'; '.ogg'='audio/ogg'; '.mp3'='audio/mpeg'; '.json'='application/json'; '.webm'='video/webm'; '.ico'='image/x-icon'; '.xml'='application/xml'; '.txt'='text/plain; charset=utf-8' }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Pratinjau jalan di http://localhost:$Port  (Ctrl+C untuk berhenti)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    $res = $ctx.Response
    if ($path -match '\.html$') {
      $clean = '/' + ($path -replace '(^|/)index\.html$','$1' -replace '\.html$','')
      $res.StatusCode = 301; $res.RedirectLocation = $clean; $res.Close(); continue
    }
    $file = Join-Path $root $path
    if ($path -eq '' -or (Test-Path $file -PathType Container)) { $file = Join-Path $file 'index.html' }
    elseif (-not (Test-Path $file -PathType Leaf) -and (Test-Path "$file.html" -PathType Leaf)) { $file = "$file.html" }
    $full = [IO.Path]::GetFullPath($file)
    if (-not $full.StartsWith($root) -or -not (Test-Path $full -PathType Leaf)) { $res.StatusCode = 404; $full = Join-Path $root '404.html' }
    $ext = [IO.Path]::GetExtension($full).ToLower()
    $res.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' })
    $bytes = [IO.File]::ReadAllBytes($full)
    $res.ContentLength64 = $bytes.Length
    # Permintaan HEAD (cek saja) tidak boleh diberi isi. Kalau browser menutup koneksi, abaikan.
    try { if ($ctx.Request.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) } } catch {}
    try { $res.Close() } catch {}
  }
} finally { $listener.Stop() }
