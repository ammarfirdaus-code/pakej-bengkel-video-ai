# PASANG-WINDOWS.ps1 - pasang semua alat enjin video (Windows 10/11)
# Cara jalan (PowerShell, dari folder pakej):
#   powershell -ExecutionPolicy Bypass -File 00_PASANG\PASANG-WINDOWS.ps1
# Tambah -Remotion untuk pasang Remotion Skills (pilihan, tahap seterusnya).
# Selamat dijalankan berulang kali: alat yang sudah ada akan dilangkau.
param([switch]$Remotion)
$ErrorActionPreference = 'Continue'
$akar = Split-Path -Parent $PSScriptRoot
function Ada($c) { [bool](Get-Command $c -ErrorAction SilentlyContinue) }
function SegarPath { $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') }
function Tajuk($t) { Write-Host "`n== $t ==" -ForegroundColor Cyan }

if (-not (Ada winget)) {
  Write-Host "winget tiada. Buka Microsoft Store, kemas kini 'App Installer', kemudian jalankan semula skrip ini." -ForegroundColor Red
  exit 1
}

Tajuk "1/5 Alat asas (Git, Node.js, Python, FFmpeg, GitHub CLI)"
$alat = @(
  @{ nama='Git';         cmd='git';    id='Git.Git' },
  @{ nama='Node.js LTS'; cmd='node';   id='OpenJS.NodeJS.LTS' },
  @{ nama='Python 3.12'; cmd='py';     id='Python.Python.3.12' },
  @{ nama='FFmpeg';      cmd='ffmpeg'; id='Gyan.FFmpeg' },
  @{ nama='GitHub CLI';  cmd='gh';     id='GitHub.cli' }
)
foreach ($a in $alat) {
  if (Ada $a.cmd) { Write-Host ("[ada]    " + $a.nama) -ForegroundColor Green }
  else {
    Write-Host ("[pasang] " + $a.nama + " ...") -ForegroundColor Yellow
    winget install --id $a.id -e --source winget --accept-package-agreements --accept-source-agreements
  }
}
SegarPath

if (Ada node) {
  $major = [int]((node -v) -replace '^v(\d+)\..*','$1')
  if ($major -lt 22) { Write-Host "Node.js terlalu lama ($(node -v)). Naik taraf: winget upgrade --id OpenJS.NodeJS.LTS -e" -ForegroundColor Red }
}

Tajuk "2/5 Pustaka enjin video (GSAP, Playwright, Chromium)"
if (Ada npm) {
  Push-Location (Join-Path $akar 'ENJIN-VIDEO')
  npm install --no-audit --no-fund
  npx --yes playwright install chromium
  Pop-Location
} else { Write-Host "npm belum dikesan. Tutup PowerShell, buka semula, jalankan skrip ini sekali lagi." -ForegroundColor Red }

Tajuk "3/5 Alat transkrip dan Excel (faster-whisper, openpyxl)"
$py = $null
if (Ada py) { $py = 'py' } elseif (Ada python) { $py = 'python' }
if ($py) {
  & $py -m pip install --upgrade pip
  & $py -m pip install faster-whisper openpyxl
} else { Write-Host "Python belum dikesan. Tutup PowerShell, buka semula, jalankan skrip ini sekali lagi." -ForegroundColor Red }

Tajuk "4/5 Remotion Skills (pilihan)"
if ($Remotion) { npx -y skills@latest add remotion-dev/skills -g -y }
else { Write-Host "Dilangkau. Untuk pasang: tambah -Remotion pada arahan." }

Tajuk "5/5 Semak"
if (Ada node) { node (Join-Path $PSScriptRoot 'semak.js') }
Write-Host "`nJika ada [TIADA]: tutup PowerShell, buka yang baharu, jalankan skrip sekali lagi (PATH perlu disegarkan)." -ForegroundColor Cyan
