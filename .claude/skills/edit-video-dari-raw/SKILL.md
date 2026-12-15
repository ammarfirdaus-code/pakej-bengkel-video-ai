---
name: edit-video-dari-raw
description: Edit petikan dari rakaman raw calon (01_RAW) jadi video 9:16 bersari kata BM, dengan B-roll, muzik, logo dan end card, simpan ke 04_SIAP. Guna bila diminta "edit klip ni", "jadikan video", "buat video dari raw", atau selepas petikan dipilih dalam SIANG.
---

# Edit Video Dari Raw

**Baca `05_ASET/BRAND.md` dahulu** (warna, fon, saiz teks, susun atur, struktur, larangan). Jika bercanggah dengan langkah di bawah, ikut BRAND.md. Fail itu tiada? Guna `05_ASET/design.md`; jika itu pun tiada, tanya manusia warna dan fon, jangan teka.

## Input yang perlu ada
- Fail + masa mula–tamat (dari INDEKS-KLIP atau manusia).
- Gaya (tanya jika tak disebut): **Penerang** (tenang, sari kata besar), **Pantas** (potong laju, zoom punch-in, SFX), **Cerita** (B-roll banyak, muzik emosi).
- Tajuk ringkas untuk nama fail.

## Langkah
1. **Potong** terus dari fail asal dalam `01_RAW` (salin ke kerja sementara, asal tak disentuh).
2. **Kemas audio**: buang senyap > 0.6s, "emm/aaa", ayat berulang. Jangan ubah maksud kata-kata.
3. **Reframe 9:16** fokus muka bercakap (crop tengah jika muka di tengah). Klip 352x640: naikkan ke 1080x1920 dengan `scale=1080:-2:flags=lanczos`, beritahu kualiti akan kurang.
4. **Sari kata BM per frasa** dari `02_TRANSKRIP/<fail>.json`. Betulkan ejaan nama: Syukri, Sungai Rapat, Sg Rokam, Batu Gajah, Medan Gopeng, Kg Seri Rahmat, Tmn Pinji Mewah. Tulisan ≥ 60px, dalam zon selamat (y 250–1650), kotak/outline supaya jelas.
5. **B-roll** maksimum 3 saat setiap selitan, ambil dari `03_KATEGORI/02_Walkabout-Pasar` atau kategori berkaitan bila calon sebut tempat/aktiviti.
6. **Hook** teks besar 1.5 saat pertama (soalan atau angka). Jangan mula dengan salam panjang.
7. **Muzik** perlahan, turun bila ada suara (sidechain/ducking), sasaran −14 LUFS.
8. **End card 2s** ikut BRAND.md: latar warna utama jenama, logo (dari `05_ASET/logo.png` jika ada), nama, handle @syukrishidi, #MuafakatSungaiRapat. Tiada logo di penjuru sepanjang video. Video takziah: tiada end card.
9. **Pratonton pegun** 3 bingkai (awal, tengah, akhir) → tunjuk dulu. Selepas OK, render.
10. Simpan `04_SIAP/YYYY-MM-DD_<Tajuk>_9x16.mp4` (H.264, `-preset veryfast -crf 20`, AAC 192k).
11. Kemas kini INDEKS: Status = "Diedit", catat fail output.

## Batch
"Ulang untuk semua petikan yang dilulus" → satu video setiap petikan, nama ikut tajuk masing-masing.

## Larangan
Tiada deepfake, tiada suara klon calon, tiada teks yang meletakkan kata-kata yang calon tak sebut. Wajah orang awam tanpa izin: kabur.

## Hasil akhir
Lapor: nama fail, durasi, gaya, dan "tunggu lulus". Kemudian cadang guna skill `caption-3-platform`.
