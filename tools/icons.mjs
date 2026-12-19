// Erzeugt die PNG-Icons aus web/icons/icon.svg (Playwright/Chromium).
// Aufruf: node tools/icons.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync } from "node:fs";

const svg = readFileSync(new URL("../web/icons/icon.svg", import.meta.url), "utf8");
const ziel = (n) => new URL(`../web/icons/${n}`, import.meta.url).pathname;
const browser = await chromium.launch();
const page = await browser.newPage();
async function png(name, groesse, maskable = false) {
  const innen = maskable ? svg.replace('rx="112"', 'rx="0"').replace('rx="112"', 'rx="0"') : svg;
  const skala = maskable ? 0.8 : 1;
  await page.setViewportSize({ width: groesse, height: groesse });
  await page.setContent(`<html><body style="margin:0;background:${maskable ? "#17506b" : "transparent"};display:grid;place-items:center;width:${groesse}px;height:${groesse}px">
    <div style="width:${groesse * skala}px;height:${groesse * skala}px">${innen.replace("<svg ", `<svg width="100%" height="100%" `)}</div></body></html>`);
  await page.screenshot({ path: ziel(name), omitBackground: !maskable });
}
await png("icon-192.png", 192);
await png("icon-512.png", 512);
await png("icon-maskable-512.png", 512, true);
await png("apple-touch-icon.png", 180, true);
await browser.close();
