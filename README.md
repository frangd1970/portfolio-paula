# Paula Carrasco Iglesias · portfolio

Web estática (HTML, CSS y JS sin dependencias). Fotos y vídeo en `media/`. El formulario de contacto usa `api/contacto.js` (función de Vercel + Resend).

Variables de entorno en Vercel (Settings → Environment Variables):

- `RESEND_API_KEY`: clave de Resend.
- `CONTACTO_PARA`: correo donde llegan los mensajes (el de la cuenta de Resend mientras no haya dominio).
- `CONTACTO_DE` (opcional): remitente. Sin dominio propio se usa `onboarding@resend.dev`.

Mientras no haya dominio propio, todas las páginas llevan `noindex` y `robots.txt` bloquea Google.
