# MULA DI SINI: Pakej Bilik Gerakan Media S.Rapat

Pakej peserta **Bengkel Video AI DPPN Perak** (15 dan 16 Dis 2026, Muar). Ikut langkah mengikut urutan. Jangan lompat: setiap langkah perlukan langkah sebelumnya.

```
1 PASANG  >  2 BUKA  >  3 UJI ENJIN  >  4 BUAT VIDEO  >  5 CAPTION  >  6 SET UP AGENT  >  7 SIAR (Hari 2)
  TANAM                             BINA, SIANG                    JASA             SAMBUNG
```

## Langkah 1: Muat turun dan pasang (sekali sahaja, sebelum bengkel)
Baca `00_PASANG/BACA-DULU_Muat-Turun.md`. Ringkasnya:
1. Akaun dan app: Claude Pro, app desktop Claude, Chrome + Claude in Chrome, GitHub, Google, ElevenLabs atau Google AI Studio.
2. Alat enjin, dipasang oleh skrip: Git, Node.js, Python, FFmpeg, GitHub CLI, GSAP, Playwright + Chromium, faster-whisper. Remotion ialah pilihan.
3. Semak: `node 00_PASANG/semak.js` sampai semua baris wajib `[ OK ]`.

## Langkah 2: Buka folder dan pasang skill (5 minit)
1. Salin folder pakej ini ke laptop (contoh `Documents/Bilik-Gerakan`). Jangan kerja terus dalam folder Drive yang sedang sync.
   Enjin, skill dan arahan agent juga ada dalam repo GitHub `pakej-bengkel-video-ai` (rakaman raw tidak masuk repo; ambil dari Drive).
2. App desktop Claude, tab **Code**, pilih folder ini. Claude baca `CLAUDE.md` sendiri.
3. Skill **sudah siap dipasang** dalam `.claude/skills/` (7 skill). Tak perlu pasang sendiri.
4. Taip: **"Senaraikan skill yang kau ada dan terangkan isi folder ni dalam 5 baris."**

Siap bila: Claude boleh sebut 7 skill (termasuk `video-motion-kempen` dan `semak-video`). Kalau Claude kata tiada skill, taip: "Salin semua folder dalam SKILLS ke .claude/skills", kemudian tutup dan buka semula sesi Code.

## Langkah 3: Uji enjin (video 5 saat)
Taip: **"Dalam ENJIN-VIDEO, render templat kinetik-ujian. Tunjuk fail MP4."**

Siap bila: `ENJIN-VIDEO/keluar/kinetik-ujian_9x16.mp4` boleh dimainkan di telefon. Ini tanda enjin hidup.

## Langkah 4: Buat video (dua use case)
### 4A. Motion graphic dari kosong (BINA)
Skill: `video-motion-kempen`. Cara paling mudah, taip: **"Guna skill video-motion-kempen. Saya nak buat video pengumuman program."** Claude akan bawa anda langkah demi langkah. Jadual di bawah untuk kalau nak buat satu-satu.

Brief + DNA > Ikut rujukan > Nada & beat > Akhir CTA (formula BINA). Langkah kerja: DNA jenama > Rujukan gerakan > Skrip + storyboard GAMBAR > Lulus storyboard > Render draf > Halaman semakan > Suara & muzik > Render penuh > Tonton 2 kali dan simpan.

| Langkah | Taip |
|---|---|
| DNA jenama (sekali sahaja) | "Baca logo dan poster dalam 05_ASET. Tulis 05_ASET/design.md: logo, 1 hingga 2 fon, 3 hingga 4 warna, gaya bucu, 3 perkataan gaya. Tunjuk saya dulu." |
| Gerakan rujukan (sekali sahaja) | "Ini link video rujukan: [link]. Kaji gerakan frame demi frame, tulis 05_ASET/motion.md: peralihan ikut saat. Tiru gerakan, bukan rupa." |
| Brief dan storyboard | "Saya nak video 15 saat promo [program] di [tempat], [tarikh]. Tanya saya 6 soalan brief, kemudian tunjuk storyboard jadual Masa, Visual, Teks skrin." |
| Suara latar, pilihan A: ElevenLabs | "Tulis skrip VO ikut babak. Jana suara BM guna ElevenLabs, simpan sebagai vo.mp3 dalam folder templat." |
| Suara latar, pilihan B: Gemini TTS | Percuma: aistudio.google.com > Generate speech > tampal skrip > pilih suara > muat turun, simpan sebagai vo.wav dalam folder templat. Atau: "Jana suara BM guna Gemini TTS dengan GEMINI_API_KEY dalam .env, simpan sebagai vo.wav." |
| Bina | "Salin templat pengumuman-program jadi templat/[nama]. Bina ikut storyboard. Guna warna dan logo dalam 05_ASET." |
| Pegun | "Tunjuk gambar pegun pada saat 1, 4, 8 dan 12." |
| Draf + semakan | "Render draf." Kemudian buka `ENJIN-VIDEO/semakan.html` dalam Chrome, pilih MP4, tulis nota ikut masa, **Salin Semua Nota**, tampal kepada Claude. |
| Render | "Render penuh dan salin ke 04_SIAP." |
| Baiki | "Babak 3: teks lambat 0.5 saat. Besarkan tajuk." |

