// Grafiken als reine Zeichenketten-Funktionen (passen in render() von app.js).
// Farben nur über Klassen, siehe css/app.css, Abschnitte 5 und 9. --a = Soll, Aktiva, Angebot; --b = Haben, Passiva, Nachfrage.

const f1 = (x) => Math.round(x * 10) / 10;
const de = (x, n = 0) => x.toLocaleString("de-DE", { minimumFractionDigits: n, maximumFractionDigits: n });

/** Symbole: Tabler Icons (MIT), Strich über .sym */
const SYM = {
  links: '<path d="M5 12h14M5 12l6 6M5 12l6-6"/>',
  haken: '<path d="M5 12l5 5l10-10"/>',
  kreuz: '<path d="M18 6l-12 12M6 6l12 12"/>',
  start: '<path d="M5 12H3l9-9l9 9h-2M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>',
  buch: '<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0M3 6v13M12 6v13M21 6v13"/>',
  wieder: '<path d="M20 11a8.1 8.1 0 0 0-15.5-2M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2M20 19v-4h-4"/>',
  suche: '<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0M21 21l-6-6"/>',
  mehr: '<path d="M4 6h8M16 6h4M14 4v4M4 12h2M10 12h10M8 10v4M4 18h11M19 18h1M17 16v4"/>',
};
export const sym = (n) => `<svg class="sym" viewBox="0 0 24 24" aria-hidden="true">${SYM[n]}</svg>`;

// ------------------------------------------------------------ Modulfiguren
/** Stücke je Modul als SVG-Pfade im Quadrat 240 × 240, rechts unten verankert. */
const STUECKE = {
  // Zinseszins: jede Säule ist um denselben Faktor höher als die vorige
  g1: (n) => { const b = 240 / n, q = 12 ** (1 / Math.max(1, n - 1)); return Array.from({ length: n }, (_, k) => { const h = 20 * q ** k; return `M${f1(k * b)} 240V${f1(240 - h)}H${f1((k + 1) * b - Math.min(3, b * 0.2))}V240Z`; }); },
  // Bilanz: zwei gleich hohe Seiten, verschieden aufgeteilt
  g2: (n) => {
    const l = Math.ceil(n / 2), seite = (m, x, gew) => { const s = Array.from({ length: m }, (_, i) => gew ** i), sum = s.reduce((a, c) => a + c, 0); let y = 240; return s.map((w) => { const h = (w / sum) * 240; y -= h; return `M${x} ${f1(y + 3)}h118.5V${f1(y + h)}H${x}Z`; }); };
    const a = seite(l, 0, 0.78), b = seite(n - l, 121.5, 1.3), r = [];
    for (let i = 0; i < l; i++) { r.push(a[i]); if (b[i]) r.push(b[i]); }
    return r;
  },
  // Geldkreise: Ringe um die Zentralbank
  g3: (n) => { const d = 240 / (n + 0.6); return Array.from({ length: n }, (_, k) => { const i = k === 0 ? 0 : d * (k + 0.6) + 3, a = d * (k + 1.6); return i ? `M${f1(240 - a)} 240A${f1(a)} ${f1(a)} 0 0 1 240 ${f1(240 - a)}V${f1(240 - i)}A${f1(i)} ${f1(i)} 0 0 0 ${f1(240 - i)} 240Z` : `M${f1(240 - a)} 240A${f1(a)} ${f1(a)} 0 0 1 240 ${f1(240 - a)}V240Z`; }); },
  // Normenpyramide: oben Verfassung, unten das Breite
  g4: (n) => Array.from({ length: n }, (_, k) => { const h = 240 / n, w = (240 * (k + 1)) / n, i = k; return `M${f1(120 - w / 2)} ${f1(i * h + 3)}h${f1(w)}v${f1(h - 3)}h${f1(-w)}Z`; }),
  // Marktkreuz: Fläche zwischen Nachfrage und Angebot bis zum Gleichgewicht
  g5: (n) => { const X = 190, b = X / n, o = (x) => 10 + (x / X) * 112, u = (x) => 232 - (x / X) * 110; return Array.from({ length: n }, (_, k) => { const x0 = k * b, x1 = (k + 1) * b - 3; return `M${f1(x0)} ${f1(o(x0))}L${f1(x1)} ${f1(o(x1))}V${f1(u(x1))}L${f1(x0)} ${f1(u(x0))}Z`; }); },
};
/** stand[i]: 1 fertig, 0 offen, "jetzt" aktuelles Kapitel, "frisch" eben abgeschlossen (animiert) */
export function figur(modul, stand, titel = "") {
  const n = stand.length, kl = (s) => (s === "jetzt" ? "jetzt" : s === "frisch" ? "frisch" : s ? "fertig" : "offen");
  const extra = modul === "g5" ? '<path class="strich" d="M190 122L240 151.5M190 122L240 93"/>' : "";
  const p = STUECKE[modul](n);
  // Beim frischen Stück liegt der unbedruckte Bogen darunter
  return `<svg class="figur" viewBox="0 0 240 240" preserveAspectRatio="xMaxYMax meet" ${titel ? `role="img" aria-label="${titel}"` : 'aria-hidden="true"'}>${p.map((d, i) => `${stand[i] === "frisch" ? `<path class="jetzt" d="${d}"/>` : ""}<path class="${kl(stand[i])}" d="${d}"/>`).join("")}${extra}</svg>`;
}

