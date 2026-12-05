# Super prompt: Los insignificantes

Este es el encargo completo con el que se construyó el sitio. Sirve para retomarlo o para pedirle cambios a un agente sin volver a explicar todo.

## Contexto

«Los insignificantes» (@in.significantes) es una cuenta de Instagram de divulgación psicoanalítica de dos psicólogos, Bautista (Argentina) y Nacho (Chile), con base en Barcelona. Atienden online, en español. La cuenta existe para que lleguen pacientes: quien lee una publicación tiene que poder reservar una primera entrevista sin escribir un mensaje directo.

Identidad, según el brief de marca:

- Papel crudo `#F2EDE4`, tinta `#1C1B19` y un único acento rojo óxido `#A3472A`, usado como detalle mínimo (un punto). (En la cuarta vuelta, abajo, la paleta pasa a tinta azul y rojo de bolígrafo.)
- Serif para títulos y frases, sans para el cuerpo. Mucho espacio vacío. Sin degradados, sin iconos, sin emojis.
- Voz: español de España, de tú. Frases cortas, sin promesas de bienestar ni tips. El juego del nombre es el «in» de «insignificante» en óxido (ver la segunda vuelta, abajo).
- Cinco series: Lo insignificante de la semana, Glosario insignificante, Escenas, Subrayados, Cómo trabajamos. La primera publicación es un manifiesto de cinco o seis imágenes.

## Qué hay que construir

1. **Página única** enlazada desde la bio: quiénes son, qué piensan, cómo trabajan y un botón para reservar. Tiene que cargar rápido en un teléfono y verse como la marca, no como una plantilla.
2. **Agenda** con disponibilidad configurable, que bloquee lo ocupado y muestre las horas en la zona de quien reserva. Tiene que funcionar el primer día sin cuentas externas y poder pasar a Cal.com con variables de entorno (agenda incrustada por analista y webhook hacia el registro).
3. **Formulario mínimo**: nombre y correo obligatorios; WhatsApp y una línea de «qué te trae» opcionales. Confirmación automática por correo y recordatorio el día anterior.
4. **Privacidad (RGPD)**: consentimiento explícito antes de enviar y un aviso claro que diga qué se guarda, dónde, quién accede y por cuánto tiempo. Datos cifrados, en la Unión Europea.
5. **Registro privado** con contraseña: lista de reservas, estado de cada una (nueva, contactada, agendada, asistió, no asistió, cerrada) y el embudo de 30 días: cuántos llegaron desde Instagram, cuántos reservaron, cuántos asistieron.
6. **Generador de imágenes**: una herramienta dentro del registro para pasar de texto a imagen de Instagram con la identidad de la marca, con el manifiesto precargado como borrador.

## Restricciones

- El formulario no debe invitar a contar información clínica: un solo campo libre, opcional, de una línea y con tope de caracteres. Ese texto no sale del registro: no va en correos, ni en el evento de calendario, ni en la exportación.
- El primer contacto es humano. Se automatiza el acuse de recibo, el recordatorio y el registro; la confirmación y la conversación las hacen ellos.
- Conteo de visitas sin cookies, sin IP y sin identificadores.
- Ningún secreto en el repositorio. Nada de pago ni irreversible (dominios, planes) sin pedirlo antes.
- El sitio incluye un aviso de que no es un servicio de urgencias, con los teléfonos 112 y 024.
- Accesible: contraste suficiente, navegación con teclado, foco visible, respeto por «reducir movimiento».

## Cómo se comprueba

- Una persona en otra zona horaria reserva desde el teléfono y ve el horario en su hora.
- El mismo horario no se puede reservar dos veces, ni por la página ni llamando directo al servidor.
- La reserva queda cifrada en el almacén y aparece en el registro con su origen.
- El embudo cambia al marcar una asistencia.
- El webhook de Cal.com rechaza llamadas sin firma válida.
- El recordatorio sale una sola vez y solo para entrevistas confirmadas.
- La exportación no contiene el motivo.
- La página no desborda en 390 px de ancho y no tiene errores en la consola.

## Entregables fuera del código

- Recomendación de herramienta de agenda por coste y facilidad (Cal.com, Calendly, Google Calendar).
- Opciones de dominio y correo propios.
- Un método semanal para convertir ideas en publicaciones, con plantillas para las cinco series.
- Resumen para quien mantiene el sitio.

---

# Segunda vuelta: rediseño para pacientes (4 de diciembre de 2026)

Encargo: «Que diga *los insignificantes* con el *in* de otro color, no con la barra. Que se vea ultra profesional y atractivo, en toda la página. Que quede solo lo que verá el paciente».

## La marca

