const PERSONA_SYMBOL_COLORS = Object.freeze([
  "Teal",
  "Amber",
  "Violet",
  "Lime",
  "Rose",
  "Sky",
  "Coral",
  "Indigo",
  "Mint",
]);

const PERSONA_SYMBOL_COLOR_VALUES = Object.freeze({
  teal: "hsl(174 57% 49%)",
  amber: "#ffd166",
  violet: "#b9a3ff",
  lime: "#c8f06d",
  rose: "#ff8fb4",
  sky: "#77c8ff",
  coral: "#ff927d",
  indigo: "#9ba7ff",
  mint: "#8ee6bc",
});

const PERSONA_MARKER_VARIANTS = Object.freeze(["bar", "dot", "chooser", "legend"]);

function symbolTone(tone) {
  return `data-symbol-tone="${tone}" fill="var(--persona-symbol-${tone}, currentColor)"`;
}

const PERSONA_COLOR_SYMBOLS = Object.freeze({
  teal: Object.freeze({
    color: "Teal",
    value: PERSONA_SYMBOL_COLOR_VALUES.teal,
    id: "current",
    name: "Current",
    markup: `
      <path d="M10.8 2.7a8.1 8.1 0 0 0-8.1 8.1h5.35a2.75 2.75 0 0 1 2.75-2.75Z" ${symbolTone("crest")}></path>
      <path d="M21.3 10.8a8.1 8.1 0 0 0-8.1-8.1v5.35a2.75 2.75 0 0 1 2.75 2.75Z" ${symbolTone("current")}></path>
      <path d="M13.2 21.3a8.1 8.1 0 0 0 8.1-8.1h-5.35a2.75 2.75 0 0 1-2.75 2.75Z" ${symbolTone("depth")}></path>
      <path d="M2.7 13.2a8.1 8.1 0 0 0 8.1 8.1v-5.35a2.75 2.75 0 0 1-2.75-2.75Z" ${symbolTone("current")}></path>
    `,
  }),
  amber: Object.freeze({
    color: "Amber",
    value: PERSONA_SYMBOL_COLOR_VALUES.amber,
    id: "triad",
    name: "Triad",
    markup: `
      <path d="M12 2.6 16.35 9.15 13.25 10.75h-2.5l-3.1-1.6Z" ${symbolTone("crest")}></path>
      <path d="M12 2.6 16.35 9.15 13.25 10.75h-2.5l-3.1-1.6Z" transform="rotate(120 12 12)" ${symbolTone("current")}></path>
      <path d="M12 2.6 16.35 9.15 13.25 10.75h-2.5l-3.1-1.6Z" transform="rotate(240 12 12)" ${symbolTone("depth")}></path>
    `,
  }),
  violet: Object.freeze({
    color: "Violet",
    value: PERSONA_SYMBOL_COLOR_VALUES.violet,
    id: "hex",
    name: "Hex",
    markup: `
      <path d="M8 3h8l-1.9 5.1H9.9Z" ${symbolTone("crest")}></path>
      <path d="M8 3h8l-1.9 5.1H9.9Z" transform="rotate(60 12 12)" ${symbolTone("crest")}></path>
      <path d="M8 3h8l-1.9 5.1H9.9Z" transform="rotate(120 12 12)" ${symbolTone("current")}></path>
      <path d="M8 3h8l-1.9 5.1H9.9Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M8 3h8l-1.9 5.1H9.9Z" transform="rotate(240 12 12)" ${symbolTone("depth")}></path>
      <path d="M8 3h8l-1.9 5.1H9.9Z" transform="rotate(300 12 12)" ${symbolTone("current")}></path>
    `,
  }),
  lime: Object.freeze({
    color: "Lime",
    value: PERSONA_SYMBOL_COLOR_VALUES.lime,
    id: "spark",
    name: "Spark",
    markup: `
      <path d="M12 1.35 14.15 7.05 12 8.7 9.85 7.05Z" ${symbolTone("crest")}></path>
      <path d="M12 4.05 13.75 7.5 12 8.9 10.25 7.5Z" transform="rotate(45 12 12)" ${symbolTone("crest")}></path>
      <path d="M12 1.35 14.15 7.05 12 8.7 9.85 7.05Z" transform="rotate(90 12 12)" ${symbolTone("current")}></path>
      <path d="M12 4.05 13.75 7.5 12 8.9 10.25 7.5Z" transform="rotate(135 12 12)" ${symbolTone("current")}></path>
      <path d="M12 1.35 14.15 7.05 12 8.7 9.85 7.05Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M12 4.05 13.75 7.5 12 8.9 10.25 7.5Z" transform="rotate(225 12 12)" ${symbolTone("depth")}></path>
      <path d="M12 1.35 14.15 7.05 12 8.7 9.85 7.05Z" transform="rotate(270 12 12)" ${symbolTone("current")}></path>
      <path d="M12 4.05 13.75 7.5 12 8.9 10.25 7.5Z" transform="rotate(315 12 12)" ${symbolTone("crest")}></path>
    `,
  }),
  rose: Object.freeze({
    color: "Rose",
    value: PERSONA_SYMBOL_COLOR_VALUES.rose,
    id: "lozenge",
    name: "Lozenge",
    markup: `
      <path d="M13.3 10.7c-.95-.95-.9-2.55.1-3.5l3.15-3.15A2.45 2.45 0 0 1 20 7.5l-3.15 3.15c-.95 1-2.55 1.05-3.55.05Z" ${symbolTone("current")}></path>
      <path d="M13.3 10.7c-.95-.95-.9-2.55.1-3.5l3.15-3.15A2.45 2.45 0 0 1 20 7.5l-3.15 3.15c-.95 1-2.55 1.05-3.55.05Z" transform="rotate(90 12 12)" ${symbolTone("depth")}></path>
      <path d="M13.3 10.7c-.95-.95-.9-2.55.1-3.5l3.15-3.15A2.45 2.45 0 0 1 20 7.5l-3.15 3.15c-.95 1-2.55 1.05-3.55.05Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M13.3 10.7c-.95-.95-.9-2.55.1-3.5l3.15-3.15A2.45 2.45 0 0 1 20 7.5l-3.15 3.15c-.95 1-2.55 1.05-3.55.05Z" transform="rotate(270 12 12)" ${symbolTone("crest")}></path>
    `,
  }),
  sky: Object.freeze({
    color: "Sky",
    value: PERSONA_SYMBOL_COLOR_VALUES.sky,
    id: "tiles",
    name: "Tiles",
    markup: `
      <path d="M3 3h7.5v5.3l-2.2 2.2H3Z" ${symbolTone("crest")}></path>
      <path d="M13.5 3H21v7.5h-5.3l-2.2-2.2Z" ${symbolTone("current")}></path>
      <path d="M21 13.5V21h-7.5v-5.3l2.2-2.2Z" ${symbolTone("depth")}></path>
      <path d="M10.5 21H3v-7.5h5.3l2.2 2.2Z" ${symbolTone("current")}></path>
    `,
  }),
  coral: Object.freeze({
    color: "Coral",
    value: PERSONA_SYMBOL_COLOR_VALUES.coral,
    id: "honeycomb",
    name: "Honeycomb",
    markup: `
      <rect x="3.7" y="4.9" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 5.8 8.1)" ${symbolTone("crest")}></rect>
      <rect x="9.9" y="3" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 12 6.2)" ${symbolTone("crest")}></rect>
      <rect x="16.1" y="4.9" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 18.2 8.1)" ${symbolTone("current")}></rect>
      <rect x="3.7" y="12.7" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 5.8 15.9)" ${symbolTone("current")}></rect>
      <rect x="9.9" y="14.6" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 12 17.8)" ${symbolTone("depth")}></rect>
      <rect x="16.1" y="12.7" width="4.2" height="6.4" rx="2.1" transform="rotate(-30 18.2 15.9)" ${symbolTone("depth")}></rect>
    `,
  }),
  indigo: Object.freeze({
    color: "Indigo",
    value: PERSONA_SYMBOL_COLOR_VALUES.indigo,
    id: "facet",
    name: "Facet",
    markup: `
      <path d="M12 1.4 16.25 6.45 14.35 8.45 12 7.15 9.65 8.45 7.75 6.45Z" ${symbolTone("crest")}></path>
      <path d="M12 1.4 16.25 6.45 14.35 8.45 12 7.15 9.65 8.45 7.75 6.45Z" transform="rotate(90 12 12)" ${symbolTone("current")}></path>
      <path d="M12 1.4 16.25 6.45 14.35 8.45 12 7.15 9.65 8.45 7.75 6.45Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M12 1.4 16.25 6.45 14.35 8.45 12 7.15 9.65 8.45 7.75 6.45Z" transform="rotate(270 12 12)" ${symbolTone("current")}></path>
    `,
  }),
  mint: Object.freeze({
    color: "Mint",
    value: PERSONA_SYMBOL_COLOR_VALUES.mint,
    id: "orbit",
    name: "Orbit",
    markup: `
      <circle cx="12" cy="4.5" r="2.75" ${symbolTone("crest")}></circle>
      <circle cx="19.13" cy="9.68" r="2.75" ${symbolTone("current")}></circle>
      <circle cx="16.41" cy="18.07" r="2.75" ${symbolTone("depth")}></circle>
      <circle cx="7.59" cy="18.07" r="2.75" ${symbolTone("depth")}></circle>
      <circle cx="4.87" cy="9.68" r="2.75" ${symbolTone("crest")}></circle>
    `,
  }),
});

