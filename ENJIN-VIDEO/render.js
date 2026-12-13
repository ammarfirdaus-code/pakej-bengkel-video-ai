// Enjin render: node render.js <folder-templat> [--pegun 1,4,8] [--fps 30] [--nama tajuk]
// Cara kerja: buka index.html dalam Chromium, gerakkan timeline GSAP satu bingkai demi satu,
// hantar gambar ke FFmpeg jadi MP4 1080x1920. Jika ada vo.mp3/vo.wav dan/atau muzik.mp3 dalam
// folder templat, audio dicampur (muzik turun bila ada suara, sasaran -14 LUFS).
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const dir = path.resolve(process.argv[2] || 'templat/kinetik-ujian');
const args = process.argv.slice(3);
const arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const fps = +(arg('--fps') || 30);
const nama = arg('--nama') || path.basename(dir);
const pegun = arg('--pegun');
const keluar = path.join(__dirname, 'keluar');
fs.mkdirSync(keluar, { recursive: true });

const cari = (senarai) => senarai.map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));

(async () => {
  if (!fs.existsSync(path.join(dir, 'index.html'))) {
    console.error('Tiada index.html dalam ' + dir);
    process.exit(1);
  }
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('RALAT HALAMAN:', e.message));
  await page.goto(pathToFileURL(path.join(dir, 'index.html')).href);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
  const durasi = await page.evaluate(() => window.DURATION);

  if (pegun) {
    for (const t of pegun.split(',').map(Number)) {
      await page.evaluate((x) => { window.seek(x); }, t);
      const f = path.join(keluar, `${nama}_pegun_${String(t).replace('.', '-')}s.jpg`);
      await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
      console.log('Pegun:', f);
    }
    await browser.close();
    return;
  }

  const senyap = path.join(keluar, `${nama}_senyap.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', String(fps), senyap], { stdio: ['pipe', 'inherit', 'inherit'] });
  const bingkai = Math.ceil(durasi * fps);
  for (let i = 0; i < bingkai; i++) {
    await page.evaluate((x) => { window.seek(x); }, i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log(`Bingkai ${i}/${bingkai}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();

  const hasil = path.join(keluar, `${nama}_9x16.mp4`);
  const vo = cari(['vo.mp3', 'vo.wav', 'vo.m4a']);
  const muzik = cari(['muzik.mp3', 'muzik.wav', 'muzik.m4a']);
  const asas = ['-y', '-loglevel', 'error', '-i', senyap];
  const akhir = ['-map', '0:v', '-c:v', 'copy', '-movflags', '+faststart'];
  if (vo && muzik) {
    execFileSync('ffmpeg', [...asas, '-i', vo, '-stream_loop', '-1', '-i', muzik, '-filter_complex',
      '[1:a]aresample=44100,apad,asplit=2[vo][sc];[2:a]aresample=44100,volume=0.3[m];' +
      '[m][sc]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[md];' +
      '[vo][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]',
      ...akhir, '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', '-t', String(durasi), hasil]);
  } else if (vo || muzik) {
    const satu = vo || muzik;
    execFileSync('ffmpeg', [...asas, ...(vo ? [] : ['-stream_loop', '-1']), '-i', satu, '-filter_complex',
      `[1:a]aresample=44100,apad,loudnorm=I=${vo ? -14 : -20}:TP=-1.5:LRA=11[a]`,
      ...akhir, '-map', '[a]', '-c:a', 'aac', '-b:a', '192k', '-t', String(durasi), hasil]);
  } else {
    fs.copyFileSync(senyap, hasil);
  }
  fs.unlinkSync(senyap);
  console.log('SIAP:', hasil, `(${durasi}s, ${fps}fps${vo ? ', ada VO' : ''}${muzik ? ', ada muzik' : ''})`);
})().catch((e) => { console.error('RALAT RENDER:', e.message); process.exit(1); });
