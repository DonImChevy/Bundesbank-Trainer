// Inline-SVG-Symbole (Strichstärke über CSS, Farbe = currentColor)
const s = (pfad, extra = "") => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${extra}>${pfad}</svg>`;

export const ICON = {
  zurueck: s('<path d="M15 5l-7 7 7 7"/>'),
  start: s('<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'),
  fehler: s('<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/><path d="M12 8v4l3 2"/>'),
  tabelle: s('<rect x="3.5" y="4" width="17" height="16" rx="1.5"/><path d="M3.5 9h17M9 4v16"/><path d="M12.5 13.5h5M12.5 16.5h5"/>'),
  einst: s('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'),
  blitz: s('<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>'),
  haken: s('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  kreuz: s('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  merke: s('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
};
