// Versión en inglés: traduce el cuerpo de cada página con el diccionario de public/en.js.
// Es el mismo trabajo que hacía antes herramientas/generar-ingles.py, ahora en el build.
import fs from "node:fs";
import path from "node:path";

const js = fs.readFileSync(path.resolve("public/en.js"), "utf8");
export const EN: Record<string, string> = JSON.parse(js.slice(js.indexOf("{"), js.lastIndexOf("}") + 1));

export const DOM = "https://www.paulacarrascoiglesias.com";
export const urlEs = (p: string) => (p === "index.html" ? "/" : "/" + p);
export const urlEn = (p: string) => (p === "index.html" ? "/en/" : "/en/" + p);

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const unescape = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return String.fromCodePoint(n);
    }
    return ENT[e.toLowerCase()] ?? m;
  });
const escTexto = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAtr = (s: string) => escTexto(s).replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

/** Traduce una cadena suelta (título, descripción…) si está en el diccionario. */
export const T = (s: string) => EN[unescape(s).trim()] ?? s;

function traducirTexto(t: string) {
  const v = unescape(t);
  const k = v.replace(/\s+/g, " ").trim();
  if (!k || !(k in EN)) return t;
  const nuevo = v.includes(k) ? v.split(k).join(EN[k]) : EN[k];
  return escTexto(nuevo);
}

const ATRS = ["alt", "placeholder", "title", "aria-label"];
function traducirEtiqueta(tag: string) {
  return tag.replace(/([a-zA-Z-]+)="([^"]*)"/g, (m, nombre: string, val: string) => {
    const crudo = unescape(val).trim();
    if ((ATRS.includes(nombre) || (nombre === "content" && /(name="description"|property="og:(title|description|image:alt)")/.test(tag))) && crudo in EN) {
      return `${nombre}="${escAtr(EN[crudo])}"`;
    }
    if (["href", "src", "poster", "srcset", "action"].includes(nombre) && !/^(https?:|\/|#|mailto:|tel:|data:|javascript:)/.test(val)) {
      const base = val.split("#")[0];
      if (base.endsWith(".html")) return `${nombre}="${urlEn(base)}${val.slice(base.length)}"`;
      if (nombre === "srcset") return `${nombre}="` + val.split(",").map((x) => "/" + x.trim()).join(", ") + '"';
      return `${nombre}="/${val}"`;
    }
    return m;
  });
}

/** Cuerpo de una página en español → inglés (textos, atributos y enlaces internos hacia /en/). */
export function aIngles(html: string) {
  const trozos = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/);
  return trozos
    .map((t) => {
      if (t.startsWith("<script")) return t.replace(/src="(?!https?:|\/)([^"]+)"/g, 'src="/$1"');
      if (t.startsWith("<style") || t.startsWith("<!--")) return t;
      if (t.startsWith("<")) return traducirEtiqueta(t);
      return traducirTexto(t);
    })
    .join("");
}
