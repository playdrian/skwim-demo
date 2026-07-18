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
      <path d="M12.69 3.64 15.81 8.34Q16.35 9.15 15.48 9.6L13.87 10.43Q13.25 10.75 12.55 10.75H11.45Q10.75 10.75 10.13 10.43L8.52 9.6Q7.65 9.15 8.19 8.34L11.31 3.64Q12 2.6 12.69 3.64Z" ${symbolTone("crest")}></path>
      <path d="M12.69 3.64 15.81 8.34Q16.35 9.15 15.48 9.6L13.87 10.43Q13.25 10.75 12.55 10.75H11.45Q10.75 10.75 10.13 10.43L8.52 9.6Q7.65 9.15 8.19 8.34L11.31 3.64Q12 2.6 12.69 3.64Z" transform="rotate(120 12 12)" ${symbolTone("current")}></path>
      <path d="M12.69 3.64 15.81 8.34Q16.35 9.15 15.48 9.6L13.87 10.43Q13.25 10.75 12.55 10.75H11.45Q10.75 10.75 10.13 10.43L8.52 9.6Q7.65 9.15 8.19 8.34L11.31 3.64Q12 2.6 12.69 3.64Z" transform="rotate(240 12 12)" ${symbolTone("depth")}></path>
    `,
  }),
  violet: Object.freeze({
    color: "Violet",
    value: PERSONA_SYMBOL_COLOR_VALUES.violet,
    id: "hex",
    name: "Hex",
    markup: `
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" ${symbolTone("crest")}></path>
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" transform="rotate(60 12 12)" ${symbolTone("crest")}></path>
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" transform="rotate(120 12 12)" ${symbolTone("current")}></path>
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" transform="rotate(240 12 12)" ${symbolTone("depth")}></path>
      <path d="M9.15 3H14.85Q16 3 15.6 4.08L14.5 7.02Q14.1 8.1 12.95 8.1H11.05Q9.9 8.1 9.5 7.02L8.4 4.08Q8 3 9.15 3Z" transform="rotate(300 12 12)" ${symbolTone("current")}></path>
    `,
  }),
  lime: Object.freeze({
    color: "Lime",
    value: PERSONA_SYMBOL_COLOR_VALUES.lime,
    id: "spark",
    name: "Spark",
    markup: `
      <path d="M12.41 2.43 13.88 6.34Q14.15 7.05 13.55 7.51L12.6 8.24Q12 8.7 11.4 8.24L10.45 7.51Q9.85 7.05 10.12 6.34L11.59 2.43Q12 1.35 12.41 2.43Z" ${symbolTone("crest")}></path>
      <path d="M12.38 4.81 13.47 6.94Q13.75 7.5 13.26 7.89L12.49 8.51Q12 8.9 11.51 8.51L10.74 7.89Q10.25 7.5 10.53 6.94L11.62 4.81Q12 4.05 12.38 4.81Z" transform="rotate(45 12 12)" ${symbolTone("crest")}></path>
      <path d="M12.41 2.43 13.88 6.34Q14.15 7.05 13.55 7.51L12.6 8.24Q12 8.7 11.4 8.24L10.45 7.51Q9.85 7.05 10.12 6.34L11.59 2.43Q12 1.35 12.41 2.43Z" transform="rotate(90 12 12)" ${symbolTone("current")}></path>
      <path d="M12.38 4.81 13.47 6.94Q13.75 7.5 13.26 7.89L12.49 8.51Q12 8.9 11.51 8.51L10.74 7.89Q10.25 7.5 10.53 6.94L11.62 4.81Q12 4.05 12.38 4.81Z" transform="rotate(135 12 12)" ${symbolTone("current")}></path>
      <path d="M12.41 2.43 13.88 6.34Q14.15 7.05 13.55 7.51L12.6 8.24Q12 8.7 11.4 8.24L10.45 7.51Q9.85 7.05 10.12 6.34L11.59 2.43Q12 1.35 12.41 2.43Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M12.38 4.81 13.47 6.94Q13.75 7.5 13.26 7.89L12.49 8.51Q12 8.9 11.51 8.51L10.74 7.89Q10.25 7.5 10.53 6.94L11.62 4.81Q12 4.05 12.38 4.81Z" transform="rotate(225 12 12)" ${symbolTone("depth")}></path>
      <path d="M12.41 2.43 13.88 6.34Q14.15 7.05 13.55 7.51L12.6 8.24Q12 8.7 11.4 8.24L10.45 7.51Q9.85 7.05 10.12 6.34L11.59 2.43Q12 1.35 12.41 2.43Z" transform="rotate(270 12 12)" ${symbolTone("current")}></path>
      <path d="M12.38 4.81 13.47 6.94Q13.75 7.5 13.26 7.89L12.49 8.51Q12 8.9 11.51 8.51L10.74 7.89Q10.25 7.5 10.53 6.94L11.62 4.81Q12 4.05 12.38 4.81Z" transform="rotate(315 12 12)" ${symbolTone("crest")}></path>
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
      <path d="M4.2 3H9.3Q10.5 3 10.5 4.2V7.43Q10.5 8.3 9.88 8.92L8.92 9.88Q8.3 10.5 7.43 10.5H4.2Q3 10.5 3 9.3V4.2Q3 3 4.2 3Z" ${symbolTone("crest")}></path>
      <path d="M4.2 3H9.3Q10.5 3 10.5 4.2V7.43Q10.5 8.3 9.88 8.92L8.92 9.88Q8.3 10.5 7.43 10.5H4.2Q3 10.5 3 9.3V4.2Q3 3 4.2 3Z" transform="rotate(90 12 12)" ${symbolTone("current")}></path>
      <path d="M4.2 3H9.3Q10.5 3 10.5 4.2V7.43Q10.5 8.3 9.88 8.92L8.92 9.88Q8.3 10.5 7.43 10.5H4.2Q3 10.5 3 9.3V4.2Q3 3 4.2 3Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M4.2 3H9.3Q10.5 3 10.5 4.2V7.43Q10.5 8.3 9.88 8.92L8.92 9.88Q8.3 10.5 7.43 10.5H4.2Q3 10.5 3 9.3V4.2Q3 3 4.2 3Z" transform="rotate(270 12 12)" ${symbolTone("current")}></path>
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
      <path d="M12.71 2.24 15.75 5.86Q16.25 6.45 15.72 7.01L14.87 7.9Q14.35 8.45 13.69 8.09L12.66 7.51Q12 7.15 11.34 7.51L10.31 8.09Q9.65 8.45 9.13 7.9L8.28 7.01Q7.75 6.45 8.25 5.86L11.29 2.24Q12 1.4 12.71 2.24Z" ${symbolTone("crest")}></path>
      <path d="M12.71 2.24 15.75 5.86Q16.25 6.45 15.72 7.01L14.87 7.9Q14.35 8.45 13.69 8.09L12.66 7.51Q12 7.15 11.34 7.51L10.31 8.09Q9.65 8.45 9.13 7.9L8.28 7.01Q7.75 6.45 8.25 5.86L11.29 2.24Q12 1.4 12.71 2.24Z" transform="rotate(90 12 12)" ${symbolTone("current")}></path>
      <path d="M12.71 2.24 15.75 5.86Q16.25 6.45 15.72 7.01L14.87 7.9Q14.35 8.45 13.69 8.09L12.66 7.51Q12 7.15 11.34 7.51L10.31 8.09Q9.65 8.45 9.13 7.9L8.28 7.01Q7.75 6.45 8.25 5.86L11.29 2.24Q12 1.4 12.71 2.24Z" transform="rotate(180 12 12)" ${symbolTone("depth")}></path>
      <path d="M12.71 2.24 15.75 5.86Q16.25 6.45 15.72 7.01L14.87 7.9Q14.35 8.45 13.69 8.09L12.66 7.51Q12 7.15 11.34 7.51L10.31 8.09Q9.65 8.45 9.13 7.9L8.28 7.01Q7.75 6.45 8.25 5.86L11.29 2.24Q12 1.4 12.71 2.24Z" transform="rotate(270 12 12)" ${symbolTone("current")}></path>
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
