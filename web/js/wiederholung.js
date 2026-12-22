// Lernkartei für Theoriefragen (rein, getestet): verteilte Wiederholung nach 1, 3, 7, 14 und 30 Tagen.
export const INTERVALLE = [1, 3, 7, 14, 30];

export const plusTage = (tag, n) => {
  const [j, m, d] = tag.split("-").map(Number);
  const x = new Date(Date.UTC(j, m - 1, d + n));
  return x.toISOString().slice(0, 10);
};

/** Neuer Stand einer Karte. Gewusst: höchstens ein Fach pro Tag vor. Nicht gewusst: zurück in Fach 1, morgen wieder. */
export function planen(alt, gewusst, heute) {
  if (!gewusst) return { fach: 1, faellig: plusTage(heute, 1), t: heute, ok: 0 };
  if (alt?.t === heute) return { ...alt, ok: alt.ok ? 1 : 0 };
  const fach = Math.min((alt?.fach || 0) + 1, INTERVALLE.length);
  return { fach, faellig: plusTage(heute, INTERVALLE[fach - 1]), t: heute, ok: 1 };
}

/** Fällige Karten, am längsten überfällige zuerst */
export const faellige = (karten, heute) =>
  Object.entries(karten).filter(([, k]) => k.faellig <= heute).sort((a, b) => (a[1].faellig < b[1].faellig ? -1 : a[1].faellig > b[1].faellig ? 1 : 0)).map(([id]) => id);

/** Stand eines Kapitels: sicher = zuletzt gewusst, gesehen = mindestens einmal beantwortet */
export function stand(karten, ids) {
  const k = ids.map((id) => karten[id]).filter(Boolean);
  return { gesamt: ids.length, gesehen: k.length, sicher: k.filter((x) => x.ok).length };
}
