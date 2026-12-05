// Graba los reels y las publicaciones con foto a partir de plantillas.html.
//   node render.js                → todo
//   node render.js reel lapsus    → un reel
//   node render.js post semana    → una publicación
//   node render.js perfil         → la foto de perfil
// Necesita Node, Playwright (npm i playwright && npx playwright install chromium) y ffmpeg.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const PLANTILLA = 'file://' + path.join(__dirname, 'plantillas.html');
const FPS = 30;
const REELS = ['lapsus', 'olvido', 'sueno', 'online'];
// Cada publicación con foto es la primera imagen de su carpeta; el resto de imágenes las hace carruseles.js.
const POSTS = {
  repite: '03-lo-insignificante-repetir',
  olvido: '05-escenas-llaves',
  subrayados: '06-subrayados-freud',
  online: '07-como-trabajamos-online',
  semana: '08-lo-insignificante-nota',
};

async function preparar(page, url) {
  await page.goto(url);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
}

async function grabarReel(browser, nombre) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await preparar(page, `${PLANTILLA}?reel=${nombre}`);
  const total = await page.evaluate(() => window.TIEMPOS.total);
  const portadaEn = await page.evaluate(() => window.TIEMPOS.tarjeta + 2.6);
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), `reel-${nombre}-`));
  const fotogramas = Math.round(total * FPS);
  for (let f = 0; f < fotogramas; f++) {
    const ms = (f / FPS) * 1000;
    await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), ms);
    await page.screenshot({ path: path.join(tmp, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 94 });
  }
  const salida = path.join(RAIZ, 'reels', `reel-${nombre}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f%04d.jpg'),
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', salida]);
  // Portada: la frase ya marcada.
  await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms; }), portadaEn * 1000);
  await page.screenshot({ path: path.join(RAIZ, 'reels', `reel-${nombre}-portada.jpg`), type: 'jpeg', quality: 92 });
  fs.rmSync(tmp, { recursive: true, force: true });
  await page.close();
  console.log('reel', nombre, fotogramas, 'fotogramas →', path.relative(RAIZ, salida));
}

async function grabarPerfil(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  await preparar(page, `${PLANTILLA}?perfil`);
  await page.screenshot({ path: path.join(RAIZ, 'perfil.png') });
  await page.close();
  console.log('perfil → perfil.png');
}

async function grabarPost(browser, nombre) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await preparar(page, `${PLANTILLA}?post=${nombre}`);
  const carpeta = path.join(RAIZ, 'publicaciones', POSTS[nombre]);
  fs.mkdirSync(carpeta, { recursive: true });
  const salida = path.join(carpeta, '1.jpg');
  await page.screenshot({ path: salida, type: 'jpeg', quality: 93 });
  await page.close();
  console.log('post', nombre, '→', path.relative(RAIZ, salida));
}

(async () => {
  const [tipo, nombre] = process.argv.slice(2);
  fs.mkdirSync(path.join(RAIZ, 'reels'), { recursive: true });
  fs.mkdirSync(path.join(RAIZ, 'publicaciones'), { recursive: true });
  const browser = await chromium.launch();
  if (!tipo || tipo === 'perfil') await grabarPerfil(browser);
  if (!tipo || tipo === 'post') for (const p of nombre ? [nombre] : Object.keys(POSTS)) await grabarPost(browser, p);
  if (!tipo || tipo === 'reel') for (const r of nombre ? [nombre] : REELS) await grabarReel(browser, r);
  await browser.close();
})();
