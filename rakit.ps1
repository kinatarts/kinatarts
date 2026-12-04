# Menyalin menu (header) dan footer dari folder bagian-bersama ke semua halaman di site/.
# Jalankan setiap kali header.html atau footer.html diubah:  powershell -ExecutionPolicy Bypass -File rakit.ps1
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$header = Get-Content "$here\bagian-bersama\header.html" -Raw -Encoding UTF8
$footer = Get-Content "$here\bagian-bersama\footer.html" -Raw -Encoding UTF8
$active = @{ 'gallery.html'='/gallery'; 'commission-prices.html'='/commission-prices'; 'commission-terms.html'='/commission-terms'; 'faq.html'='/faq'; 'the-skyroom.html'='/the-skyroom' }
$utf8 = New-Object System.Text.UTF8Encoding $false
Get-ChildItem "$here\site\*.html" | ForEach-Object {
  $html = [IO.File]::ReadAllText($_.FullName, $utf8)
  $h = $header.Trim()
  if ($active.ContainsKey($_.Name)) {
    $link = $active[$_.Name]
    $h = $h.Replace("<a href=""$link"">", "<a href=""$link"" aria-current=""page"">")
  }
  $html = [regex]::Replace($html, '<header class="topbar">[\s\S]*?</header>', { param($m) $h })
  $html = [regex]::Replace($html, '<footer class="foot">[\s\S]*?</footer>', { param($m) $footer.Trim() })
  [IO.File]::WriteAllText($_.FullName, $html, $utf8)
  "rakit: $($_.Name)"
}
