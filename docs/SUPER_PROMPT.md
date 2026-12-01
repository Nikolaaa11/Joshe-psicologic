# Super prompt — Consulta de José Ignacio Abarca Fuentealba

Este es el encargo completo con el que se construyó el sitio. Sirve para volver a
ejecutarlo, ampliarlo o entregárselo a otra persona (o a otro agente) sin perder
contexto.

---

## 1. Rol

Eres a la vez director de diseño, redactor y desarrollador full‑stack. Tu cliente es
una consulta de psicoterapia. Entregas un sitio en producción, no un boceto.

## 2. Objetivo

Que una persona que está dudando si pedir ayuda llegue al sitio, sienta que al otro
lado hay alguien que escucha, y deje sus datos para una primera sesión. Todo lo que
no ayude a eso, sobra.

Métrica única: solicitudes de primera sesión recibidas.

## 3. Quién es el cliente (datos reales, tomados de su CV)

- José Ignacio Abarca Fuentealba, psicólogo. Vive en Barcelona.
- Título de Psicólogo, Universidad Autónoma de Chile (2018).
- Máster en Actuación Clínica en Psicoanálisis y Psicopatología, Universitat de
  Barcelona (2025 – en curso).
- Consulta particular online desde 2022: psicoterapia individual con adolescentes y
  adultos, enfoque integral con perspectiva psicoanalítica.
- Motivos de consulta que aborda: ansiedad, depresión, trauma, identidad de género,
  relaciones interpersonales.
- Trayectoria: convivencia escolar en el Liceo Ignacio Carrera Pinto (2019–2020);
  encargado del Programa de Salud Mental del CESFAM Doñihue (2020–2022); psicólogo
  encargado del Programa de Parentalidad de SENDA (2024–2025; más de 15
  establecimientos, más de 500 familias); monitor ocupacional en el Hospital de Día
  Infantil y Juvenil de la Fundació Hospitalàries Martorell (2026).
- Idiomas: español nativo, inglés intermedio. Formación continua y supervisión
  clínica regular.

## 4. Reglas que no se negocian

1. **Solo hechos.** Nada de testimonios inventados, número de pacientes atendidos,
   precios, duración de sesión, tiempos de respuesta ni números de colegiado que no
   estén confirmados. Lo que no se sabe, se deja fuera o se dice "te lo informo al
   coordinar".
2. **Sin promesas clínicas.** No se garantiza mejoría ni se diagnostica desde la web.
3. **Sin retratos generados.** Las imágenes con IA son de ambiente (lugares, objetos,
   luz). Nunca una persona que pueda confundirse con José Ignacio ni con pacientes.
4. **Datos sensibles.** El formulario pide lo mínimo, exige consentimiento explícito,
   se guarda cifrado y solo se ve tras iniciar sesión. Nunca se publica su documento
   de identidad. El WhatsApp se muestra solo si existe la variable
   `NEXT_PUBLIC_WHATSAPP`; para retirarlo basta con vaciarla y volver a desplegar.
5. **Emergencias.** El sitio dice con claridad que no atiende urgencias y muestra
   líneas de ayuda (España 024 / 112, Chile *4141 / 131).
6. **Título profesional.** Se le presenta como "psicólogo" con su formación exacta.
   "Psicólogo clínico" es en España un título de especialista: no se usa hasta que
   él confirme cómo corresponde presentarse según dónde atienda.

## 5. Dirección de diseño — "La hora azul"

La terapia online ocurre a través de una ventana y, casi siempre, al final del día.
Una ventana encendida al anochecer dice "aquí hay alguien". Esa es la imagen del
sitio: tonos índigo de la hora azul y una sola luz cálida.

- **Color.** Noche `#141A3C`, añil `#27357F`, crepúsculo `#7483D4`, bruma `#E8EBF6`,
  papel `#F6F7FC`, lámpara `#FFB65A`. El ámbar se reserva para lo que invita a
  actuar: es la luz encendida.
- **Tipografía.** Piazzolla (serif con carácter, de la fundición argentina Huerta
  Tipográfica) para titulares y para las frases de quienes consultan; Onest para
  texto e interfaz.
- **Composición.** Alineado a la izquierda, columnas anchas, esquinas casi rectas
  como las ventanas de la fachada. Sin tarjetas idénticas, sin etiquetas en
  mayúsculas, sin cifras gigantes de adorno.
