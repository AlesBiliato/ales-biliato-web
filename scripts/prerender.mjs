// Prerenderiza cada página de dist/ para que Google reciba el HTML ya relleno.
// Se ejecuta después de `vite build` (ver el script "build" de package.json).
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { preview } from "vite";
import puppeteer from "puppeteer";

const SITE = "https://alesbiliato.com";
const PORT = 4173;
const dist = resolve("dist");

// Rutas a partir del sitemap generado en el build
const sitemap = readFileSync(resolve(dist, "sitemap.xml"), "utf8");
const rutas = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
  m[1].replace(SITE, ""),
);

const server = await preview({
  preview: { port: PORT, strictPort: true, host: "127.0.0.1" },
});
const browser = await puppeteer.launch({ args: ["--no-sandbox"] });

try {
  for (const ruta of rutas) {
    const page = await browser.newPage();

    // Los vídeos no hacen falta para el HTML y pueden dejar la carga colgada
    await page.setRequestInterception(true);
    page.on("request", (req) =>
      req.resourceType() === "media" ? req.abort() : req.continue(),
    );

    await page.goto(`http://127.0.0.1:${PORT}${ruta}`, {
      waitUntil: "domcontentloaded",
      timeout: 60_000,
    });

    // Espera a que el JS haya pintado algo dentro del contenedor
    await page.waitForSelector("#app > *, #servicio-app > *, #proyecto-app > *");

    const html = await page.content();
    writeFileSync(resolve(dist, "." + ruta, "index.html"), html);
    console.log("Prerenderizada:", ruta);
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
