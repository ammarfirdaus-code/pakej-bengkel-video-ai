---
name: video-motion-kempen
description: Bina video motion graphic kempen 9:16 dari kosong dalam ENJIN-VIDEO ikut jenama pasukan: brief, design.md, motion.md, sampel 5 saat, storyboard, draf, semakan, suara, render. Guna bila diminta "buat video motion", "video pengumuman", "video poster bergerak".
---

# Video Motion Kempen

Untuk pemula. Terangkan setiap langkah dalam 1 hingga 2 ayat BM santai, buat satu langkah satu masa, dan tunjuk hasil (gambar atau MP4) sebelum ke langkah seterusnya.

Prinsip: video jadi "nampak AI" bila tiada jenama, tiada contoh gerakan dan arahan kabur. Skill ini sentiasa bawa empat benda: **design.md** (rupa), **motion.md** (gerakan), **brief jelas** dan **komen ikut masa**.

## Fail yang dipakai
| Fail | Isi |
|---|---|
| `05_ASET/design.md` | Rupa jenama. Belum ada? Salin `templat-design.md` dalam folder skill ini, isi bersama manusia |
| `05_ASET/motion.md` | Gerakan pilihan. Belum ada? Salin `templat-motion.md` |
| `ENJIN-VIDEO/templat/pengumuman-program/` | Templat asas 15 saat (5 babak). Salin untuk video baharu |
| `ENJIN-VIDEO/semakan.html` | Halaman komen ikut masa |

## Langkah

### 1. Brief (tanya, jangan teka)
Tanya 6 soalan, satu mesej: (1) jenis video, (2) mesej utama dalam satu ayat, (3) penonton, (4) tarikh, masa, tempat jika program, (5) panjang: 15, 30 atau 45 saat, (6) ajakan di hujung. Ulang semula brief dalam 3 baris dan tunggu "ok".

### 2. design.md (sekali sahaja untuk pasukan)
- Baca logo dan poster rasmi dalam `05_ASET/`. Ambil warna hex dari fail sebenar, jangan teka.
- Cadang: 3 hingga 4 warna (latar, teks, aksen, satu tambahan), 1 hingga 2 fon percuma komersial (Google Fonts), satu gaya bucu (bulat atau tajam), 3 perkataan gaya (contoh: tegas, mesra, bersih).
- Tunjuk dalam jadual, tunggu manusia pilih, baru tulis `05_ASET/design.md`.

### 3. motion.md (sekali sahaja, atau bila tukar gaya)
- Minta satu video contoh 15 hingga 60 saat (fail dalam `05_ASET/rujukan.mp4` lebih selamat dari link).
- Ambil bingkai setiap 0.5 saat dengan ffmpeg, buat satu gambar grid, tunjuk kepada manusia.
- Senaraikan gerakan ikut saat: "0:00 tajuk naik dari bawah", "0:02 kad tolak ke kiri". Tiru **gerakan dan masa** sahaja. Jangan tiru warna, gambar, logo atau muzik orang lain.
- Tiada video contoh? Guna gerakan lalai dalam `templat-motion.md`.
- Tulis `05_ASET/motion.md`.

### 4. Sampel 5 saat
- Salin `ENJIN-VIDEO/templat/pengumuman-program` jadi `ENJIN-VIDEO/templat/<YYYY-MM-DD_tajuk>`.
- Bina babak 1 sahaja ikut design.md dan motion.md. Set `window.DURATION = 5` dulu.
- Render (`node render.js templat/<nama>`), tunjuk MP4.
- Minta komen ikut masa, satu baris satu komen ("0:02 tajuk masuk terlalu laju"). Ubah yang disebut sahaja. Ulang sampai "ok sampel".

### 5. Skrip + storyboard
- Skrip: satu ayat satu babak, setiap ayat 2 hingga 4 saat di skrin. Bentuk: Hook (babak 1, soalan atau fakta tajam) > Isi (2 hingga 4 babak) > Ajakan (babak akhir, logo kekal sekurang-kurangnya 2 saat).
- Bina semua babak sebagai gambar pegun dahulu: `node render.js templat/<nama> --pegun 1,4,7,10,13`.
- Tunjuk jadual: Babak | Saat | Teks skrin | Gerakan, dan gambar pegun. **Jangan render video penuh sebelum "ok storyboard".**

### 6. Draf
Render penuh 30fps ke `ENJIN-VIDEO/keluar/`. Semak sendiri sebelum tunjuk: teks dalam zon selamat (y 250 hingga 1650), saiz tulisan sekurang-kurangnya 34px, setiap teks sempat dibaca (sekurang-kurangnya 1.5 saat), tiada babak kosong.

### 7. Semakan bermasa
Minta manusia buka `ENJIN-VIDEO/semakan.html` dalam Chrome, pilih MP4 draf, pause di saat yang salah, tulis nota, tekan **Salin Semua Nota**, tampal dalam chat. Betulkan setiap nota, ubah yang disebut sahaja, tunjuk gambar pegun sebelum dan selepas untuk setiap nota.

### 8. Suara + muzik
- Suara latar (pilihan, ikut pasukan): ElevenLabs atau Gemini TTS (Google AI Studio). Simpan `vo.mp3`/`vo.wav` dalam folder templat. Skrip VO satu baris satu babak. Tiada suara tiruan calon atau pemimpin.
- Muzik: percuma untuk kegunaan komersial (Pixabay Music, Mixkit). Simpan `muzik.mp3` dalam folder templat dan catat link + lesen dalam `05_ASET/LESEN-MUZIK.md`.
- Laraskan babak supaya bertukar pada ketukan muzik atau pada perkataan VO.

### 9. Render akhir + 8 semakan
Render sekali lagi (enjin campur audio, sasaran -14 LUFS). Semak dan lapor ✅/⚠️:
1. Satu perkara di skrin pada satu masa
2. Setiap elemen muncul dari elemen sebelumnya (bukan muncul entah dari mana)
3. Gerakan satu arah yang konsisten sampai logo
4. Gerakan jatuh pada ketukan atau perkataan
5. Warna, fon, logo sama dengan bahan rasmi
6. Tiada data peribadi pengundi
7. Faham bila ditonton tanpa bunyi
8. Tiada watermark atau tanda percubaan

### 10. Simpan
Salin MP4 yang lulus ke `04_SIAP/YYYY-MM-DD_Tajuk_9x16.mp4`. Tulis apa yang manusia tegur hari ini dalam seksyen "Pelajaran pasukan" di bawah supaya video seterusnya lebih cepat.

## Peraturan enjin
Satu timeline GSAP yang dijeda, `window.seek(t)`, `window.DURATION`, `window.READY = true`. Tiada CSS animation, tiada `Date`, tiada `Math.random`. Label "Dijana AI" jika suara atau gambar dijana AI. Draf sahaja: tiada siaran tanpa manusia balas "lulus".

## Pelajaran pasukan
(Tambah satu baris setiap kali ada teguran.)
