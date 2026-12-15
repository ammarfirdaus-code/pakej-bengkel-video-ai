// Render LANDSKAP 16:9 (1920x1080): lapisan motion graphic (HTML + GSAP, latar telus)
// di atas footage asas (kerja/asas.mkv dalam folder templat).
// Guna: node render-landskap.js <folder-templat> [--pegun 1,6,13] [--nama tajuk]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const dir = path.resolve(process.argv[2] || 'templat/sorotan-landskap');
const args = process.argv.slice(3);
const arg = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const fps = 30;
const nama = arg('--nama') || path.basename(dir);
const pegun = arg('--pegun');
const asas = path.join(dir, 'kerja', 'asas.mkv');
const keluar = path.join(__dirname, 'keluar');
fs.mkdirSync(keluar, { recursive: true });

const jalan = (a) => new Promise((ok, gagal) => {
  const p = spawn('ffmpeg', ['-nostdin', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });
  p.on('close', (c) => (c === 0 ? ok() : gagal(new Error('ffmpeg ' + c))));
  return p;
});

(async () => {
  if (!fs.existsSync(asas)) throw new Error('Tiada footage asas: ' + asas);
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('RALAT HALAMAN:', e.message));
  await page.goto(pathToFileURL(path.join(dir, 'index.html')).href);
  await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
  const durasi = await page.evaluate(() => window.DURATION);

  if (pegun) {
    for (const t of pegun.split(',').map(Number)) {
      await page.evaluate((x) => { window.seek(x); }, t);
      const lapis = path.join(keluar, `_lapis.png`);
      await page.screenshot({ path: lapis, omitBackground: true });
      const f = path.join(keluar, `${nama}_pegun_${String(t).replace('.', '-')}s.jpg`);
      await jalan(['-y', '-loglevel', 'error', '-ss', String(t), '-i', asas, '-i', lapis,
        '-filter_complex', '[0:v][1:v]overlay', '-frames:v', '1', '-q:v', '3', f]);
      fs.unlinkSync(lapis);
      console.log('Pegun:', f);
    }
    await browser.close();
    return;
  }

  const hasil = path.join(keluar, `${nama}_16x9.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', asas,
    '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-filter_complex', '[0:v][1:v]overlay=format=auto,format=yuv420p[v];[0:a]loudnorm=I=-16:TP=-1.5:LRA=11[a]',
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
    '-c:a', 'aac', '-b:a', '192k', '-r', String(fps), '-t', String(durasi), '-movflags', '+faststart', hasil],
  { stdio: ['pipe', 'inherit', 'inherit'] });
  const bingkai = Math.round(durasi * fps);
  for (let i = 0; i < bingkai; i++) {
    await page.evaluate((x) => { window.seek(x); }, i / fps);
    const buf = await page.screenshot({ type: 'png', omitBackground: true });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 90 === 0) console.log(`Bingkai ${i}/${bingkai}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
  console.log('SIAP:', hasil);
})().catch((e) => { console.error('RALAT RENDER:', e.message); process.exit(1); });
