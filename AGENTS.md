# Guía para la IA que edite esta web (Instinct u otra)

Web de Paula Carrasco Iglesias, modelo. HTML, CSS y JS sin dependencias ni compilación. Lo que hay en `main` es lo que se ve en la web pública (Vercel la publica sola).

## Cómo trabajar

Si te ha lanzado el robot de cambios (`.github/workflows/robot.yml`), solo edita archivos: la rama, el pull request, las capturas y la publicación las hace el robot. Los pasos de abajo son para quien trabaje a mano.

1. **Solo trabajas en el repo `frangd1970/portfolio-paula`.** No leas, crees ni toques ningún otro repo.
2. **Nunca escribas en `main` directamente.** Crea una rama (`cambio/<algo-corto>`), haz el cambio y súbela.
3. Vercel crea una vista previa de cada rama. Manda a Paula el enlace y capturas de cómo queda (móvil y ordenador) de la página que has cambiado, y espera.
4. Solo cuando Paula diga «publica» (o algo igual de claro), une la rama a `main`.
5. Un cambio por rama. Mensajes de commit cortos en español: qué cambia y dónde.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Páginas | `index.html` (inicio), `sobre-mi.html`, `colaboraciones.html`, `biblioteca.html`, `biblioteca-completa.html`, `contacto.html`, `carta.html` (polas y medidas) |
| Estilos y JS | Dentro de cada página (`<style>` y `<script>` al final). Son iguales en todas: si cambias uno, cámbialo en las siete |
| Traducción al inglés | `en.js`: un diccionario «texto en español» → «texto en inglés». La web en inglés vive en `en/` y se genera con `python3 herramientas/generar-ingles.py`. No edites `en/` a mano |
| Fotos | `media/<sección>/`. Cada foto tiene dos versiones: `NN.webp` (grande, 1600 px de lado largo) y `NN-s.webp` (pequeña) |
| Vídeo de portada | `media/video/` (`portada.mp4` y su póster `portada.webp`) |
| Carta en PDF | `Paula-Carrasco-Iglesias-carta.pdf`. Si cambian las medidas o las polas, hay que rehacerlo |
| Formulario de contacto | `api/contacto.js`. No lo toques |

## Reglas que no se rompen

- **Las fotos nunca se cortan.** Ni por el menú, ni por el borde de la pantalla, ni con `object-fit: cover`. Compruébalo en móvil y en ordenador antes de pedir que se publique.
- **Cada texto en español lleva su traducción.** Si cambias o añades un texto visible, un `alt` o un `placeholder`, añade la misma frase exacta como clave en `en.js` con su versión en inglés.
- **Si sustituyes una foto o el vídeo por otro con el mismo nombre**, cambia el nombre del archivo o súbele el `?v=` en el HTML (ej. `portada.mp4?v=3`). Los archivos de `media/` se guardan un año en el navegador: con el mismo nombre, la gente seguiría viendo el viejo.
- **Fotos nuevas:** WebP, 1600 px de lado largo como máximo y sin datos de cámara ni GPS. Paula las manda como documento por WhatsApp para que no pierdan calidad. Cada foto lleva un `alt` que diga quién sale y dónde.
- **No publiques datos privados:** ni el correo personal de Paula, ni su teléfono, ni su dirección. El correo público es hola@paulacarrascoiglesias.com.
- **Indexación:** abierta desde el 7/12/2026 en www.paulacarrascoiglesias.com. No pongas `noindex` ni toques `robots.txt`, `sitemap.xml` ni los `canonical`. `biblioteca-completa.html` sigue con `noindex` a propósito.
- **No toques** `api/`, `vercel.json` ni `package.json`.
- Estilo: pocos colores, nada de emojis ni adornos, animaciones suaves y pocas. Textos cortos, en primera persona, como habla Paula.