function normalizePersonaSymbolColor(color) {
  const key = String(color || "").trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(PERSONA_COLOR_SYMBOLS, key) ? key : "teal";
}

function getPersonaSymbol(color) {
  return PERSONA_COLOR_SYMBOLS[normalizePersonaSymbolColor(color)];
}

function escapeSvgAttribute(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
}

function safeSvgClassName(value) {
  return String(value || "")
    .split(/\s+/)
    .map((className) => className.replace(/[^a-zA-Z0-9_-]/g, ""))
    .filter(Boolean)
    .join(" ");
}

function normalizePersonaMarkerMode(mode) {
  return mode === "symbols" ? "symbols" : "colors";
}

function normalizePersonaMarkerVariant(variant) {
  return PERSONA_MARKER_VARIANTS.includes(variant) ? variant : "bar";
}

function renderPersonaSymbol(color, options = {}) {
  const key = normalizePersonaSymbolColor(color);
  const symbol = PERSONA_COLOR_SYMBOLS[key];
  const settings = options && typeof options === "object" ? options : {};
  const extraClassName = safeSvgClassName(settings.className);
  const className = ["persona-symbol", extraClassName].filter(Boolean).join(" ");
  const decorative = settings.decorative !== false;
  const accessibility = decorative
    ? `aria-hidden="true"`
    : `role="img" aria-label="${escapeSvgAttribute(settings.label || `${symbol.color} symbol: ${symbol.name}`)}"`;
  const treatment = [
    `--persona-symbol-color:${symbol.value}`,
    `--persona-symbol-crest:color-mix(in srgb,var(--persona-symbol-color) 78%,var(--text,hsl(180 8% 96%)))`,
    `--persona-symbol-current:var(--persona-symbol-color)`,
    `--persona-symbol-depth:color-mix(in srgb,var(--persona-symbol-color) 72%,var(--panel-3,hsl(220 5% 23%)))`,
  ].join(";");
  const colorValue = escapeSvgAttribute(symbol.value);
  return `<svg class="${className}" viewBox="0 0 24 24" focusable="false" ${accessibility} color="${colorValue}" fill="currentColor" style="${escapeSvgAttribute(treatment)}" data-persona-symbol="${key}" data-symbol-id="${symbol.id}" data-symbol-treatment="tidal-crest">${symbol.markup}</svg>`;
}

