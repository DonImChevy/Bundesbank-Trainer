// Screenshots der wichtigsten Seiten (hell + dunkel) und JS-Fehler melden.
// Vorher: cd web && python3 -m http.server 8765 &   Aufruf: node tools/screens.mjs <ordner> [breite]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const ordner = process.argv[2] || "screens";
const breite = Number(process.argv[3] || 430);
mkdirSync(ordner, { recursive: true });
const BASIS = "http://localhost:8765/";
const browser = await chromium.launch();
let fehler = 0;
for (const schema of ["light", "dark"]) {
  const ctx = await browser.newContext({ viewport: { width: breite, height: 900 }, colorScheme: schema, deviceScaleFactor: 1, serviceWorkers: "block" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => { fehler++; console.log("JS-Fehler:", e.message); });
  page.on("console", (m) => { if (m.type() === "error") { fehler++; console.log("Konsole:", m.text()); } });
  const shot = async (name, voll = true) => {
    const ueber = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (ueber) { fehler++; console.log(`Horizontaler Überlauf: ${name}`); }
    await page.screenshot({ path: `${ordner}/${schema}-${name}.png`, fullPage: voll });
  };
  await page.goto(BASIS);
  await page.waitForSelector(".hero");
  await shot("start");
  await page.goto(BASIS + "#/m/G1"); await page.waitForSelector(".themen"); await shot("modul");
  await page.goto(BASIS + "#/l/fm-kapitalwert"); await page.waitForSelector(".formeln"); await shot("lesen-kapitalwert");
  await page.goto(BASIS + "#/l/st-normal"); await page.waitForSelector(".formeln"); await shot("lesen-normal");
  await page.goto(BASIS + "#/l/fm-rente"); await page.waitForSelector(".formeln"); await shot("lesen-rente");
  await page.goto(BASIS + "#/u/fm-linear"); await page.waitForSelector(".aufgabe"); await shot("ueben-linear");
  await page.goto(BASIS + "#/u/fm-tilgung"); await page.waitForSelector(".aufgabe"); await shot("ueben");
  for (const i of await page.$$(".antwort > .feld input")) await i.fill("12345");
  await page.click("button[type=submit]");
  await page.waitForSelector(".urteil"); await shot("ueben-geprueft");
  await page.goto(BASIS + "#/u/st-normal"); await page.waitForSelector(".aufgabe");
  await page.click("[data-a=aufgeben]"); await page.waitForSelector(".urteil"); await shot("ueben-normal");
  await page.goto(BASIS + "#/fehler"); await page.waitForSelector(".fehlerliste"); await shot("fehler");
  await page.goto(BASIS + "#/tabelle"); await page.waitForSelector(".phi-tab"); await shot("tabelle", false);
  await page.goto(BASIS + "#/einstellungen"); await page.waitForSelector(".einst"); await shot("einst");
  await ctx.close();
}
await browser.close();
console.log(fehler ? `${fehler} Problem(e)` : "Keine JS-Fehler, kein Überlauf.");
process.exit(fehler ? 1 : 0);