- El nombre se escribe siempre **los insignificantes**, en una sola palabra. Las dos letras «in» van en rojo óxido `#A3472A` (sobre tinta, `#C8623F`), en el mismo estilo que el resto: sin cursiva, sin barra, sin separación.
- La regla vale en la cabecera, el pie, la portada, el aviso de privacidad, la página de error, el registro, las imágenes de Instagram, la imagen para compartir enlaces y el icono de la pestaña.
- En la frase de la portada, «insignificante» sigue la misma regla. El «in» es el único acento de color de la frase: el punto final queda en tinta.
- Un único gesto animado en toda la página: al llegar, el «in» de la portada pasa de tinta a óxido, como si lo que parecía insignificante se marcara. Con «reducir movimiento», aparece ya en óxido.
- En los correos, que son texto plano, se escribe «Los insignificantes».

## Solo lo que ve el paciente

Fuera de la página todo lo que habla a Bautista y a Nacho en lugar de a quien busca terapia: la nota sobre Lacan y el nombre, la frase de estrategia «el nombre la invita sin darle la razón», el párrafo sobre los trabajos mientras estudiaban y la nota de Instagram. El registro y la herramienta de imágenes siguen en `/panel`, sin ningún enlace desde la página.

## Estructura

1. Cabecera fija: la marca, enlaces a «Cómo trabajamos» y «Quiénes somos», y el botón «Reservar».
2. Portada a pantalla completa: «Nada de lo que dices es insignificante.» en grande, la bajada, quiénes son en una línea y el botón de reserva.
3. «Lo que parece no importar»: cinco muestras tipográficas de lo que el psicoanálisis toma en serio (un lapsus tachado, un olvido con el hueco en blanco, un chiste, un sueño, una repetición) y una frase que explica por qué empezar por ahí.
4. «Lo que pensamos», sobre tinta: seis ideas, escritas para quien llega, sin jerga.
5. «Cómo trabajamos»: los cuatro pasos numerados (es una secuencia) y las preguntas frecuentes: online, honorarios, quién atiende, confidencialidad.
6. «Quiénes somos»: una línea en común y una ficha de cada uno, con nombre, país y trayectoria. Sin datos de contacto personales.
7. Reserva: a la izquierda, lo que hay que saber antes de reservar; a la derecha, la hoja con los tres pasos del formulario. Debajo, el aviso de urgencias.
8. Pie sobre tinta: la marca en grande, la bajada, Instagram y el aviso de privacidad.

## Criterios de diseño

- Paleta y tipografías del brief, sin añadir colores: papel `#F2EDE4`, hoja `#FAF7F1`, tinta `#1C1B19`, óxido `#A3472A`, gris de lectura `#645F56`. Fraunces para títulos y frases; IBM Plex Sans para el resto.
- La tipografía hace el trabajo: sin iconos, sin emojis, sin degradados, sin sombras, sin etiquetas en mayúsculas, sin flechas en los botones.
- Números solo donde hay secuencia: los pasos para empezar y los pasos del formulario.
- Líneas de lectura de menos de 70 caracteres; cuerpo a 17 px como mínimo.
- Móvil primero: nada desborda a 360 px, botones de al menos 44 px de alto, foco visible con teclado, contraste AA.

## Comprobaciones

- La palabra «in/» no aparece en ninguna página ni imagen; «insignificante» se lee como una sola palabra en lectores de pantalla.
- La reserva completa, el registro y el embudo siguen pasando las pruebas de extremo a extremo.
- Capturas en escritorio (1440 px) y móvil (390 px) revisadas antes de publicar.

---

# Tercera vuelta: fotos, imágenes realistas e Instagram (5 de diciembre de 2026)

## Lo que se pide

1. Fotos de Bautista y Nacho en «Quiénes somos».
2. Seguir mejorando el diseño para que sea moderno, llamativo para los pacientes y con imágenes realistas, hechas con Ideogram y Higgsfield.
3. Los reels y las fotos de Instagram de las primeras cuatro semanas.

## Dirección de arte: «bodegones de lo insignificante»

- Fotografía realista de objetos cotidianos que parecen no importar: una nota con una palabra tachada, unas llaves olvidadas en la cerradura, los cercos de una taza, una puerta azul entreabierta, un libro subrayado, una silla con auriculares junto a la ventana.
- Luz natural de Barcelona, película de 35 mm, grano fino, mucho aire. Paleta papel, tinta y un toque de óxido, la misma de la marca.
- Sin personas, sin manos, sin logotipos. Nunca caras generadas: las únicas caras del sitio son las fotos reales de Bautista y Nacho.
- Ninguna imagen finge ser una consulta real ni un paciente. Atienden online: las imágenes muestran el lugar desde donde habla quien consulta, no un despacho.
- Las imágenes acompañan; la tipografía sigue siendo la protagonista. Una imagen por sección como mucho.

