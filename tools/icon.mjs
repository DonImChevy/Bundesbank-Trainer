// App-Icon: Geldringe des Moduls „Banken und Eurosystem“, randlos angeschnitten, ein Ring noch unbedruckt.
// Aufruf: node tools/icon.mjs   (schreibt nach web/icons/)
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const ZIEL = new URL("../web/icons/", import.meta.url).pathname;
const ringe = Array.from({ length: 5 }, (_, i) => `<circle cx="512" cy="512" r="${430 - i * 86 - 37}" fill="none" stroke="${i === 2 ? "#ffffff" : "#8a2a14"}" stroke-width="74"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#90d0f1"/>${ringe}<circle cx="512" cy="512" r="40" fill="#8a2a14"/></svg>`;
writeFileSync(ZIEL + "icon.svg", svg);
const b = await chromium.launch(), p = await b.newPage();
for (const [name, g] of [["icon-192", 192], ["icon-512", 512], ["apple-touch-icon", 180], ["icon-maskable-512", 512]]) {
  await p.setViewportSize({ width: g, height: g });
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${g}px;height:${g}px}</style>${svg}`);
  await p.screenshot({ path: `${ZIEL}${name}.png` });
}
await b.close();
