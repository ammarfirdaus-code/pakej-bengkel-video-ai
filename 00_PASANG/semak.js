// Semak pemasangan: node 00_PASANG/semak.js
// Papar senarai alat, versi dan apa yang masih perlu dipasang. Tidak memasang apa-apa.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const jalan = (c) => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'pipe'], timeout: 20000 }).toString().trim().split('\n')[0]; } catch (e) { return null; } };
const pertama = (...cs) => { for (const c of cs) { const r = jalan(c); if (r) return r; } return null; };
const enjin = path.join(__dirname, '..', 'ENJIN-VIDEO');
const py = jalan('python --version') ? 'python' : jalan('python3 --version') ? 'python3' : jalan('py -3 --version') ? 'py -3' : null;

const semak = [
  ['Node.js 22 atau lebih baharu', () => { const v = process.version; return +v.slice(1).split('.')[0] >= 22 ? v : null; }, 'Enjin render', true],
  ['npm', () => jalan('npm --version'), 'Pasang pustaka enjin', true],
  ['Git', () => jalan('git --version'), 'Simpan versi, GitHub', true],
  ['FFmpeg', () => { const r = jalan('ffmpeg -version'); return r ? r.split(' ').slice(0, 3).join(' ') : null; }, 'Potong, gabung, render video', true],
  ['ffprobe', () => { const r = jalan('ffprobe -version'); return r ? r.split(' ').slice(0, 3).join(' ') : null; }, 'Baca durasi dan saiz klip', true],
  ['Python 3', () => (py ? jalan(py + ' --version') : null), 'Transkrip dan Excel', true],
  ['faster-whisper', () => (py ? jalan(py + ' -c "import faster_whisper;print(faster_whisper.__version__)"') : null), 'Transkrip Bahasa Melayu', true],
  ['openpyxl', () => (py ? jalan(py + ' -c "import openpyxl;print(openpyxl.__version__)"') : null), 'Kemas kini INDEKS-KLIP.xlsx', true],
  ['GSAP (dalam ENJIN-VIDEO)', () => (fs.existsSync(path.join(enjin, 'node_modules', 'gsap', 'dist', 'gsap.min.js')) ? 'ada' : null), 'Animasi motion graphic', true],
  ['Playwright (dalam ENJIN-VIDEO)', () => (fs.existsSync(path.join(enjin, 'node_modules', 'playwright')) ? 'ada' : null), 'Tangkap bingkai video', true],
  ['Chromium untuk Playwright', () => { try { const p = require(path.join(enjin, 'node_modules', 'playwright')).chromium.executablePath(); return fs.existsSync(p) ? 'ada' : null; } catch (e) { return null; } }, 'Pelayar tanpa skrin untuk render', true],
  ['Claude Code', () => pertama('claude --version'), 'Tempat kerja agent (atau guna tab Code dalam app desktop)', false],
  ['GitHub CLI', () => pertama('gh --version'), 'Clone dan push tanpa taip kata laluan', false],
  ['Remotion Skills', () => { const h = process.env.USERPROFILE || process.env.HOME || ''; return ['.claude/skills', '.agents/skills'].some((d) => { try { return fs.readdirSync(path.join(h, d)).some((n) => /remotion/i.test(n)); } catch (e) { return false; } }) ? 'ada' : null; }, 'Pilihan: video React tahap seterusnya', false],
];

let kurang = 0;
console.log('\nSEMAK PEMASANGAN - Bilik Gerakan Media\n');
for (const [nama, fn, guna, wajib] of semak) {
  let v = null; try { v = fn(); } catch (e) { v = null; }
  if (!v && wajib) kurang++;
  const tanda = v ? '[ OK ]' : wajib ? '[TIADA]' : '[pilihan]';
  console.log(`${tanda.padEnd(10)} ${nama.padEnd(32)} ${(v || '-').toString().slice(0, 28).padEnd(30)} ${guna}`);
}
console.log(kurang === 0
  ? '\nSemua alat wajib lengkap. Teruskan ke Langkah 2 dalam MULA-DI-SINI.md.\n'
  : `\n${kurang} alat wajib belum ada. Jalankan semula skrip pasang, buka terminal baharu, kemudian semak sekali lagi.\n`);
process.exit(kurang === 0 ? 0 : 1);
