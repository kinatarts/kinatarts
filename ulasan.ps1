# Menyusun kartu review di site/spring-day-memory-garden.html dari data/reviews.json.
# Jumlah review dan rata-rata cangkir dihitung otomatis, tidak pernah ditulis manual.
# Jalankan:  powershell -ExecutionPolicy Bypass -File ulasan.ps1
# (Di Tahap 4 review akan dibaca dari Google Sheet; skrip ini untuk data awal.)
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object System.Text.UTF8Encoding $false

# Review yang belum tampil (menunggu keputusan pemilik). id 20 menyebut platform lama.
$pending = @(20)

$all = [IO.File]::ReadAllText("$here\data\reviews.json", $utf8) | ConvertFrom-Json
$shown = @($all | Where-Object { $pending -notcontains $_.id })
$rated = @($shown | Where-Object { $_.rating -is [int] -or $_.rating -is [double] -or $_.rating -is [long] })
$avg = if ($rated.Count) { [Math]::Round((($rated | Measure-Object rating -Sum).Sum / $rated.Count), 1) } else { 0 }

function Esc([string]$s) { [System.Net.WebUtility]::HtmlEncode($s) }
function Cups([double]$n, [string]$size) {
  $full = [int][Math]::Round($n)
  $out = ''
  for ($k = 1; $k -le 5; $k++) {
    $id = if ($k -le $full) { 'cup-on' } else { 'cup-off' }
    $out += "<svg viewBox=""0 0 24 24"" aria-hidden=""true""><use href=""#$id""/></svg>"
  }
  "<div class=""cups $size"">$out"
}

$tints = '#CFE4FF', '#BFF0DA', '#FFE3D1', '#FFF1B8', '#E2D6FA', '#FFE6EF'
$avgText = $avg.ToString('0.0', [Globalization.CultureInfo]::InvariantCulture)
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('  <div class="rv-summary">')
[void]$sb.AppendLine('    <div style="flex:1 1 260px">')
[void]$sb.AppendLine('      <p class="k">Little memories from our clients &#9825;</p>')
[void]$sb.AppendLine("      <p class=""big"">$($shown.Count) happy memories and counting!</p>")
[void]$sb.AppendLine('      <p>Made with love, appreciated with matcha.</p>')
[void]$sb.AppendLine('    </div>')
[void]$sb.AppendLine("    <div role=""img"" aria-label=""Average $avgText out of 5 matcha cups"">")
[void]$sb.AppendLine("      $(Cups $avg 'cups-lg')</div>")
[void]$sb.AppendLine("      <p style=""font-weight:700;margin-top:4px"">$avgText/5 cups &middot; from $($rated.Count) rated reviews</p>")
[void]$sb.AppendLine('    </div>')
[void]$sb.AppendLine('  </div>')
[void]$sb.AppendLine('  <div class="rv-grid">')
$i = 0
foreach ($r in $shown) {
  $tint = $tints[$i % $tints.Count]
  $later = if ($i -ge 9) { ' is-later' } else { '' }
  $name = if ($r.name) { Esc $r.name } else { 'Anonymous client' }
  [void]$sb.AppendLine("    <article class=""rv$later"" style=""--d:$tint"">")
  [void]$sb.AppendLine("      <div class=""rv-top""><b>$name</b><span>$(Esc $r.date)</span></div>")
  if ($r.service) { [void]$sb.AppendLine("      <span class=""rv-svc"">$(Esc $r.service)</span>") }
  if ($rated -contains $r) {
    [void]$sb.AppendLine("      <div role=""img"" aria-label=""$($r.rating) out of 5 matcha cups"">$(Cups $r.rating 'cups-sm')<span class=""rv-rate"">$($r.rating)/5 cups</span></div></div>")
  }
  [void]$sb.AppendLine("      <p>$(Esc $r.text)</p>")
  # Tag pilihan klien (Professional, Great value, ...) sebagai label kecil
  $tags = @($r.tags | Where-Object { $_ })
  if ($tags.Count) {
    $li = ($tags | ForEach-Object { "<li>$(Esc $_)</li>" }) -join ''
    [void]$sb.AppendLine("      <ul class=""rv-tags"" aria-label=""What this client liked"">$li</ul>")
  }
  [void]$sb.AppendLine('    </article>')
  $i++
}
[void]$sb.AppendLine('  </div>')

$page = "$here\site\spring-day-memory-garden.html"
$html = [IO.File]::ReadAllText($page, $utf8)
$html = [regex]::Replace($html, '(<!-- REVIEW:START[^>]*-->)[\s\S]*?(<!-- REVIEW:END -->)', { param($m) $m.Groups[1].Value + "`r`n" + $sb.ToString() + $m.Groups[2].Value })
[IO.File]::WriteAllText($page, $html, $utf8)
"ulasan: $($shown.Count) review tampil, $($all.Count - $shown.Count) menunggu, rata-rata $avgText dari $($rated.Count) yang punya rating"
