# Pakej Bengkel Video AI · DPPN Perak

Pakej peserta Bengkel Video AI (15 dan 16 Dis 2026, Muar). Enjin video, skill, arahan agent dan skrip pasang dalam satu repo.

**Rakaman raw tidak ada dalam repo ini.** Fail video besar (lebih 100MB ditolak GitHub) dan rakaman calon kekal di Google Drive pasukan. Selepas clone, salin klip ke `01_RAW/`.

## Mula
1. Clone repo ini ke laptop (atau minta Claude Code: "Clone repo pakej-bengkel-video-ai ke folder Documents/Bilik-Gerakan").
2. Salin rakaman dari folder Drive bengkel ke `01_RAW/`.
3. Baca `MULA-DI-SINI.md` dan ikut langkah 1 hingga 7.

## Isi
| Folder / fail | Untuk apa |
|---|---|
| `00_PASANG/` | Panduan muat turun, skrip pasang Windows dan Mac, `semak.js` |
| `ENJIN-VIDEO/` | Enjin motion graphic (HTML + GSAP ke MP4), templat `kinetik-ujian` (5 s) dan `pengumuman-program` (15 s, 5 babak), `semakan.html` |
| `.claude/skills/` | 7 skill **siap dipasang**: video-motion-kempen, semak-video, siang-raw-calon, edit-video-dari-raw, caption-3-platform, analisa-medsos-calon, gaya-syed-saddiq (sandaran dalam `SKILLS/`) |
| `SKILLS-UPLOAD/` | 7 fail zip, satu skill satu zip, untuk dimuat naik ke Claude Chat (Customize › Skills › Upload a skill). Dalam tab Code tak perlu |
| `CLAUDE.md` | Arahan tetap agent media bilik gerakan |
| `AGENT-BERJADUAL.md` | 3 prompt agent berjadual |
| `05_ASET/` | Logo, font, muzik, `design.md`, `motion.md` (dibina dalam Modul 2) |
| `06_DATA/jadual-kempen.xlsx` | Templat jadual kempen (Hari 2) |
| `KAD-LANGKAH_BankPrompt.pdf` | Kad langkah setiap modul dan bank prompt |

## Kitaran kerja (CEKAP)
Clone sekali › Edit dengan Claude › Komit › Angkat (push) › Pull setiap pagi. Sebut dalam BM kepada Claude Code, contoh: "pull versi terbaru" atau "komit dan push kerja tadi".

Repo kempen kekal private. Jangan masukkan kata laluan, API key (simpan dalam `.env`), data pengundi atau rakaman mentah.
