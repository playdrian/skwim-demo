const dateOffset = (date, days) => {
  const value = new Date(`${date}T12:00:00`);
  value.setDate(value.getDate() + days);
  return value.toISOString().slice(0, 10);
};

const DEMO_WAVE_PROJECTS = {
  researcher: "demo-project-cube",
  musician: "demo-project-song",
  friend: "demo-project-admin",
  runner: "demo-project-health",
};

const DEMO_WAVE_PERSONAS = {
  researcher: "demo-persona-expert",
  musician: "demo-persona-artist",
  friend: "demo-persona-manager",
  runner: "demo-persona-health",
};

function buildRichDemoWaveHistory(referenceDate) {
  const logs = {};
  const addMove = (offset, key, points, description) => {
    const date = dateOffset(referenceDate, offset);
    const log = logs[date] || { date, commitments: [] };
    log.commitments.push({
      id: `demo-history-${key}-${date}-${log.commitments.length + 1}`,
      daily_log_id: date,
      project_id: DEMO_WAVE_PROJECTS[key],
      persona_id: DEMO_WAVE_PERSONAS[key],
      description,
      points,
      completed: true,
      created_at: `${date}T10:00:00.000Z`,
    });
    logs[date] = log;
  };

  // Established work: enough elapsed history to give each wave a distinct height.
  [5, 3, 5, 3, 5, 3, 5, 3, 5].forEach((points, week) => {
    const start = -84 + (week * 7);
    addMove(start + 1, "researcher", points, "Advance the shade guide");
    addMove(start + 3, "friend", week % 2 ? 3 : 2, "Make the next plan easy");
    addMove(start + 5, "musician", 3, "Rehearse the porch set");
    addMove(start, "runner", 2, "Steady hill run");
    addMove(start + 4, "runner", 1, "Take the easy recovery walk");
  });

  // Recent work intentionally has a different shape from the accumulated totals,
  // so the current-month effort field tells a useful story of its own.
  [
    [-12, "researcher", 3, "Outline the shade-guide field test"],
    [-9, "researcher", 5, "Run the hottest-route comparison"],
    [-6, "researcher", 2, "Distill the field notes"],
    [-3, "researcher", 3, "Draft the shade-guide findings"],
    [-11, "friend", 2, "Sketch the cabin meal plan"],
    [-7, "friend", 3, "Book the cabin"],
    [-4, "friend", 2, "Send the weekend update"],
    [-10, "musician", 3, "Rehearse Northbound at tempo"],
    [-5, "musician", 2, "Record a porch-set run-through"],
    [-2, "musician", 2, "Refine the opening handoff"],
    [-12, "runner", 2, "Easy hill run"],
    [-8, "runner", 3, "Long ridge loop"],
    [-3, "runner", 1, "Take a recovery walk"],
  ].forEach(([offset, key, points, description]) => addMove(offset, key, points, description));

  return logs;
}

function derivePersonaEffortWaveMetrics({ personas, projects, dailyLogs, selectedDate, currentDate }) {
  const effectiveDate = selectedDate <= currentDate ? selectedDate : currentDate;
  const selectedMonth = selectedDate.slice(0, 7);
  const monthStart = `${selectedMonth}-01`;
  const elapsedDays = effectiveDate.slice(0, 7) === selectedMonth
    ? Math.max(1, Number(effectiveDate.slice(8, 10)) || 1)
    : 0;
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const metrics = new Map(personas.map((persona) => [persona.id, {
    id: persona.id,
    name: persona.name,
    colorName: persona.color,
    monthPoints: 0,
    monthPace: 0,
    allTimePoints: 0,
  }]));

  Object.entries(dailyLogs || {}).forEach(([dateKey, log]) => {
    const logDate = log.date || dateKey;
    (log.commitments || []).filter((move) => move.completed).forEach((move) => {
      const personaId = move.persona_id || projectById.get(move.project_id)?.persona_id;
      const metric = metrics.get(personaId);
      if (!metric) return;
      const rawPoints = Number(move.points || 0);
      const points = Number.isFinite(rawPoints) ? Math.max(0, rawPoints) : 0;
      if (logDate <= effectiveDate) metric.allTimePoints += points;
      if (elapsedDays && logDate >= monthStart && logDate <= effectiveDate) metric.monthPoints += points;
    });
  });

  metrics.forEach((metric) => {
    metric.monthPace = elapsedDays ? metric.monthPoints / elapsedDays : 0;
  });
  return personas.map((persona) => metrics.get(persona.id));
}

const personaWaveMetrics = {
  buildRichDemoWaveHistory,
  derivePersonaEffortWaveMetrics,
};

globalThis.TsunamiWaveMetrics = personaWaveMetrics;
if (typeof module !== "undefined") module.exports = personaWaveMetrics;
