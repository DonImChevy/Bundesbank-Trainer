// Screenshots der wichtigsten Seiten und JS-Fehler/Überlauf melden.
// Vorher: cd web && python3 -m http.server 8765 &   Aufruf: node tools/screens.mjs <ordner> [breite] [hell|dunkel|beide] [alle]
// SCHRIFT=130 prüft mit vergrößerter Systemschrift.
// „alle“ öffnet zusätzlich jedes Kapitel und prüft Überlauf, Textüberlappung in Grafiken und Fehler (ohne Bild).
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { ALLE_THEMEN } from "../web/js/module.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const [ordner = "screens", breite = 412, wahl = "beide", alle] = process.argv.slice(2);
mkdirSync(ordner, { recursive: true });
const BASIS = process.env.BASIS || "http://localhost:8765/";
const browser = await chromium.launch();
let fehler = 0;
const melde = (t) => { fehler++; console.log(t); };
const STAND = () => {
  const tag = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const v = (s) => ({ n: s.length, r: [...s].filter((c) => c === "1").length, verlauf: s, stufe: 1 });
  localStorage.setItem("bbt.v1", JSON.stringify({ v: 1, tage: { [tag(-1)]: { n: 12, r: 10, k: 5, f: "" }, [tag(0)]: { n: 7, r: 6, k: 2, f: "jjjjnjjjj" } }, typen: { "fm-aufzinsen": v("1111111111"), "fm-abzinsen": v("1101111111"), "fm-rente": v("0011011101"), "fm-tilgung": v("01001"), "st-lage": v("1111") }, fehler: [{ typ: "fm-tilgung", seed: 5, stufe: 1, t: Date.now(), gv: 2 }, { typ: "st-wkt", seed: 9, stufe: 2, t: Date.now(), gv: 2 }], gelesen: { "fm-aufzinsen": 1, "fm-abzinsen": 1, geld: 1 }, karten: window.KARTEN || {}, zuletzt: { id: "geldschoepfung", a: 1 }, einst: { ziel: 15, design: "auto" } }));
};
for (const schema of wahl === "beide" ? ["hell", "dunkel"] : [wahl]) {
  const ctx = await browser.newContext({ viewport: { width: +breite, height: +breite < 700 ? 900 : 860 }, colorScheme: schema === "hell" ? "light" : "dark", serviceWorkers: "block", hasTouch: +breite < 1200, isMobile: +breite < 700 });
  if (process.env.SCHRIFT) await ctx.addInitScript((p) => addEventListener("DOMContentLoaded", () => { document.documentElement.style.fontSize = p + "%"; }), process.env.SCHRIFT);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => melde("JS-Fehler: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") melde("Konsole: " + m.text()); });
  const pruefe = async (name, seite = page) => { const u = await seite.evaluate((B) => (document.documentElement.scrollWidth > B + 1 ? [...document.querySelectorAll("main *")].filter((e) => e.getBoundingClientRect().right > B + 1 && !e.closest(".tabelle-rahmen,.tex,.weg,.b-code,.figur")).slice(0, 3).map((e) => e.tagName + "." + e.getAttribute("class")).join(" ") || "?" : ""), +breite); if (u) melde(`Überlauf ${name}: ${u}`); };
  const shot = async (name) => { await pruefe(name); await page.waitForTimeout(80); await page.screenshot({ path: `${ordner}/${name}-${breite}-${schema}.png`, fullPage: true }); };
  const geh = async (h) => { await page.goto(BASIS + "#/" + h); await page.waitForSelector("main"); await page.evaluate(() => document.fonts.ready); };
  await geh(""); await shot("start-neu");
  await page.evaluate(STAND); await page.reload(); await page.waitForSelector("main"); await page.evaluate(() => document.fonts.ready); await shot("start");
  for (const [h, n] of [["m/G1", "modul"], ["m/G4", "modul-g4"], ["l/geldschoepfung", "kapitel-geldschoepfung"], ["l/markt", "kapitel-markt"], ["l/vertrag", "kapitel-vertrag"], ["l/bilanz-inventur", "kapitel-bilanz"], ["l/sql", "kapitel-sql"], ["l/fm-kapitalwert", "formel-kapitalwert"], ["k/hgb", "fragen"], ["wiederholen", "wiederholen"], ["nachschlagen", "nachschlagen"], ["tabelle", "tabelle"], ["einstellungen", "einstellungen"]]) { await geh(h); await shot(n); }
  await geh("k/hgb"); for (let i = 0; i < 6; i++) { await page.click(".deckel"); if (!i) { await page.waitForTimeout(500); await shot("fragen-auf"); } await page.click(".selbst .haupt"); } await page.waitForTimeout(1300); await shot("fragen-fertig");
  await geh("u/fm-tilgung"); await shot("ueben");
  for (const i of await page.$$(".antwort-form > .feld input")) await i.fill("12345");
  await page.click("button[type=submit]"); await page.waitForSelector(".geprueft"); await shot("ueben-geprueft");
  for (let i = 0; i < 9; i++) { await page.click("[data-a=weiter]"); await page.click("[data-a=aufgeben]"); }
  await page.click("[data-a=weiter]"); await page.waitForSelector(".aufstellung"); await shot("auswertung");
  if (alle) await Promise.all([0, 1, 2, 3].map(async (k) => {
    const q = await ctx.newPage();
    q.on("pageerror", (e) => melde("JS-Fehler: " + e.message));
    for (const t of ALLE_THEMEN.filter((_, i) => i % 4 === k)) {
      await q.goto(BASIS + "#/l/" + t.id); await q.waitForSelector("[data-kapitel=\"" + t.id + "\"]"); await q.evaluate(() => document.fonts.ready);
      await q.evaluate(() => document.querySelectorAll("[data-a=alleSchritte]").forEach((x) => x.click()));
      await pruefe(t.id, q);
      const ueb = await q.evaluate(() => [...document.querySelectorAll("svg.dia")].flatMap((s) => { const l = [...s.querySelectorAll("text")].map((x) => [x.textContent, x.getBoundingClientRect()]), a = s.getBoundingClientRect(), r = []; l.forEach(([n, p], i) => { if (p.left < a.left - 3 || p.right > a.right + 3) r.push("ragt hinaus: " + n); l.slice(i + 1).forEach(([m, z]) => { if (p.left < z.right - 1 && z.left < p.right - 1 && p.top < z.bottom - 4 && z.top < p.bottom - 4) r.push(`${n} × ${m}`); }); }); return r; }));
      if (ueb.length) melde(`Grafik ${t.id}: ${ueb.join(", ")}`);
    }
    await q.close();
  }));
  await ctx.close();
}
await browser.close();
console.log(fehler ? `${fehler} Problem(e)` : "Keine JS-Fehler, kein Überlauf.");
process.exit(fehler ? 1 : 0);
