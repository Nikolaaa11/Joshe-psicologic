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
   Su retrato en el icono es su foto real, sin retoque con IA.
4. **Datos sensibles.** El formulario pide lo mínimo, exige consentimiento explícito,
   se guarda cifrado y solo se ve tras iniciar sesión. Nunca se publica su documento
   de identidad. El WhatsApp se muestra solo si existe la variable
   `NEXT_PUBLIC_WHATSAPP`; para retirarlo basta con vaciarla y volver a desplegar.
5. **Emergencias.** El sitio dice con claridad que no atiende urgencias y muestra
   líneas de ayuda (España 024 / 112, Chile *4141 / 131).
6. **Título profesional.** Se le presenta como "psicólogo" con su formación exacta.
   "Psicólogo clínico" es en España un título de especialista: no se usa hasta que
   él confirme cómo corresponde presentarse según dónde atienda.

## 5. Dirección de diseño — lienzo blanco, una luz encendida

Estilo pedido por el cliente: fondo blanco, bloques de esquinas redondeadas,
interacción, y que no parezca una plantilla. La idea de fondo no cambia: una ventana
encendida al anochecer dice "aquí hay alguien".

- **Un solo gesto.** Al cargar, la ventana de la portada está a oscuras y la luz se
  enciende. Es lo único que el sitio mueve por su cuenta. No hay titulares que
  aparecen palabra a palabra ni secciones que suben al desplazar: eso es lo que
  hace que un sitio parezca generado.
- **Color.** Blanco `#FFFFFF` y gris `#F5F5F7` como lienzo; tinta `#1D1D1F`; índigo
  `#2F3FC2` para todo lo que se puede tocar; noche `#141A3C` en bloques oscuros,
  plana y sin degradados; ámbar `#FFB65A` solo como luz (la hora de Barcelona y el
  resplandor bajo la tarjeta de solicitud).
- **Tipografía.** Inter con tamaño óptico: grande, apretada y en un solo peso fuerte.
  Las frases dichas —las de quienes consultan y la cita de José Ignacio— van en
  Piazzolla cursiva. Las oraciones largas se parten en dos tonos: la afirmación en
  negro y su desarrollo en gris.
- **Forma.** Radios por jerarquía: 36 px en la portada, 28 px en bloques, 18 px en
  opciones, 12 px en campos y botones en píldora. Sin sombras grises.
- **Composición.** Portada: una fotografía a todo el ancho con el titular dentro.
  Después, todo alineado a la izquierda sobre una misma retícula.
- **Lo que se quitó a propósito.** Tarjetas con icono arriba, fila de cifras
  grandes, etiquetas en mayúsculas, píldoras de "confianza" y degradados
  decorativos. En su lugar: una declaración de presentación en texto grande, cuatro
  bloques de naturaleza distinta (una afirmación, una foto, la hora en vivo y una
  ficha de datos) y los pasos como columnas con filete y numeral.
- **Interacción.**
  1. Explorador de motivos: se elige una frase y el detalle cambia; el botón lleva
     a la solicitud con ese motivo ya marcado.
  2. Solicitud guiada en cuatro pasos, con barra de avance y vuelta atrás sin perder
     datos. El tercer paso es un calendario para proponer día y hora, en la hora
     local de quien visita y dentro del horario de Barcelona.
  3. Carrusel de trayectoria deslizable.
  4. Preguntas que se abren con suavidad.
  5. Menú de vidrio esmerilado que marca la sección actual.
  6. En el móvil, barra fija con "Pedir una primera sesión" y WhatsApp.
- **Patrones tomados de consultas y plataformas de terapia que funcionan**
  (aplicados, no copiados): cuestionario breve en lugar de formulario largo, como
  hacen Unobravo y BetterHelp; explicar el proceso en pocos pasos numerados; acción
  principal siempre a mano en el móvil; preguntas sobre precio, confidencialidad y
  urgencias respondidas antes de pedir datos.
- **Voz.** Primera persona, frases cortas, sin jerga y sin vender. Los botones dicen
  lo que pasa: "Pedir una primera sesión" → "Continuar" → "Enviar solicitud" →
  "Solicitud enviada".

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
- Botón "Agendar en Google Calendar" en cada solicitud: abre el evento con la hora
  propuesta y la persona invitada, sin datos clínicos en el título ni en el detalle.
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

1. Fachada del Eixample al anochecer con una sola ventana encendida (portada), en
   versión vertical para el móvil y apaisada en 4K para pantallas grandes.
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
