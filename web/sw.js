// Service Worker: App offline verfügbar. Bei jeder Änderung VERSION erhöhen und neue Dateien in DATEIEN aufnehmen
// (der Test tests/sw.test.mjs prüft, dass jede Datei unter web/ aufgeführt ist).
const VERSION = "bbt-v3";
const DATEIEN = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/app.css",
  "js/app.js",
  "js/aufgabe.js",
  "js/format.js",
  "js/module.js",
  "js/pruefen.js",
  "js/speicher.js",
  "js/zufall.js",
  "js/bausteine.js",
  "js/fortschritt.js",
  "js/grafiken.js",
  "js/nachschlagen.js",
  "js/wiederholung.js",
  "js/theorie/index.js",
  "js/theorie/g1.js",
  "js/theorie/g2.js",
  "js/theorie/g3.js",
  "js/theorie/g4.js",
  "js/theorie/g5.js",
  "fonts/OFL-AnekLatin.txt",
  "fonts/OFL-SourceSerif4.txt",
  "fonts/anek-latin-var.woff2",
  "fonts/source-serif-4-italic-var.woff2",
  "fonts/source-serif-4-var.woff2",
  "js/aufgaben/fima.js",
  "js/aufgaben/statistik.js",
  "js/inhalte/lesen.js",
  "js/rechnen/fima.js",
  "js/rechnen/statistik.js",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "vendor/katex/katex.mjs",
  "vendor/katex/katex.min.css",
  "vendor/katex/fonts/KaTeX_AMS-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Main-Bold.woff2",
  "vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "vendor/katex/fonts/KaTeX_Main-Italic.woff2",
  "vendor/katex/fonts/KaTeX_Main-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "vendor/katex/fonts/KaTeX_Math-Italic.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Script-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size1-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size2-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size3-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Size4-Regular.woff2",
  "vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache zuerst (offline), Navigation fällt auf index.html zurück
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((treffer) => {
      if (treffer) return treffer;
      return fetch(req).catch(() => (req.mode === "navigate" ? caches.match("index.html") : Response.error()));
    })
  );
});

self.addEventListener("message", (e) => {
  if (e.data === "version") e.source?.postMessage({ version: VERSION });
});
