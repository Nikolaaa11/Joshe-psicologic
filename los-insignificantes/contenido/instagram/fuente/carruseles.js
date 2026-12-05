// Hace las imágenes de texto de los carruseles con la herramienta del panel (/panel/imagenes),
// así salen con la misma tipografía y los mismos márgenes que todo lo demás.
//
//   PANEL_URL=https://los-insignificantes.vercel.app PANEL_CLAVE=… node carruseles.js
//
// La contraseña se pasa por variable de entorno y no se guarda en ningún archivo.
// Cuando un carrusel empieza con una foto (hecha por render.js), la primera placa es un hueco:
// así la numeración de las imágenes de texto empieza en 2.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const BASE = process.env.PANEL_URL || 'http://localhost:3100';
const CLAVE = process.env.PANEL_CLAVE;
const HUECO = { titulo: '·', cuerpo: '', pie: '', fondo: 'papel' };
const p = (titulo, cuerpo = '', fondo = 'papel', pie = '') => ({ titulo, cuerpo, pie, fondo });

const CARRUSELES = [
  {
    carpeta: '01-manifiesto',
    manifiesto: true,
  },
  {
    carpeta: '02-como-trabajamos-primera-entrevista',
    serie: 'como',
    placas: [
      p('¿Qué es una primera entrevista?', 'Una conversación para ver si podemos trabajar juntos.'),
      p('Cuentas qué te trae.', 'Con tus palabras y a tu ritmo. No hace falta preparar nada ni saber por dónde empezar.'),
      p('No es un examen.', 'No hay test, ni preguntas en orden, ni un diagnóstico al final.'),
      p('También preguntas tú.', 'Cómo trabajamos, cada cuánto y los honorarios. Al terminar, decides si seguir. No te compromete a nada.'),
      p('Por videollamada y en español.', 'Se reserva desde el enlace de la bio, sin escribir un mensaje.', 'tinta'),
    ],
  },
  {
    carpeta: '03-lo-insignificante-repetir',
    serie: 'semana',
    conFoto: true,
    placas: [
      p('«Otra vez.»', 'La misma discusión, el mismo tipo de pareja, el mismo domingo por la tarde. Cambian las caras y la escena se parece.'),
      p('Lo que se repite no siempre es mala suerte.', 'Freud lo llamó compulsión de repetición: volver al mismo sitio sin haberlo elegido. Hablarlo es una manera de empezar a verlo.', 'tinta'),
    ],
  },
  {
    carpeta: '04-glosario-lapsus',
    serie: 'glosario',
    placas: [
      p('Lapsus.', 'Del latín «lapsus»: resbalón. Lo que se dice sin querer decirlo.', 'tinta'),
      p('Quería decir «Jorge» y le salió «papá».', 'Lo corrige enseguida, se ríe y sigue. Pero la palabra ya estaba dicha.'),
      p('No es un error cualquiera.', 'Para el psicoanálisis, un lapsus es otra frase que encontró por dónde salir. Por eso vale la pena escucharlo.'),
      p('Al hablar, al escribir, al leer.', 'Freud les dedicó buena parte de «Psicopatología de la vida cotidiana», de 1901.'),
    ],
  },
  {
    carpeta: '05-escenas-llaves',
    serie: 'escenas',
    conFoto: true,
    placas: [
      p('Sale con prisa a las ocho.', 'Pasa el día buscando las llaves en el bolso, en el abrigo, en la oficina. Por la noche siguen ahí: en la cerradura, por fuera.'),
      p('Lo que se olvida también dice algo.', 'Qué dice no se sabe de antemano. Se averigua hablando.', 'tinta'),
    ],
  },
  {
    carpeta: '06-subrayados-freud',
    serie: 'subrayados',
    conFoto: true,
    placas: [
      p('Freud lo escribió en 1917.', 'Habla de tres golpes al amor propio de la humanidad: la Tierra no es el centro del universo, descendemos de otros animales y, el tercero, la conciencia no manda en todo lo que hacemos.'),
    ],
  },
  {
    carpeta: '07-como-trabajamos-online',
    serie: 'como',
    conFoto: true,
    placas: [
      p('Desde donde estés.', 'Un lugar donde puedas hablar sin que te interrumpan y, si puedes, auriculares. No hace falta nada más.'),
      p('En español.', 'Bautista es de Argentina y Nacho, de Chile. Los dos atienden desde Barcelona.'),
      p('La primera entrevista se reserva desde la bio.', 'Eliges día y hora. Uno de los dos te escribe para confirmarla y enviarte el enlace de la videollamada.', 'tinta'),
    ],
  },
  {
    carpeta: '08-lo-insignificante-nota',
    serie: 'semana',
    conFoto: true,
    placas: [
      p('Lo tachó enseguida.', 'Una nota en la mesa de la cocina. Una palabra de más, corregida antes de que nadie la leyera.'),
      p('Nada de lo que dices es insignificante.', 'Tampoco lo que tachas.', 'tinta'),
    ],
  },
];

(async () => {
  if (!CLAVE) throw new Error('Falta PANEL_CLAVE');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(BASE + '/panel/login');
  await page.fill('#clave', CLAVE);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await page.waitForURL(BASE + '/panel');

  for (const c of CARRUSELES) {
    const carpeta = path.join(RAIZ, 'publicaciones', c.carpeta);
    fs.mkdirSync(carpeta, { recursive: true });
    // El borrador se escribe desde otra página del panel: la herramienta, abierta, lo sobrescribiría.
    await page.goto(BASE + '/panel');
    const placas = c.manifiesto ? null : c.conFoto ? [HUECO, ...c.placas] : c.placas;
    await page.evaluate((b) => (b ? localStorage.setItem('placas-v1', JSON.stringify(b)) : localStorage.removeItem('placas-v1')), placas && { serie: c.serie, placas });
    await page.goto(BASE + '/panel/imagenes');
    await page.getByRole('button', { name: 'Descargar esta imagen' }).waitFor();
    if (c.manifiesto) await page.getByRole('button', { name: 'Cargar el borrador del manifiesto' }).click();
    const total = c.manifiesto ? 6 : c.placas.length + (c.conFoto ? 1 : 0);
    await page.getByText(`Imagen 1 de ${total}`).waitFor();
    for (let i = 0; i < total; i++) {
      await page.getByText(`Imagen ${i + 1} de ${total}`).waitFor();
      await page.waitForTimeout(300);
      if (!(c.conFoto && i === 0)) {
        // En JPG: es el único formato de imagen que acepta la API de publicación de Instagram.
        const url = await page.locator('canvas').evaluate((cv) => cv.toDataURL('image/jpeg', 0.95));
        fs.writeFileSync(path.join(carpeta, `${i + 1}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
      }
      if (i < total - 1) await page.getByRole('button', { name: 'Siguiente', exact: true }).click();
    }
    console.log(c.carpeta, total, 'imágenes');
  }
  // Deja el borrador del navegador como estaba: vacío.
  await page.goto(BASE + '/panel');
  await page.evaluate(() => localStorage.removeItem('placas-v1'));
  await browser.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
