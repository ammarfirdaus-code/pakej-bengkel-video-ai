# Agent Berjadual (salin prompt ke Scheduled / /schedule)

Semua agent kerja dalam folder ini dan ikut `CLAUDE.md`. Laptop mesti hidup dan app Claude dibuka untuk agent Code tempatan. Semua hasil = **draf**, tunggu "lulus".

## 1. Agent Siang Malam — setiap hari 11.00 malam
```
Ikut CLAUDE.md. Guna skill siang-raw-calon untuk semua klip dalam 01_RAW yang belum ada dalam INDEKS-KLIP.xlsx: transkrip, kelaskan, salin ke 03_KATEGORI, kemas kini INDEKS. Kemudian cadang 3 petikan terbaik dan edit 2 yang paling kuat guna edit-video-dari-raw (gaya Penerang) ke 04_SIAP, berserta caption-3-platform. Jangan siar apa-apa. Tulis laporan 07_LAPORAN/<tarikh>_Laporan.md dengan senarai yang perlu saya lulus.
```

## 2. Agent Laporan Pagi — setiap hari 8.00 pagi
```
Ikut CLAUDE.md. Baca 07_LAPORAN laporan semalam dan INDEKS-KLIP.xlsx. Beri ringkasan 5 baris: video draf menunggu lulus, klip belum diproses, kategori yang kurang bahan minggu ini (cth tiada Isu/Talking Head), dan 1 cadangan rakaman untuk hari ini.
```

## 3. Agent Pantau Medsos — setiap Isnin 9.00 pagi
```
Ikut CLAUDE.md. Guna skill analisa-medsos-calon untuk FB facebook.com/syukrishidi dan TikTok @syukrishidi (dan akaun lain dalam senarai 06_DATA/akaun-pantau.md jika ada). Banding dengan analisis terakhir dalam 06_DATA. Simpan analisis baharu dan beri 3 tindakan minggu ini.
```

## 4. (Hari 2 bengkel) Tambah Zernio
Tambah pada Agent 1: "Selepas caption siap, buat post DRAF dalam Zernio untuk FB dan TikTok, jangan publish. Tunggu saya balas lulus."