const PFEIL = '<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0.8L9.4 5L0 9.2Z" fill="var(--tinte)"/></marker></defs>';
const svg = (w, h, titel, inhalt) => `<svg class="dia" viewBox="0 0 ${w} ${h}" role="img" aria-label="${titel}">${PFEIL}${inhalt}</svg>`;
/** Index tiefgestellt: tief("Y", 0) */
const tief = (a, n) => `${a}<tspan class="tief" dy="4">${n}</tspan>`;
const t = (x, y, s, kl = "", anker = "start") => `<text x="${f1(x)}" y="${f1(y)}" class="${kl}" text-anchor="${anker}">${s}</text>`;

// ------------------------------------------------------------ Aufbau Eurosystem (Zählgrafik)
const EURO = ["AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];
const OHNE = ["CZ", "DK", "HU", "PL", "RO", "SE"];
function eurosystem() {
  const k = 46, s = 50, feld = (c, i, kl, tk, dy) => { const x = (i % 7) * s, y = Math.floor(i / 7) * s + dy; return `<rect class="${kl}" x="${x}" y="${y}" width="${k}" height="${k}"/>${t(x + k / 2, y + 28, c, `fett ${tk}`, "middle")}`; };
  return svg(346, 330, "The Eurosystem consists of the ECB and the 21 national central banks of the euro countries. The ESCB also includes the six central banks of the other EU countries.", `
    <rect class="fa" x="0" y="4" width="346" height="46"/>${t(173, 33, "European Central Bank", "fett auf-a", "middle")}
    ${EURO.map((c, i) => feld(c, i, "fb", "auf-b", 54)).join("")}
    ${t(0, 226, "Eurosystem: ECB and 21 national central banks", "fett")}
    ${OHNE.map((c, i) => feld(c, i, "rahmen", "", 246)).join("")}
    ${t(0, 316, "Together with these six: ESCB")}`);
}

// ------------------------------------------------------------ ER-Diagramm (Krähenfuß)
function erKraehe() {
  const kasten = (x, y, w, name, attr) => `<rect class="rahmen" x="${x}" y="${y}" width="${w}" height="${34 + attr.length * 21 + 6}"/><rect class="fa" x="${x}" y="${y}" width="${w}" height="30"/>${t(x + 10, y + 20, name, "fett auf-a")}${attr.map((a, i) => t(x + 10, y + 50 + i * 21, a[0], a[1] || "")).join("")}${attr[0] ? `<path class="linie" d="M${x + 10} ${y + 54}h${attr[0][2]}"/>` : ""}`;
  return svg(360, 306, "ER-Diagramm: Ein Kunde hat ein oder mehrere Konten, jedes Konto gehört zu genau einem Kunden. Ein Konto hat null oder mehr Buchungen.", `
    ${kasten(1, 4, 130, "Kunde", [["kunden_nr", "fett", 66], ["name"], ["ort"]])}
    ${kasten(229, 4, 130, "Konto", [["iban", "fett", 26], ["kunden_nr", "zart"], ["saldo"]])}
    ${kasten(229, 184, 130, "Buchung", [["buchungs_nr", "fett", 80], ["iban", "zart"], ["betrag"]])}
    <path class="linie" d="M131 52H229M143 44v16M149 44v16M229 43L215 52L229 61M209 44v16"/>
    <path class="linie" d="M291 107V184M283 119h16M283 125h16M282 184L291 170L300 184"/><circle class="rahmen" cx="291" cy="164" r="5.5"/>
    ${t(180, 34, "hat", "", "middle")}${t(280, 150, "verbucht", "", "end")}
    ${t(0, 212, "Doppelstrich: genau eins", "zart")}${t(0, 234, "Krähenfuß: viele", "zart")}${t(0, 256, "Kreis: auch null möglich", "zart")}`);
}

// ------------------------------------------------------------ BPMN (senkrechte Bahnen, handytauglich)
function bpmn() {
  const task = (x, y, a, b) => `<rect class="rahmen" x="${x}" y="${y}" width="124" height="48" rx="7"/>${b ? t(x + 62, y + 21, a, "", "middle") + t(x + 62, y + 38, b, "", "middle") : t(x + 62, y + 29, a, "", "middle")}`;
  return svg(360, 432, "BPMN-Diagramm Kreditantrag: Kundin stellt Antrag, Bank prüft die Bonität. Bei Zusage wird der Betrag gutgeschrieben, sonst wird abgelehnt.", `
    <rect class="rahmen" x="1" y="2" width="358" height="402"/><rect class="fb" x="1.9" y="2.9" width="171" height="30"/><rect class="fa" x="174" y="2.9" width="184" height="30"/>
    <path class="linie" d="M173 2V404M1 33H359"/>${t(88, 23, "Kundin", "fett auf-b", "middle")}${t(266, 23, "Bank", "fett auf-a", "middle")}
    <circle class="rahmen" cx="88" cy="62" r="13"/><path class="pfeil" d="M88 75V98"/>${task(26, 98, "Kredit", "beantragen")}
    <path class="pfeil" d="M150 122H204"/>${task(204, 98, "Bonität", "prüfen")}<path class="pfeil" d="M266 146V176"/>
    <path class="rahmen" d="M266 176L290 200L266 224L242 200Z"/><path class="linie" d="M258 192l16 16M274 192l-16 16"/>
    ${t(300, 190, "kredit-")}${t(300, 206, "würdig?")}
    <path class="pfeil" d="M266 224V264"/>${t(276, 246, "ja", "fett")}${task(204, 264, "Betrag", "gutschreiben")}<path class="pfeil" d="M266 312V340"/>
    <path class="pfeil" d="M242 200H88V264"/>${t(222, 192, "nein", "fett", "end")}${task(26, 264, "Absage", "erhalten")}<path class="pfeil" d="M88 312V340"/>
    <circle class="rahmen" style="stroke-width:4" cx="266" cy="354" r="12"/><circle class="rahmen" style="stroke-width:4" cx="88" cy="354" r="12"/>
    ${t(266, 388, "Einlage entstanden", "", "middle")}${t(88, 388, "kein Vertrag", "", "middle")}
    ${t(0, 426, "Kreis: Ereignis", "zart")}${t(118, 426, "Kasten: Aufgabe", "zart")}${t(244, 426, "Raute: Gateway", "zart")}`);
}

/** ER-Modell in Chen-Notation: Rechteck = Entitätstyp, Raute = Beziehung, Oval = Attribut */
function erChen() {
  const ent = (x, y, n) => `<rect class="fa" x="${x}" y="${y}" width="96" height="42"/>${t(x + 48, y + 26, n, "fett auf-a", "middle")}`;
  const attr = (x, y, n, key) => `<ellipse class="rahmen" cx="${x}" cy="${y}" rx="46" ry="17"/>${t(x, y + 5, n, key ? "fett unter" : "", "middle")}`;
  return svg(360, 262, "ER-Modell in Chen-Notation: Kunde und Konto sind durch die Beziehung besitzt verbunden, Kardinalität 1 zu n. Schlüsselattribute KundenNr und IBAN sind unterstrichen.", `
    <path class="linie" d="M49 132V60M49 132V206M60 206H49M311 132V60M311 132V206M97 132H263"/>
    ${ent(1, 111, "Kunde")}${ent(263, 111, "Konto")}
    <path class="fb" d="M180 98L232 132L180 166L128 132Z"/>${t(180, 137, "besitzt", "fett auf-b", "middle")}
    ${t(108, 124, "1", "fett")}${t(252, 124, "n", "fett", "end")}
    ${attr(49, 44, "KundenNr", 1)}${attr(49, 220, "Name")}${attr(311, 44, "IBAN", 1)}${attr(311, 220, "Saldo")}
    ${t(180, 24, "Rechteck: Entitätstyp", "zart", "middle")}${t(180, 212, "Raute: Beziehung", "zart", "middle")}${t(180, 232, "Oval: Attribut", "zart", "middle")}${t(180, 252, "unterstrichen: Schlüssel", "zart", "middle")}`);
}

// ------------------------------------------------------------ Achsenkreuz für Kurvenbilder
/** Koordinatensystem: x von 0 bis xm, y von 0 bis ym. Liefert Umrechnung und Zeichenhilfen. */
function kreuz(xm, ym, { yText, xText, x0 = 46, unten = 256, oben = 34, rechts = 340 }) {
  const X = (x) => x0 + (x / xm) * (rechts - x0), Y = (y) => unten - (y / ym) * (unten - oben);
  const p = (x, y) => `${f1(X(x))} ${f1(Y(y))}`;
  return {
    X, Y, p,
    zug: (pkt, kl) => `<path class="${kl}" d="M${pkt.map(([x, y]) => p(x, y)).join("L")}"/>`,
    flaeche: (pkt, kl, o = 1) => `<path class="${kl}" opacity="${o}" d="M${pkt.map(([x, y]) => p(x, y)).join("L")}Z"/>`,
    lot: (x, y) => `<path class="hilf" d="M${f1(X(x))} ${f1(Y(y))}V${unten}M${x0} ${f1(Y(y))}H${f1(X(x))}"/>`,
    punkt: (x, y) => `<circle class="punkt" cx="${f1(X(x))}" cy="${f1(Y(y))}" r="6"/>`,
    xw: (x, s, kl = "fett") => t(X(x), unten + 19, s, kl, "middle"),
    yw: (y, s, kl = "fett") => t(x0 - 7, Y(y) + 5, s, kl, "end"),
    achsen: `<path class="achse" d="M${x0} 12V${unten}H352"/>${t(x0 + 8, 20, yText)}${t(352, unten + 36, xText, "", "end")}`,
  };
}
const pfeilV = (k, x, y1, y2) => `<path class="pfeil-m" d="M${k.p(x, y1)}L${k.p(x, y2)}"/>`;
const pfeilH = (k, y, x1, x2) => `<path class="pfeil-m" d="M${k.p(x1, y)}L${k.p(x2, y)}"/>`;

// ------------------------------------------------------------ BWL
function bestellmenge({ x }) {
  const k = kreuz(1450, 2400, { yText: "Kosten in €", xText: "Bestellmenge in Stück" });
  const best = (q) => 360000 / q, kurve = (f, a) => Array.from({ length: 60 }, (_, i) => a + ((1450 - a) * i) / 59).map((q) => [q, f(q)]).filter(([, y]) => y <= 2400);
  return svg(360, 296, `Kosten je Bestellmenge. Bei ${de(x)} Stück betragen die Gesamtkosten ${de(best(x) + x)} Euro. Das Minimum liegt bei 600 Stück.`, `
    ${k.lot(600, 1200)}
    ${k.zug(kurve(best, 150), "ka")}${k.zug(kurve((q) => q, 1), "kb")}${k.zug(kurve((q) => best(q) + q, 170), "kn")}
    ${k.achsen}<path class="hilf" d="M${f1(k.X(x))} ${k.Y(2300)}V256"/>
    ${k.punkt(x, best(x) + x)}${k.punkt(x, best(x))}${k.punkt(x, x)}
    ${k.xw(600, "600")}${k.yw(1200, "1.200")}
    ${t(348, k.Y(367) - 10, "Bestellkosten", "t-a", "end")}${t(348, k.Y(1000) + 17, "Lagerkosten", "t-b", "end")}${t(348, k.Y(1698) - 11, "Gesamtkosten", "fett", "end")}`);
}
function breakeven({ x }) {
  const k = kreuz(2000, 100, { yText: "in Tsd. €", xText: "Stück" });
  return svg(360, 296, `Erlös und Kosten. Gewinnschwelle bei 1.200 Stück. Bei ${de(x)} Stück beträgt das Ergebnis ${de(20 * x - 24000)} Euro.`, `
    ${k.flaeche([[0, 0], [0, 24], [1200, 60]], "fa", 0.28)}${k.flaeche([[1200, 60], [2000, 100], [2000, 84]], "fb", 0.7)}
    ${k.lot(1200, 60)}${k.zug([[0, 24], [2000, 84]], "ka")}${k.zug([[0, 0], [2000, 100]], "kb")}${k.zug([[0, 24], [2000, 24]], "ka vorher")}
    ${k.achsen}<path class="linie" d="M${k.p(x, 0.05 * x)}L${k.p(x, 24 + 0.03 * x)}"/>${k.punkt(x, 0.05 * x)}${k.punkt(x, 24 + 0.03 * x)}
    ${k.xw(1200, "1.200")}${k.yw(60, "60")}${k.yw(24, "24")}
    ${t(k.X(250), k.Y(41) - 9, "Kosten", "t-a")}${t(k.X(1500), k.Y(92), "Erlös", "t-b", "end")}${t(348, k.Y(24) + 20, "Fixkosten", "zart", "end")}`);
}

// ------------------------------------------------------------ VWL
/** Nachfrage P = 10 + d − 0,1 Q, Angebot P = 2 + s + 0,1 Q */
function markt({ d, s }) {
  const k = kreuz(100, 13, { yText: "Preis in €", xText: "Menge in t", rechts: 316 });
  const Q = 40 + 5 * (d - s), P = 6 + (d + s) / 2, nq = (q, v = d) => 10 + v - 0.1 * q, aq = (q, v = s) => 2 + v + 0.1 * q, E = 82;
  const lin = (f, v, kl) => { const b = f(E, v) < 0 ? (10 + v) * 10 : E; return k.zug([[0, f(0, v)], [b, f(b, v)]], kl); };
  return svg(360, 296, `Marktdiagramm. Gleichgewichtspreis ${de(P, 2)} Euro, Gleichgewichtsmenge ${de(Q, Q % 1 ? 1 : 0)} Tonnen.`, `
    ${k.flaeche([[0, nq(0)], [Q, P], [0, P]], "fb", 0.55)}${k.flaeche([[0, aq(0)], [Q, P], [0, P]], "fa", 0.28)}${k.lot(Q, P)}
    ${d ? lin(nq, 0, "kb vorher") : ""}${s ? lin(aq, 0, "ka vorher") : ""}${lin(aq, s, "ka")}${lin(nq, d, "kb")}
    ${d ? pfeilV(k, 14, nq(14, 0), nq(14) - Math.sign(d) * 0.15) : ""}${s ? pfeilV(k, 70, aq(70, 0), aq(70) - Math.sign(s) * 0.15) : ""}
    ${k.achsen}${k.punkt(Q, P)}${k.yw(P, de(P, P % 1 ? 2 : 0))}${k.xw(Q, de(Q, Q % 1 ? 1 : 0))}
    ${t(k.X(E) + 6, k.Y(aq(E)) + 5, "Angebot", "t-a")}${t(k.X(E) + 6, Math.min(k.Y(nq(E)) + 5, 250), "Nachfrage", "t-b")}`);
}
/** Steuer t je Stück: Nachfrage 100 − x, Angebot x + 20 */
function wohlfahrt({ st }) {
  const k = kreuz(92, 118, { yText: "Preis in €", xText: "Menge", rechts: 330 }), q = (80 - st) / 2, pk = 100 - q, pv = 20 + q;
  return svg(360, 296, `Konsumentenrente ${de((q * q) / 2)}, Produzentenrente ${de((q * q) / 2)}, Steuereinnahmen ${de(st * q)}, Wohlfahrtsverlust ${de((st * st) / 4)}.`, `
    ${k.flaeche([[0, 100], [q, pk], [0, pk]], "fb", 0.7)}${k.flaeche([[0, 20], [q, pv], [0, pv]], "fa", 0.35)}
    ${st ? k.flaeche([[0, pk], [q, pk], [q, pv], [0, pv]], "fz") : ""}${st ? k.flaeche([[q, pk], [40, 60], [q, pv]], "schraffur") : ""}
    ${k.zug([[0, 20], [78, 98]], "ka")}${k.zug([[0, 100], [84, 16]], "kb")}${k.lot(q, pk)}${st ? `<path class="hilf" d="M${k.p(0, pv)}L${k.p(q, pv)}"/>` : ""}
    ${k.achsen}${k.punkt(q, pk)}${st ? k.punkt(q, pv) : ""}${k.xw(q, de(q, q % 1 ? 1 : 0))}${k.yw(pk, de(pk, pk % 1 ? 1 : 0))}${st ? k.yw(pv, de(pv, pv % 1 ? 1 : 0)) : ""}
    ${q > 14 ? t(k.X(3), k.Y(pk + q * 0.28) + 5, "KR", "fett") : ""}${q > 14 ? t(k.X(3), k.Y(pv - q * 0.32) + 5, "PR", "fett") : ""}${st >= 14 && q >= 24 ? t(k.X(3), k.Y(60) + 5, "Steuer", "fett") : ""}
    ${t(k.X(79), k.Y(100), "Angebot", "t-a", "end")}${t(k.X(88), k.Y(35) - 6, "Nachfrage", "t-b", "end")}`);
}
/** Nutzen U = x1 · x2, p2 = 5. Optimum: x1 = E/(2 p1), x2 = E/(2 p2) */
function haushalt({ e, p1 }) {
  const k = kreuz(11.5, 21, { yText: "Pizza", xText: "Kino" }), o = (E, p) => [E / (2 * p), E / 10], [a, b] = o(e, p1), u = a * b, neu = e !== 60 || p1 !== 10;
  const ind = (U, kl) => k.zug(Array.from({ length: 50 }, (_, i) => 0.6 + (i / 49) * 10.6).map((x) => [x, U / x]).filter(([, y]) => y < 19.5), kl);
  return svg(360, 296, `Haushaltsoptimum bei ${de(a, 1)} Kinobesuchen und ${de(b, 1)} Pizzen.`, `
    ${k.flaeche([[0, 0], [0, e / 5], [e / p1, 0]], "fb", 0.4)}${neu ? k.zug([[0, 12], [6, 0]], "kb vorher") + ind(18, "ka vorher") : ""}
    ${k.zug([[0, e / 5], [e / p1, 0]], "kb")}${ind(u, "ka")}${k.lot(a, b)}${k.achsen}${k.punkt(a, b)}
    ${k.xw(a, de(a, a % 1 ? 1 : 0))}${k.yw(b, de(b, b % 1 ? 1 : 0))}
    ${t(k.X(11.3), k.Y(u / 7.1) - 9, "Indifferenzkurve", "t-a", "end")}${t(k.X(e / p1) + 4, 246, "Budget", "t-b")}`);
}
function monopol() {
  const k = kreuz(108, 112, { yText: "Preis in €", xText: "Menge", rechts: 344 });
  return svg(360, 296, "Monopol: Menge 40, Preis 60. Wettbewerb: Menge 80, Preis 20. Der Wohlfahrtsverlust ist das Dreieck dazwischen mit Fläche 800.", `
    ${k.flaeche([[0, 20], [0, 60], [40, 60], [40, 20]], "fa", 0.28)}${k.flaeche([[40, 60], [80, 20], [40, 20]], "schraffur")}
    ${k.lot(40, 60)}<path class="hilf" d="M${k.p(80, 20)}L${k.p(80, 0)}"/>
    ${k.zug([[0, 20], [104, 20]], "ka")}${k.zug([[0, 100], [100, 0]], "kb")}${k.zug([[0, 100], [50, 0]], "kb vorher")}
    ${k.achsen}${k.punkt(40, 60)}${k.punkt(80, 20)}<circle class="rahmen" cx="${k.X(40)}" cy="${k.Y(20)}" r="5"/>
    ${k.yw(60, "60")}${k.yw(20, "20")}${k.xw(40, "40")}${k.xw(80, "80")}
    ${t(k.X(3), k.Y(37), "Gewinn", "fett")}${t(k.X(20), k.Y(84), "Nachfrage", "t-b")}${t(k.X(51.5), k.Y(6), "Grenzerlös", "", "start")}${t(352, k.Y(20) - 9, "Grenzkosten", "t-a", "end")}${t(k.X(63), k.Y(50), "Verlust an", "")}${t(k.X(63), k.Y(50) + 17, "Wohlfahrt", "")}`);
}
const POL = { start: [0, 0], fiskal: [1, 0], geld: [0, 1], beide: [1, 1] };
/** IS: i = 8 + 2f − Y/20, LM: i = Y/20 − 2 − 2g */
function islm({ fall }) {
  const [f, g] = POL[fall], k = kreuz(215, 10.6, { yText: "Zins i", xText: "Einkommen Y", rechts: 338 });
  const is = (y, v) => 8 + 2 * v - y / 20, lm = (y, v) => y / 20 - 2 - 2 * v, Y0 = 100, Y1 = 100 + 20 * (f + g), i1 = 3 + f - g;
  const L = (fn, v, a, b, kl) => k.zug([[a, fn(a, v)], [b, fn(b, v)]], kl);
  return svg(360, 296, `IS-LM-Diagramm. Einkommen ${Y1}, Zins ${de(i1)} Prozent.`, `
    ${k.lot(Y0, 3)}${f || g ? k.lot(Y1, i1) : ""}
    ${f ? L(is, 0, 10, 156, "kb vorher") : ""}${g ? L(lm, 0, 42, 200, "ka vorher") : ""}
    ${L(lm, g, g ? 82 : 42, g ? 212 : 206, "ka")}${L(is, f, f ? 14 : 8, f ? 196 : 156, "kb")}
    ${f ? pfeilH(k, 6.2, 36, 74) : ""}${g ? pfeilH(k, 6.6, 172, 210) : ""}
    ${k.achsen}${k.punkt(Y0, 3)}${f || g ? k.punkt(Y1, i1) : ""}
    ${Y1 !== Y0 ? k.xw(Y0, "100", "zart") + k.xw(Y1, String(Y1)) : k.xw(100, "100")}${i1 !== 3 ? k.yw(3, "3 %", "zart") + k.yw(i1, `${i1} %`) : k.yw(3, "3 %")}
    ${g ? t(k.X(180), k.Y(3.9), "LM", "t-a") : t(k.X(178), k.Y(8.2) - 4, "LM", "t-a", "end")}${t(k.X(f ? 18 : 12), k.Y(f ? 9.9 : 8.2), "IS", "t-b")}`);
}
/** AD: P = 10 + a − Y/20, SRAS: P = s + Y/20, Potenzial Y = 100 */
const SCHOCK = { start: [0, 0], adminus: [-2, 0], adplus: [2, 0], sminus: [0, 2], splus: [0, -2] };
function asad({ fall }) {
  const [a, s] = SCHOCK[fall], k = kreuz(205, 12.6, { yText: "Preisniveau", xText: "reale Produktion Y", rechts: 334, x0: 34 });
  const ad = (y, v) => 10 + v - y / 20, as = (y, v) => v + y / 20, Y1 = 100 + 10 * (a - s), P1 = 5 + (a + s) / 2;
  const L = (fn, v, u, w, kl) => k.zug([[u, fn(u, v)], [w, fn(w, v)]], kl);
  return svg(360, 296, `AS-AD-Diagramm. Die Produktion liegt ${Y1 === 100 ? "beim Potenzial" : Y1 < 100 ? "unter dem Potenzial" : "über dem Potenzial"}, das Preisniveau ${P1 === 5 ? "ist unverändert" : P1 > 5 ? "steigt" : "sinkt"}.`, `
    <path class="kn" d="M${k.p(100, 0)}L${k.p(100, 10.6)}"/>
    ${a || s ? k.lot(Y1, P1) : ""}
    ${a ? L(ad, 0, 14, 184, "kb vorher") : ""}${s ? L(as, 0, 14, 184, "ka vorher") : ""}
    ${L(as, s, s < 0 ? 44 : 14, s > 0 ? 172 : 188, "ka")}${L(ad, a, 14, a < 0 ? 156 : 184, "kb")}
    ${a ? pfeilH(k, a > 0 ? 7.6 : 7, a > 0 ? 50 : 58, a > 0 ? 86 : 24) : ""}${s ? pfeilH(k, 7.4, 148, s > 0 ? 112 : 184) : ""}
    ${k.achsen}${k.punkt(100, 5)}${a || s ? k.punkt(Y1, P1) : ""}
    ${t(k.X(100), k.Y(10.6) - 8, "LRAS", "fett", "middle")}${k.xw(100, "Potenzial", "zart")}
    ${t(348, k.Y(s > 0 ? as(172, s) : as(188, s)) - 8, "SRAS", "t-a", "end")}${t(348, k.Y(a < 0 ? 0.7 : ad(184, a)) - 8, "AD", "t-b", "end")}`);
}

// ------------------------------------------------------------ Abläufe
const PF = '<svg viewBox="0 0 20 40" aria-hidden="true"><path d="M10 2V36M4 29l6 8l6-8"/></svg>';
/** [Name, Zusatz, Klasse, Text am Pfeil] */
const fluss = (st) => `<ol class="fluss n${st.length}">${st.map(([n, z, kl, w]) => `<li><div class="stelle ${kl}"><b>${n}</b>${z}</div>${w === undefined ? "" : `<div class="weg">${PF}<span>${w}</span></div>`}</li>`).join("")}</ol>`;
const zahlung = () => fluss([
  ["Payer", "deposit −700", "", "gives the payment order"],
  ["Bank A", "reserves −700", "bank", "debits the account, sends the message"],
  ["T2 (Eurosystem)", "moves reserves from A to B", "zb", "settles in central bank money"],
  ["Bank B", "reserves +700", "bank", "credits the account"],
  ["Payee", "deposit +700", ""],
]);
const transmission = () => fluss([
  ["ECB raises rates", "deposit facility rate", "zb", "banks earn more on reserves"],
  ["Market rates rise", "money market, bonds", "bank", "banks refinance at higher cost"],
  ["Loans cost more", "saving pays more", "bank", "households and firms react"],
  ["Demand falls", "investment, consumption", "", "with a lag of one to two years"],
  ["Inflation falls", "towards 2 %", ""],
]);
const gesetz = () => fluss([
  ["Initiative", "Regierung, Bundesrat oder Mitte des Bundestages", "", "Entwurf wird eingebracht"],
  ["Bundestag", "drei Lesungen, Beschluss", "zb", "geht unverzüglich an den Bundesrat"],
  ["Bundesrat", "stimmt zu oder erhebt Einspruch", "bank", "bei Streit: Vermittlungsausschuss"],
  ["Bundespräsident", "fertigt aus nach Gegenzeichnung", "", "Verkündung im Bundesgesetzblatt"],
  ["Gesetz tritt in Kraft", "Tag steht im Gesetz, sonst am 14. Tag", ""],
]);
function saeulen() {
  const s = (x, kl, tk, a, b, zeilen) => `<rect class="${kl}" x="${x}" y="62" width="114" height="168"/>${t(x + 57, 86, a, `fett ${tk}`, "middle")}${b ? t(x + 57, 103, b, `fett ${tk}`, "middle") : ""}${zeilen.map((z, i) => t(x + 57, 136 + i * 20, z, tk, "middle")).join("")}`;
  return svg(360, 268, "Drei Säulen des deutschen Bankensystems: private Banken gehören Aktionären, öffentlich-rechtliche haben Kommunen und Länder als Träger, Genossenschaftsbanken gehören ihren Mitgliedern.", `
    <path class="rahmen" d="M1 56L180 6L359 56Z"/>${t(180, 45, "Universalbanken", "fett", "middle")}
    ${s(0, "fa", "auf-a", "Private", "Banken", ["Großbanken", "Regionalbanken", "Auslandsbanken"])}
    ${s(123, "rahmen", "", "Öffentlich-", "rechtliche", ["Sparkassen", "Landesbanken"])}
    ${s(246, "fb", "auf-b", "Genossen-", "schaften", ["Volksbanken", "Raiffeisenb.", "DZ Bank"])}
    ${t(57, 214, "Aktionäre", "fett auf-a", "middle")}${t(180, 214, "Träger", "fett", "middle")}${t(303, 214, "Mitglieder", "fett auf-b", "middle")}
    <path class="achse" d="M0 238H360"/>${t(180, 260, "Wem gehört die Bank?", "", "middle")}`);
}

// ------------------------------------------------------------ Verzeichnis
/** Jede Grafik: titel, text, zeichne(werte); optional regler, wahl (mit start) und ablesen(werte) → [[Name, Wert, abgeschlossen?]] */
export const GRAFIKEN = {
  er: {
    titel: "Kunde und Konto, zweimal gezeichnet", text: "Im Klausurtext steht meist, welche Schreibweise verlangt ist. Beide Bilder sagen dasselbe: ein Kunde, mehrere Konten.",
    wahl: { name: "art", start: "chen", opt: [["chen", "Chen"], ["kraehe", "Krähenfuß"]] },
    zeichne: ({ art }) => (art === "chen" ? erChen() : erKraehe()),
  },
  bpmn: { titel: "Der Kreditantrag als Prozess", text: "Jede Bahn (Lane) zeigt, wer etwas tut. An der Raute mit Kreuz geht es genau auf einem Weg weiter. Jeder Pfad hat ein Ende.", zeichne: bpmn },
  bestellmenge: {
    titel: "Verschiebe die Bestellmenge", text: "Im Tiefpunkt der Gesamtkosten schneiden sich die beiden anderen Kurven. Rund um das Optimum ist die Kurve flach: Kleine Abweichungen kosten wenig.",
    regler: [{ name: "x", label: "Bestellmenge", min: 200, max: 1400, step: 50, start: 300, anzeige: (v) => `${de(v)} Stück` }], zeichne: bestellmenge,
    ablesen: ({ x }) => [["Bestellkosten", `${de(360000 / x)} €`], ["Lagerkosten", `${de(x)} €`], ["Gesamt", `${de(360000 / x + x)} €`, 1]],
  },
  breakeven: {
    titel: "Verschiebe die verkaufte Menge", text: "Links der Gewinnschwelle liegen die Kosten über dem Erlös, rechts davon darunter. Preis 50 €, variable Stückkosten 30 €, Fixkosten 24.000 €.",
    regler: [{ name: "x", label: "Verkaufte Menge", min: 0, max: 2000, step: 100, start: 1500, anzeige: (v) => `${de(v)} Stück` }], zeichne: breakeven,
    ablesen: ({ x }) => [["Erlös", `${de(50 * x)} €`], ["Kosten", `${de(24000 + 30 * x)} €`], [20 * x < 24000 ? "Verlust" : "Gewinn", `${de(Math.abs(20 * x - 24000))} €`, 1]],
  },
  saeulen: { titel: "Drei Säulen, drei Eigentümer", text: "Alle drei Gruppen bieten fast dieselben Produkte an. Der Unterschied liegt unten: Wem gehört die Bank, und wofür ist sie da?", zeichne: saeulen },
  eurosystem: { titel: "One field per central bank", text: "The Eurosystem runs monetary policy for the euro. The six EU countries without the euro belong to the ESCB but have no vote on monetary policy.", zeichne: eurosystem },
  transmission: { titel: "From the key rate to prices", breit: 1, zeichne: transmission },
  zahlung: { titel: "A transfer of 700 between two banks", breit: 1, zeichne: zahlung },
  gesetz: { titel: "Der Weg eines Bundesgesetzes", breit: 1, zeichne: gesetz },
  markt: {
    titel: "Verschiebe die Kurven", text: "Gestrichelt ist die Kurve vor der Verschiebung. Steigen die Kosten der Anbieter, rückt die Angebotskurve nach oben: Zu jedem Preis wird weniger angeboten. Überlege zuerst, was mit Preis und Menge passiert.",
    regler: [["d", "Zahlungsbereitschaft"], ["s", "Kosten der Anbieter"]].map(([name, label]) => ({ name, label, min: -2, max: 2, step: 0.5, start: 0, anzeige: (v) => (v ? `${de(Math.abs(v), v % 1 ? 2 : 0)} € ${v > 0 ? "höher" : "niedriger"}` : "unverändert") })), zeichne: markt,
    ablesen: ({ d, s }) => [["Preis", `${de(6 + (d + s) / 2, 2)} €`], ["Menge", `${de(40 + 5 * (d - s), (d - s) * 5 % 1 ? 1 : 0)} t`]],
  },
  wohlfahrt: {
    titel: "Was eine Steuer mit den Renten macht", text: "KR ist die Konsumentenrente, PR die Produzentenrente. Das graue Dreieck rechts davon bekommt niemand, auch nicht der Staat.",
    regler: [{ name: "st", label: "Steuer je Stück", min: 0, max: 60, step: 10, start: 20, anzeige: (v) => `${v} €` }], zeichne: wohlfahrt,
    ablesen: ({ st }) => { const q = (80 - st) / 2; return [["Renten zusammen", de(q * q)], ["Steuer", de(st * q)], ["Wohlfahrts&shy;verlust", de((st * st) / 4)]]; },
  },
  haushalt: {
    titel: "Ändere Einkommen und Kinopreis", text: "Eine Pizza kostet immer 5 €. Einkommen verschiebt die Budgetgerade parallel, der Kinopreis dreht sie um den Punkt auf der Pizza-Achse.",
    regler: [{ name: "e", label: "Einkommen", min: 40, max: 90, step: 10, start: 60, anzeige: (v) => `${v} €` }, { name: "p1", label: "Preis Kino", min: 9, max: 15, step: 1, start: 10, anzeige: (v) => `${v} €` }], zeichne: haushalt,
    ablesen: ({ e, p1 }) => [["Kino", de(e / (2 * p1), 1)], ["Pizza", de(e / 10, 1)], ["Nutzen", de((e / (2 * p1)) * (e / 10), 1)]],
  },
  monopol: { titel: "Monopol und Wettbewerb im selben Markt", text: "Der Monopolist wählt die Menge am Schnittpunkt von Grenzerlös (gestrichelt) und Grenzkosten und liest den Preis darüber auf der Nachfragekurve ab. Im Wettbewerb wären es 80 Stück zu 20 €.", zeichne: monopol },
  islm: {
    titel: "Wähle eine Politik", text: "Gestrichelt ist der Ausgangszustand mit Y = 100 und 3 % Zins. Modellzahlen.",
    wahl: { name: "fall", start: "start", opt: [["start", "Ausgangslage"], ["fiskal", "Staat gibt mehr aus"], ["geld", "Mehr Geld"], ["beide", "Beides"]] }, zeichne: islm,
    ablesen: ({ fall }) => { const [f, g] = POL[fall]; return [["Einkommen", String(100 + 20 * (f + g))], ["Zins", `${3 + f - g} %`]]; },
  },
  asad: {
    titel: "Wähle einen Schock", text: "Die senkrechte Linie ist das Produktionspotenzial. Beim Angebotsschock bewegen sich Produktion und Preise in verschiedene Richtungen.",
    wahl: { name: "fall", start: "start", opt: [["start", "Ausgangslage"], ["adminus", "Nachfrage bricht ein"], ["adplus", "Staat gibt mehr aus"], ["sminus", "Ölpreis steigt"], ["splus", "Energie wird billiger"]] }, zeichne: asad,
    ablesen: ({ fall }) => { const [a, s] = SCHOCK[fall], w = (v) => (v > 0 ? "steigt" : v < 0 ? "sinkt" : "unverändert"); return [["Produktion", w(a - s)], ["Preisniveau", w(a + s)]]; },
  },
};
export const startwerte = (g) => ({ ...Object.fromEntries((g.regler || []).map((r) => [r.name, r.start])), ...(g.wahl ? { [g.wahl.name]: g.wahl.start } : {}) });

export function grafikTeile(id, w) {
  const g = GRAFIKEN[id];
  return { bild: g.zeichne(w), ablesen: (g.ablesen?.(w) || []).map(([n, v, f]) => `<div><dt>${n}</dt><dd>${f ? `<span class="abschluss">${v}</span>` : v}</dd></div>`).join("") };
}
export function grafikBlock(id) {
  const g = GRAFIKEN[id], w = startwerte(g), teil = grafikTeile(id, w);
  const wahl = g.wahl ? `<div class="wahl-leiste" role="radiogroup" aria-label="${g.titel}">${g.wahl.opt.map(([v, n]) => `<button type="button" role="radio" aria-checked="${v === g.wahl.start}" data-grafik-wahl="${v}">${n}</button>`).join("")}</div>` : "";
  const regler = (g.regler || []).map((r) => `<label for="g-${id}-${r.name}"><b>${r.label}</b> <output>${r.anzeige(r.start)}</output></label><input id="g-${id}-${r.name}" name="${r.name}" type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${r.start}">`).join("");
  return `<figure class="b-grafik block${g.breit ? "" : " nebeneinander"}" data-grafik="${id}"><h3>${g.titel}</h3><div class="bild">${teil.bild}</div>${g.text || wahl || regler ? `<figcaption>${teil.ablesen ? `<dl class="ablesen" aria-live="polite">${teil.ablesen}</dl>` : ""}${wahl}${regler ? `<div class="regler">${regler}</div>` : ""}<p>${g.text}</p></figcaption>` : ""}</figure>`;
}
/** Nach Regler oder Auswahl: Bild und Werte austauschen, Bedienelemente stehen lassen */
export function grafikNeu(box) {
  const id = box.dataset.grafik, g = GRAFIKEN[id], w = startwerte(g);
  box.querySelectorAll("input[type=range]").forEach((i) => { w[i.name] = +i.value; box.querySelector(`label[for="${i.id}"] output`).textContent = g.regler.find((r) => r.name === i.name).anzeige(+i.value); });
  if (g.wahl) w[g.wahl.name] = box.querySelector("[data-grafik-wahl][aria-checked=true]").dataset.grafikWahl;
  const teil = grafikTeile(id, w);
  box.querySelector(".bild").innerHTML = teil.bild;
  if (teil.ablesen) box.querySelector(".ablesen").innerHTML = teil.ablesen;
}
