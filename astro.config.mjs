import { defineConfig } from "astro/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Con `format: "file"` Astro saca /en/ como en.html. La web siempre ha tenido /en/ (en/index.html): se recoloca al acabar.
const portadaEn = {
  name: "portada-en",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const raiz = fileURLToPath(dir);
      fs.mkdirSync(path.join(raiz, "en"), { recursive: true });
      fs.renameSync(path.join(raiz, "en.html"), path.join(raiz, "en", "index.html"));
    },
  },
};

// Web estática. `format: "file"` mantiene las URLs de siempre (/sobre-mi.html, /en/sobre-mi.html …).
export default defineConfig({
  output: "static",
  site: "https://www.paulacarrascoiglesias.com",
  trailingSlash: "ignore",
  build: { format: "file" },
  compressHTML: false,
  devToolbar: { enabled: false },
  integrations: [portadaEn],
});
