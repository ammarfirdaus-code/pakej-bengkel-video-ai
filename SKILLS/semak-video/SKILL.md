---
name: semak-video
description: Semak draf video (motion graphic atau suntingan raw) sebelum render akhir — tonton 3 pusingan, semak 8 perkara, tulis nota ikut formula SEMAK, susun ikut keutamaan, dan baiki hanya selepas manusia lulus. Guna bila diminta "semak video", "review video ni", "apa nak baiki", "refine", atau selepas draf MP4 siap dalam ENJIN-VIDEO/keluar atau 04_SIAP.
---

# Semak Video (SEMAK)

Tujuan: tukar rasa "macam tak kena" jadi nota yang tepat, kemudian baiki yang disebut sahaja.

## Input yang perlu ada
- Fail draf MP4 (dari `ENJIN-VIDEO/keluar` atau `04_SIAP`). Jika tak disebut, ambil draf terbaharu dan sahkan namanya dengan manusia.
- Nota manusia jika ada (contoh dari `ENJIN-VIDEO/semakan.html`, butang Salin Semua Nota). Nota manusia sentiasa diutamakan berbanding cadangan sendiri.

## Langkah
1. **Ambil gambar pegun.** Satu bingkai setiap 2 saat dengan ffmpeg, simpan dalam folder kerja sementara. Baca durasi dan saiz dengan ffprobe. Jika ada suara, baca transkrip dalam `02_TRANSKRIP` atau transkrip semula.
2. **Pusingan 1, sebagai penonton.** Tulis satu ayat: apa mesej video ini? Jika tak boleh ditulis dalam satu ayat, itu masalah pertama.
3. **Pusingan 2, sebagai pengarah.** Semak 8 perkara di bawah, satu demi satu.
4. **Pusingan 3, senarai perubahan.** Tulis setiap perkara yang perlu diubah sebagai nota SEMAK.
5. **Susun keutamaan** (lihat bawah) dan tunjuk jadual kepada manusia. **Berhenti di sini dan tunggu.**
6. Selepas manusia balas (contoh "lulus 1, 2, 4"): baiki nota yang dilulus sahaja. Jangan sentuh benda lain.
7. Tunjuk gambar pegun **sebelum dan selepas** bagi setiap nota. Selepas manusia balas "ok", baru render semula.
8. Nama fail kekal sama (tulis ganti draf), kecuali manusia minta salinan.

## 8 perkara
| # | Perkara | Soalan semak |
|---|---|---|
| 1 | Tempo | Pembuka lambat? Ada bahagian terlalu lama pegun, atau potongan terlalu laju untuk difahami? |
| 2 | Teks | Sempat dibaca? Kata kunci jelas? Terlalu banyak ayat penuh? Teks tutup muka atau produk? |
| 3 | Gerakan | Setiap gerakan ada sebab? Atau semua bergerak supaya nampak sibuk? |
| 4 | Peralihan | Sesuai dengan aliran? Potongan bersih sebenarnya sudah cukup? |
| 5 | Bingkai | Subjek jelas dan cukup besar? Muka atau tangan terpotong? Dalam zon selamat (y 250–1650)? |
| 6 | Rupa | Warna, fon dan gaya sama dari awal ke akhir? Ikut `05_ASET/BRAND.md` (video Syukri, jika ada) atau `05_ASET/design.md`? Logo, end card dan larangan BRAND.md dipatuhi? |
| 7 | Bunyi | Suara jelas? Muzik turun bila orang bercakap? Kesan bunyi berlebihan? |
| 8 | Fokus | Satu perkara utama pada satu masa? Teks, muka dan grafik berebut perhatian? |

## Format nota: SEMAK
| Huruf | Isi | Contoh |
|---|---|---|
| **S**aat | Masa mula hingga tamat | 0:04–0:06 |
| **E**lemen | Apa yang tak kena | Visual pegun terlalu lama |
| **M**aksud | Tujuan babak itu | Ini babak manfaat utama |
| **A**rah | Ubah jadi macam mana | Tambah B-roll sokongan dan zum sedikit |
| **K**ekal | Apa yang jangan disentuh | Suara asal |

Nota kabur daripada manusia ("part ni bosan", "buat lagi power"): jangan teka. Tanya saat mana dan apa hasil yang dimahu.

## Keutamaan
- **Wajib baiki**: mesej tak faham, fakta atau ejaan nama salah, suara tak dengar, teks tak sempat dibaca, jenama salah.
- **Patut baiki**: tempo, bingkai, peralihan yang mengganggu.
- **Kemasan**: perkara kecil yang penonton biasa tak perasan. Buat hanya jika masa ada.

## Larangan
- Jangan baiki apa-apa sebelum manusia lulus senarai.
- Jangan ubah maksud kata-kata orang dalam video semasa memendekkan.
- Jangan buang sari kata yang diperlukan untuk penonton tanpa bunyi.
- Fail dalam `01_RAW` tidak diusik.

## Hasil akhir
Lapor: nama fail, mesej satu ayat, jadual nota SEMAK ikut keutamaan, dan "tunggu lulus". Selepas baiki: senarai nota yang dibuat, gambar sebelum dan selepas, dan nota yang belum dibuat.
