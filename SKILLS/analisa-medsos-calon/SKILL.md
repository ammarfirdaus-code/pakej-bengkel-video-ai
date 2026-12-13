---
name: analisa-medsos-calon
description: Analisa prestasi Facebook dan TikTok calon sendiri atau page awam lain (lawan, NGO) guna Apify atau Claude in Chrome, hasilkan ringkasan, jadual dan 3 tindakan. Guna bila diminta "analisa page", "banding akaun", "pantau lawan", "apa content paling menjadi".
---

# Analisa Medsos Calon (PETA)

**P**antau · **E**kstrak · **T**imbang · **A**tur

## P — Pantau
Senarai akaun dari manusia. Akaun rujukan sendiri: FB facebook.com/syukrishidi, TikTok @syukrishidi. Rujuk `06_DATA/` untuk analisis terdahulu dan banding.

## E — Ekstrak (pilih satu)
- **Apify (lebih lengkap):** TikTok `clockworks/tiktok-scraper` (semua profil satu panggilan, mula 20 video); FB page `danek/facebook-pages-posts-ppr` (satu panggilan setiap page, mula 20 post). Akaun peribadi FB mungkin tak dapat discrape: guna Chrome.
- **Claude in Chrome:** buka profil, scroll, ambil kapsyen, tarikh, reaksi/komen/share (FB) atau tontonan (TikTok grid).
Tukar masa ke MYT.

## T — Timbang
- Interaksi FB = reaksi + komen + share. TikTok: tontonan berasingan; like + komen + share bila ada.
- Kumpul ikut kategori content: Turun padang/aktiviti santai · Isu tempatan selesai · Ziarah · Majlis/sekolah · Agama/tazkirah · Kongsi semula.
- Kira: post seminggu, purata interaksi setiap kategori, 3 post terbaik & 3 terlemah.
- Nyatakan had data (cth: post baharu belum cukup masa kumpul tontonan; FB peribadi bukan page).

## A — Atur
- Simpan `06_DATA/YYYY-MM-DD_Analisis_<akaun>.xlsx` (Ringkasan, Senarai Post, Kategori) dan ringkasan `.md`.
- Tutup dengan **3 tindakan** konkrit untuk minggu depan, dikaitkan dengan klip dalam `INDEKS-KLIP.xlsx` jika boleh.

## Etika
Data awam sahaja. Tiada akaun palsu, tiada tuduhan, tiada data peribadi orang awam.
