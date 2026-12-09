// Capturas de la vista previa: móvil (390 px) y ordenador (1366 px) de cada página cambiada.
import { chromium } from "playwright";
const [base, dir, ...pags] = process.argv.slice(2);
const b = await chromium.launch();
for (const p of pags) {
  const url = new URL(p === "index.html" ? "/" : "/" + p, base).href;
  for (const [nombre, w, h, mov] of [["movil", 390, 844, true], ["ordenador", 1366, 768, false]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mov ? 2 : 1, isMobile: mov });
    const pg = await ctx.newPage();
    await pg.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await pg.evaluate(async () => {
      // baja poco a poco para que carguen las fotos y salten las animaciones
      document.documentElement.style.scrollBehavior = "auto";
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
      document.querySelectorAll(".fade,.sube,.in").forEach((e) => e.classList.add("in", "v"));
      scrollTo(0, 0);
    });
    await pg.waitForLoadState("networkidle");
    await pg.waitForTimeout(1200);
    await pg.screenshot({ path: `${dir}/${p.replace(".html", "")}-${nombre}.png`, fullPage: true });
    await ctx.close();
  }
}
await b.close();
