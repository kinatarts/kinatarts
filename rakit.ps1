# Menyalin menu (header) dan footer dari folder bagian-bersama ke semua halaman di site/.
# Jalankan setiap kali header.html atau footer.html diubah:  powershell -ExecutionPolicy Bypass -File rakit.ps1
# Halaman pengalihan (alamat lama) tidak punya header/footer, jadi dilewati.
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object System.Text.UTF8Encoding $false
$header = [IO.File]::ReadAllText("$here\bagian-bersama\header.html", $utf8).Trim()
$footer = [IO.File]::ReadAllText("$here\bagian-bersama\footer.html", $utf8).Trim()
Get-ChildItem "$here\site\*.html" | ForEach-Object {
  $html = [IO.File]::ReadAllText($_.FullName, $utf8)
  if ($html -notmatch '<header class="topbar">') { return }
  # tandai room yang sedang dibuka di menu Town map
  $link = if ($_.Name -eq 'index.html') { '/' } else { '/' + $_.BaseName }
  $h = $header.Replace("<li><a href=""$link"">", "<li><a href=""$link"" aria-current=""page"">")
  $html = [regex]::Replace($html, '<header class="topbar">[\s\S]*?</header>', { param($m) $h })
  $html = [regex]::Replace($html, '<footer class="foot">[\s\S]*?</footer>', { param($m) $footer })
  [IO.File]::WriteAllText($_.FullName, $html, $utf8)
  "rakit: $($_.Name)"
}
