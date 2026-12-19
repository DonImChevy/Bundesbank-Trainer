// Reproduzierbarer Zufall: gleicher Startwert (seed) → gleiche Aufgabe (wichtig für die Fehlerliste).

export function rng(seed) {
  let a = seed >>> 0 || 1;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    next,
    /** ganze Zahl von a bis b (einschließlich) */
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    /** Vielfaches von schritt zwischen lo und hi */
    stufe: (lo, hi, schritt) => lo + schritt * Math.floor(next() * (Math.floor((hi - lo) / schritt) + 1)),
    wahl: (liste) => liste[Math.floor(next() * liste.length)],
    mischen: (liste) => {
      const l = [...liste];
      for (let i = l.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [l[i], l[j]] = [l[j], l[i]];
      }
      return l;
    },
    janein: (p = 0.5) => next() < p,
  };
  return r;
}

export const neuerSeed = () => Math.floor(Math.random() * 2 ** 31) + 1;