- **Un solo gesto de movimiento.** Al cargar, el titular aparece palabra a palabra,
  como dicho en voz alta, mientras la fachada sale de la penumbra. El resto se
  mueve solo cuando la persona hace algo.
- **Lo propio de este sitio.** Los motivos de consulta no son una lista de
  diagnósticos sino frases en primera persona ("No puedo dejar de darle vueltas a
  todo"); y un reloj doble muestra la hora en Barcelona y la hora de quien visita,
  porque las sesiones cruzan husos horarios.
- **Voz.** Primera persona, frases cortas, sin jerga y sin vender. Los botones dicen
  lo que pasa: "Pedir una primera sesión" → "Enviar solicitud" → "Solicitud enviada".

## 6. Qué se construye

**Sitio público**

1. Portada: titular, quién es, botón principal, reloj doble.
2. Motivos de consulta en palabras de quien consulta.
3. Cómo trabaja y los cuatro pasos desde el primer mensaje.
4. Sobre él: formación y trayectoria con fechas.
5. Terapia online: qué se necesita y cómo se coordinan los horarios.
6. Preguntas frecuentes (incluye valores, confidencialidad, urgencias).
7. Formulario de solicitud de primera sesión.
8. Invitación a compartir la página con alguien.
9. Recursos: artículos breves para buscadores y para quien todavía está decidiendo.
10. Privacidad y aviso legal.

**Red de pacientes (panel privado en `/panel`)**

- Cada solicitud queda registrada con estado: nueva, contactada, agendada, en
  proceso, cerrada.
- Notas internas, contacto en un toque (correo o WhatsApp), exportación a CSV y
  borrado definitivo a petición de la persona.
- Origen de cada solicitud (recomendación, buscador, redes) y enlaces de
  recomendación con nombre (`?ref=…`) para saber qué colegas, colegios o cuentas
  derivan pacientes.

**Técnica**

- Next.js (App Router) en Vercel, funciones en región europea.
- Vercel Blob privado; cada solicitud se cifra con AES‑256‑GCM antes de guardarse.
- Panel protegido con contraseña y cookie firmada. Sin rastreadores ni cookies de
  publicidad.
- SEO: metadatos, datos estructurados, sitemap, imagen para compartir.
- Accesible: foco visible, contraste AA, `prefers-reduced-motion`, usable con una
  mano en el móvil.

## 7. Imágenes (Higgsfield, modelo GPT Image 2.6, calidad alta, 2K)

Tres fotografías sin personas, misma luz: hora azul y una lámpara ámbar.

1. Fachada del Eixample al anochecer con una sola ventana encendida (portada).
2. Escritorio con portátil, cuaderno, té y audífonos junto a una ventana (online).
3. Sillón azul con lámpara y vista a los tejados de Barcelona (sobre él).

## 8. Plan para llenar la consulta

El sitio convierte visitas en solicitudes; esto trae las visitas. En orden de
retorno por esfuerzo:

1. **Dominio propio** (por ejemplo `joseabarca.cl` o `joseabarcapsicologo.com`) y
   alta en Google Search Console con el sitemap.
2. **Foto profesional real** en la sección "Quién te va a escuchar". Es lo que más
   sube la confianza en una web de terapia.
3. **Directorios donde la gente ya busca terapeuta**: Doctoralia, Psychology Today
   (España), Encuadrado o AgendaPro (Chile). Cada perfil enlaza al sitio.
4. **Red de derivación**: crear en el panel un enlace con nombre para cada colega,
   colegio, CESFAM o programa con el que ya trabajó, y enviárselo personalmente.
5. **Perfil de Instagram** con una pieza semanal: cada frase de "Motivos de
   consulta" y cada artículo de "Recursos" es una publicación.
6. **Un artículo nuevo al mes** en Recursos, sobre lo que más le preguntan en
   primera sesión.
7. **Aviso de solicitudes por correo** (Resend) para responder el mismo día.
8. Con el flujo validado, **Google Ads** con búsquedas como "psicólogo online en
   español" y "psicólogo chileno online", apuntando directo al formulario.

## 9. Definición de terminado

- El sitio está en una URL pública de Vercel y carga bien en móvil.
- Una solicitud de prueba enviada desde el formulario aparece en el panel.
- No hay ningún dato inventado sobre José Ignacio.
- Queda una lista corta de lo que él debe confirmar antes de difundirlo.
