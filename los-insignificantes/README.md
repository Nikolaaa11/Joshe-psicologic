# Los insignificantes

Sitio de la cuenta de Instagram [@in.significantes](https://www.instagram.com/in.significantes/): una sola página con «cómo trabajamos», la reserva de la primera entrevista y un registro privado para Bautista y Nacho.

Vive en la carpeta `los-insignificantes/` de este repositorio y se publica como un proyecto aparte en Vercel (Root Directory = `los-insignificantes`). El sitio de la raíz del repositorio es otro proyecto y no comparte datos con este.

## Qué hace

| Parte | Dirección | Para qué |
| --- | --- | --- |
| Página pública | `/` | Presentación, cómo trabajamos y reserva |
| Aviso de privacidad | `/privacidad` | Qué se guarda, dónde, quién lo ve y por cuánto tiempo |
| Registro | `/panel` | Reservas, embudo Instagram → reservas → asistencias, exportar |
| Imágenes | `/panel/imagenes` | Convierte texto en imágenes de Instagram (1080 × 1350) con la identidad de la marca |

Los textos están en español de España, de tú. El nombre se escribe siempre «los insignificantes», en una sola palabra, con el «in» en rojo (componente `Marca` en la web; en las imágenes, la palabra «insignificante» de la frase se marca sola y lleva el círculo de bolígrafo). Nunca con barra.

La identidad es una página de cuaderno: tinta azul `#1E2A5A` sobre papel `#FAFAF7`, el rojo de bolígrafo `#C63A2C` para marcar y una línea roja de margen que recorre la página, con notas al margen en cursiva. Letras: Piazzolla (Huerta Tipográfica) para leer y Archivo (Omnibus-Type) para la interfaz, las dos con licencia libre y servidas desde `app/fonts/`. Los retratos del equipo se pasan a tinta azul con `contenido/equipo/tinta.py`.

El enlace de la bio de Instagram debe ser `https://DOMINIO/?utm_source=instagram`. Con eso el registro distingue quién llega desde Instagram.

## Cómo se reserva

Hay dos modos. Se elige con variables de entorno, sin tocar código.

**1. Agenda propia (activa desde el primer día).** La persona elige día y hora, deja nombre y correo, y la reserva entra al registro. El horario queda bloqueado para el siguiente visitante. Bautista y Nacho la confirman en persona y la marcan como «Agendada»; desde ahí pueden crear el evento en Google Calendar con un clic. Los horarios que se ofrecen se editan en `lib/sitio.ts` (`agenda`: días, desde, hasta, duración, cuántos días hacia adelante). Las horas son de Barcelona; cada visitante las ve en su hora local.

**2. Cal.com (recomendado cuando tengan las cuentas).** Con `NEXT_PUBLIC_CAL_BAUTISTA` o `NEXT_PUBLIC_CAL_NACHO`, la página muestra la agenda de Cal.com incrustada: lee el calendario real de cada uno, bloquea lo ocupado y envía la confirmación. Las reservas también llegan al registro por webhook.

Pasos para activar Cal.com:

1. Cada uno crea su cuenta en cal.com, conecta su calendario y crea un tipo de evento «Primera entrevista».
2. En el evento, dejar solo nombre y correo como obligatorios. El campo de notas, opcional y con una etiqueta como «Si quieres, cuéntanos en una línea qué te trae».
3. Copiar el enlace con la forma `usuario/primera-entrevista` a `NEXT_PUBLIC_CAL_BAUTISTA` y `NEXT_PUBLIC_CAL_NACHO` en Vercel.
4. En Cal.com, Settings > Developer > Webhooks: URL `https://DOMINIO/api/cal/webhook`, eventos de reserva creada, reprogramada y cancelada, y un secreto. El mismo secreto va en `CAL_WEBHOOK_SECRET`.
5. Volver a desplegar.

Sin verificar todavía contra una cuenta real: el formato exacto de lo que envía el webhook de Cal.com y si el plan gratuito incluye recordatorios por correo. Hacer una reserva de prueba y mirar que aparezca en `/panel`.

## Correos automáticos (agenda propia)

Se activan con `RESEND_API_KEY` y `NOTIFY_FROM` (un remitente del dominio propio, verificado en resend.com):

- A la persona, al reservar: acuse de recibo con el horario en su hora local.
- A `NOTIFY_EMAIL`: aviso de que entró una reserva, sin datos personales.
- A la persona, el día anterior: recordatorio. Solo para reservas marcadas como «Agendada». Lo dispara Vercel una vez por día (`vercel.json`) y necesita `CRON_SECRET`.

Ningún correo repite lo que la persona escribió en «qué te trae».

## Variables de entorno

| Variable | Obligatoria | Qué es |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Sí | Contraseña del registro |
| `SESSION_SECRET` | Sí | Firma la sesión del registro |
| `DATA_KEY` | Sí | Clave de cifrado de las reservas (32 bytes en base64). Si se pierde, las reservas guardadas no se pueden leer |
| `BLOB_READ_WRITE_TOKEN` | Sí | La crea Vercel al conectar el almacén Blob privado |
| `CRON_SECRET` | Para recordatorios | Identifica la llamada diaria de Vercel |
| `NEXT_PUBLIC_SITE_URL` | Con dominio propio | Dirección definitiva, sin barra final |
| `NEXT_PUBLIC_CONTACTO_EMAIL` | No | Correo que se muestra en el sitio y en el aviso de privacidad |
| `NEXT_PUBLIC_CAL_BAUTISTA`, `NEXT_PUBLIC_CAL_NACHO` | No | Enlaces de Cal.com |
| `CAL_WEBHOOK_SECRET` | Con Cal.com | Secreto del webhook |
| `RESEND_API_KEY`, `NOTIFY_FROM`, `NOTIFY_EMAIL` | No | Correos automáticos |

## Datos y privacidad

- El formulario pide nombre y correo. WhatsApp y «qué te trae» son opcionales; ese último campo es de una línea, con un máximo de 200 caracteres, y dice expresamente que no hace falta contar nada clínico.
- Cada reserva se guarda como un archivo cifrado (AES-256-GCM) en un almacén Blob privado de Vercel en Fráncfort. Las funciones también corren en Fráncfort.
- Las visitas se cuentan sin IP, sin cookies y sin identificar a nadie: un archivo vacío por visita, con el día y el origen.
- El registro permite borrar los datos de una persona. La exportación a hoja de cálculo no incluye el motivo ni las notas.
- El aviso de privacidad promete borrar a los seis meses a quien no inició tratamiento. Ese borrado es manual: revisar el registro una vez por mes.

El aviso de privacidad ya nombra a los dos responsables con nombre y apellidos. Antes de difundir el sitio falta añadir un correo de contacto (`NEXT_PUBLIC_CONTACTO_EMAIL`) y el número de colegiado si corresponde, y revisar el texto con alguien que conozca la normativa. Si usan Cal.com o Resend, esos servicios quedan como encargados del tratamiento.

## Trabajar en local

```bash
cd los-insignificantes
npm install
cp .env.example .env.local   # completar ADMIN_PASSWORD, SESSION_SECRET y DATA_KEY
npm run dev
```

Sin `BLOB_READ_WRITE_TOKEN`, las reservas se guardan en `.data/` (solo en local).

## Dónde está cada cosa

- `lib/sitio.ts`: textos, horarios de la agenda, enlaces y la ficha de cada uno en «Quiénes somos» (solo formación y trabajo; nunca datos de contacto personales).
- `lib/manifiesto.ts`: series de contenido y el borrador del manifiesto.
- `lib/placa.ts`: cómo se dibuja una imagen.
- `lib/almacen.ts`: guardado cifrado y conteo de visitas.
- `app/api/`: reservas, disponibilidad, visitas, webhook de Cal.com, recordatorios y registro.
- `contenido/manifiesto/`: las seis imágenes de la primera publicación, exportadas desde `/panel/imagenes`.
- `contenido/instagram/`: las cuatro primeras semanas de Instagram (ocho publicaciones, cuatro reels, foto de perfil), con los pies de foto y el calendario en `PUBLICACIONES.md` y los programas que las generan en `fuente/`.
- `public/imagenes/` y `contenido/instagram/fotos/`: fotos de objetos hechas con IA (Ideogram). Sin personas ni consultas. Las únicas caras son las fotos reales de `public/equipo/`.
- `docs/SUPER_PROMPT.md`: el encargo completo con el que se construyó.

Cada push a la rama de producción vuelve a publicar los dos sitios del repositorio.
