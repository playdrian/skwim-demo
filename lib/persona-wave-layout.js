const PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS = Object.freeze({
  topBaseline: 60,
  bottomBaseline: 340,
  minimumGap: 60,
  maximumAmplitude: 25,
  envelopeFactor: 1.08,
  envelopeClearance: 6,
  lifetimeScale: 36,
  wavelength: 560,
});

// A small just-intonation-inspired cadence family keeps relative monthly
// activity legible without making a busy Persona feel frantic. More than six
// distinct totals intentionally share neighboring tempos rather than adding
// ever-faster bands.
const PERSONA_EFFORT_WAVE_TEMPO_RATIOS = Object.freeze([
  3 / 4,
  7 / 8,
  1,
  9 / 8,
  5 / 4,
  3 / 2,
]);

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
  const lifetimeScale = Math.max(0.001, finiteOr(options.lifetimeScale, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.lifetimeScale));
  const wavelength = Math.max(1, finiteOr(options.wavelength, PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.wavelength));

  const sanitized = source.map((metric, sourceIndex) => ({
    ...metric,
    sourceIndex,
    monthPoints: nonnegative(metric?.monthPoints),
    allTimePoints: nonnegative(metric?.allTimePoints),
  }));
  const distinctMonthTotals = [...new Set(sanitized.map((metric) => metric.monthPoints))]
    .sort((left, right) => left - right);
  const tempoForMonthPoints = (monthPoints) => {
    if (distinctMonthTotals.length === 1) {
      return {
        monthStrength: monthPoints > 0 ? 0.5 : 0,
        tempoBandIndex: monthPoints > 0 ? 2 : 0,
        tempoFactor: monthPoints > 0 ? 1 : PERSONA_EFFORT_WAVE_TEMPO_RATIOS[0],
      };
    }
    const monthRank = distinctMonthTotals.indexOf(monthPoints);
    const monthStrength = monthRank / (distinctMonthTotals.length - 1);
    const tempoBandIndex = Math.round(monthStrength * (PERSONA_EFFORT_WAVE_TEMPO_RATIOS.length - 1));
    return {
      monthStrength,
      tempoBandIndex,
      tempoFactor: PERSONA_EFFORT_WAVE_TEMPO_RATIOS[tempoBandIndex],
    };
  };

  const positioned = sanitized
    .sort((left, right) => (
      right.allTimePoints - left.allTimePoints
      || left.sourceIndex - right.sourceIndex
    ))
    .map((metric, rankIndex) => {
      const lifetimeStrength = 1 - Math.exp(-metric.allTimePoints / lifetimeScale);
      const tempo = tempoForMonthPoints(metric.monthPoints);
      return {
        ...metric,
        rankIndex,
        ...tempo,
        lifetimeStrength,
        rawBaseline: topBaseline + (fieldSpan * (1 - lifetimeStrength)),
        baseline: topBaseline + (rankIndex * minimumGap) + (layoutSlack * (1 - lifetimeStrength)),
        wavelength,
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
  PERSONA_EFFORT_WAVE_TEMPO_RATIOS,
  layoutPersonaEffortWaves,
};

globalThis.TsunamiWaveLayout = personaWaveLayout;
if (typeof module !== "undefined") module.exports = personaWaveLayout;
