---
name: siang-raw-calon
description: Proses klip raw calon dalam 01_RAW ikut formula SIANG — senarai, transkrip BM, kelaskan ikut kategori, cadang petikan terbaik dan kemas kini INDEKS-KLIP.xlsx. Guna bila ada video baharu dalam 01_RAW atau bila diminta "siang raw", "proses klip", "kemas kini indeks".
---

# Siang Raw Calon (SIANG)

Analogi: hasil tangkapan nelayan. Siang dan asingkan dulu, baru masak.

## S — Simpan raw
- Senaraikan fail video dalam `01_RAW/` yang **belum ada** dalam `INDEKS-KLIP.xlsx`.
- Untuk setiap satu, ambil dengan `ffprobe`: durasi, resolusi, saiz, `creation_time` (tukar ke MYT, UTC+8).
- **Jangan ubah, padam atau namakan semula fail dalam 01_RAW.**

## I — Imbas & transkrip
- Ekstrak audio: `ffmpeg -nostdin -i <fail> -vn -ac 1 -ar 16000 sumber.wav`.
- Transkrip guna faster-whisper, bahasa `ms`, `vad_filter=True`. Model `small` jika laptop kuat, `base` jika lambat.
- Simpan `02_TRANSKRIP/<nama>.txt` (teks) dan `<nama>.json` (mula, tamat, teks setiap ayat).
- Klip tanpa suara jelas (bunyi pasar, muzik): tulis `[tiada dialog]`.
- Ambil 1 bingkai di saat ke-2 sebagai gambar kecil untuk semak visual.

## A — Asingkan ikut content
Kategori: Ucapan & Talking Head · Walkabout Pasar · Walkabout Kedai & Kampung · Ziarah Rumah · Ziarah Tokoh · Aktiviti Santai.
- Tentukan dari transkrip + bingkai. Jika ragu, tulis kategori + "(semak)".
- **Salin** (bukan pindah) ke `03_KATEGORI/<folder kategori>/`.
- Kemas kini `INDEKS-KLIP.xlsx` (sheet INDEKS-KLIP): isi semua lajur; Status = "Sudah transkrip".
- Tandakan "perlu izin" dalam Catatan jika nampak wajah orang awam, wanita atau kanak-kanak.

## N — Nilai & pilih
- Cadang 3–5 petikan 15–60 saat. Kriteria: hook dalam 3 saat pertama, suara jelas, satu mesej, ada nama tempat/isu.
- Tunjuk jadual: Fail | Mula–Tamat | Ayat pertama | Kenapa kuat.
- **Berhenti dan tunggu manusia pilih.** Jangan terus edit.

## G — Gubah video
- Bila manusia pilih, guna skill `edit-video-dari-raw`.

## Laporan
Tulis ringkasan dalam `07_LAPORAN/YYYY-MM-DD_Laporan.md`: bil klip baharu, kategori, petikan dicadang, apa perlu dilulus.

## Sandaran
- Whisper terlalu lambat: transkrip klip > 20 saat sahaja dahulu, yang lain tandakan "B-roll".
- Klip sangat besar: buat proksi 720p di `/tmp` untuk kerja, render akhir tetap dari fail asal.
