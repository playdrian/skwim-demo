(() => {
const TWO_PI = Math.PI * 2;

const LIVING_WAVE_PROFILES = Object.freeze({
  moves: Object.freeze([
    Object.freeze({ mode: 3, weight: 0.7, phaseOffset: 0, phaseStep: 0 }),
    Object.freeze({ mode: 2, weight: 0.1, phaseOffset: 1.08, phaseStep: 0 }),
    Object.freeze({ mode: 4, weight: 0.08, phaseOffset: -0.72, phaseStep: 0 }),
    Object.freeze({ mode: 1, weight: 0.06, phaseOffset: 2.1, phaseStep: 0 }),
    Object.freeze({ mode: 5, weight: 0.04, phaseOffset: 2.82, phaseStep: 0 }),
    Object.freeze({ mode: 7, weight: 0.02, phaseOffset: 4.34, phaseStep: 0 }),
  ]),
  personas: Object.freeze([
    Object.freeze({ mode: 3, weight: 0.74, phaseOffset: 0, phaseStep: 0 }),
    Object.freeze({ mode: 2, weight: 0.09, phaseOffset: 1.08, phaseStep: 0.31 }),
    Object.freeze({ mode: 4, weight: 0.07, phaseOffset: -0.72, phaseStep: 0.21 }),
    Object.freeze({ mode: 1, weight: 0.06, phaseOffset: 2.1, phaseStep: 0.73 }),
    Object.freeze({ mode: 5, weight: 0.03, phaseOffset: 2.82, phaseStep: 0.47 }),
    Object.freeze({ mode: 7, weight: 0.01, phaseOffset: 4.34, phaseStep: 0.29 }),
  ]),
});

const LIVING_WAVE_CHOPPINESS = Object.freeze({
  moves: 0.08,
  personas: 0.05,
});

const finiteOr = (value, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const positiveOr = (value, fallback) => {
  const number = finiteOr(value, fallback);
  return number > 0 ? number : fallback;
};

const cycleFraction = (cycles) => {
  const remainder = cycles % 1;
  return remainder < 0 ? remainder + 1 : remainder;
};

function livingWaveModes(profileName, rhythmIndex = 0) {
  const profile = LIVING_WAVE_PROFILES[profileName] || LIVING_WAVE_PROFILES.personas;
  const rhythm = finiteOr(rhythmIndex, 0);
  return profile.map((entry) => ({
    mode: entry.mode,
    weight: entry.weight,
    phaseOffset: entry.phaseOffset + (entry.phaseStep * rhythm),
  }));
}

function normalizedModes(options = {}) {
  const fallback = livingWaveModes(options.profile || "personas", options.rhythmIndex);
  const source = Array.isArray(options.modes) && options.modes.length ? options.modes : fallback;
  const modes = source
    .map((entry) => ({
      mode: positiveOr(entry?.mode, 0),
      weight: Math.max(0, finiteOr(entry?.weight, 0)),
      phaseOffset: finiteOr(entry?.phaseOffset, 0),
    }))
    .filter((entry) => entry.mode > 0 && entry.weight > 0);
  const totalWeight = modes.reduce((sum, entry) => sum + entry.weight, 0);
  if (!totalWeight) return livingWaveModes("personas");
  return modes.map((entry) => ({ ...entry, weight: entry.weight / totalWeight }));
}

function sampleModeState(x, timeSeconds, options, modes) {
  const wavelength = positiveOr(options.wavelength, 232);
  const tileCycles = positiveOr(options.tileCycles, 3);
  const primaryPeriod = positiveOr(options.primaryPeriod, 6.8);
  const basePhase = finiteOr(options.phase, 0);
  const tileLength = wavelength * tileCycles;
  const time = finiteOr(timeSeconds, 0);
  return modes.reduce((state, entry) => {
    const temporalCycles = cycleFraction((time / primaryPeriod) * Math.sqrt(entry.mode / tileCycles));
    const theta = (
      (TWO_PI * entry.mode * finiteOr(x, 0)) / tileLength
      + (TWO_PI * temporalCycles)
      + ((entry.mode / tileCycles) * basePhase)
      + entry.phaseOffset
    );
    return {
      height: state.height + (entry.weight * Math.sin(theta)),
      horizontal: state.horizontal + (
        entry.weight
        * Math.sqrt(tileCycles / entry.mode)
        * Math.cos(theta)
      ),
    };
  }, { height: 0, horizontal: 0 });
}

function sampleWithModes(x, timeSeconds, options, modes) {
  return sampleModeState(x, timeSeconds, options, modes).height;
}

function sampleDispersiveWave(x, timeSeconds, options = {}) {
  return sampleWithModes(x, timeSeconds, options, normalizedModes(options));
}

function dispersiveWavePoints(options = {}) {
  const startX = finiteOr(options.startX, -140);
  const endX = Math.max(startX, finiteOr(options.endX, 340));
  const pointSpacing = positiveOr(options.pointSpacing, 20);
  const segmentCount = Math.max(1, Math.ceil((endX - startX) / pointSpacing));
  const segmentWidth = (endX - startX) / segmentCount;
  const baseY = finiteOr(options.baseY, 0);
  const amplitude = Math.max(0, finiteOr(options.amplitude, 0));
  const timeSeconds = finiteOr(options.timeSeconds, 0);
  const modes = normalizedModes(options);
  const profileName = options.profile || "personas";
  const choppiness = Math.max(0, finiteOr(
    options.choppiness,
    LIVING_WAVE_CHOPPINESS[profileName] ?? LIVING_WAVE_CHOPPINESS.personas,
  ));
  return Array.from({ length: segmentCount + 1 }, (_, pointIndex) => {
    const parameterX = startX + (segmentWidth * pointIndex);
    const state = sampleModeState(parameterX, timeSeconds, options, modes);
    const progress = pointIndex / segmentCount;
    // Taper the horizontal orbital motion outside the visible aperture so the
    // fill retains exact requested bounds while the visible crest keeps its
    // Gerstner-like sharper face and broader release.
    const edgeTaper = Math.sin(Math.PI * progress) ** 2;
    const x = parameterX + (amplitude * choppiness * state.horizontal * edgeTaper);
    return { x, y: baseY - (amplitude * state.height) };
  });
}

function smoothWavePath(points = []) {
  if (!points.length) return "";
  const format = (value) => Number(value.toFixed(2));
  const commands = [`M ${format(points[0].x)} ${format(points[0].y)}`];
  for (let pointIndex = 0; pointIndex < points.length - 1; pointIndex += 1) {
    const previous = points[Math.max(0, pointIndex - 1)];
    const current = points[pointIndex];
    const next = points[pointIndex + 1];
    const following = points[Math.min(points.length - 1, pointIndex + 2)];
    const controlOne = {
      x: current.x + ((next.x - previous.x) / 6),
      y: current.y + ((next.y - previous.y) / 6),
    };
    const controlTwo = {
      x: next.x - ((following.x - current.x) / 6),
      y: next.y - ((following.y - current.y) / 6),
    };
    commands.push(`C ${format(controlOne.x)} ${format(controlOne.y)} ${format(controlTwo.x)} ${format(controlTwo.y)} ${format(next.x)} ${format(next.y)}`);
  }
  return commands.join(" ");
}

function dispersiveWavePath(options = {}) {
  const points = dispersiveWavePoints(options);
  const crest = smoothWavePath(points);
  const startX = points[0]?.x ?? finiteOr(options.startX, -140);
  const endX = points.at(-1)?.x ?? finiteOr(options.endX, 340);
  const bottomY = finiteOr(options.bottomY, 270);
  return {
    crest,
    fill: `${crest} L ${Number(endX.toFixed(2))} ${bottomY} L ${Number(startX.toFixed(2))} ${bottomY} Z`,
    points,
  };
}

const personaWavePhysics = {
  LIVING_WAVE_CHOPPINESS,
  LIVING_WAVE_PROFILES,
  dispersiveWavePath,
  dispersiveWavePoints,
  livingWaveModes,
  sampleDispersiveWave,
  smoothWavePath,
};

globalThis.TsunamiWavePhysics = personaWavePhysics;
if (typeof module !== "undefined") module.exports = personaWavePhysics;
})();
