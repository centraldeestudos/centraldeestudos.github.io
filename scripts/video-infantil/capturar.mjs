import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
const [, , url, saida, inicio = '0', fimArg = '', passo = '' ] = process.argv;
const FPS = 30;
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--hide-scrollbars'] });
const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 });
await p.goto(url, { waitUntil: 'networkidle0' }); await p.waitForFunction('window.pronto');
const total = await p.evaluate('window.TOTAL');
if (passo) { // modo prévia: imagens soltas
  for (let t = Number(inicio); t < (fimArg ? Number(fimArg) : total); t += Number(passo)) { await p.evaluate(`setT(${t})`); await p.screenshot({ path: `${saida}-${String(t.toFixed(1)).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 80 }); }
  await b.close(); process.exit(0);
}
const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', process.argv[5] || 'audio/narracao.wav', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
const n = Math.ceil(total * FPS);
for (let f = 0; f < n; f += 1) {
  await p.evaluate(`setT(${f / FPS})`);
  const img = await p.screenshot({ type: 'jpeg', quality: 90 });
  if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % 300 === 0) console.log(`${f}/${n}`);
}
ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); console.log('ok', saida);
