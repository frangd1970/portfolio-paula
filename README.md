# Paula Carrasco Iglesias · portfolio

Web estática hecha con Astro (`npm install`, `npm run dev`, `npm run build`; sale en `dist/`). Contenido en `src/views/`, fotos y vídeo en `public/media/`. El formulario de contacto usa `api/contacto.js` (función de Vercel + Resend).

Variables de entorno en Vercel (Settings → Environment Variables):

- `RESEND_API_KEY`: clave de Resend.
- `CONTACTO_PARA`: correo donde llegan los mensajes (el de la cuenta de Resend mientras no haya dominio).
- `CONTACTO_DE` (opcional): remitente. Sin dominio propio se usa `onboarding@resend.dev`.

El inglés (`/en/`) se genera en el build a partir de `public/en.js`.