function renderPersonaMarker(color, options = {}) {
  const settings = options && typeof options === "object" ? options : {};
  const key = normalizePersonaSymbolColor(color);
  const mode = normalizePersonaMarkerMode(settings.mode);
  const variant = normalizePersonaMarkerVariant(settings.variant);
  const extraClassName = safeSvgClassName(settings.className);
  const className = [
    "persona-marker",
    `persona-marker-${variant}`,
    `project-${key}`,
    extraClassName,
  ].filter(Boolean).join(" ");
  const content = mode === "symbols"
    ? renderPersonaSymbol(key, { className: "persona-marker-symbol" })
    : `<span class="persona-marker-color"></span>`;
  return `<span class="${className}" aria-hidden="true" data-persona-marker="${key}" data-marker-mode="${mode}" data-marker-variant="${variant}">${content}</span>`;
}

const personaSymbols = {
  PERSONA_SYMBOL_COLORS,
  PERSONA_SYMBOL_COLOR_VALUES,
  PERSONA_MARKER_VARIANTS,
  PERSONA_COLOR_SYMBOLS,
  normalizePersonaSymbolColor,
  normalizePersonaMarkerMode,
  normalizePersonaMarkerVariant,
  getPersonaSymbol,
  renderPersonaSymbol,
  renderPersonaMarker,
};

globalThis.TsunamiPersonaSymbols = personaSymbols;
if (typeof module !== "undefined") module.exports = personaSymbols;
