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
    if (source.kind === "routine" || source.kind === "template") return "routine";
    if (source.kind == null && (["routine", "template"].includes(source.type) || source.reusable === true)) return "routine";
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
    if (normalizeStashKind(source) !== "routine") return false;
    const dateKey = date instanceof Date ? localDateKey(date) : String(date || "");
    return Boolean(dateKey) && timestampDateKey(source.last_used_at) === dateKey;
  }

  function moveStashSignature(entry) {
    const source = asObject(entry);
    if (normalizeStashKind(source) === "routine") {
      const moves = Array.isArray(source.moves) ? source.moves : [];
      return [
        "routine",
        signatureDescription(source.name),
        ...moves.map((move) => {
          const item = asObject(move);
          return [
            String(item.project_id || ""),
            signatureDescription(item.description || item.title),
            normalizePoints(item.points ?? item.fibonacci_points),
          ].join("\u0001");
        }),
      ].join("\u0000");
    }
    return [
      "todo",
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

  function normalizeTodoFields(entry, fallbackTimestamp) {
    const source = asObject(entry);
    const createdAt = String(source.created_at || fallbackTimestamp);
    return {
      kind: "todo",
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

  function hasLegacyRoutineMove(entry) {
    const source = asObject(entry);
    return [
      "project_id",
      "persona_id",
      "domain_id",
      "description",
      "title",
      "points",
      "fibonacci_points",
      "origin_move_id",
      "source_move_id",
      "origin_date",
      "source_date",
    ].some((field) => source[field] != null);
  }

  function normalizeRoutineMove(entry, fallbackId) {
    const source = asObject(entry);
    return {
      id: String(source.id || fallbackId),
      project_id: String(source.project_id || ""),
      persona_id: String(source.persona_id || source.domain_id || ""),
      description: normalizeDescription(source.description || source.title),
      points: normalizePoints(source.points ?? source.fibonacci_points),
      origin_move_id: String(source.origin_move_id || source.source_move_id || ""),
      origin_date: String(source.origin_date || source.source_date || ""),
      origin_stash_id: String(source.origin_stash_id || source.source_stash_id || ""),
    };
  }

  function normalizeRoutineFields(entry, fallbackTimestamp, routineId) {
    const source = asObject(entry);
    const createdAt = String(source.created_at || fallbackTimestamp);
    const hasSavedMoves = Array.isArray(source.moves);
    const rawMoves = hasSavedMoves
      ? source.moves
      : hasLegacyRoutineMove(source) ? [source] : [];
    const moves = rawMoves.map((move, index) => (
      normalizeRoutineMove(
        hasSavedMoves ? move : { ...asObject(move), id: "" },
        `${routineId}-move-${index + 1}`,
      )
    ));
    const name = [source.name, source.routine_name, source.description, source.title, moves[0]?.description]
      .map(normalizeDescription)
      .find(Boolean) || "";
    return {
      kind: "routine",
      name,
      active: source.active !== false,
      moves,
      created_at: createdAt,
      updated_at: String(source.updated_at || createdAt),
      last_used_at: String(source.last_used_at || ""),
    };
  }

  function normalizeMoveStashEntry(entry, idFactory, fallbackTimestamp, entryId = "") {
    const source = asObject(entry);
    const normalizedId = String(entryId || source.id || identifier(idFactory));
    const fields = normalizeStashKind(source) === "routine"
      ? normalizeRoutineFields(source, fallbackTimestamp, normalizedId)
      : normalizeTodoFields(source, fallbackTimestamp);
    return { id: normalizedId, ...fields };
  }

  function normalizeMoveStash(entries, idFactoryOrOptions, nowValue) {
    if (!Array.isArray(entries)) return [];
    const factories = resolveFactories(idFactoryOrOptions, nowValue);
    const fallbackTimestamp = timestamp(factories.now);
    return entries.map((entry) => normalizeMoveStashEntry(entry, factories.idFactory, fallbackTimestamp));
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

  function copyRoutineMovesForDate(routine, date, options = {}) {
    const settings = asObject(options);
    const factories = resolveFactories(settings, settings.now);
    const createdAt = timestamp(factories.now);
    const normalized = normalizeMoveStashEntry(routine, factories.idFactory, createdAt);
    if (normalized.kind !== "routine") return [];
    return normalized.moves.map((move) => ({
      ...copyMoveForDate(
        move,
        date,
        { moveId: "", date: "", stashId: normalized.id },
        factories.idFactory,
        createdAt,
      ),
      origin_routine_id: normalized.id,
      origin_routine_move_id: move.id,
    }));
  }

  function upsertMoveStashEntry(sourceState, move, options = {}) {
    const state = asObject(sourceState);
    const source = asObject(move);
    const settings = asObject(options);
    const factories = resolveFactories(settings, settings.now);
    const updatedAt = timestamp(factories.now);
    const normalizedEntries = normalizeMoveStash(state.moveStash, factories.idFactory, updatedAt);
    const candidateSource = {
      ...source,
      kind: settings.kind ?? source.kind,
      name: settings.name ?? source.name,
      active: settings.active ?? source.active,
      moves: settings.moves ?? source.moves,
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
    };
    const candidate = normalizeMoveStashEntry(candidateSource, factories.idFactory, updatedAt, "stash-candidate");
    const candidateSignature = moveStashSignature(candidate);
    const firstMatchIndex = normalizedEntries.findIndex((entry) => moveStashSignature(entry) === candidateSignature);
    let entry;
    let inserted = firstMatchIndex < 0;
    let moveStash;

    if (inserted) {
      entry = normalizeMoveStashEntry(
        candidateSource,
        factories.idFactory,
        updatedAt,
        identifier(factories.idFactory),
      );
      moveStash = [...normalizedEntries, entry];
    } else {
      const existing = normalizedEntries[firstMatchIndex];
      if (candidate.kind === "routine") {
        entry = {
          ...existing,
          kind: "routine",
          name: candidate.name,
          active: candidate.active,
          moves: candidate.moves.map((move, index) => {
            const existingMove = existing.moves?.[index];
            return {
              ...move,
              id: existingMove?.id || move.id,
              origin_move_id: existingMove?.origin_move_id || move.origin_move_id,
              origin_date: existingMove?.origin_date || move.origin_date,
              origin_stash_id: existingMove?.origin_stash_id || move.origin_stash_id,
            };
          }),
          updated_at: updatedAt,
          last_used_at: settings.last_used_at != null
            ? String(settings.last_used_at)
            : existing.last_used_at,
        };
      } else {
        entry = {
          ...existing,
          kind: "todo",
          project_id: candidate.project_id,
          persona_id: candidate.persona_id,
          description: candidate.description,
          points: candidate.points,
          origin_move_id: existing.origin_move_id || candidate.origin_move_id,
          origin_date: existing.origin_date || candidate.origin_date,
          origin_stash_id: existing.origin_stash_id || candidate.origin_stash_id,
          updated_at: updatedAt,
          last_used_at: settings.last_used_at != null
            ? String(settings.last_used_at)
            : existing.last_used_at,
        };
      }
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
    if (normalizeStashKind(entry) === "routine") {
      entry.last_used_at = timestamp(usedAt);
      return entry;
    }
    return consumeMoveStashEntry(state, stashId);
  }

  return {
    consumeMoveStashEntry,
    copyRoutineMovesForDate,
    markMoveStashEntryUsed,
    moveStashEntryUsedOnDate,
    normalizeMoveStash,
    unfinishedMoveCandidates,
    copyMoveForDate,
    upsertMoveStashEntry,
  };
});
