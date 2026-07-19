(function initializeSkwimPersonaConstellations(global, factory) {
  const api = factory();
  global.SkwimPersonaConstellations = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis, function createSkwimPersonaConstellations() {
  "use strict";

  const freezeConstellation = (constellation) => Object.freeze({
    ...constellation,
    stars: Object.freeze(constellation.stars.map((star) => Object.freeze([...star]))),
    lines: Object.freeze(constellation.lines.map((line) => Object.freeze([...line]))),
  });

  // These are restrained, normalized interpretations of familiar Western
  // constellation line figures. The geometry is ambient and carries no Persona,
  // effort, personality, birthday, or destiny meaning.
  const PERSONA_CONSTELLATIONS = Object.freeze([
    freezeConstellation({
      id: "ursa-minor",
      name: "Ursa Minor",
      anchor: 0,
      stars: [[93, 20, 2.15], [77, 27, 1.35], [61, 34, 1.25], [45, 39, 1.45], [31, 27, 1.55], [14, 35, 1.25], [24, 53, 1.4]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
    }),
    freezeConstellation({
      id: "ursa-major",
      name: "Ursa Major",
      anchor: 5,
      stars: [[92, 49, 1.45], [78, 41, 1.3], [65, 35, 1.35], [52, 39, 1.55], [36, 27, 1.35], [14, 34, 1.8], [23, 54, 1.55]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
    }),
    freezeConstellation({
      id: "orion",
      name: "Orion",
      anchor: 0,
      stars: [[28, 16, 1.9], [68, 18, 1.55], [39, 36, 1.35], [51, 38, 1.25], [63, 36, 1.45], [34, 66, 1.55], [72, 68, 2.05], [49, 6, 1.1], [51, 49, 1], [52, 59, 1.15]],
      lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [7, 0], [7, 1], [3, 8], [8, 9]],
    }),
    freezeConstellation({
      id: "cassiopeia",
      name: "Cassiopeia",
      anchor: 1,
      stars: [[10, 25, 1.35], [30, 49, 1.75], [51, 20, 1.4], [73, 45, 1.55], [94, 15, 1.35]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4]],
    }),
    freezeConstellation({
      id: "cygnus",
      name: "Cygnus",
      anchor: 0,
      stars: [[51, 6, 2], [50, 31, 1.35], [50, 54, 1.25], [49, 72, 1.45], [13, 34, 1.3], [31, 33, 1.15], [70, 32, 1.3], [92, 28, 1.45]],
      lines: [[0, 1], [1, 2], [2, 3], [4, 5], [5, 1], [1, 6], [6, 7]],
    }),
    freezeConstellation({
      id: "lyra",
      name: "Lyra",
      anchor: 0,
      stars: [[13, 9, 2.2], [41, 28, 1.2], [69, 24, 1.25], [77, 51, 1.3], [47, 58, 1.15]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]],
    }),
    freezeConstellation({
      id: "aquila",
      name: "Aquila",
      anchor: 3,
      stars: [[10, 31, 1.15], [28, 36, 1.3], [43, 31, 1.2], [55, 34, 2.1], [68, 38, 1.25], [88, 31, 1.35], [58, 53, 1.15], [63, 68, 1.3]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7]],
    }),
    freezeConstellation({
      id: "pegasus",
      name: "Pegasus",
      anchor: 0,
      stars: [[16, 14, 1.7], [72, 12, 1.45], [80, 61, 1.75], [22, 65, 1.55], [89, 29, 1.15], [97, 18, 1.25], [9, 43, 1.2], [5, 58, 1.25]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 4], [4, 5], [0, 6], [6, 7]],
    }),
    freezeConstellation({
      id: "leo",
      name: "Leo",
      anchor: 4,
      stars: [[12, 24, 1.2], [24, 11, 1.25], [39, 17, 1.35], [46, 34, 1.25], [36, 51, 1.9], [57, 55, 1.2], [78, 47, 1.35], [94, 59, 1.55]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [5, 6], [6, 7], [7, 5]],
    }),
    freezeConstellation({
      id: "scorpius",
      name: "Scorpius",
      anchor: 3,
      stars: [[9, 13, 1.2], [22, 24, 1.35], [35, 14, 1.2], [34, 34, 2], [45, 41, 1.2], [56, 47, 1.2], [65, 59, 1.3], [77, 66, 1.15], [89, 58, 1.45], [94, 44, 1.55]],
      lines: [[0, 1], [2, 1], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]],
    }),
    freezeConstellation({
      id: "draco",
      name: "Draco",
      anchor: 8,
      stars: [[8, 16, 1.2], [21, 28, 1.15], [34, 22, 1.2], [46, 34, 1.25], [41, 49, 1.15], [55, 61, 1.2], [70, 55, 1.25], [79, 40, 1.35], [92, 36, 1.7], [94, 50, 1.25], [82, 55, 1.2]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 7]],
    }),
    freezeConstellation({
      id: "delphinus",
      name: "Delphinus",
      anchor: 1,
      stars: [[32, 22, 1.3], [53, 16, 1.8], [68, 34, 1.25], [49, 49, 1.35], [38, 61, 1.2], [23, 69, 1.3]],
      lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5]],
    }),
  ]);

  function choosePersonaConstellation(previousId = "", randomValue = 0) {
    if (!previousId) return PERSONA_CONSTELLATIONS[0];
    const choices = PERSONA_CONSTELLATIONS.filter((constellation) => constellation.id !== previousId);
    const value = Number(randomValue);
    const bounded = Number.isFinite(value) ? Math.min(0.999999, Math.max(0, value)) : 0;
    return choices[Math.floor(bounded * choices.length)] || PERSONA_CONSTELLATIONS[0];
  }

  function constellationViewBox(constellation, padding = 7) {
    const stars = Array.isArray(constellation?.stars) ? constellation.stars : [];
    if (!stars.length) return Object.freeze({ x: 0, y: 0, width: 100, height: 72, value: "0 0 100 72" });
    const safePadding = Math.max(0, Number(padding) || 0);
    const xs = stars.map((star) => Number(star[0]) || 0);
    const ys = stars.map((star) => Number(star[1]) || 0);
    const x = Math.min(...xs) - safePadding;
    const y = Math.min(...ys) - safePadding;
    const width = Math.max(1, Math.max(...xs) - Math.min(...xs) + (safePadding * 2));
    const height = Math.max(1, Math.max(...ys) - Math.min(...ys) + (safePadding * 2));
    return Object.freeze({ x, y, width, height, value: `${x} ${y} ${width} ${height}` });
  }

  function seedFromText(value) {
    let hash = 2166136261;
    for (const character of String(value ?? "")) {
      hash ^= character.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let result = value;
      result = Math.imul(result ^ (result >>> 15), result | 1);
      result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
      return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
    };
  }

  function personaConstellationStarfield(constellationId, count = 52) {
    const total = Math.max(0, Math.min(96, Math.floor(Number(count) || 0)));
    const random = mulberry32(seedFromText(`skwim-sky:${constellationId}`));
    return Object.freeze(Array.from({ length: total }, (_, index) => Object.freeze({
      x: Number((random() * 1000).toFixed(2)),
      y: Number((random() * 280).toFixed(2)),
      radius: Number((0.42 + (random() * 1.08)).toFixed(2)),
      opacity: Number((0.14 + (random() * 0.38)).toFixed(2)),
      delay: Math.round((index * 11) + (random() * 260)),
    })));
  }

  return Object.freeze({
    PERSONA_CONSTELLATIONS,
    choosePersonaConstellation,
    constellationViewBox,
    personaConstellationStarfield,
  });
});
