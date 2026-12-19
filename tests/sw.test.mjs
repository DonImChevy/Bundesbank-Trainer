// Jede ausgelieferte Datei muss im Service Worker stehen, sonst fehlt sie offline.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const WEB = new URL("../web/", import.meta.url).pathname;
const alle = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? alle(join(dir, n)) : [join(dir, n)]));

test("Service Worker listet alle Dateien", () => {
  const sw = readFileSync(join(WEB, "sw.js"), "utf8");
  const liste = [...sw.matchAll(/^\s+"([^"]+)",$/gm)].map((m) => m[1]);
  const dateien = alle(WEB).map((p) => relative(WEB, p)).filter((p) => p !== "sw.js" && !p.endsWith("LICENSE"));
  for (const d of dateien) assert.ok(liste.includes(d), `fehlt in DATEIEN: ${d}`);
  for (const d of liste) if (d !== "./") assert.ok(dateien.includes(d), `in DATEIEN, aber nicht vorhanden: ${d}`);
  assert.match(sw, /const VERSION = "bbt-v\d+";/);
});
