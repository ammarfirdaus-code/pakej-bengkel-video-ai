# LANGKAH 1: Muat turun dan pasang (sekali sahaja)

Buat sebelum bengkel, paling lewat semasa taklimat online. Masa: 20 hingga 40 minit ikut kelajuan internet. Ruang kosong: sekurang-kurangnya 10GB.

## A. Akaun dan app (pasang sendiri, klik biasa)
| # | Apa | Dari mana | Untuk apa |
|---|---|---|---|
| 1 | Akaun Claude Pro | claude.ai | Wajib. Claude Code perlukan pelan berbayar |
| 2 | App desktop Claude | claude.ai/download | Tab **Code** = tempat kita bina video dan agent |
| 3 | App Claude di telefon | App Store / Play Store | Semak video, terima laporan agent |
| 4 | Google Chrome + sambungan Claude in Chrome | chrome.google.com/webstore | Claude buka laman web bagi pihak kita |
| 5 | Akaun GitHub (percuma) | github.com | Simpan enjin dan skill pasukan |
| 6 | Akaun Google | sedia ada | Drive pasukan, Google AI Studio: suara latar **Gemini TTS** (percuma) |
| 7 | Akaun ElevenLabs (percuma) | elevenlabs.io | Suara latar **ElevenLabs**. Pilih salah satu: ElevenLabs atau Gemini TTS |
| 8 | Hari 2: akaun Zernio dan Apify | zernio.com, apify.com | Jadual siaran, data media sosial |

## B. Alat enjin (dipasang oleh skrip, satu arahan)
| Alat | Saiz lebih kurang | Untuk apa |
|---|---|---|
| Git | 60MB | Simpan versi kerja, sambung GitHub. Di Windows, Claude Code guna Git Bash |
| Node.js LTS (22 atau lebih baharu) | 80MB | Menjalankan enjin render |
| Python 3.12 | 100MB | Transkrip dan fail Excel |
| FFmpeg (termasuk ffprobe) | 150MB | Potong, gabung, sari kata, audio, hasilkan MP4 |
| GitHub CLI | 40MB | Clone dan push tanpa taip kata laluan |
| GSAP + Playwright + Chromium | 350MB | Animasi motion graphic dan tangkap bingkai |
| faster-whisper + model `small` | 500MB (model dimuat turun kali pertama transkrip) | Transkrip Bahasa Melayu di laptop sendiri |
| Remotion Skills (pilihan) | kecil | Video React, tahap seterusnya. Tidak wajib untuk bengkel |

Nota Remotion: Remotion ada FFmpeg sendiri dan perlukan Node 16 ke atas; di Mac perlukan macOS 15 ke atas. Projek Remotion dibuat bila perlu dengan `npx create-video@latest`. Semak syarat lesen di remotion.dev/license sebelum guna untuk kerja organisasi.

## C. Cara pasang
**Cara 1 (disyorkan): suruh Claude Code.** Buka app desktop Claude, tab Code, pilih folder pakej ini, taip:

> Jalankan skrip pasang dalam folder 00_PASANG yang sepadan dengan komputer saya. Tunjuk setiap langkah, minta izin sebelum pasang, dan akhir sekali jalankan semak.js. Jika ada yang gagal, baiki dan semak semula.

**Cara 2: jalankan sendiri.**

Windows (PowerShell, dari folder pakej):
```
powershell -ExecutionPolicy Bypass -File 00_PASANG\PASANG-WINDOWS.ps1
```
Mac (Terminal, dari folder pakej; perlukan Homebrew dari brew.sh):
```
bash 00_PASANG/PASANG-MAC.sh
```
Claude Code di terminal (jika tidak guna tab Code dalam app desktop):
```
Windows:  irm https://claude.ai/install.ps1 | iex
Mac:      curl -fsSL https://claude.ai/install.sh | bash
```

## D. Semak
```
node 00_PASANG/semak.js
```
Lulus bila semua baris wajib bertanda `[ OK ]`. Tangkap layar hasil dan hantar dalam group WhatsApp bengkel.

## Masalah biasa
| Tanda | Punca | Baiki |
|---|---|---|
| `'node' is not recognized` selepas pasang | Terminal lama belum nampak PATH baharu | Tutup terminal, buka yang baharu, jalankan skrip sekali lagi |
| `winget` tiada | App Installer lama | Microsoft Store, kemas kini "App Installer" |
| Skrip `.ps1` disekat | Polisi PowerShell | Guna arahan penuh di atas (`-ExecutionPolicy Bypass`) |
| `python` buka Microsoft Store | Alias Windows | Guna `py` (skrip sudah buat begitu) |
| Chromium gagal dimuat turun | Internet atau firewall pejabat | Guna hotspot telefon, ulang `npx playwright install chromium` dalam ENJIN-VIDEO |
| Laptop pejabat tiada hak admin | Pemasangan disekat | Maklum trainer awal. Sandaran: berkongsi laptop sepasukan |

Keselamatan: jangan tampal token atau API key dalam chat. Simpan dalam fail `.env` sahaja.
