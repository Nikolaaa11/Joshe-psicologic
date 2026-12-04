# Super prompt: Los in/significantes

Este es el encargo completo con el que se construyó el sitio. Sirve para retomarlo o para pedirle cambios a un agente sin volver a explicar todo.

## Contexto

«Los insignificantes» (@in.significantes) es una cuenta de Instagram de divulgación psicoanalítica de dos psicólogos, Bautista (Argentina) y Nacho (Chile), con base en Barcelona. Atienden online, en español. La cuenta existe para que lleguen pacientes: quien lee una publicación tiene que poder reservar una primera entrevista sin escribir un mensaje directo.

Identidad, según el brief de marca:

- Papel crudo `#F2EDE4`, tinta `#1C1B19` y un único acento rojo óxido `#A3472A`, usado como detalle mínimo (un punto).
- Serif para títulos y frases, sans para el cuerpo. Mucho espacio vacío. Sin degradados, sin iconos, sin emojis.
- Voz: español de España, de tú. Frases cortas, sin promesas de bienestar ni tips. El juego del nombre es «in/significante».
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

- Recomendación de herramienta de agenda por costo y facilidad (Cal.com, Calendly, Google Calendar).
- Opciones de dominio y correo propios.
- Un método semanal para convertir ideas en publicaciones, con plantillas para las cinco series.
- Resumen para quien mantiene el sitio.
