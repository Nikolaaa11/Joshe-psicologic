# Consulta de José Ignacio Abarca

Sitio de la consulta de psicoterapia online de José Ignacio Abarca Fuentealba, con
formulario de solicitud de primera sesión y un panel privado para gestionar a quienes
escriben.

El encargo completo, la dirección de diseño y el plan para dar a conocer la consulta
están en [`docs/SUPER_PROMPT.md`](docs/SUPER_PROMPT.md).

## Qué incluye

- **Sitio público** (`/`): portada, explorador de motivos de consulta, forma de trabajo
  en bloques, carrusel de trayectoria, preguntas frecuentes y solicitud guiada en
  cuatro pasos, con un calendario para proponer día y hora.
- **Recursos** (`/recursos`): artículos breves para buscadores.
- **Panel privado** (`/panel`): solicitudes con estado, notas, contacto directo,
  origen de cada solicitud, enlaces de recomendación y descarga en CSV. Cada
  solicitud tiene un botón **Agendar en Google Calendar** que abre el evento ya
  escrito, con la hora propuesta y la persona como invitada.
- **Textos legales**: `/privacidad` y `/aviso-legal`.

## Cómo se guardan los datos

Cada solicitud se cifra con AES-256-GCM en el servidor y se guarda como un archivo en
un almacén **privado** de Vercel Blob. Solo se puede leer desde el panel, con
contraseña. En el computador, sin token de Blob, se guardan en `.data/` (ignorado por
git).

## Variables de entorno

| Variable | Para qué sirve |
| --- | --- |
| `ADMIN_PASSWORD` | Contraseña del panel. |
| `SESSION_SECRET` | Firma de la sesión del panel. |
| `DATA_KEY` | Clave de cifrado (32 bytes en base64). **Si se pierde, las solicitudes guardadas no se pueden leer.** |
| `BLOB_READ_WRITE_TOKEN` | Lo crea Vercel al conectar el almacén Blob. |
| `NEXT_PUBLIC_SITE_URL` | Opcional. Dirección definitiva del sitio cuando haya dominio propio. |
| `NEXT_PUBLIC_WHATSAPP` | Opcional. Número con código de país; activa el enlace de WhatsApp. |
| `NEXT_PUBLIC_AGENDA_URL` | Opcional. Página de reservas de Google Calendar; muestra las horas libres en tiempo real. |
| `RESEND_API_KEY`, `NOTIFY_EMAIL`, `NOTIFY_FROM` | Opcional. Aviso por correo de cada solicitud nueva. |

Hay una plantilla en `.env.example`.

## Trabajar en el computador

```bash
npm install
cp .env.example .env.local   # completa ADMIN_PASSWORD, SESSION_SECRET y DATA_KEY
npm run dev
```

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Textos de la portada, motivos, pasos, trayectoria y preguntas | `lib/site.ts` y `app/page.tsx` |
| Artículos de Recursos | `lib/recursos.ts` |
| Colores, tipografía y composición | `app/globals.css` |
| Fotografías | `assets/` |
| Ventana "apagada" de la portada | `assets/ventana-apagada.webp` y `assets/ventana-ancha-apagada.webp`. Si se cambia la foto de portada, hay que rehacer estos parches y sus posiciones (`--luz-*` en `app/globals.css`) |
| Pasos y campos de la solicitud | `components/Formulario.tsx`, `lib/tipos.ts` y `lib/validar.ts` |
| Horario que ofrece el calendario y duración de la sesión | `agenda` en `lib/site.ts` |
| Foto del icono | `assets/jose.jpg`, `app/icon.png` y `app/apple-icon.png` |

## Calendario y Google Calendar

El calendario de la solicitud ofrece horas dentro del horario de atención en
Barcelona (`agenda` en `lib/site.ts`) y las muestra en la hora local de quien visita.
Lo que la persona elige es una **propuesta**: José Ignacio la confirma desde el panel
con el botón de Google Calendar.

Para mostrar disponibilidad real, crea una "Agenda de citas" en Google Calendar,
copia su enlace y guárdalo en `NEXT_PUBLIC_AGENDA_URL`. El sitio mostrará entonces
"Ver el calendario de reservas" bajo la solicitud.

## Créditos

- Tipografías: Inter y Piazzolla (Huerta Tipográfica), ambas con licencia SIL Open
  Font License. Las licencias están en `app/fonts/`.
- Fotografías de ambiente generadas con IA. No muestran la consulta ni a personas
  reales. El retrato del icono es una foto real de José Ignacio, recortada de su CV.
