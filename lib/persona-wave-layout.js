const PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS = Object.freeze({
  topBaseline: 60,
  bottomBaseline: 340,
  minimumGap: 60,
  maximumAmplitude: 25,
  envelopeFactor: 1.08,
  envelopeClearance: 6,
  monthScale: 10,
  minimumWavelength: 500,
  wavelengthRange: 200,
  lifetimeScale: 36,
});

const finiteOr = (value, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const nonnegative = (value) => Math.max(0, finiteOr(value, 0));

function layoutPersonaEffortWaves(metrics, options = {}) {
  const source = Array.isArray(metrics) ? metrics : [];
  if (!source.length) return [];

  const topBaseline = finiteOr(options.topBaseline, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.topBaseline);
  const bottomBaseline = Math.max(
    topBaseline,
    finiteOr(options.bottomBaseline, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.bottomBaseline),
  );
  const fieldSpan = bottomBaseline - topBaseline;
  const requestedGap = nonnegative(options.minimumGap ?? PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.minimumGap);
  const minimumGap = source.length > 1
    ? Math.min(requestedGap, fieldSpan / (source.length - 1))
    : 0;
  const layoutSlack = Math.max(0, fieldSpan - (minimumGap * (source.length - 1)));
  const maximumAmplitude = nonnegative(options.maximumAmplitude ?? PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.maximumAmplitude);
  const envelopeFactor = Math.max(1, finiteOr(options.envelopeFactor, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.envelopeFactor));
  const envelopeClearance = nonnegative(options.envelopeClearance ?? PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.envelopeClearance);
  const monthScale = Math.max(0.001, finiteOr(options.monthScale, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.monthScale));
  const lifetimeScale = Math.max(0.001, finiteOr(options.lifetimeScale, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.lifetimeScale));
  const minimumWavelength = nonnegative(options.minimumWavelength ?? PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.minimumWavelength);
  const wavelengthRange = nonnegative(options.wavelengthRange ?? PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.wavelengthRange);

  const positioned = source
    .map((metric, sourceIndex) => ({
      ...metric,
      sourceIndex,
      monthPoints: nonnegative(metric?.monthPoints),
      allTimePoints: nonnegative(metric?.allTimePoints),
    }))
    .sort((left, right) => (
      right.monthPoints - left.monthPoints
      || left.sourceIndex - right.sourceIndex
    ))
    .map((metric, rankIndex) => {
      const monthStrength = 1 - Math.exp(-metric.monthPoints / monthScale);
      const lifetimeStrength = 1 - Math.exp(-metric.allTimePoints / lifetimeScale);
      return {
        ...metric,
        rankIndex,
        monthStrength,
        lifetimeStrength,
        rawBaseline: topBaseline + (fieldSpan * (1 - monthStrength)),
        baseline: topBaseline + (rankIndex * minimumGap) + (layoutSlack * (1 - monthStrength)),
        wavelength: minimumWavelength + (wavelengthRange * lifetimeStrength),
        minimumGap,
        layoutSlack,
      };
    });

  const smallestGap = positioned.length > 1
    ? positioned.slice(1).reduce((smallest, metric, index) => (
      Math.min(smallest, metric.baseline - positioned[index].baseline)
    ), Number.POSITIVE_INFINITY)
    : Number.POSITIVE_INFINITY;
  const amplitude = positioned.length > 1
    ? Math.max(0, Math.min(maximumAmplitude, (smallestGap - envelopeClearance) / (2 * envelopeFactor)))
    : maximumAmplitude;

  return positioned.map((metric, index) => ({
    ...metric,
    amplitude,
    gapBelow: positioned[index + 1]
      ? positioned[index + 1].baseline - metric.baseline
      : null,
  }));
}

const personaWaveLayout = {
  PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS,
  layoutPersonaEffortWaves,
};

globalThis.TsunamiWaveLayout = personaWaveLayout;
if (typeof module !== "undefined") module.exports = personaWaveLayout;
