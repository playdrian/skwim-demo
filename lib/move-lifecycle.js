(function attachMoveLifecycle(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.SkwimMoveLifecycle = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function createMoveLifecycle() {
  const asObject = (value) => (
    value && typeof value === "object" && !Array.isArray(value) ? value : {}
  );

  const defaultIdFactory = () => {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
    return `${Date.now()}-${Math.random()}`;
  };

  const defaultNow = () => new Date().toISOString();

  function timestamp(now) {
    const value = typeof now === "function" ? now() : now;
    if (value instanceof Date) return value.toISOString();
    return value == null || value === "" ? defaultNow() : String(value);
  }

  function identifier(idFactory) {
    const value = (typeof idFactory === "function" ? idFactory : defaultIdFactory)();
    return value == null || value === "" ? defaultIdFactory() : String(value);
  }

  function normalizePoints(value) {
    const points = Number(value);
    return Number.isFinite(points) && points > 0 ? points : 1;
  }

  function normalizeDescription(value) {
    return String(value ?? "").trim();
  }

  function signatureDescription(value) {
    return normalizeDescription(value).replace(/\s+/g, " ").toLowerCase();
  }

  function normalizeStashKind(entry) {
    const source = asObject(entry);
    if (source.kind === "template") return "template";
    if (source.kind == null && (source.type === "template" || source.reusable === true)) return "template";
    return "todo";
  }

  function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function timestampDateKey(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const date = new Date(raw);
    return Number.isFinite(date.getTime()) ? localDateKey(date) : "";
  }

  function moveStashEntryUsedOnDate(entry, date) {
    const source = asObject(entry);
    if (normalizeStashKind(source) !== "template") return false;
    const dateKey = date instanceof Date ? localDateKey(date) : String(date || "");
    return Boolean(dateKey) && timestampDateKey(source.last_used_at) === dateKey;
  }

  function moveStashSignature(entry) {
    const source = asObject(entry);
    return [
      normalizeStashKind(source),
      String(source.project_id || ""),
      signatureDescription(source.description || source.title),
      normalizePoints(source.points ?? source.fibonacci_points),
    ].join("\u0000");
  }

  function resolveFactories(idFactoryOrOptions, nowValue) {
    if (typeof idFactoryOrOptions === "function" || idFactoryOrOptions == null) {
      return {
        idFactory: typeof idFactoryOrOptions === "function" ? idFactoryOrOptions : defaultIdFactory,
        now: nowValue ?? defaultNow,
      };
    }
    const options = asObject(idFactoryOrOptions);
    return {
      idFactory: typeof options.idFactory === "function" ? options.idFactory : defaultIdFactory,
      now: options.now ?? nowValue ?? defaultNow,
    };
  }

  function normalizeStashFields(entry, fallbackTimestamp) {
    const source = asObject(entry);
    const createdAt = String(source.created_at || fallbackTimestamp);
    return {
      kind: normalizeStashKind(source),
      project_id: String(source.project_id || ""),
      persona_id: String(source.persona_id || source.domain_id || ""),
      description: normalizeDescription(source.description || source.title),
      points: normalizePoints(source.points ?? source.fibonacci_points),
      origin_move_id: String(source.origin_move_id || source.source_move_id || ""),
      origin_date: String(source.origin_date || source.source_date || ""),
      origin_stash_id: String(source.origin_stash_id || source.source_stash_id || ""),
      created_at: createdAt,
      updated_at: String(source.updated_at || createdAt),
      last_used_at: String(source.last_used_at || ""),
    };
  }

  function normalizeMoveStash(entries, idFactoryOrOptions, nowValue) {
    if (!Array.isArray(entries)) return [];
    const factories = resolveFactories(idFactoryOrOptions, nowValue);
    const fallbackTimestamp = timestamp(factories.now);
    return entries.map((entry) => ({
      id: String(asObject(entry).id || identifier(factories.idFactory)),
      ...normalizeStashFields(entry, fallbackTimestamp),
    }));
  }

  function unfinishedMoveCandidates(sourceState, date) {
    const state = asObject(sourceState);
    const selectedDate = String(date || "");
    const reviewStartedOn = String(state.moveReviewStartedOn || "");
    const dailyLogs = asObject(state.dailyLogs);
    if (!selectedDate) return [];

    return Object.entries(dailyLogs)
      .flatMap(([dateKey, rawLog]) => {
        const log = asObject(rawLog);
        const sourceDate = String(log.date || dateKey || "");
        if (!sourceDate || sourceDate >= selectedDate) return [];
        if (reviewStartedOn && sourceDate < reviewStartedOn) return [];
        const commitments = Array.isArray(log.commitments) ? log.commitments : [];
        return commitments.flatMap((rawMove, sourceIndex) => {
          const move = asObject(rawMove);
          if (Boolean(move.completed) || String(move.rollover_status || "").trim()) return [];
          return [{
            key: `${sourceDate}:${String(move.id || "")}`,
            source_date: sourceDate,
            source_move_id: String(move.id || ""),
            sourceIndex,
            move: { ...move },
          }];
        });
      })
      .sort((left, right) => (
        right.source_date.localeCompare(left.source_date)
        || left.sourceIndex - right.sourceIndex
        || left.key.localeCompare(right.key)
      ))
      .map(({ sourceIndex, ...candidate }) => candidate);
  }

  function copyMoveForDate(move, date, origin = {}, idFactory = defaultIdFactory, nowValue = defaultNow) {
    const source = asObject(move);
    const sourceOrigin = asObject(origin);
    const createdAt = timestamp(nowValue ?? defaultNow);
    const originMoveId = sourceOrigin.move_id
      ?? sourceOrigin.moveId
      ?? sourceOrigin.source_move_id
      ?? sourceOrigin.origin_move_id
      ?? source.id
      ?? source.origin_move_id
      ?? "";
    const originDate = sourceOrigin.date
      ?? sourceOrigin.sourceDate
      ?? sourceOrigin.source_date
      ?? sourceOrigin.origin_date
      ?? source.daily_log_id
      ?? source.origin_date
      ?? "";
    const originStashId = sourceOrigin.stash_id
      ?? sourceOrigin.stashId
      ?? sourceOrigin.source_stash_id
      ?? sourceOrigin.origin_stash_id
      ?? source.origin_stash_id
      ?? "";

    return {
      id: identifier(idFactory),
      daily_log_id: String(date || ""),
      project_id: String(source.project_id || ""),
      persona_id: String(source.persona_id || source.domain_id || ""),
      description: normalizeDescription(source.description || source.title),
      points: normalizePoints(source.points ?? source.fibonacci_points),
      completed: false,
      created_at: createdAt,
      origin_move_id: String(originMoveId),
      origin_date: String(originDate),
      origin_stash_id: String(originStashId),
      rollover_status: "",
      rollover_resolved_on: "",
      rollover_target_id: "",
      completed_at: "",
    };
  }

  function upsertMoveStashEntry(sourceState, move, options = {}) {
    const state = asObject(sourceState);
    const source = asObject(move);
    const settings = asObject(options);
    const factories = resolveFactories(settings, settings.now);
    const updatedAt = timestamp(factories.now);
    const normalizedEntries = normalizeMoveStash(state.moveStash, factories.idFactory, updatedAt);
    const candidateFields = normalizeStashFields({
      ...source,
      kind: settings.kind ?? source.kind,
      project_id: settings.project_id ?? source.project_id,
      persona_id: settings.persona_id ?? source.persona_id ?? source.domain_id,
      description: settings.description ?? source.description ?? source.title,
      points: settings.points ?? source.points ?? source.fibonacci_points,
      origin_move_id: settings.origin_move_id ?? source.id ?? source.origin_move_id,
      origin_date: settings.sourceDate ?? settings.origin_date ?? source.daily_log_id ?? source.origin_date,
      origin_stash_id: settings.origin_stash_id ?? source.origin_stash_id,
      created_at: updatedAt,
      updated_at: updatedAt,
      last_used_at: settings.last_used_at ?? source.last_used_at,
    }, updatedAt);
    const candidateSignature = moveStashSignature(candidateFields);
    const firstMatchIndex = normalizedEntries.findIndex((entry) => moveStashSignature(entry) === candidateSignature);
    let entry;
    let inserted = firstMatchIndex < 0;
    let moveStash;

    if (inserted) {
      entry = {
        id: identifier(factories.idFactory),
        ...candidateFields,
      };
      moveStash = [...normalizedEntries, entry];
    } else {
      const existing = normalizedEntries[firstMatchIndex];
      entry = {
        ...existing,
        kind: candidateFields.kind,
        project_id: candidateFields.project_id,
        persona_id: candidateFields.persona_id,
        description: candidateFields.description,
        points: candidateFields.points,
        origin_move_id: existing.origin_move_id || candidateFields.origin_move_id,
        origin_date: existing.origin_date || candidateFields.origin_date,
        origin_stash_id: existing.origin_stash_id || candidateFields.origin_stash_id,
        updated_at: updatedAt,
        last_used_at: settings.last_used_at != null
          ? String(settings.last_used_at)
          : existing.last_used_at,
      };
      let matched = false;
      moveStash = normalizedEntries.flatMap((candidate) => {
        if (moveStashSignature(candidate) !== candidateSignature) return [candidate];
        if (matched) return [];
        matched = true;
        return [entry];
      });
    }

    state.moveStash = moveStash;
    return entry;
  }

  function consumeMoveStashEntry(sourceState, stashId) {
    const state = asObject(sourceState);
    if (!Array.isArray(state.moveStash)) return null;
    const entryIndex = state.moveStash.findIndex((entry) => String(asObject(entry).id || "") === String(stashId || ""));
    if (entryIndex < 0) return null;
    const [entry] = state.moveStash.splice(entryIndex, 1);
    return entry || null;
  }

  function markMoveStashEntryUsed(sourceState, stashId, usedAt = defaultNow) {
    const state = asObject(sourceState);
    const entry = Array.isArray(state.moveStash)
      ? state.moveStash.find((item) => String(asObject(item).id || "") === String(stashId || ""))
      : null;
    if (!entry) return null;
    if (normalizeStashKind(entry) === "template") {
      entry.last_used_at = timestamp(usedAt);
      return entry;
    }
    return consumeMoveStashEntry(state, stashId);
  }

  return {
    consumeMoveStashEntry,
    markMoveStashEntryUsed,
    moveStashEntryUsedOnDate,
    normalizeMoveStash,
    unfinishedMoveCandidates,
    copyMoveForDate,
    upsertMoveStashEntry,
  };
});
