import test from "node:test";
import assert from "node:assert/strict";
import { planen, faellige, stand, plusTage } from "../web/js/wiederholung.js";

test("Abstände 1, 3, 7, 14, 30 Tage", () => {
  let k, t = "2027-04-01";
  const abst = [];
  for (let i = 0; i < 6; i++) { k = planen(k, true, t); abst.push((Date.parse(k.faellig) - Date.parse(t)) / 864e5); t = k.faellig; }
  assert.deepEqual(abst, [1, 3, 7, 14, 30, 30]);
});
test("Fehler wirft zurück, höchstens ein Fach pro Tag", () => {
  let k = planen({ fach: 4, faellig: "2027-04-01", t: "2027-03-20", ok: 1 }, false, "2027-04-01");
  assert.deepEqual(k, { fach: 1, faellig: "2027-04-02", t: "2027-04-01", ok: 0 });
  k = planen(k, true, "2027-04-01");
  assert.equal(k.fach, 1); assert.equal(k.faellig, "2027-04-02"); assert.equal(k.ok, 0);
  k = planen(k, true, "2027-04-02");
  assert.equal(k.fach, 2); assert.equal(k.ok, 1);
});
test("Fällige Karten und Kapitelstand", () => {
  const karten = { a: { fach: 1, faellig: "2027-04-02", ok: 1 }, b: { fach: 2, faellig: "2027-04-01", ok: 0 }, c: { fach: 2, faellig: "2027-04-09", ok: 1 } };
  assert.deepEqual(faellige(karten, "2027-04-03"), ["b", "a"]);
  assert.deepEqual(stand(karten, ["a", "b", "c", "d"]), { gesamt: 4, gesehen: 3, sicher: 2 });
  assert.equal(plusTage("2027-02-27", 2), "2027-03-01");
});
