# ENJIN-VIDEO

Enjin motion graphic pasukan: HTML + GSAP dirender bingkai demi bingkai jadi MP4 9:16 (1080x1920, 30fps).

## Guna
| Nak buat | Arahan (atau sebut dalam BM kepada Claude Code) |
|---|---|
| Video ujian 5 saat | `npm run ujian` → `keluar/kinetik-ujian_9x16.mp4` |
| Gambar pegun pratonton | `node render.js templat/<nama> --pegun 1,4,8` |
| Render penuh | `node render.js templat/<nama> --nama 2026-12-15_TajukVideo` |
| Semak draf dan tulis komen ikut masa | Buka `semakan.html` dalam Chrome, pilih MP4 dari `keluar/`, pause, tulis nota, tekan **Salin Semua Nota**, tampal kepada Claude |

## Video baharu
1. Salin folder `templat/kinetik-ujian` jadi `templat/<nama-video>`.
2. Ubah teks dan warna dalam `index.html` (bahagian bertanda TUKAR DI SINI). Satu timeline GSAP sahaja; `window.DURATION` ialah durasi dalam saat.
3. Suara latar, pilih satu: **ElevenLabs** (selagi ada kredit; sambung connector atau API key dalam `.env`) atau **Gemini TTS** (percuma: aistudio.google.com > Generate speech, atau Claude jana guna `GEMINI_API_KEY` dalam `.env`). Letak hasilnya sebagai `vo.mp3` (atau `vo.wav`) dalam folder templat. Muzik: `muzik.mp3`. Enjin campur sendiri; muzik turun bila ada suara.
4. Rupa dan gerakan ikut `05_ASET/design.md` dan `05_ASET/motion.md` (dibina dalam Modul 2). Pegun dulu, semak tulisan (minimum 34px, zon selamat y 250 hingga 1650), baru render.
5. Salin MP4 yang lulus semakan ke `04_SIAP/` dengan nama `YYYY-MM-DD_Tajuk_9x16.mp4`.

## Peraturan
Tiada CSS animation, tiada `Date`, tiada `Math.random` (supaya setiap render sama). Label "Dijana AI" jika visual atau suara dijana AI.

## Templat yang ada
| Templat | Panjang | Untuk |
|---|---|---|
| `kinetik-ujian` | 5 s | Uji enjin hidup (Modul 1) |
| `pengumuman-program` | 15 s, 5 babak | Asas video motion kempen: hook, bila, di mana, isi, logo + ajakan. Guna skill `video-motion-kempen` |