### 4B. Edit dari rakaman raw (SIANG)
| Nak buat | Taip |
|---|---|
| Transkrip dan semak klip panjang | "Guna siang-raw-calon untuk IMG_8501, IMG_3185 dan IMG_6779 sahaja. Cadang 5 petikan." |
| Edit petikan | "Edit IMG_8501 dari [mula] hingga [tamat] gaya Penerang guna edit-video-dari-raw." |
| Gabung klip santai | "Gabung IMG_3187, IMG_8507 dan IMG_8503 jadi video 20 saat gaya Pantas, hook 'Masak sendiri kat pasar malam?'" |
| Klip sendiri | Masukkan 5 hingga 10 klip ke `01_RAW`, taip "siang raw baharu". |

Siap bila: sekurang-kurangnya 1 video motion dan 1 video dari raw ada dalam `04_SIAP`.

## Langkah 5: Caption
Taip: **"Tulis caption 3 platform untuk video terakhir dalam 04_SIAP."** Untuk gaya lebih tajam: "Tulis semula guna gaya-syed-saddiq."

## Langkah 6: Set up AI agent (JASA)
Agent ialah kerja Langkah 4 dan 5 yang dijadualkan. Buat selepas kerja manual berjaya, bukan sebelum.

| | Bahan | Buat apa |
|---|---|---|
| **J** | Jawatan | Buka `CLAUDE.md`. Tukar nama pasukan, tokoh, kawasan dan larangan ikut kawasan sendiri |
| **A** | Alat | Semak apa yang agent perlukan: folder ini, enjin, Drive, Claude in Chrome (Hari 2: Zernio, Apify) |
| **S** | Skill | Pastikan 7 skill terpasang. Tambah skill pasukan sendiri dari kerja Langkah 4 ("Jadikan cara kerja tadi satu skill") |
| **A** | Agenda | Jalankan Prompt 1 dalam `AGENT-BERJADUAL.md` **secara manual sekali** dengan 2 klip. Bila hasil betul, baru jadualkan 11.00 malam |

Peraturan wajib: semua hasil ialah draf. Pagi esok baca `07_LAPORAN`, balas "lulus" pada yang elok, betulkan arahan untuk yang tak elok (satu perubahan satu masa).

Malam ini: laptop hidup, pengecas disambung, Sleep dimatikan, app Claude terbuka.

## Langkah 7 (Hari 2): Siar dan pantau
Sambung Zernio dan Apify, kemudian tambah baris Zernio pada agent (rujuk bahagian 4 dalam `AGENT-BERJADUAL.md`). Jadual kempen: `06_DATA/jadual-kempen.xlsx`.

## Apa dalam pakej
- `00_PASANG/` panduan muat turun, skrip pasang Windows dan Mac, skrip semak.
- `ENJIN-VIDEO/` enjin motion graphic (render.js, templat ujian).
- `01_RAW/` 39 klip raw dari Telegram "Media Calon S.Rapat" (topik RAW VIDEO), Ogos hingga Okt 2026, lebih kurang 20 minit, 0.8GB.
- `02_TRANSKRIP/` transkrip awal 10 klip (kasar, belum disemak). Selebihnya dibuat dalam bengkel dengan `siang-raw-calon`.
- `03_KATEGORI/` salinan klip ikut 6 kategori. `INDEKS-KLIP.xlsx` senarai induk.
- `04_SIAP/` video siap dan caption. Ada 2 contoh gaya Syed Saddiq.
- `05_ASET/` logo, font, muzik. `06_DATA/` analisis medsos, kajian content, templat jadual kempen. `07_LAPORAN/` laporan agent.
- `CLAUDE.md` otak agent. `.claude/skills/` 7 skill siap pasang (sandaran dalam `SKILLS/`). `AGENT-BERJADUAL.md` 3 prompt agent.
- `KAD-LANGKAH_BankPrompt.pdf` kad langkah setiap modul dan bank prompt.

## Ingat
Draf sahaja sampai manusia balas **"lulus"**. Fail dalam `01_RAW` jangan diusik. Wajah orang awam perlu izin. Label "Dijana AI" pada visual atau suara yang dijana AI.