## Dónde va cada cosa en la web

- Después de la portada, una franja ancha a sangre con el bodegón de objetos.
- «Lo que parece no importar»: la nota con el lapsus, junto al texto.
- «Cómo trabajamos»: la mesa con el portátil y los auriculares junto a la ventana.
- «Reserva»: la puerta azul entreabierta.
- «Quiénes somos»: las fotos reales, en blanco y negro y multiplicadas sobre el papel para que dos fotos de origen distinto se vean como un par.

## Instagram

- Ocho publicaciones según el calendario del documento del equipo: el manifiesto, «Cómo trabajamos» (dos), «Lo insignificante de la semana» (dos), el glosario, «Escenas» y «Subrayados». Unas solo tipográficas, hechas con la herramienta del panel, y otras con foto arriba y frase abajo.
- Cuatro reels verticales de 1080 × 1920: lapsus, olvido, sueño y «cómo funciona lo online». Foto con movimiento lento, frases que entran una a una, el «in» en óxido y cierre con la marca y «Primera entrevista: enlace en la bio». El texto importante queda lejos de los bordes, para que no lo tapen los botones de Instagram.
- Cada pieza lleva su pie de foto en `contenido/instagram/PUBLICACIONES.md`, en español de España y sin consejos ni promesas.
- La cita de Freud se comprueba con la edición que usen antes de publicarla.

## Comprobaciones

- La web sigue sin desbordes en móvil, las imágenes salen optimizadas (AVIF o WebP) y con texto alternativo.
- La prueba completa pasa.
- Créditos de Higgsfield: se generan solo las imágenes que se usan. Si una sale mal (texto deformado, manos, caras), se repite una vez y, si no, se descarta.


---

# Cuarta vuelta: una marca propia (5 de diciembre de 2026)

## Lo que se pide

Seguir mejorando y darle a la marca un valor auténtico: una tipografía mejor para psicólogos y psicoanalistas, mejores colores, imágenes y textos. Una versión nueva de todo.

## La idea: el margen

- Lo insignificante es lo que queda al margen. La web es una página de cuaderno: una línea roja de margen recorre la página de arriba abajo y, en la columna del margen, van las notas: el tipo de cada ejemplo (un lapsus, un olvido), el número de cada paso, una frase que acompaña al título.
- Tinta azul para escribir y un bolígrafo rojo para marcar. El gesto de la marca es el de quien subraya o rodea una palabra al leer: en la portada, un círculo rojo se dibuja alrededor del «in» de «insignificante». Es el único movimiento de la página y no se mueve con «reducir movimiento».
- Lo que se tacha también cuenta: el lapsus se escribe con la palabra tachada en rojo.

## Colores

- Papel `#FAFAF7`, tinta azul `#1E2A5A`, noche `#141B3B` (la sección «Lo que pensamos» y el pie), rojo de bolígrafo `#C63A2C` (sobre la noche, `#F0715F`), gris azulado de lectura `#5B6280`.
- Se deja atrás el papel crudo con rojo óxido: era la combinación de cualquier marca «cálida» y no decía nada de este trabajo.

## Letras

- Piazzolla, de Huerta Tipográfica (Argentina): una letra de libro, pensada para leer mucho rato, con tamaño óptico. Títulos, frases y texto.
- Archivo, de Omnibus-Type (Argentina): botones, formulario, datos y pies de foto.
- Dos fundiciones latinoamericanas para dos psicólogos latinoamericanos. Las dos con licencia libre (SIL OFL) y servidas desde el propio sitio.

## Textos

- Una sección nueva, «En tu lengua»: atienden en español, también a quien vive fuera de su país; Bautista es argentino y Nacho, chileno, y los dos viven en Barcelona. En sesión se puede hablar como se habla.
- Notas al margen en cada sección, con información y no con etiquetas.
- Una pregunta más: «¿Y si no sé por dónde empezar?».

## Imágenes

- Tres fotos nuevas en la paleta azul: el bodegón de objetos sobre blanco (con una nota tachada en rojo y un bolígrafo azul), un cuaderno abierto con una palabra rodeada en rojo y una ventana encendida de noche.
- Los retratos de Bautista y Nacho, en tinta azul y con el mismo brillo, para que dos fotos de origen muy distinto se vean como un par. Se generan con `contenido/equipo/tinta.py` a partir de los originales.
- La imagen para compartir el enlace, los iconos, la herramienta de imágenes del panel, el manifiesto y todo Instagram (perfil, ocho publicaciones y cuatro reels) pasan a la identidad nueva.
