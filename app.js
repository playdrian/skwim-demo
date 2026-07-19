// Copyright © 2026 Playdrian. All rights reserved. See LICENSE.
const APP_VERSION = "2.7.167";
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
const { buildRichDemoWaveHistory, derivePersonaEffortWaveMetrics } = globalThis.TsunamiWaveMetrics;
const { PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS, layoutPersonaEffortWaves } = globalThis.TsunamiWaveLayout;
const { dispersiveWavePath } = globalThis.TsunamiWavePhysics;
const {
  choosePersonaConstellation,
  constellationViewBox,
  personaConstellationStarfield,
} = globalThis.SkwimPersonaConstellations;
const { PERSONA_SYMBOL_COLORS, PERSONA_SYMBOL_COLOR_VALUES, renderPersonaMarker, renderPersonaSymbol } = globalThis.TsunamiPersonaSymbols;
const {
  copyMoveForDate,
  copyRoutineMovesForDate,
  markMoveStashEntryUsed,
  moveStashEntryUsedOnDate,
  normalizeMoveStash,
  unfinishedMoveCandidates,
  upsertMoveStashEntry,
} = globalThis.SkwimMoveLifecycle;
const {
  directionForLanguage,
  languageOptions,
  localeForLanguage,
  normalizeLanguage,
  normalizeReadingLevel,
  translateCopy,
} = globalThis.SkwimLocalization;
const DEMO_SITE = document.querySelector('meta[name="skwim-site-mode"]')?.content === "demo";
const FULL_STORAGE_KEY = "tsunami-v2.4.6";
const DEMO_SITE_STORAGE_KEY = "skwim-demo-site-v1";
const DEMO_DATA_VERSION = 7;
const STORAGE_KEY = DEMO_SITE ? DEMO_SITE_STORAGE_KEY : FULL_STORAGE_KEY;
const USER_DATA_KEY = "tsunami-user-data";
const LEGACY_STORAGE_KEY = "productivity-flow-v1";
const LEGACY_STORAGE_KEYS = [
  "slowmo-v2.4.5",
  "slowmo-v2.4.4",
  "slowmo-v2.4.3",
  "slowmo-v2.4.2",
  "slowmo-v2.4.1",
  "slowmo-v2.4",
  "slowmo-v2.3.1",
  "slowmo-v2.3",
  "rudio-v2",
  LEGACY_STORAGE_KEY,
];
const WORKSPACE_MODES = ["saved", "demo", "morning", "onboarding"];
const FIBONACCI = [1, 2, 3, 5, 8, 13, 21, 34];
const COMPLETION_FLOURISH_DURATION = 1600;
const COMPLETION_RELOAD_MOSAIC_DURATION = 1900;
const COMPLETION_RELOAD_MOSAIC_PAN_DURATION = 960;
const RITUAL_MOVE_ADDED_FEEDBACK_DURATION = 2400;
const COMPLETION_COPY_SESSION_KEY = "skwim-completion-copy-id";
const PERSONA_CONSTELLATION_SESSION_KEY = "skwim-persona-constellation-id";
const COMPLETION_COPY_OPTIONS = [
  { id: "youre-done", heading: "You’re done.", subheading: "Nice one." },
  { id: "zingo", heading: "Zingo.", subheading: "That was the last one." },
  { id: "all-done", heading: "All done.", subheading: "Tiny gong noise." },
  { id: "nailed-it", heading: "Nailed it.", subheading: "Tasteful applause." },
  { id: "and-scene", heading: "And scene.", subheading: "The crowd goes mild." },
  { id: "there-it-is", heading: "There it is.", subheading: "The reef concurs." },
  { id: "donezo", heading: "Donezo.", subheading: "Very official." },
  { id: "finito", heading: "Finito.", subheading: "No notes." },
  { id: "all-clear", heading: "All clear.", subheading: "Cue the fish." },
  { id: "thats-it", heading: "That’s it.", subheading: "A modest triumph." },
  { id: "made-it", heading: "Made it.", subheading: "Respectfully: wow." },
  { id: "very-done", heading: "Very done.", subheading: "Extremely so." },
  { id: "smooth", heading: "Smooth.", subheading: "Suspiciously smooth." },
  { id: "splendid", heading: "Splendid.", subheading: "Frankly, lovely." },
  { id: "look-at-you", heading: "Look at you.", subheading: "Every Move is done." },
  { id: "bingo", heading: "Bingo.", subheading: "That’s the whole list." },
  { id: "ta-da", heading: "Ta-da.", subheading: "Nothing left on deck." },
  { id: "wrapped", heading: "Wrapped.", subheading: "Bow optional." },
  { id: "sorted", heading: "Sorted.", subheading: "Neat as you please." },
  { id: "voila", heading: "Voilà.", subheading: "Fancy, but accurate." },
  { id: "complete", heading: "Complete.", subheading: "Weirdly satisfying." },
  { id: "lovely", heading: "Lovely.", subheading: "That’s the lot." },
  { id: "shipshape", heading: "Shipshape.", subheading: "All Moves aboard." },
  { id: "case-closed", heading: "Case closed.", subheading: "Tiny gavel noise." },
  { id: "good-show", heading: "Good show.", subheading: "Tea not included." },
  { id: "nice-work", heading: "Nice work.", subheading: "Now exhale." },
  { id: "buttoned-up", heading: "Buttoned up.", subheading: "Very tidy." },
  { id: "bullseye", heading: "Bullseye.", subheading: "Darts uninvolved." },
  { id: "chefs-kiss", heading: "Chef’s kiss.", subheading: "Apron optional." },
  { id: "clean-sweep", heading: "Clean sweep.", subheading: "Broom not included." },
  { id: "bravo", heading: "Bravo.", subheading: "Every Move, moved." },
  { id: "huzzah", heading: "Huzzah.", subheading: "At a sensible volume." },
  { id: "ding-ding", heading: "Ding ding.", subheading: "We have a finisher." },
  { id: "poof", heading: "Poof.", subheading: "The list has vanished." },
  { id: "the-end", heading: "The end.", subheading: "Sequel optional." },
  { id: "done-deal", heading: "Done deal.", subheading: "No fine print." },
  { id: "right-then", heading: "Right then.", subheading: "Onward, eventually." },
  { id: "neat-o", heading: "Neat-o.", subheading: "Impeccable finish." },
  { id: "chapeau", heading: "Chapeau.", subheading: "Hat’s off." },
  { id: "tidy", heading: "Tidy.", subheading: "The good kind." },
  { id: "full-stop", heading: "Full stop.", subheading: "Period, even." },
  { id: "it-is-done", heading: "It is done.", subheading: "Prophecy fulfilled." },
  { id: "hot-diggity", heading: "Hot diggity.", subheading: "That was the last Move." },
  { id: "good-gravy", heading: "Good gravy.", subheading: "We’re calling it." },
  { id: "ta-done", heading: "Ta-done.", subheading: "Sorry. Had to." },
  { id: "aced-it", heading: "Aced it.", subheading: "No exam required." },
  { id: "well-well", heading: "Well, well.", subheading: "Would you look at that." },
  { id: "gold-star", heading: "Gold star.", subheading: "Metaphorically." },
  { id: "oho", heading: "Oho!", subheading: "There goes the last one." },
  { id: "snip-snap", heading: "Snip snap.", subheading: "Finished is finished." },
  { id: "way-to-go", heading: "Way to go.", subheading: "You went." },
];
const COLORS = ["green", "yellow", "red"];
const DOMAIN_COLORS = [...PERSONA_SYMBOL_COLORS];
const DOMAIN_COLOR_VALUES = {
  ...PERSONA_SYMBOL_COLOR_VALUES,
  green: "#42d479",
  yellow: "#ffd166",
  red: "#ff6b6b",
};
const TSUNAMI_WELCOME_COLORS = ["#42c7bd", "#b9a3ff", "#ff927d"];
const NEUTRAL_ALLOCATED_COLOR = "#eef1f2";
const CAPACITY_POINTS = { green: 13, yellow: 8, red: 5 };
const DEFAULT_SETTINGS = {
  typical_daily_capacity: 8,
  default_focus_url: "",
  language: "en",
  reading_level: "kids",
  demo_mode: false,
  workspace_mode: "saved",
  demo_intro_visible: false,
  demo_data_version: DEMO_DATA_VERSION,
  active_section: "today",
  onboarding_completed: false,
  onboarding_stage: "welcome",
  persona_symbols_enabled: true,
  new_sections: [],
  shortcuts: {
    launch_ritual: "Meta+Shift+R",
    new_object: "Meta+Alt+N",
    next_step: "ArrowRight",
    previous_step: "ArrowLeft",
    continue_step: "Enter",
    finish_ritual: "Meta+Enter",
    close_overlay: "Escape",
    maintenance_green: "J",
    maintenance_yellow: "K",
    maintenance_red: "L",
    move_size_1: "1",
    move_size_2: "2",
    move_size_3: "3",
    move_size_5: "5",
    move_size_8: "8",
  },
};
const SHORTCUTS = [
  ["launch_ritual", "Start current check-in", "Opens daily planning or your next Move."],
  ["new_object", "New item", "Creates the relevant object for the active section."],
  ["next_step", "Next step", "Moves forward when you are not editing text."],
  ["previous_step", "Previous step", "Moves back when you are not editing text."],
  ["continue_step", "Continue", "Activates the default forward action when not editing text."],
  ["finish_ritual", "Finish check-in", "Saves the check-in from any step."],
  ["close_overlay", "Close window or check-in", "Closes what is currently open."],
  ["maintenance_green", "Maintenance: green", "Rates the focused maintenance group green."],
  ["maintenance_yellow", "Maintenance: yellow", "Rates the focused maintenance group yellow."],
  ["maintenance_red", "Maintenance: red", "Rates the focused maintenance group red."],
  ["move_size_1", "Move size: 1", "Sets the focused move size selector to 1 point."],
  ["move_size_2", "Move size: 2", "Sets the focused move size selector to 2 points."],
  ["move_size_3", "Move size: 3", "Sets the focused move size selector to 3 points."],
  ["move_size_5", "Move size: 5", "Sets the focused move size selector to 5 points."],
  ["move_size_8", "Move size: 8", "Sets the focused move size selector to 8 points."],
];
const SHORTCUT_GROUPS = [
  { id: "general", label: "General", keys: ["launch_ritual", "new_object", "finish_ritual", "close_overlay"] },
  { id: "planning", label: "Planning navigation", keys: ["next_step", "previous_step", "continue_step"] },
  { id: "maintenance", label: "Maintenance ratings", keys: ["maintenance_green", "maintenance_yellow", "maintenance_red"] },
  { id: "move-sizing", label: "Move sizing", keys: ["move_size_1", "move_size_2", "move_size_3", "move_size_5", "move_size_8"] },
];
const MOVE_SIZE_SHORTCUT_KEYS = ["move_size_1", "move_size_2", "move_size_3", "move_size_5", "move_size_8"];
const SECTIONS = [
  ["today", "Moves"],
  ["projects", "Projects"],
  ["direction", "Personas"],
  ["settings", "Settings"],
];

const localDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
const today = () => localDateKey(new Date());
const id = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
const byDate = (date) => new Date(`${date}T12:00:00`);
const iso = (date) => localDateKey(date);
const monthKey = (date) => date.slice(0, 7);

const sampleState = {
  personas: [],
  projects: [],
  dailyLogs: {},
  moveStash: [],
  moveReviewStartedOn: "",
  weeklyReflections: {},
  monthlyReflections: {},
  settings: structuredClone(DEFAULT_SETTINGS),
};
const demoCalendarUpcomingStarts = new Map();

function isSampleWorkspaceMode(mode) {
  return mode === "demo" || mode === "morning";
}

function createDemoState(date = today(), options = {}) {
  const demoDate = date;
  const yesterday = new Date(byDate(demoDate));
  yesterday.setDate(yesterday.getDate() - 1);
  const demoWaveHistory = buildRichDemoWaveHistory(demoDate);
  const twoDaysAgo = new Date(byDate(demoDate));
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const tenDaysAgo = new Date(byDate(demoDate));
  tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);
  const threeWeeksAgo = new Date(byDate(demoDate));
  threeWeeksAgo.setDate(threeWeeksAgo.getDate() - 21);
  const personas = [
    {
      id: "demo-persona-expert",
      name: "Researcher",
      color: "Coral",
      why_it_matters: "I care about asking hard questions and adding something useful to what we know.",
      current_vision: "Finish my PhD and publish research I’m proud to stand behind.",
    },
    {
      id: "demo-persona-artist",
      name: "Musician",
      color: "Indigo",
      why_it_matters: "Making music keeps play, attention, and surprise in the week.",
      current_vision: "Become a relaxed live musician with a small set of original songs.",
    },
    {
      id: "demo-persona-manager",
      name: "Friend",
      color: "Teal",
      why_it_matters: "Life is better when I make time for the people I care about.",
      current_vision: "Be the friend who brings people together without making it complicated.",
    },
    {
      id: "demo-persona-health",
      name: "Trail runner",
      color: "Lime",
      why_it_matters: "Moving outside gives me patience, energy, and a wider horizon.",
      current_vision: "Run long, hilly days with steadiness and enough left to enjoy the view.",
    },
    {
      id: "demo-persona-cook",
      name: "Home cook",
      color: "Amber",
      why_it_matters: "The kitchen is where curiosity becomes something I can share.",
      current_vision: "Cook generous weeknight food with instinct, ease, and a little surprise.",
    },
  ];
  const completedProjectCatalog = [
    ["demo-persona-expert", "Present the pilot study at the methods colloquium", "The lab has heard the pilot results and the next experiment has a clear direction.", [["Choose the three clearest results", 2], ["Rehearse the ten-minute talk", 1], ["Present the pilot study", 1]]],
    ["demo-persona-artist", "Play the courtyard open mic", "Play two originals and one cover from memory for a small live audience.", [["Run the set without stopping", 3], ["Pack the spare cable", 1], ["Play the courtyard set", 5]]],
    ["demo-persona-manager", "Run Priya’s birthday scavenger hunt", "Ten clues lead the group across the park and back to the picnic table.", [["Write the final two clues", 1], ["Set the clue route", 3], ["Run the scavenger hunt", 1]]],
    ["demo-persona-health", "Finish the lake loop under an hour", "Complete the full lake loop in under an hour while keeping the last mile controlled.", [["Run the final lake loop", 5], ["Log the finish time", 1]]],
    ["demo-persona-cook", "Make miso noodles a weeknight standby", "A balanced miso noodle bowl comes together in 20 minutes without a recipe.", [["Balance the broth with lime", 2], ["Write the pantry version", 1]]],
    ["demo-persona-artist", "Record a one-take Northbound demo", "A complete one-take recording is ready to share with bandmates.", [["Set the kitchen mic levels", 1], ["Record Northbound in one take", 3], ["Send the demo to Eli", 1]]],
    ["demo-persona-manager", "Plan the rain-day museum crawl", "Four friends have a simple route, tickets, and a place to eat between stops.", [["Check Sunday ticket times", 1], ["Send the route to the group", 1]]],
    ["demo-persona-health", "Rebuild the Saturday long run", "Run 75 comfortable minutes on three consecutive Saturdays.", [["Run 75 easy minutes", 3], ["Plan next Saturday’s route", 1]]],
    ["demo-persona-expert", "Finish the literature review chapter", "The chapter connects the field’s major debates and makes the dissertation’s contribution clear.", [["Resolve the last citation notes", 2], ["Write the chapter conclusion", 2], ["Send the chapter to my advisor", 3]]],
    ["demo-persona-cook", "Learn one great dumpling filling", "A ginger-mushroom filling tastes balanced and folds cleanly every time.", [["Mix the ginger-mushroom filling", 2], ["Fold a test dozen", 3]]],
    ["demo-persona-manager", "Run the winter soup swap", "Six soups, enough jars, and labels that keep the spicy one obvious.", [["Get the final soup count", 1], ["Label the jars", 2], ["Run the soup swap", 3]]],
    ["demo-persona-health", "Complete six weeks of hill work", "Finish six steady weeks of hill sessions without dropping recovery days.", [["Run the sixth hill session", 3], ["Schedule a recovery day", 1]]],
    ["demo-persona-expert", "Build the replication package", "Clean data, analysis code, and a readme let another researcher reproduce every result.", [["Run the analysis from a clean folder", 1], ["Write the replication readme", 2]]],
    ["demo-persona-artist", "Write the first verse of Harbor Lights", "A complete first verse carries the song’s image and rhythm into the chorus.", [["Choose the harbor image", 1], ["Finish the first verse", 3]]],
    ["demo-persona-cook", "Bake Maya’s welcome-home sesame cake", "A sesame cake travels well and tastes right for Maya’s first evening home.", [["Test the sesame glaze", 1], ["Bake the welcome-home cake", 2], ["Pack two slices for Maya", 1]]],
    ["demo-persona-health", "Return to the cedar ridge", "Complete the cedar ridge route comfortably after a quiet winter.", [["Run the cedar ridge easy", 5], ["Note where the climb felt smooth", 1]]],
    ["demo-persona-expert", "Recruit the final study participant", "The study reaches its recruitment target with every consent record complete.", [["Send the final recruitment email", 3], ["Complete the last consent call", 3]]],
    ["demo-persona-artist", "Build the porch-set song order", "A 20-minute set flows naturally and ends with the strongest song.", [["Try two different closers", 2], ["Write the final song order", 1]]],
    ["demo-persona-manager", "Restart the old supper club", "The group picks a restaurant and puts the next dinner on the calendar.", [["Find a table for six", 1], ["Send the dinner invite", 1], ["Host the first dinner back", 3]]],
    ["demo-persona-cook", "Pack a trail lunch that travels well", "A sturdy trail lunch stays good through the ridge loop and is easy to share.", [["Test the rice-ball filling", 2], ["Pack the ridge lunch", 1]]],
    ["demo-persona-expert", "Submit the conference paper", "A polished six-page paper is submitted before the conference deadline.", [["Cut the paper to six pages", 2], ["Check every figure caption", 1], ["Submit the conference paper", 1]]],
    ["demo-persona-artist", "Release the kitchen-table session", "Three live songs are edited, credited, and easy to share.", [["Choose the three live takes", 2], ["Add credits and trim the gaps", 3], ["Share the session", 1]]],
  ];
  const archiveProjects = completedProjectCatalog.map(([personaId, title, desiredOutcome], index) => {
    const completedDate = new Date(byDate(demoDate));
    completedDate.setDate(completedDate.getDate() - ((index + 1) * 4));
    const createdDate = new Date(completedDate);
    createdDate.setDate(createdDate.getDate() - (18 + ((index % 5) * 6)));
    return {
      id: `demo-project-archive-${index + 1}`,
      title,
      persona_id: personaId,
      desired_outcome: desiredOutcome,
      time_estimate_number: 2 + (index % 7),
      time_estimate_unit: "week",
      status: "complete",
      created_at: iso(createdDate),
      completed_at: iso(completedDate),
    };
  });
  const projects = [
    {
      id: "demo-project-cube",
      title: "Submit my first journal article",
      persona_id: "demo-persona-expert",
      desired_outcome: "A revised manuscript is submitted to a journal with every coauthor signed off.",
      time_estimate_number: 3,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(twoDaysAgo),
    },
    {
      id: "demo-project-proposal",
      title: "Pass my proposal defense",
      persona_id: "demo-persona-expert",
      desired_outcome: "My committee approves a focused question, method, and plan for the next study.",
      time_estimate_number: 6,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(yesterday),
    },
    {
      id: "demo-project-song",
      title: "Play a three-song porch set",
      persona_id: "demo-persona-artist",
      desired_outcome: "Share a relaxed three-song set with neighbors without relying on lyric sheets.",
      time_estimate_number: 10,
      time_estimate_unit: "day",
      status: "active",
      created_at: iso(twoDaysAgo),
    },
    {
      id: "demo-project-admin",
      title: "Run Friday trivia night",
      persona_id: "demo-persona-manager",
      desired_outcome: "Eight teams have seats, five rounds are ready, and scoring stays simple.",
      time_estimate_number: 1,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(yesterday),
    },
    {
      id: "demo-project-health",
      title: "Finish the ridge 10K feeling steady",
      persona_id: "demo-persona-health",
      desired_outcome: "Complete the ridge 10K with enough control to enjoy the last climb.",
      time_estimate_number: 4,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(twoDaysAgo),
    },
    {
      id: "demo-project-noodles",
      title: "Find three reliable weeknight noodle bowls",
      persona_id: "demo-persona-cook",
      desired_outcome: "Three distinct noodle bowls come together in 25 minutes from pantry staples.",
      time_estimate_number: 3,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(twoDaysAgo),
    },
    {
      id: "demo-project-beta",
      title: "Plan Noor’s cabin weekend",
      persona_id: "demo-persona-manager",
      desired_outcome: "Six friends have a cabin, a simple meal plan, and no open logistics.",
      time_estimate_number: 10,
      time_estimate_unit: "day",
      status: "complete",
      created_at: iso(twoDaysAgo),
      completed_at: iso(yesterday),
    },
    {
      id: "demo-project-cassette",
      title: "Record a four-song tape",
      persona_id: "demo-persona-artist",
      desired_outcome: "Four stripped-down songs exist as one warm, shareable recording.",
      time_estimate_number: 6,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(threeWeeksAgo),
    },
    {
      id: "demo-project-half",
      title: "Run the coastal half marathon",
      persona_id: "demo-persona-health",
      desired_outcome: "Finish the coastal half with steady pacing and enough recovery.",
      time_estimate_number: 12,
      time_estimate_unit: "week",
      status: "active",
      created_at: iso(threeWeeksAgo),
    },
    ...archiveProjects,
  ];
  const commitments = [
    {
      id: "demo-move-export",
      daily_log_id: demoDate,
      project_id: "demo-project-cube",
      persona_id: "demo-persona-expert",
      description: "Revise the discussion around the main finding",
      points: 3,
      completed: false,
      created_at: `${demoDate}T09:00:00.000Z`,
    },
    {
      id: "demo-move-email",
      daily_log_id: demoDate,
      project_id: "demo-project-admin",
      persona_id: "demo-persona-manager",
      description: "Reserve a room for Friday trivia",
      points: 1,
      completed: false,
      created_at: `${demoDate}T12:00:00.000Z`,
    },
    {
      id: "demo-move-play",
      daily_log_id: demoDate,
      project_id: "demo-project-song",
      persona_id: "demo-persona-artist",
      description: "Practice the switch between the first two songs",
      points: 2,
      completed: false,
      created_at: `${demoDate}T17:00:00.000Z`,
      origin_stash_id: "demo-routine-rehearsal",
      origin_routine_id: "demo-routine-rehearsal",
      origin_routine_move_id: "demo-routine-rehearsal-handoff",
    },
    {
      id: "demo-move-batch",
      daily_log_id: demoDate,
      project_id: "demo-project-health",
      persona_id: "demo-persona-health",
      description: "Practice the last hill at an easy pace",
      points: 1,
      completed: false,
      created_at: `${demoDate}T18:00:00.000Z`,
    },
    {
      id: "demo-move-feedback",
      daily_log_id: demoDate,
      project_id: "demo-project-proposal",
      persona_id: "demo-persona-expert",
      description: "Write for 25 minutes before checking email",
      points: 1,
      completed: false,
      created_at: `${demoDate}T19:00:00.000Z`,
      origin_stash_id: "demo-routine-fieldwork",
      origin_routine_id: "demo-routine-fieldwork",
      origin_routine_move_id: "demo-routine-fieldwork-sensors",
    },
    {
      id: "demo-move-lyric-entrances",
      daily_log_id: demoDate,
      project_id: "demo-project-song",
      persona_id: "demo-persona-artist",
      description: "Mark where to start singing each song",
      points: 1,
      completed: false,
      created_at: `${demoDate}T17:05:00.000Z`,
      origin_stash_id: "demo-routine-rehearsal",
      origin_routine_id: "demo-routine-rehearsal",
      origin_routine_move_id: "demo-routine-rehearsal-entrances",
    },
  ];
  const moveStash = [
    {
      id: "demo-stash-survey-cards",
      kind: "todo",
      project_id: "demo-project-proposal",
      persona_id: "demo-persona-expert",
      description: "Choose the three papers the proposal must respond to",
      points: 1,
      created_at: `${iso(yesterday)}T14:00:00.000Z`,
      updated_at: `${iso(yesterday)}T14:00:00.000Z`,
    },
    {
      id: "demo-stash-lyric-entrances",
      kind: "todo",
      project_id: "demo-project-song",
      persona_id: "demo-persona-artist",
      description: "Mark where to start singing each song",
      points: 2,
      created_at: `${iso(yesterday)}T15:00:00.000Z`,
      updated_at: `${iso(yesterday)}T15:00:00.000Z`,
    },
    {
      id: "demo-stash-tiebreaker",
      kind: "todo",
      project_id: "demo-project-admin",
      persona_id: "demo-persona-manager",
      description: "Write the final tie-breaker question",
      points: 3,
      created_at: `${iso(yesterday)}T16:00:00.000Z`,
      updated_at: `${iso(yesterday)}T16:00:00.000Z`,
    },
    {
      id: "demo-stash-turnaround",
      kind: "todo",
      project_id: "demo-project-health",
      persona_id: "demo-persona-health",
      description: "Walk the ridge turnaround and check the trail",
      points: 5,
      created_at: `${iso(yesterday)}T17:00:00.000Z`,
      updated_at: `${iso(yesterday)}T17:00:00.000Z`,
    },
    {
      id: "demo-stash-noodle-bowl",
      kind: "todo",
      project_id: "demo-project-noodles",
      persona_id: "demo-persona-cook",
      description: "Test the sesame-lime noodle bowl",
      points: 2,
      created_at: `${iso(yesterday)}T18:00:00.000Z`,
      updated_at: `${iso(yesterday)}T18:00:00.000Z`,
    },
    {
      id: "demo-routine-fieldwork",
      kind: "routine",
      name: "Focused writing block",
      active: true,
      moves: [
        { id: "demo-routine-fieldwork-sensors", project_id: "demo-project-proposal", persona_id: "demo-persona-expert", description: "Write for 25 minutes before checking email", points: 1 },
      ],
      created_at: `${iso(twoDaysAgo)}T14:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T14:00:00.000Z`,
      last_used_at: `${demoDate}T09:00:00.000Z`,
    },
    {
      id: "demo-routine-rehearsal",
      kind: "routine",
      name: "Three-song rehearsal",
      active: true,
      moves: [
        { id: "demo-routine-rehearsal-handoff", project_id: "demo-project-song", persona_id: "demo-persona-artist", description: "Practice the switch between the first two songs", points: 2 },
        { id: "demo-routine-rehearsal-entrances", project_id: "demo-project-song", persona_id: "demo-persona-artist", description: "Mark where to start singing each song", points: 1 },
      ],
      created_at: `${iso(twoDaysAgo)}T15:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T15:00:00.000Z`,
      last_used_at: `${demoDate}T09:05:00.000Z`,
    },
    {
      id: "demo-routine-trivia-setup",
      kind: "routine",
      name: "Trivia setup",
      active: false,
      moves: [
        { id: "demo-routine-trivia-sheets", project_id: "demo-project-admin", persona_id: "demo-persona-manager", description: "Print the answer sheets", points: 1 },
        { id: "demo-routine-trivia-scoreboard", project_id: "demo-project-admin", persona_id: "demo-persona-manager", description: "Test the scoreboard", points: 1 },
      ],
      created_at: `${iso(twoDaysAgo)}T16:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T16:00:00.000Z`,
      last_used_at: "",
    },
    {
      id: "demo-routine-ridge-warmup",
      kind: "routine",
      name: "Ridge warm-up",
      active: false,
      moves: [
        { id: "demo-routine-ridge-mobility", project_id: "demo-project-health", persona_id: "demo-persona-health", description: "Loosen up for five minutes", points: 1 },
        { id: "demo-routine-ridge-easy-mile", project_id: "demo-project-health", persona_id: "demo-persona-health", description: "Run the first mile easy", points: 2 },
      ],
      created_at: `${iso(twoDaysAgo)}T17:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T17:00:00.000Z`,
      last_used_at: "",
    },
    {
      id: "demo-routine-noodle-night",
      kind: "routine",
      name: "Noodle night",
      active: false,
      moves: [
        { id: "demo-routine-noodle-sauce", project_id: "demo-project-noodles", persona_id: "demo-persona-cook", description: "Mix tonight’s sauce", points: 1 },
        { id: "demo-routine-noodle-notes", project_id: "demo-project-noodles", persona_id: "demo-persona-cook", description: "Note what to change next time", points: 1 },
      ],
      created_at: `${iso(twoDaysAgo)}T18:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T18:00:00.000Z`,
      last_used_at: "",
    },
    {
      id: "demo-routine-tape-session",
      kind: "routine",
      name: "Home recording setup",
      active: false,
      moves: [
        { id: "demo-routine-tape-room", project_id: "demo-project-cassette", persona_id: "demo-persona-artist", description: "Set up the room for a clean recording", points: 2 },
      ],
      created_at: `${iso(twoDaysAgo)}T19:00:00.000Z`,
      updated_at: `${iso(twoDaysAgo)}T19:00:00.000Z`,
      last_used_at: "",
    },
  ];
  const demoHistory = structuredClone(demoWaveHistory);
  archiveProjects.forEach((project, projectIndex) => {
    const date = project.completed_at;
    const existingLog = demoHistory[date] || {};
    const completedMoves = completedProjectCatalog[projectIndex][3];
    const projectMoves = completedMoves.map(([description, points], moveIndex) => ({
      id: `demo-archive-move-${projectIndex + 1}-${moveIndex + 1}`,
      daily_log_id: date,
      project_id: project.id,
      persona_id: project.persona_id,
      description,
      points,
      completed: true,
      created_at: `${date}T${String(9 + moveIndex).padStart(2, "0")}:00:00.000Z`,
    }));
    demoHistory[date] = {
      ...existingLog,
      date,
      morning_completed: true,
      evening_completed: true,
      planned_capacity_points: existingLog.planned_capacity_points || 8,
      capacity_level: existingLog.capacity_level || "steady",
      commitments: [...(existingLog.commitments || []), ...projectMoves],
    };
  });
  return normalizeState({
    personas,
    projects,
    moveStash,
    dailyLogs: {
      ...demoHistory,
      [iso(yesterday)]: {
        ...demoHistory[iso(yesterday)],
        date: iso(yesterday),
        morning_completed: true,
        evening_completed: true,
        planned_capacity_points: 5,
        capacity_level: "light",
        commitments: [
          ...(demoHistory[iso(yesterday)]?.commitments || []),
          {
            id: "demo-yesterday-move",
            daily_log_id: iso(yesterday),
            project_id: "demo-project-beta",
            persona_id: "demo-persona-manager",
            description: "Send the final cabin plan",
            points: 3,
            completed: true,
            created_at: `${iso(yesterday)}T11:00:00.000Z`,
          },
        ],
      },
      [demoDate]: {
        ...demoHistory[demoDate],
        date: demoDate,
        morning_completed: true,
        evening_completed: false,
        capacity_context: "A writing block, a full calendar, and an open evening.",
        capacity_context_tags: ["Meetings", "Music", "Writing"],
        capacity_level: "steady",
        planned_capacity_points: 13,
        commitments: [...(demoHistory[demoDate]?.commitments || []), ...commitments],
        calendar_commitments: demoCalendarEvents(demoDate).map((event) => ({
          event_id: event.id,
          title: event.title,
          start: event.start,
          end: event.end,
          meeting_url: event.meetingUrl || "",
          persona_id: "",
          points: 0,
        })),
        first_move_id: "demo-move-play",
        first_action: "Practice the switch between the first two songs",
      },
    },
    weeklyReflections: {},
    monthlyReflections: {},
    settings: {
      ...DEFAULT_SETTINGS,
      demo_mode: true,
      workspace_mode: "demo",
      demo_intro_visible: Boolean(options.showIntro),
      onboarding_stage: options.introStage === "model" ? "model" : "welcome",
      onboarding_completed: true,
      typical_daily_capacity: 8,
      default_focus_url: "https://zoom.us/",
    },
  });
}

function createMorningState(date = today()) {
  const morningState = createDemoState(date);
  const sampleMeetings = demoCalendarEvents(date).map((event) => ({
    event_id: event.id,
    title: event.title,
    start: event.start,
    end: event.end,
    meeting_url: event.meetingUrl || "",
    project_id: "",
    persona_id: "",
    points: 0,
  }));
  morningState.moveStash = morningState.moveStash.map((entry) => (
    moveStashEntryKind(entry) === "routine" && moveStashEntryUsedOnDate(entry, date)
      ? { ...entry, last_used_at: "" }
      : entry
  ));
  morningState.dailyLogs[date] = normalizeLog(date, {
    ...morningState.dailyLogs[date],
    morning_completed: false,
    evening_completed: false,
    capacity_context: "",
    capacity_context_tags: [],
    planned_capacity_points: morningState.settings.typical_daily_capacity,
    commitments: [],
    calendar_commitments: sampleMeetings,
    skipped_routine_ids: [],
    first_move_id: "",
    first_action: "",
  }, {}, morningState.projects);
  morningState.settings = {
    ...morningState.settings,
    demo_mode: false,
    workspace_mode: "morning",
    demo_intro_visible: false,
    onboarding_completed: true,
    active_section: "today",
  };
  return normalizeState(morningState);
}

function createOnboardingState() {
  return normalizeState({
    personas: [],
    projects: [],
    dailyLogs: {},
    weeklyReflections: {},
    monthlyReflections: {},
    settings: {
      ...DEFAULT_SETTINGS,
      workspace_mode: "onboarding",
      onboarding_completed: false,
    },
  });
}

function refreshOutdatedDemoState(source, date = today()) {
  const settings = source?.settings && typeof source.settings === "object" ? source.settings : {};
  const workspaceMode = settings.workspace_mode || (settings.demo_mode ? "demo" : "saved");
  if (!DEMO_SITE && !isSampleWorkspaceMode(workspaceMode)) return null;
  if (Number(settings.demo_data_version) === DEMO_DATA_VERSION) return null;
  const refreshed = workspaceMode === "morning"
    ? createMorningState(date)
    : createDemoState(date, {
        showIntro: Boolean(settings.demo_intro_visible),
        introStage: settings.onboarding_stage,
      });
  refreshed.settings.language = normalizeLanguage(settings.language);
  refreshed.settings.reading_level = Object.prototype.hasOwnProperty.call(settings, "reading_level")
    ? normalizeReadingLevel(settings.reading_level)
    : refreshed.settings.reading_level;
  refreshed.settings.persona_symbols_enabled = settings.persona_symbols_enabled !== false;
  return refreshed;
}

let state = loadState();
let activeSection = normalizeActiveSection(state.settings.active_section);
let selectedDate = today();
let savedTimer;
let saveStatus = "saved";
let modal = null;
let activeRitual = null;
let overlayScrollPosition = null;
let ritualPanelEntering = false;
let ritualStep = 0;
let pendingPlanningStageFocus = "";
let ritualDraft = {};
let ritualMoveFeedbackTimer;
let moveStashRoutineFeedbackTimer;
let recentMoveStashRoutineId = "";
let routineEditorDraft = null;
let draggedFlowMoveId = "";
let draggedRoutineMoveId = "";
let draggedTodayMoveId = "";
let suppressNextTodayFlowClick = false;
let releaseTodayFlowHoverSuppression = null;
let todayFlowResizeObserver = null;
let pendingTodayFlowTransition = null;
let pendingAllMovesCompletion = null;
let selectedCompletionCopy = null;
let completionReloadMosaicNeedsAssessment = true;
let completionReloadMosaicStartedAt = 0;
let todayFlowAnimations = [];
let todayFlowScrollAnimationFrame = 0;
let livingWaveAnimationFrame = 0;
let selectedMoveSizeShortcut = "move_size_1";
let previewedPersonaCurrentId = "";
let selectedPersonaConstellation = null;
let personaConstellationHasEntered = false;
let selectedPlanningRingDetailId = "";
let previewedPlanningRingDetailId = "";
let calendarState = { status: "idle", events: [], error: "", providerErrors: [] };
let calendarRequestGeneration = 0;
let calendarConnectionState = {
  status: "idle",
  google: { configured: false, connected: false, calendars: [], error: "" },
  microsoft: { configured: false, connected: false, calendars: [], error: "" },
};
let renderedOnboardingStage = "";
let onboardingWaveColorPreview = "";
let onboardingViewStage = "";
let onboardingDrafts = {};
let renderedMovesFloorColor = "";
let movesFloorWasVisible = false;
let movesFloorEnterUntil = 0;
let validationMessageSequence = 0;
let projectLifecycleView = "active";
let projectArchiveQuery = "";
let projectArchivePersonaId = "all";
let moveStashView = "todo";
let moveStashQuery = "";
let moveStashCapacityMessage = "";
let ritualMoveSourceView = "projects";
let ritualStashView = "todo";
let ritualStashQuery = "";
let ritualCommitmentView = "meetings";
let localizationObserver = null;
let localizationPreserveValues = [];
let dateRolloverTimer = 0;
let dateRolloverPending = false;

function loadState() {
  if (DEMO_SITE) {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const restored = refreshOutdatedDemoState(parsed) || normalizeState(parsed);
        restored.settings.demo_mode = true;
        restored.settings.workspace_mode = "demo";
        restored.settings.onboarding_completed = true;
        if (Number(parsed?.settings?.demo_data_version) !== DEMO_DATA_VERSION) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
        }
        return restored;
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    return createDemoState(today(), { showIntro: true });
  }
  const candidates = [STORAGE_KEY, USER_DATA_KEY, ...LEGACY_STORAGE_KEYS];
  for (const key of candidates) {
    const stored = localStorage.getItem(key);
    if (!stored) continue;
    try {
      const parsed = JSON.parse(stored);
      const restored = refreshOutdatedDemoState(parsed) || normalizeState(parsed);
      if (key === USER_DATA_KEY) {
        restored.settings.workspace_mode = "saved";
        restored.settings.demo_mode = false;
      }
      if (key !== STORAGE_KEY) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
        LEGACY_STORAGE_KEYS.forEach((legacyKey) => localStorage.removeItem(legacyKey));
      }
      return restored;
    } catch {
      continue;
    }
  }
  return structuredClone(sampleState);
}

function normalizeState(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const rawSettings = source.settings && typeof source.settings === "object" ? source.settings : {};
  const base = structuredClone(sampleState);
  const next = { ...base, ...source };
  next.settings = normalizeSettings(rawSettings);
  next.weeklyReflections = source.weeklyReflections && typeof source.weeklyReflections === "object"
    ? source.weeklyReflections
    : source.weeklyReviews && typeof source.weeklyReviews === "object" ? source.weeklyReviews : {};
  next.monthlyReflections = source.monthlyReflections && typeof source.monthlyReflections === "object"
    ? source.monthlyReflections
    : source.monthlyReviews && typeof source.monthlyReviews === "object" ? source.monthlyReviews : {};
  const personaSource = Array.isArray(source.personas) ? source.personas : Array.isArray(source.domains) ? source.domains : [];
  next.personas = normalizePersonas(personaSource);
  const personaIdByName = Object.fromEntries(next.personas.map((persona) => [persona.name, persona.id]));
  const projectSource = Array.isArray(source.projects) ? source.projects : [];
  next.projects = projectSource.map((project, index) => ({
    id: project.id || id(),
    title: project.title || "",
    persona_id: project.persona_id || project.domain_id || personaIdByName[project.persona] || personaIdByName[project.domain] || next.personas?.[0]?.id || "",
    desired_outcome: project.desired_outcome || "",
    time_estimate_number: project.time_estimate_number || 2,
    time_estimate_unit: project.time_estimate_unit || "week",
    status: normalizeProjectStatus(project.status),
    created_at: project.created_at || "",
    completed_at: project.completed_at || "",
    stashed_at: project.stashed_at || "",
    completion_reflection: project.completion_reflection || "",
    stash_reason: project.stash_reason || "",
    notes: project.notes || "",
  }));
  const dailyLogSource = source.dailyLogs && typeof source.dailyLogs === "object" && !Array.isArray(source.dailyLogs)
    ? source.dailyLogs
    : {};
  next.dailyLogs = Object.fromEntries(Object.entries(dailyLogSource).map(([date, log]) => [
    date,
    normalizeLog(date, log, personaIdByName, next.projects),
  ]));
  next.moveStash = normalizeMoveStash(source.moveStash || source.move_stash || []);
  const reviewStartedOn = String(source.moveReviewStartedOn || source.move_review_started_on || "");
  next.moveReviewStartedOn = /^\d{4}-\d{2}-\d{2}$/.test(reviewStartedOn)
    ? reviewStartedOn
    : Object.keys(next.dailyLogs).sort().at(-1) || today();
  if (!Object.prototype.hasOwnProperty.call(rawSettings, "onboarding_completed")) {
    next.settings.onboarding_completed = Object.values(next.dailyLogs).some((log) => log.morning_completed);
  }
  return next;
}

function normalizePersonas(personas) {
  return personas.map((persona, index) => ({
    id: persona.id || id(),
    name: persona.name || "",
    color: persona.color || defaultPersonaColor(persona.name, index),
    why_it_matters: persona.why_it_matters || "",
    current_vision: persona.current_vision || "",
  }));
}

function normalizeProjectStatus(value) {
  const status = String(value || "active").toLowerCase();
  if (["complete", "completed"].includes(status)) return "complete";
  return "active";
}

function defaultPersonaColor(name, index = 0) {
  const defaults = {
    Startup: "Teal",
    PhD: "Amber",
    Music: "Violet",
    Health: "Lime",
    Relationships: "Rose",
    Community: "Sky",
  };
  return defaults[name] || DOMAIN_COLORS[index % DOMAIN_COLORS.length];
}

function normalizeSettings(settings = {}) {
  const legacyCapacity = CAPACITY_POINTS[settings.default_capacity_color] || DEFAULT_SETTINGS.typical_daily_capacity;
  const typicalCapacity = [2, 3, 5, 8, 13].includes(Number(settings.typical_daily_capacity))
    ? Number(settings.typical_daily_capacity)
    : legacyCapacity;
  const workspaceMode = WORKSPACE_MODES.includes(settings.workspace_mode)
    ? settings.workspace_mode
    : settings.demo_mode ? "demo" : "saved";
  return {
    typical_daily_capacity: typicalCapacity,
    default_focus_url: String(settings.default_focus_url || ""),
    language: normalizeLanguage(settings.language),
    reading_level: Object.prototype.hasOwnProperty.call(settings, "reading_level")
      ? normalizeReadingLevel(settings.reading_level)
      : "adults",
    demo_mode: workspaceMode === "demo",
    workspace_mode: workspaceMode,
    demo_intro_visible: DEMO_SITE && Boolean(settings.demo_intro_visible),
    demo_data_version: Number(settings.demo_data_version || 0),
    active_section: normalizeActiveSection(settings.active_section),
    onboarding_completed: Boolean(settings.onboarding_completed),
    onboarding_stage: ["welcome", "model", "persona"].includes(settings.onboarding_stage)
      ? settings.onboarding_stage
      : "welcome",
    persona_symbols_enabled: settings.persona_symbols_enabled === true,
    new_sections: Array.isArray(settings.new_sections) ? settings.new_sections.filter((section) => ["direction", "projects"].includes(section)) : [],
    shortcuts: {
      ...DEFAULT_SETTINGS.shortcuts,
      ...(settings.shortcuts || {}),
    },
  };
}

function normalizeActiveSection(value) {
  return SECTIONS.some(([section]) => section === value) ? value : "today";
}

function setActiveSection(section, options = {}) {
  const nextSection = normalizeActiveSection(section);
  activeSection = nextSection;
  if (state.settings.active_section === nextSection) return;
  state.settings.active_section = nextSection;
  if (options.persist !== false) saveState();
}

function normalizeLog(date, log = {}, personaIdByName = {}, projects = []) {
  const source = log && typeof log === "object" && !Array.isArray(log) ? log : {};
  const completedMoveIds = Array.isArray(source.completed_moves) ? source.completed_moves : [];
  const legacyMoves = (Array.isArray(source.planned_moves) ? source.planned_moves : []).map((move) => {
    const project = projects.find((item) => item.title === move.project);
    return {
      id: move.id || id(),
      daily_log_id: date,
      project_id: move.project_id || project?.id || "",
      persona_id: move.persona_id || move.domain_id || project?.persona_id || personaIdByName[move.persona] || personaIdByName[move.domain] || "",
      description: move.description || move.title || "",
      points: Number(move.points || move.fibonacci_points || 3),
      completed: Boolean(move.completed || completedMoveIds.includes(move.id)),
      created_at: move.created_at || new Date().toISOString(),
    };
  });
  const commitments = (Array.isArray(source.commitments) ? source.commitments : legacyMoves).map((commitment) => ({
    id: commitment.id || id(),
    daily_log_id: commitment.daily_log_id || date,
    project_id: commitment.project_id || "",
    persona_id: commitment.persona_id || commitment.domain_id || projects.find((project) => project.id === commitment.project_id)?.persona_id || "",
    description: commitment.description || commitment.title || "",
    points: Number(commitment.points || commitment.fibonacci_points || 3),
    completed: Boolean(commitment.completed),
    created_at: commitment.created_at || new Date().toISOString(),
    completed_at: commitment.completed_at || "",
    origin_move_id: commitment.origin_move_id || "",
    origin_date: commitment.origin_date || "",
    origin_stash_id: commitment.origin_stash_id || "",
    origin_routine_id: commitment.origin_routine_id || "",
    origin_routine_move_id: commitment.origin_routine_move_id || "",
    rollover_status: commitment.rollover_status || "",
    rollover_resolved_on: commitment.rollover_resolved_on || "",
    rollover_target_id: commitment.rollover_target_id || "",
  }));
  const calendarCommitments = (Array.isArray(source.calendar_commitments) ? source.calendar_commitments : []).map((commitment) => ({
    event_id: String(commitment.event_id || commitment.id || ""),
    title: String(commitment.title || "Calendar event"),
    start: String(commitment.start || ""),
    end: String(commitment.end || ""),
    project_id: String(commitment.project_id || ""),
    persona_id: String(commitment.persona_id || ""),
    points: Number.isFinite(Number(commitment.points)) ? Number(commitment.points) : 0,
    meeting_url: String(commitment.meeting_url || ""),
  }));
  return {
    date,
    morning_completed: typeof source.morning_completed === "boolean"
      ? source.morning_completed
      : Boolean(commitments.length || source.obligations),
    evening_completed: typeof source.evening_completed === "boolean"
      ? source.evening_completed
      : Boolean(source.daily_summary),
    capacity_context: source.capacity_context || source.obligations || "",
    capacity_context_tags: Array.isArray(source.capacity_context_tags)
      ? source.capacity_context_tags
      : Array.isArray(source.obligations_list) ? source.obligations_list : [],
    capacity_level: source.capacity_level || ({ red: "push", yellow: "steady", green: "light" }[source.capacity_color] || "steady"),
    capacity_color: source.capacity_color || "yellow",
    planned_capacity_points: Number(source.planned_capacity_points || 8),
    commitments,
    calendar_commitments: calendarCommitments,
    skipped_routine_ids: Array.isArray(source.skipped_routine_ids)
      ? source.skipped_routine_ids.map(String).filter(Boolean)
      : [],
    scheduled_routine_ids: Array.isArray(source.scheduled_routine_ids)
      ? source.scheduled_routine_ids.map(String).filter(Boolean)
      : null,
    maintenance_body_color: source.maintenance_body_color || "yellow",
    maintenance_obligations_color: source.maintenance_obligations_color || "yellow",
    maintenance_relationships_color: source.maintenance_relationships_color || "yellow",
    first_action: source.first_action || "",
    reflection_what_moved: source.reflection_what_moved || "",
    reflection_most_value: source.reflection_most_value || "",
    reflection_first_tomorrow: source.reflection_first_tomorrow || "",
    first_move_id: source.first_move_id || "",
    daily_summary: source.daily_summary || "",
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (state.settings.workspace_mode === "saved") localStorage.removeItem(USER_DATA_KEY);
  saveStatus = "saving";
  updateSaveIndicators();
  clearTimeout(savedTimer);
  savedTimer = setTimeout(() => {
    saveStatus = "saved";
    updateSaveIndicators();
  }, 420);
}

function saveStatusMarkup(compact = false) {
  const isSaving = saveStatus === "saving";
  const symbol = isSaving ? "◌" : "✓";
  const label = isSaving ? "Saving changes" : "Changes save automatically";
  if (compact) {
    return `<div class="rail-saved ${saveStatus}" data-saved tabindex="0" role="status" aria-label="${label}" data-tooltip="${label}"><span aria-hidden="true">${symbol}</span></div>`;
  }
  return `<div class="saved saved-status ${saveStatus}" data-saved aria-live="polite" aria-label="${label}" data-tooltip="${label}"><span aria-hidden="true">${symbol}</span><strong>${label}</strong></div>`;
}

function updateSaveIndicators() {
  const isSaving = saveStatus === "saving";
  const symbol = isSaving ? "◌" : "✓";
  const label = isSaving ? "Saving changes" : "Changes save automatically";
  document.querySelectorAll("[data-saved]").forEach((indicator) => {
    indicator.classList.toggle("saving", isSaving);
    indicator.classList.toggle("saved", !isSaving);
    indicator.setAttribute("aria-label", label);
    indicator.dataset.tooltip = label;
    if (indicator.classList.contains("rail-saved")) {
      indicator.setAttribute("tabindex", "0");
      indicator.setAttribute("role", "status");
    }
    if (indicator.classList.contains("rail-saved")) {
      indicator.innerHTML = `<span aria-hidden="true">${symbol}</span>`;
    } else {
      indicator.innerHTML = `<span aria-hidden="true">${symbol}</span><strong>${label}</strong>`;
    }
  });
}

function setState(mutator) {
  mutator(state);
  saveState();
  render();
}

function setStatePreservingFocus(mutator, focusElement) {
  const selector = focusSelector(focusElement || document.activeElement);
  mutator(state);
  saveState();
  render({ autoFocus: false });
  restoreFocus(selector);
}

function persistState(mutator) {
  mutator(state);
  saveState();
}

function getDailyLog(date = selectedDate) {
  let changed = false;
  if (!state.dailyLogs[date]) {
    const yesterday = new Date(byDate(date));
    yesterday.setDate(yesterday.getDate() - 1);
    const previous = state.dailyLogs[iso(yesterday)];
    const typicalCapacity = state.settings.typical_daily_capacity;
    state.dailyLogs[date] = normalizeLog(date, {
      morning_completed: false,
      capacity_level: "steady",
      capacity_color: "yellow",
      planned_capacity_points: typicalCapacity,
      first_action: previous?.reflection_first_tomorrow || "",
      scheduled_routine_ids: routineScheduleSnapshotIds(),
    }, {}, state.projects);
    changed = true;
  }
  if (!Array.isArray(state.dailyLogs[date].scheduled_routine_ids)) {
    state.dailyLogs[date].scheduled_routine_ids = routineScheduleSnapshotIds();
    changed = true;
  }
  if (changed) saveState();
  return state.dailyLogs[date];
}

function scheduleDateRollover(delayOverride = 0) {
  clearTimeout(dateRolloverTimer);
  const now = new Date();
  const nextMidnight = new Date(now);
  nextMidnight.setHours(24, 0, 0, 80);
  const delay = delayOverride || Math.max(250, nextMidnight.getTime() - now.getTime());
  dateRolloverTimer = window.setTimeout(() => {
    reconcileLocalDate();
    if (!dateRolloverPending) scheduleDateRollover();
  }, delay);
}

function reconcileLocalDate() {
  const nextDate = today();
  if (nextDate === selectedDate) {
    dateRolloverPending = false;
    return false;
  }
  if (modal || activeRitual) {
    dateRolloverPending = true;
    scheduleDateRollover(30000);
    return false;
  }
  dateRolloverPending = false;
  selectedDate = nextDate;
  calendarRequestGeneration += 1;
  calendarState = { status: "idle", events: [], error: "", providerErrors: [] };
  pendingAllMovesCompletion = null;
  if (isSampleWorkspaceMode(state.settings.workspace_mode)) {
    const sampleMode = state.settings.workspace_mode;
    const personaSymbolsPreference = state.settings.persona_symbols_enabled === true;
    const languagePreference = currentLanguage();
    const readingLevelPreference = currentReadingLevel();
    const showDemoIntro = isDemoLaunchIntro();
    const demoIntroStage = showDemoIntro ? visibleOnboardingStage() : "welcome";
    demoCalendarUpcomingStarts.delete(nextDate);
    state = sampleMode === "morning"
      ? createMorningState(nextDate)
      : createDemoState(nextDate, { showIntro: showDemoIntro, introStage: demoIntroStage });
    state.settings.persona_symbols_enabled = personaSymbolsPreference;
    state.settings.language = languagePreference;
    state.settings.reading_level = readingLevelPreference;
    saveState();
  }
  render({ autoFocus: false });
  return true;
}

function activeProjects() {
  const personaIds = new Set(state.personas.map((persona) => persona.id));
  return state.projects.filter((project) => String(project.status).toLowerCase() === "active" && personaIds.has(project.persona_id));
}

function activePersonas() {
  return state.personas;
}

function getPersona(personaId) {
  return state.personas.find((persona) => persona.id === personaId);
}

function personaName(personaId) {
  return getPersona(personaId)?.name || "Unassigned";
}

function personaColor(personaId) {
  return getPersona(personaId)?.color || "Teal";
}

function personaSymbolsEnabled() {
  return state.settings.persona_symbols_enabled === true;
}

function currentLanguage() {
  return normalizeLanguage(state.settings.language);
}

function currentReadingLevel() {
  return normalizeReadingLevel(state.settings.reading_level);
}

function currentLocale() {
  return localeForLanguage(currentLanguage());
}

function usesLocalizedPresentation() {
  return currentLanguage() !== "en" || currentReadingLevel() !== "adults";
}

function localizedCopy(value) {
  const sampleWorkspace = isSampleWorkspaceMode(state.settings.workspace_mode);
  return translateCopy(value, {
    language: currentLanguage(),
    readingLevel: currentReadingLevel(),
    demo: sampleWorkspace,
    preserveValues: sampleWorkspace ? [] : localizationPreserveValues,
  });
}

function collectUserAuthoredPresentationValues() {
  const values = new Set();
  const add = (value) => {
    const copy = String(value ?? "").trim();
    if (copy) values.add(copy);
  };
  state.personas.forEach((persona) => {
    [persona.name, persona.why_it_matters, persona.current_vision].forEach(add);
  });
  state.projects.forEach((project) => {
    [project.title, project.desired_outcome, project.stash_reason, project.notes].forEach(add);
  });
  (state.moveStash || []).forEach((move) => add(move.description));
  Object.values(state.dailyLogs).forEach((log) => {
    [log.capacity_context, log.first_action, ...(log.capacity_context_tags || [])].forEach(add);
    [...(log.commitments || []), ...(log.calendar_commitments || [])].forEach((commitment) => {
      [commitment.description, commitment.title].forEach(add);
    });
  });
  (calendarState.events || []).forEach((event) => {
    [event.title, event.location, event.sourceCalendar].forEach(add);
  });
  [calendarConnectionState.google, calendarConnectionState.microsoft].forEach((provider) => {
    (provider?.calendars || []).forEach((calendar) => add(calendar.label));
  });
  Object.values(onboardingDrafts).forEach((draft) => {
    if (!draft || typeof draft !== "object") return;
    [draft.name, draft.title, draft.description, draft.why_it_matters, draft.current_vision, draft.desired_outcome].forEach(add);
  });
  return [...values];
}

function demoDisplayCopy(value) {
  if (!isSampleWorkspaceMode(state.settings.workspace_mode)) return String(value ?? "");
  return localizedCopy(value);
}

function localizeTextNode(node) {
  if (!node || node.nodeType !== Node.TEXT_NODE || !node.nodeValue?.trim()) return;
  const parentTag = node.parentElement?.tagName;
  if (["SCRIPT", "STYLE"].includes(parentTag)) return;
  if (
    !isSampleWorkspaceMode(state.settings.workspace_mode)
    && (parentTag === "TEXTAREA" || node.parentElement?.closest("[data-user-copy]"))
  ) return;
  const translated = localizedCopy(node.nodeValue);
  if (translated !== node.nodeValue) node.nodeValue = translated;
}

function localizeRenderedCopy(root = document) {
  document.documentElement.lang = currentLocale();
  document.documentElement.dir = directionForLanguage(currentLanguage());
  if (!usesLocalizedPresentation() || !root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    localizeTextNode(root);
    return;
  }
  const rootElement = root.nodeType === Node.ELEMENT_NODE ? root : null;
  const textWalker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let textNode = textWalker.nextNode();
  while (textNode) {
    localizeTextNode(textNode);
    textNode = textWalker.nextNode();
  }
  const elements = [
    ...(rootElement ? [rootElement] : []),
    ...(root.querySelectorAll?.("[aria-label], [aria-description], [title], [placeholder], [data-tooltip]") || []),
  ];
  elements.forEach((element) => {
    if (!isSampleWorkspaceMode(state.settings.workspace_mode) && element.hasAttribute("data-user-copy")) return;
    ["aria-label", "aria-description", "title", "placeholder", "data-tooltip"].forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const current = element.getAttribute(attribute);
      const translated = localizedCopy(current);
      if (translated !== current) element.setAttribute(attribute, translated);
    });
  });
}

function ensureLocalizationObserver() {
  if (localizationObserver) return;
  const app = document.querySelector("#app");
  if (!app) return;
  localizationObserver = new MutationObserver((mutations) => {
    if (!usesLocalizedPresentation()) return;
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") {
        localizeTextNode(mutation.target);
        return;
      }
      if (mutation.type === "attributes") {
        localizeRenderedCopy(mutation.target);
        return;
      }
      mutation.addedNodes.forEach((node) => localizeRenderedCopy(node));
    });
  });
  localizationObserver.observe(app, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "aria-description", "title", "placeholder", "data-tooltip"],
  });
}

function renderPersonaIdentityCue(color, variant = "bar", className = "") {
  return renderPersonaMarker(color, {
    mode: personaSymbolsEnabled() ? "symbols" : "colors",
    variant,
    className,
  });
}

function renderAllPersonasIdentityCue(variant = "bar") {
  return `<span class="persona-marker persona-marker-${variant} persona-marker-spectrum" aria-hidden="true" data-persona-marker="all" data-marker-mode="aggregate" data-marker-variant="${variant}"><span class="persona-marker-color"></span></span>`;
}

function replacePersonaIdentityCue(marker, color) {
  if (!marker) return;
  const variant = marker.dataset.markerVariant || "bar";
  marker.outerHTML = color
    ? renderPersonaIdentityCue(color, variant)
    : renderAllPersonasIdentityCue(variant);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

function resetEntryScrollPosition() {
  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  scrollToTop();
  requestAnimationFrame(scrollToTop);
}

function render(options = {}) {
  const { autoFocus = true, preserveRitualScroll = false } = options;
  const previousRitualScrollTop = preserveRitualScroll
    ? document.querySelector(".ritual-body")?.scrollTop
    : null;
  localizationPreserveValues = collectUserAuthoredPresentationValues();
  const immersiveOnboarding = activeSection === "today" && shouldShowImmersiveOnboarding();
  const currentOnboardingStage = immersiveOnboarding ? visibleOnboardingStage() : "";
  const onboardingStageChanged = currentOnboardingStage !== renderedOnboardingStage;
  renderedOnboardingStage = currentOnboardingStage;
  hideMoveColumnTooltip();
  hideRoutineEditorMoveTooltip();
  hideCompletionReefTooltip();
  releaseTodayFlowHoverSuppression?.();
  cancelTodayFlowAnimations();
  cancelLivingWaveAnimation();
  todayFlowResizeObserver?.disconnect();
  todayFlowResizeObserver = null;
  syncOverlayScrollLock(Boolean(modal || activeRitual));
  document.querySelector("#app").innerHTML = `
    <div class="app-shell compact-nav-shell ${personaSymbolsEnabled() ? "persona-symbols-enabled" : "persona-colors-only"} ${immersiveOnboarding ? "onboarding-shell" : ""} ${immersiveOnboarding && activeRitual ? "onboarding-planning-active" : ""}">
      ${renderCompactRail(immersiveOnboarding)}
      <main class="main ${immersiveOnboarding ? "onboarding-main" : ""}">${sectionMarkup()}</main>
      ${modal ? renderModal() : ""}
      ${activeRitual ? renderRitual() : ""}
    </div>
  `;
  localizeRenderedCopy(document.querySelector("#app"));
  ensureLocalizationObserver();
  bindEvents({ autoFocus });
  initializeLivingWaveMotion();
  if (Number.isFinite(previousRitualScrollTop)) {
    const ritualBody = document.querySelector(".ritual-body");
    if (ritualBody) ritualBody.scrollTop = previousRitualScrollTop;
  }
  if (onboardingStageChanged) {
    requestAnimationFrame(() => window.scrollTo({
      top: 0,
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth",
    }));
  }
}

function syncOverlayScrollLock(overlayOpen) {
  if (overlayOpen && overlayScrollPosition === null) {
    overlayScrollPosition = window.scrollY;
    document.body.style.top = `-${overlayScrollPosition}px`;
  }
  document.documentElement.classList.toggle("overlay-open", overlayOpen);
  document.body.classList.toggle("overlay-open", overlayOpen);
  if (!overlayOpen && overlayScrollPosition !== null) {
    const restorePosition = overlayScrollPosition;
    overlayScrollPosition = null;
    document.body.style.removeProperty("top");
    window.scrollTo({ top: restorePosition, behavior: "auto" });
  }
}

function renderCompactRail(immersiveOnboarding = false) {
  const waveLayers = personaWaveLayers();
  const renderedWaveLayers = waveLayers
    .map((layer, visualIndex) => ({ ...layer, visualIndex }));
  const markColors = waveLayers.filter((layer) => !layer.placeholder).map((layer) => layer.color);
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const layerCount = Math.max(1, renderedWaveLayers.length);
  const firstWaveY = layerCount === 1 ? 132 : 76;
  const lastWaveY = layerCount === 1 ? firstWaveY : 204;
  const sourceWaveSpan = Math.max(
    1,
    PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.bottomBaseline - PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.topBaseline,
  );
  const compactWaveBaseline = (layer, fallbackIndex) => {
    if (layer.placeholder || !Number.isFinite(Number(layer.baseline)) || layerCount === 1) return firstWaveY;
    const normalizedBaseline = Math.max(0, Math.min(
      1,
      (Number(layer.baseline) - PERSONA_EFFORT_WAVE_LAYOUT_DEFAULTS.topBaseline) / sourceWaveSpan,
    ));
    return firstWaveY + ((lastWaveY - firstWaveY) * normalizedBaseline)
      || firstWaveY + (fallbackIndex * 24);
  };
  const brandCardHeight = Math.min(360, 288 + (Math.max(0, layerCount - 2) * 18));
  const brandCardStyle = `--wave-layer-count:${layerCount};--brand-card-height:${brandCardHeight}px`;
  const compactWavePhaseOrigin = 0.18;
  const compactWavePhaseStep = 2.399963;
  const compactWaveStartOffset = 0.53;
  const items = [
    ["today", "today", "Moves"],
    ["projects", "projects", "Projects"],
    ["direction", "personas", "Personas"],
  ];
  return `
    <aside class="nav-rail ${immersiveOnboarding ? "onboarding-rail" : ""}" aria-label="${immersiveOnboarding ? "Onboarding controls" : "Compact navigation"}">
      ${immersiveOnboarding ? renderPresentationPreferences("onboarding") : `
        <div class="rail-brand-wrap">
        <button type="button" class="rail-brand" data-open-today aria-label="Go to today's Moves">
          ${tsunamiWaveMark("rail-tsunami-mark", {
            colors: markColors,
            gradientId: "rail-tsunami-mark-gradient",
            animated: !prefersReducedMotion,
          })}
        </button>
        <div class="rail-brand-tooltip" role="group" aria-label="About Skwim" style="${brandCardStyle}">
          <strong class="rail-brand-card-title">Skwim</strong>
          <div class="rail-brand-card-wave" aria-hidden="true">
            <svg viewBox="0 0 200 240" preserveAspectRatio="none">
              <defs>
                ${renderedWaveLayers.map((layer, index) => {
                  const baseline = compactWaveBaseline(layer, layer.visualIndex);
                  const nextLayer = renderedWaveLayers[index + 1];
                  const nextBaseline = nextLayer
                    ? compactWaveBaseline(nextLayer, nextLayer.visualIndex)
                    : 240;
                  const gapBelow = Math.max(24, nextBaseline - baseline);
                  const depthEnd = Math.min(258, baseline + Math.min(30, gapBelow * 0.72));
                  const fillEnd = nextLayer
                    ? Math.min(258, baseline + Math.max(48, gapBelow * 1.85))
                    : 258;
                  return `
                    <linearGradient id="persona-wave-depth-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${baseline - 16}" x2="0" y2="${depthEnd}">
                      <stop offset="0%" stop-color="var(--rail-brand-surface)" stop-opacity="0.82"></stop>
                      <stop offset="34%" stop-color="var(--rail-brand-surface)" stop-opacity="0.34"></stop>
                      <stop offset="100%" stop-color="var(--rail-brand-surface)" stop-opacity="0"></stop>
                    </linearGradient>
                    <linearGradient id="persona-wave-fill-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${baseline - 16}" x2="0" y2="${fillEnd}">
                      <stop offset="0%" stop-color="color-mix(in srgb, ${escapeAttr(layer.color)} 76%, var(--rail-brand-surface))" stop-opacity="0.72"></stop>
                      <stop offset="20%" stop-color="color-mix(in srgb, ${escapeAttr(layer.color)} 62%, var(--rail-brand-surface))" stop-opacity="0.52"></stop>
                      <stop offset="56%" stop-color="color-mix(in srgb, ${escapeAttr(layer.color)} 34%, var(--rail-brand-surface))" stop-opacity="0.22"></stop>
                      <stop offset="82%" stop-color="color-mix(in srgb, ${escapeAttr(layer.color)} 16%, var(--rail-brand-surface))" stop-opacity="0.08"></stop>
                      <stop offset="100%" stop-color="var(--rail-brand-surface)" stop-opacity="0"></stop>
                    </linearGradient>
                  `;
                }).join("")}
              </defs>
              ${renderedWaveLayers.map((layer, index) => {
                const visualIndex = layer.visualIndex;
                const y = compactWaveBaseline(layer, visualIndex);
                const amplitude = 11.5 + (visualIndex % 3);
                const foregroundWeight = (index + 1) / Math.max(1, renderedWaveLayers.length);
                const depthOpacity = (0.14 + (foregroundWeight * 0.08)).toFixed(2);
                const fillOpacity = (0.68 + (foregroundWeight * 0.12)).toFixed(2);
                const strokeOpacity = (0.76 + (foregroundWeight * 0.12)).toFixed(2);
                const duration = 5.6 / Math.max(0.1, Number(layer.tempoFactor || 1));
                const wavelength = 224 + ((visualIndex % 3) * 8);
                const targetPhase = (compactWavePhaseOrigin + (visualIndex * compactWavePhaseStep)) % (Math.PI * 2);
                const animationPhaseLead = prefersReducedMotion
                  ? 0
                  : (Math.PI * 2 * visualIndex * compactWaveStartOffset) / duration;
                const wave = personaTravelingWave(y, amplitude, targetPhase - animationPhaseLead, {
                  startX: -380,
                  endX: 580,
                  bottomY: 258,
                  wavelength,
                  harmonicPhase: 0.34 + ((visualIndex % 3) * 0.11),
                });
                const travel = waveTravelAnimation(wavelength, duration, -visualIndex * compactWaveStartOffset, prefersReducedMotion);
                return `
                  <g class="rail-brand-wave-layer" style="--wave-color:${escapeAttr(layer.color)}; --wave-depth-opacity:${depthOpacity}; --wave-fill-opacity:${fillOpacity}; --wave-stroke-opacity:${strokeOpacity}">
                    <g class="rail-brand-wave-travel">
                      ${travel}
                      <path class="rail-brand-wave-depth" fill="url(#persona-wave-depth-${index})" d="${escapeAttr(wave.fill)}"></path>
                      <path class="rail-brand-wave-fill" fill="url(#persona-wave-fill-${index})" d="${escapeAttr(wave.fill)}"></path>
                      <path class="rail-brand-wave-stroke" fill="none" stroke="${escapeAttr(layer.color)}" d="${escapeAttr(wave.crest)}"></path>
                    </g>
                  </g>
                `;
              }).join("")}
            </svg>
          </div>
          <a class="rail-brand-signature" href="https://github.com/playdrian" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6a9.6 9.6 0 0 0-3.03 18.71c.48.09.66-.21.66-.47v-1.68c-2.69.59-3.26-1.14-3.26-1.14-.44-1.12-1.08-1.42-1.08-1.42-.88-.6.07-.59.07-.59.97.07 1.48 1 1.48 1 .87 1.48 2.27 1.05 2.82.8.09-.62.34-1.05.61-1.29-2.14-.24-4.4-1.07-4.4-4.75 0-1.05.38-1.91 1-2.58-.1-.24-.43-1.22.09-2.54 0 0 .81-.26 2.64.99A9.16 9.16 0 0 1 12 7.41c.82 0 1.63.11 2.4.32 1.83-1.25 2.64-.99 2.64-.99.52 1.32.19 2.3.09 2.54.62.67 1 1.53 1 2.58 0 3.69-2.26 4.5-4.41 4.74.35.3.65.88.65 1.78v2.46c0 .26.18.57.67.47A9.6 9.6 0 0 0 12 2.6Z" /></svg>
            <span>Playdrian</span>
          </a>
        </div>
      </div>
        <nav class="rail-nav" aria-label="Main sections">
        ${items.map(([key, icon, label]) => {
          return `
          <button class="rail-button ${activeSection === key ? "active" : ""}" data-section="${key}" aria-label="${label}" data-tooltip="${label}">
            ${railIcon(icon)}
          </button>
        `;
        }).join("")}
        </nav>
      `}
      <div class="rail-bottom">
        ${saveStatusMarkup(true)}
        <button class="rail-button ${activeSection === "settings" ? "active" : ""}" data-section="settings" aria-label="Settings" data-tooltip="Settings">
          ${railIcon("settings")}
        </button>
      </div>
    </aside>
  `;
}

function personaTravelingWave(baseY, amplitude, phase, geometry = {}) {
  const startX = geometry.startX ?? -420;
  const endX = geometry.endX ?? 620;
  const bottomY = geometry.bottomY ?? 270;
  const wavelength = geometry.wavelength || 232;
  const crest = personaWavePath(baseY, amplitude, phase, { ...geometry, startX, endX, wavelength });
  return {
    crest,
    fill: `${crest} L ${endX} ${bottomY} L ${startX} ${bottomY} Z`,
  };
}

function waveTravelAnimation(wavelength, duration, begin, prefersReducedMotion, loopCycles = 1) {
  if (prefersReducedMotion) return "";
  const travelDistance = wavelength * loopCycles;
  const loopDuration = duration * loopCycles;
  return `<animateTransform attributeName="transform" type="translate" from="0 0" to="${-travelDistance} 0" dur="${Number(loopDuration).toFixed(2)}s" begin="${Number(begin).toFixed(2)}s" repeatCount="indefinite" calcMode="linear"></animateTransform>`;
}

function waveClockBegin(duration, phaseLead = 0) {
  return -((Date.now() / 1000) % duration) - phaseLead;
}

function waveVerticalAnimation(distance, duration, begin, prefersReducedMotion) {
  if (prefersReducedMotion || !distance) return "";
  const top = Number(-distance).toFixed(2);
  const bottom = Number(distance).toFixed(2);
  return `<animateTransform attributeName="transform" type="translate" values="0 ${top};0 ${bottom};0 ${top}" dur="${Number(duration).toFixed(2)}s" begin="${Number(begin).toFixed(2)}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1"></animateTransform>`;
}

function personaWavePath(baseY, amplitude, phase, geometry = {}) {
  const startX = geometry.startX ?? -140;
  const endX = geometry.endX ?? 340;
  const pointSpacing = geometry.pointSpacing || 20;
  const pointCount = Math.ceil((endX - startX) / pointSpacing) + 1;
  const wavelength = geometry.wavelength || 232;
  const harmonicWeight = geometry.harmonicWeight ?? 0.08;
  const harmonicPhase = geometry.harmonicPhase ?? 0.42;
  const loopCycles = geometry.loopCycles ?? 1;
  const wavelengthModulation = geometry.wavelengthModulation ?? 0;
  const modulationPhase = geometry.modulationPhase ?? 0;
  const crestHeightModulation = geometry.crestHeightModulation ?? 0;
  const crestHeightPhase = geometry.crestHeightPhase ?? 0;
  const loopLength = wavelength * loopCycles;
  const points = Array.from({ length: pointCount }, (_, pointIndex) => {
    const x = startX + (pointIndex * pointSpacing);
    const baseTheta = ((x / wavelength) * Math.PI * 2) + phase;
    const modulationTheta = ((x / loopLength) * Math.PI * 2) + modulationPhase;
    const theta = baseTheta + (wavelengthModulation * Math.sin(modulationTheta));
    const heightScale = 1 + (crestHeightModulation * Math.sin(modulationTheta + crestHeightPhase));
    const swell = heightScale * ((Math.sin(theta) + (harmonicWeight * Math.sin((theta * 2) + harmonicPhase))) / (1 + (harmonicWeight * 0.75)));
    return { x, y: baseY - (amplitude * swell) };
  });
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

function livingWaveClockSeconds(frameTimestamp = performance.now()) {
  const timeOrigin = Number(performance.timeOrigin) || (Date.now() - performance.now());
  return (timeOrigin + frameTimestamp) / 1000;
}

function livingWaveOptions(element) {
  if (element.dataset.livingWave === "moves") {
    return {
      profile: "moves",
      baseY: 112,
      amplitude: 48,
      wavelength: 264,
      primaryPeriod: 6.1,
      phase: 2.34,
      tileCycles: 3,
      startX: -120,
      endX: 320,
      bottomY: 270,
      pointSpacing: 7,
    };
  }
  const wavelength = Number(element.dataset.livingWaveWavelength || 500);
  return {
    profile: "personas",
    rhythmIndex: Number(element.dataset.livingWaveRhythm || 0),
    baseY: Number(element.dataset.livingWaveBaseline || 0),
    amplitude: Number(element.dataset.livingWaveAmplitude || 0),
    wavelength,
    primaryPeriod: Number(element.dataset.livingWavePeriod || (wavelength / 64)),
    phase: Number(element.dataset.livingWavePhase || 0),
    tileCycles: 3,
    startX: -30,
    endX: 1030,
    bottomY: Number(element.dataset.livingWaveBottomY || 528),
    pointSpacing: 12,
  };
}

function updateLivingWave(target, timeSeconds) {
  const wave = dispersiveWavePath({ ...target.options, timeSeconds });
  target.fills.forEach((path) => path.setAttribute("d", wave.fill));
  target.crests.forEach((path) => path.setAttribute("d", wave.crest));
}

function cancelLivingWaveAnimation() {
  if (livingWaveAnimationFrame) cancelAnimationFrame(livingWaveAnimationFrame);
  livingWaveAnimationFrame = 0;
}

function initializeLivingWaveMotion() {
  cancelLivingWaveAnimation();
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const targets = [...document.querySelectorAll("[data-living-wave]")].map((element) => ({
    element,
    options: livingWaveOptions(element),
    fills: [...element.querySelectorAll("[data-living-wave-fill]")],
    crests: [...element.querySelectorAll("[data-living-wave-crest]")],
  })).filter((target) => target.fills.length && target.crests.length);
  if (!targets.length) return;

  const animate = (frameTimestamp) => {
    if (!targets.some((target) => target.element.isConnected)) {
      livingWaveAnimationFrame = 0;
      return;
    }
    const timeSeconds = livingWaveClockSeconds(frameTimestamp);
    targets.forEach((target) => {
      if (target.element.isConnected) updateLivingWave(target, timeSeconds);
    });
    livingWaveAnimationFrame = requestAnimationFrame(animate);
  };
  livingWaveAnimationFrame = requestAnimationFrame(animate);
}

function railIcon(name) {
  if (name === "today") {
    return `
      <svg class="rail-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.25v3.25M12 17.5v3.25M4.42 7.63l2.82 1.62M16.76 14.75l2.82 1.62M19.58 7.63l-2.82 1.62M7.24 14.75l-2.82 1.62" />
      </svg>
    `;
  }
  if (name === "personas") {
    return `<svg class="rail-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.15 5.8a1 1 0 0 1 1.7 0l6.05 10.7a1 1 0 0 1-.87 1.5H5.97a1 1 0 0 1-.87-1.5Z" /></svg>`;
  }
  if (name === "projects") {
    return `<svg class="rail-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" /></svg>`;
  }
  if (name === "lock") {
    return `<svg class="rail-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10" width="13" height="10" rx="2.5" /><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10M12 14v2" /></svg>`;
  }
  return `
    <svg class="rail-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="2.8" />
      <path d="M12.2 3h-.4a1.7 1.7 0 0 0-1.7 1.7v.15a1.7 1.7 0 0 1-.85 1.47l-.42.24a1.7 1.7 0 0 1-1.7 0L7 6.49a1.7 1.7 0 0 0-2.32.62l-.2.35a1.7 1.7 0 0 0 .62 2.32l.13.08a1.7 1.7 0 0 1 .85 1.47v.49a1.7 1.7 0 0 1-.85 1.47l-.13.08a1.7 1.7 0 0 0-.62 2.32l.2.35a1.7 1.7 0 0 0 2.32.62l.13-.07a1.7 1.7 0 0 1 1.7 0l.42.24a1.7 1.7 0 0 1 .85 1.47v.15a1.7 1.7 0 0 0 1.7 1.7h.4a1.7 1.7 0 0 0 1.7-1.7v-.15a1.7 1.7 0 0 1 .85-1.47l.42-.24a1.7 1.7 0 0 1 1.7 0l.13.07a1.7 1.7 0 0 0 2.32-.62l.2-.35a1.7 1.7 0 0 0-.62-2.32l-.13-.08a1.7 1.7 0 0 1-.85-1.47v-.49a1.7 1.7 0 0 1 .85-1.47l.13-.08a1.7 1.7 0 0 0 .62-2.32l-.2-.35A1.7 1.7 0 0 0 17 6.49l-.13.07a1.7 1.7 0 0 1-1.7 0l-.42-.24a1.7 1.7 0 0 1-.85-1.47V4.7A1.7 1.7 0 0 0 12.2 3Z" />
    </svg>
  `;
}

function tsunamiWaveMark(className = "", options = {}) {
  const colors = (options.colors || []).filter(Boolean);
  const gradientId = options.gradientId || "tsunami-mark-gradient";
  const animated = Boolean(options.animated && colors.length > 1);
  const stroke = colors.length > 1 ? `url(#${escapeAttr(gradientId)})` : escapeAttr(colors[0] || "currentColor");
  // Keep the palette fields broad enough that the compact mark reveals one
  // Persona and a transition rather than compressing much of the palette at
  // once. Scale duration with the longer cycle so travel speed stays steady.
  const animatedGradientLength = 128;
  const animatedGradientDuration = "10.3s";
  const gradientSolidFraction = 0.48;
  const gradientTransitionStops = [
    [0.62, 75],
    [0.75, 50],
    [0.88, 25],
  ];
  const gradientStops = animated
    ? [
      `<stop offset="0%" stop-color="${escapeAttr(colors[0])}"></stop>`,
      ...colors.flatMap((color, index) => {
        const holdOffset = ((index + gradientSolidFraction) / colors.length) * 100;
        const nextOffset = ((index + 1) / colors.length) * 100;
        const nextColor = colors[(index + 1) % colors.length];
        return [
          `<stop offset="${Number(holdOffset.toFixed(2))}%" stop-color="${escapeAttr(color)}"></stop>`,
          ...gradientTransitionStops.map(([position, colorWeight]) => {
            const offset = ((index + position) / colors.length) * 100;
            const blendedColor = `color-mix(in srgb, ${color} ${colorWeight}%, ${nextColor})`;
            return `<stop offset="${Number(offset.toFixed(2))}%" stop-color="${escapeAttr(blendedColor)}"></stop>`;
          }),
          `<stop offset="${Number(nextOffset.toFixed(2))}%" stop-color="${escapeAttr(nextColor)}"></stop>`,
        ];
      }),
    ].join("")
    : colors.map((color, index) => {
      const offset = (index / (colors.length - 1)) * 100;
      return `<stop offset="${Number(offset.toFixed(2))}%" stop-color="${escapeAttr(color)}"></stop>`;
    }).join("");
  const gradient = colors.length > 1
    ? `
      <defs>
        <linearGradient
          id="${escapeAttr(gradientId)}"
          gradientUnits="userSpaceOnUse"
          x1="${animated ? -animatedGradientLength : 3}"
          y1="24"
          x2="${animated ? 0 : 45}"
          y2="24"
          ${animated ? 'spreadMethod="repeat"' : ""}
        >
          ${gradientStops}
          ${animated ? `
            <animate attributeName="x1" from="0" to="-${animatedGradientLength}" dur="${animatedGradientDuration}" repeatCount="indefinite" calcMode="linear"></animate>
            <animate attributeName="x2" from="${animatedGradientLength}" to="0" dur="${animatedGradientDuration}" repeatCount="indefinite" calcMode="linear"></animate>
          ` : ""}
        </linearGradient>
      </defs>
    `
    : "";
  return `
    <svg class="tsunami-mark ${escapeAttr(className)}" viewBox="0 8 48 32" aria-hidden="true" focusable="false">
      ${gradient}
      <g class="tsunami-mark-shape" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8.5 16C13.5 16 17 20 21 24C23.5 28 26 34 29.5 34C36.5 34 40 29 43 24"></path>
        <path d="M8.5 32C13.5 32 17 28 21 24C23.5 20 26 14 29.5 14C36.5 14 40 19 43 24"></path>
      </g>
    </svg>
  `;
}

function personaWaveLayers() {
  const layers = layoutPersonaEffortWaves(personaEffortWaveMetrics())
    .map((metric) => ({
      id: metric.id,
      name: metric.name,
      baseline: metric.baseline,
      monthPoints: metric.monthPoints,
      allTimePoints: metric.allTimePoints,
      tempoFactor: metric.tempoFactor,
      color: metric.color,
    }))
    .slice(0, 6);
  if (layers.length) return layers;
  return [{
    id: "empty-persona-wave",
    name: "",
    points: 0,
    color: "hsl(0 0% 94%)",
    placeholder: true,
  }];
}

function sectionMarkup() {
  if (activeSection === "reflection") setActiveSection("today");
  if (activeSection === "projects") return renderProjects();
  if (activeSection === "direction") return renderDirection();
  if (activeSection === "settings") return renderSettings();
  if (shouldShowImmersiveOnboarding()) return renderOnboardingExperience();
  return renderToday();
}

function header(title, copy, actionLabel = "", className = "", action = "open-new", additionalActions = "") {
  const primaryAction = actionLabel
    ? `<button class="${action === "start-morning" ? "ghost-button" : "primary-button"}" data-action="${action}">${actionLabel}</button>`
    : "";
  return `
    <div class="topbar ${className}">
      <div>
        <h2>${title}</h2>
        <p>${copy}</p>
      </div>
      ${additionalActions || primaryAction ? `<div class="topbar-actions">${additionalActions}${primaryAction}</div>` : ""}
    </div>
  `;
}

function renderToday() {
  const log = getDailyLog();
  const isSetup = !state.personas.length || !activeProjects().length || !isOnboardingComplete();
  const currentContext = !isSetup && log.morning_completed ? currentTodayMoveContext(log) : null;
  return `
    <div class="today-page">
      ${header("Moves", "Moves help you make progress on your Projects today.", "", "today-topbar")}
      <div class="today-layout">
        <main class="today-main">
          <div class="content-grid today-stack">
            ${isSetup
              ? `${isOnboardingComplete() ? renderMovesCommandDeck(log, { stashOnly: true }) : ""}${renderSetupRitual()}`
              : log.morning_completed
                ? `${renderMovesCommandDeck(log)}${renderTodayDashboard(log, currentContext)}`
                : renderBeforeMorning(log)}
          </div>
        </main>
        <aside class="today-calendar-column" aria-label="Today calendar">
          ${renderTodayCalendarPanel()}
        </aside>
      </div>
      ${renderMovesCurrentFloor(currentContext)}
    </div>
  `;
}

function hasCompletedMorningPlan() {
  return Object.values(state.dailyLogs || {}).some((log) => Boolean(log?.morning_completed));
}

function isOnboardingComplete() {
  if (Object.prototype.hasOwnProperty.call(state.settings || {}, "onboarding_completed")) {
    return Boolean(state.settings.onboarding_completed);
  }
  return hasCompletedMorningPlan();
}

function isDemoLaunchIntro() {
  return DEMO_SITE && Boolean(state.settings.demo_intro_visible);
}

function shouldShowImmersiveOnboarding() {
  return isDemoLaunchIntro() || !isOnboardingComplete();
}

function onboardingStage() {
  if (!state.personas.length) return state.settings.onboarding_stage || "welcome";
  if (!activeProjects().length) return "project";
  if (!getDailyLog().commitments.length) return "move";
  return "plan";
}

const ONBOARDING_STAGES = ["welcome", "model", "persona", "project", "move", "plan"];

function visibleOnboardingStage() {
  if (isDemoLaunchIntro()) {
    if (onboardingViewStage === "welcome" || onboardingViewStage === "model") return onboardingViewStage;
    return state.settings.onboarding_stage === "model" ? "model" : "welcome";
  }
  const canonicalStage = onboardingStage();
  const canonicalIndex = ONBOARDING_STAGES.indexOf(canonicalStage);
  const viewIndex = ONBOARDING_STAGES.indexOf(onboardingViewStage);
  return viewIndex >= 0 && viewIndex <= canonicalIndex ? onboardingViewStage : canonicalStage;
}

function canNavigateOnboarding(direction) {
  if (isDemoLaunchIntro()) {
    const demoStages = ["welcome", "model"];
    const currentIndex = demoStages.indexOf(visibleOnboardingStage());
    const unlockedIndex = state.settings.onboarding_stage === "model" ? 1 : 0;
    const targetIndex = currentIndex + direction;
    return targetIndex >= 0 && targetIndex <= unlockedIndex;
  }
  const currentIndex = ONBOARDING_STAGES.indexOf(visibleOnboardingStage());
  const canonicalIndex = ONBOARDING_STAGES.indexOf(onboardingStage());
  const targetIndex = currentIndex + direction;
  return targetIndex >= 0 && targetIndex <= canonicalIndex;
}

function captureOnboardingDraft() {
  const form = document.querySelector(".onboarding-experience .onboarding-form");
  if (!form) return;
  onboardingDrafts[visibleOnboardingStage()] = readModalValues(form);
}

function navigateOnboarding(direction) {
  if (!canNavigateOnboarding(direction)) return;
  captureOnboardingDraft();
  const currentIndex = ONBOARDING_STAGES.indexOf(visibleOnboardingStage());
  onboardingViewStage = ONBOARDING_STAGES[currentIndex + direction];
  render({ autoFocus: false });
  requestAnimationFrame(() => {
    const preferred = document.querySelector(`[data-action="onboarding-${direction < 0 ? "previous" : "next"}"]:not(:disabled)`);
    const fallback = document.querySelector(".onboarding-step-arrow:not(:disabled), [data-primary-ritual]");
    (preferred || fallback)?.focus({ preventScroll: true });
  });
}

function onboardingArrowIcon(direction) {
  const path = direction === "previous" ? "M15 5 8 12l7 7" : "m9 5 7 7-7 7";
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"></path></svg>`;
}

function renderOnboardingArrow(direction) {
  const step = direction === "previous" ? -1 : 1;
  const disabled = !canNavigateOnboarding(step);
  const label = direction === "previous" ? "Previous onboarding step" : "Next onboarding step";
  return `
    <button class="onboarding-step-arrow onboarding-step-arrow-${direction}" type="button" data-action="onboarding-${direction}" aria-label="${label}" ${disabled ? "disabled" : ""}>
      ${onboardingArrowIcon(direction)}
    </button>
  `;
}

function renderOnboardingExperience() {
  const stage = visibleOnboardingStage();
  return `
    <section class="onboarding-experience onboarding-stage-${stage}" aria-labelledby="onboarding-title">
      <div class="onboarding-stage-content">
        ${renderOnboardingStage(stage)}
      </div>
      ${renderOnboardingWaveBand()}
    </section>
  `;
}

function renderOnboardingManifestoDialog() {
  return `
    <dialog
      class="onboarding-manifesto-dialog"
      id="onboarding-manifesto-dialog"
      data-onboarding-manifesto-dialog
      aria-labelledby="onboarding-manifesto-title"
    >
      <article class="onboarding-manifesto-reader modal-sectioned">
        <header class="modal-sectioned-header onboarding-manifesto-header">
          <h2 id="onboarding-manifesto-title" tabindex="-1">You become every day.</h2>
          ${tsunamiWaveMark("onboarding-manifesto-brand-mark", {
            colors: TSUNAMI_WELCOME_COLORS,
            gradientId: "onboarding-manifesto-mark-gradient",
          })}
        </header>
        <div class="modal-sectioned-body onboarding-manifesto-body" data-onboarding-manifesto-body>
          <div class="onboarding-manifesto-lead">
            <p>An artist. A great friend. A curious home cook. The person who tries the weird idea. Skwim helps you do what matters and become who you want to be, starting today.</p>
          </div>
          <div class="onboarding-manifesto-model" aria-label="Persona leads to Project leads to Move">
            <span class="onboarding-manifesto-model-step">
              <span class="onboarding-manifesto-model-icon" aria-hidden="true">${railIcon("personas")}</span>
              <strong>Persona</strong>
            </span>
            <span class="onboarding-manifesto-model-arrow" aria-hidden="true">→</span>
            <span class="onboarding-manifesto-model-step">
              <span class="onboarding-manifesto-model-icon" aria-hidden="true">${railIcon("projects")}</span>
              <strong>Project</strong>
            </span>
            <span class="onboarding-manifesto-model-arrow" aria-hidden="true">→</span>
            <span class="onboarding-manifesto-model-step">
              <span class="onboarding-manifesto-model-icon" aria-hidden="true">${railIcon("today")}</span>
              <strong>Move</strong>
            </span>
          </div>
          <div class="onboarding-manifesto-explanation">
            <p>A Persona names who you want to become. A Project is a finishable outcome that helps you become that person. A Move is one action you can take today.</p>
            <p>The direction is yours. A Move might build a skill, help someone you care about, follow a curiosity, or simply be fun.</p>
          </div>
        </div>
        <form class="modal-sectioned-actions" method="dialog">
          <button class="ghost-button" type="submit">Close</button>
        </form>
      </article>
    </dialog>
  `;
}

function renderOnboardingStage(stage) {
  if (stage === "welcome") {
    const action = isDemoLaunchIntro()
      ? "demo-intro-continue"
      : canNavigateOnboarding(1) ? "onboarding-next" : "onboarding-start";
    return `
      <a class="onboarding-signature" href="https://github.com/playdrian" target="_blank" rel="noreferrer" aria-label="Visit Playdrian on GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6a9.6 9.6 0 0 0-3.03 18.71c.48.09.66-.21.66-.47v-1.68c-2.69.59-3.26-1.14-3.26-1.14-.44-1.12-1.08-1.42-1.08-1.42-.88-.6.07-.59.07-.59.97.07 1.48 1 1.48 1 .87 1.48 2.27 1.05 2.82.8.09-.62.34-1.05.61-1.29-2.14-.24-4.4-1.07-4.4-4.75 0-1.05.38-1.91 1-2.58-.1-.24-.43-1.22.09-2.54 0 0 .81-.26 2.64.99A9.16 9.16 0 0 1 12 7.41c.82 0 1.63.11 2.4.32 1.83-1.25 2.64-.99 2.64-.99.52 1.32.19 2.3.09 2.54.62.67 1 1.53 1 2.58 0 3.69-2.26 4.5-4.41 4.74.35.3.65.88.65 1.78v2.46c0 .26.18.57.67.47A9.6 9.6 0 0 0 12 2.6Z" /></svg>
        <span>Playdrian</span>
      </a>
      <div class="onboarding-copy onboarding-welcome">
        <span class="onboarding-fish-lane" aria-hidden="true">
          <span class="onboarding-fish-arrival">
            <span class="onboarding-fish-current">
              ${tsunamiWaveMark("onboarding-brand-mark", {
                colors: TSUNAMI_WELCOME_COLORS,
                gradientId: "onboarding-tsunami-mark-gradient",
              })}
            </span>
          </span>
        </span>
        <h1 id="onboarding-title">Welcome to <span class="onboarding-title-accent">Skwim</span>.</h1>
        <p>Do what matters and become who you want to be.</p>
        <div class="onboarding-welcome-actions">
          <button class="primary-button onboarding-primary" type="button" data-action="${action}" data-primary-ritual>Get started</button>
          <button
            class="ghost-button onboarding-manifesto-trigger"
            type="button"
            data-open-onboarding-manifesto
            aria-haspopup="dialog"
            aria-controls="onboarding-manifesto-dialog"
          >Why?</button>
        </div>
        ${renderOnboardingManifestoDialog()}
      </div>
    `;
  }
  if (stage === "model") {
    const action = isDemoLaunchIntro()
      ? "enter-demo"
      : canNavigateOnboarding(1) ? "onboarding-next" : "onboarding-continue";
    return `
      <div class="onboarding-copy onboarding-model">
        <span class="onboarding-kicker">How Skwim works</span>
        <h1 id="onboarding-title">What you do shapes who you become.</h1>
        <p>Build towards your Personas by finishing Projects, one Move at a time.</p>
        <div class="onboarding-navigated-surface onboarding-navigated-surface-model">
          ${renderOnboardingArrow("previous")}
          <div class="onboarding-model-path" aria-label="Persona leads to Project leads to Move">
            ${onboardingConcept("personas", "01", "Persona", "Who you want to become")}
            <span aria-hidden="true">→</span>
            ${onboardingConcept("projects", "02", "Project", "A finishable outcome that helps you become that person")}
            <span aria-hidden="true">→</span>
            ${onboardingConcept("today", "03", "Move", "One thing you can do today to advance that Project")}
          </div>
          ${renderOnboardingArrow("next")}
        </div>
        <button class="primary-button onboarding-primary" type="button" data-action="${action}" data-primary-ritual>Keep skwimming</button>
      </div>
    `;
  }
  if (stage === "persona") {
    const persona = activePersonas()[0];
    const draft = onboardingDrafts.persona || {};
    const color = draft.color ?? persona?.color ?? onboardingWaveColorPreview;
    return `
      <div class="onboarding-flow-stage">
        ${renderOnboardingProgress("persona")}
        <div class="onboarding-navigated-surface onboarding-navigated-surface-compact">
          ${renderOnboardingArrow("previous")}
          <form class="onboarding-card onboarding-form form-grid" data-form="persona" data-edit-id="${escapeAttr(persona?.id || "")}">
            <div class="onboarding-heading">
              <span class="onboarding-kicker">First, define a Persona</span>
              <h1 id="onboarding-title">${persona ? "Refine your first Persona" : "Create your first Persona"}</h1>
              <p>A Persona names who you want to become. You grow into it through the Projects you finish.</p>
            </div>
            ${input("modal:name", "Persona name", draft.name ?? persona?.name ?? "", "text", { placeholder: "e.g. Artist, Builder, Manager" })}
            ${renderPersonaSymbolsSetting("onboarding", color)}
            ${colorChoiceGroup("modal:color", "Label color", color, DOMAIN_COLORS)}
            ${textarea("modal:why_it_matters", "Why does this Persona matter to you?", draft.why_it_matters ?? persona?.why_it_matters ?? "", { optional: true, placeholder: "e.g. I want to build a durable creative practice." })}
            ${textarea("modal:current_vision", "What does this Persona look like in practice?", draft.current_vision ?? persona?.current_vision ?? "", { optional: true, placeholder: "e.g. I make and share work consistently." })}
            <button class="primary-button onboarding-primary" type="submit">${persona ? "Save Persona" : "Create Persona"}</button>
          </form>
          ${renderOnboardingArrow("next")}
        </div>
      </div>
    `;
  }
  if (stage === "project") {
    const persona = activePersonas()[0];
    const project = activeProjects()[0];
    const draft = onboardingDrafts.project || {};
    return `
      <div class="onboarding-flow-stage">
        ${renderOnboardingProgress("project")}
        <div class="onboarding-navigated-surface onboarding-navigated-surface-compact">
          ${renderOnboardingArrow("previous")}
          <form class="onboarding-card onboarding-form form-grid" data-form="project" data-edit-id="${escapeAttr(project?.id || "")}">
            <div class="onboarding-heading">
              <span class="onboarding-kicker">For your ${escapeHtml(persona.name)} Persona</span>
              <h1 id="onboarding-title">${project ? "Refine your first Project" : "Create your first Project"}</h1>
              <p>A Project is something meaningful you can finish to help you become that person.</p>
            </div>
            ${input("modal:title", "Project name", draft.title ?? project?.title ?? "", "text", { placeholder: "e.g. Publish my portfolio" })}
            ${personaSelect("modal:persona_id", "Persona", draft.persona_id ?? project?.persona_id ?? persona.id)}
            <label>${fieldLabel("Done looks like", { optional: true })}
              <textarea class="project-outcome-field" data-field="modal:desired_outcome" placeholder="e.g. The portfolio is live and shared.">${escapeHtml(draft.desired_outcome ?? project?.desired_outcome ?? "")}</textarea>
              <small class="field-help">Describe the finish line, not every step.</small>
            </label>
            <button class="primary-button onboarding-primary" type="submit">${project ? "Save Project" : "Create Project"}</button>
          </form>
          ${renderOnboardingArrow("next")}
        </div>
      </div>
    `;
  }
  if (stage === "move") {
    const project = activeProjects()[0];
    const move = getDailyLog().commitments[0];
    const draft = onboardingDrafts.move || {};
    return `
      <div class="onboarding-flow-stage">
        ${renderOnboardingProgress("move")}
        <div class="onboarding-navigated-surface onboarding-navigated-surface-compact">
          ${renderOnboardingArrow("previous")}
          <form class="onboarding-card onboarding-form form-grid" data-form="move" data-edit-id="${escapeAttr(move?.id || "")}">
            <div class="onboarding-heading">
              <span class="onboarding-kicker">For ${escapeHtml(project.title)}</span>
              <h1 id="onboarding-title">${move ? "Refine your first Move" : "Create your first Move"}</h1>
              <p>A Move is one thing you can do today to advance this Project and become who you want to be.</p>
            </div>
            ${projectSelect("modal:project_id", "Project", draft.project_id ?? move?.project_id ?? project.id)}
            ${input("modal:description", "What will you get done?", draft.description ?? move?.description ?? "", "text", { placeholder: "e.g. Draft the homepage outline" })}
            <label>Move points${pointSegment("modal:points", draft.points ?? move?.points ?? 1, { describedBy: "onboarding-move-points-help" })}<small class="field-help" id="onboarding-move-points-help">Points describe effort, not importance. Start with 1.</small></label>
            <button class="primary-button onboarding-primary" type="submit">${move ? "Save Move" : "Create Move"}</button>
          </form>
          ${renderOnboardingArrow("next")}
        </div>
      </div>
    `;
  }
  const firstMove = getDailyLog().commitments[0];
  const project = state.projects.find((item) => item.id === firstMove?.project_id);
  const persona = state.personas.find((item) => item.id === (firstMove?.persona_id || project?.persona_id));
  const firstMoveContext = [persona?.name, project?.title].filter(Boolean).join(" · ");
  return `
    <div class="onboarding-flow-stage">
      ${renderOnboardingProgress("plan")}
      <div class="onboarding-navigated-surface onboarding-navigated-surface-compact">
        ${renderOnboardingArrow("previous")}
        <div class="onboarding-card onboarding-plan-card">
          <div class="onboarding-heading">
            <span class="onboarding-kicker">Your foundation is ready</span>
            <h1 id="onboarding-title">Plan your first day</h1>
            <p>You’ve connected who you want to become with something you can do today. Now choose what fits and where to begin.</p>
          </div>
          <div class="onboarding-first-move-group">
            <span class="onboarding-first-move-label">Your first Move</span>
            <div class="onboarding-first-move ${colorClass(personaColor(firstMove?.persona_id || project?.persona_id))}">
              <div><strong data-user-copy>${escapeHtml(firstMove?.description || "")}</strong><span data-user-copy>${escapeHtml(firstMoveContext)}</span></div>
              ${renderMoveGlyph({ ...(firstMove || {}), completed: false }, project, { className: "onboarding-move-glyph", symbolCue: "crest" })}
            </div>
          </div>
          <button class="primary-button onboarding-primary" type="button" data-action="start-morning" data-primary-ritual>Plan your day</button>
        </div>
        ${renderOnboardingArrow("next")}
      </div>
    </div>
  `;
}

function onboardingConcept(icon, number, title, description) {
  return `
    <div class="onboarding-concept">
      <div class="onboarding-concept-heading">
        <span class="onboarding-concept-icon" aria-hidden="true">${railIcon(icon)}</span>
        <small>${number}</small>
      </div>
      <strong>${title}</strong>
      <span>${description}</span>
    </div>
  `;
}

function renderOnboardingProgress(currentStage) {
  const stages = ["persona", "project", "move"];
  const currentIndex = currentStage === "plan" ? stages.length : stages.indexOf(currentStage);
  return `
    <div class="onboarding-progress" aria-label="Onboarding progress">
      ${stages.map((stage, index) => `
        <div class="onboarding-progress-step ${index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming"}">
          <span aria-hidden="true">${index < currentIndex ? "✓" : index + 1}</span>
          <strong>${stage[0].toUpperCase()}${stage.slice(1)}</strong>
        </div>
        ${index < stages.length - 1 ? `<i aria-hidden="true"></i>` : ""}
      `).join("")}
    </div>
  `;
}

function onboardingWaveLayers() {
  const stage = visibleOnboardingStage();
  if (stage === "welcome") return TSUNAMI_WELCOME_COLORS;
  if (stage === "model") return ["#eef1f2"];
  if (!state.personas.length) {
    const preview = DOMAIN_COLOR_VALUES[String(onboardingWaveColorPreview || "").toLowerCase()];
    return [preview || "#eef1f2"];
  }
  return activePersonas().slice(0, 6).map((persona) => (
    DOMAIN_COLOR_VALUES[String(persona.color || "teal").toLowerCase()] || "#42c7bd"
  ));
}

function renderOnboardingWaveBand() {
  const stage = visibleOnboardingStage();
  const isWelcomeStage = stage === "welcome";
  const colors = onboardingWaveLayers();
  const singleLayer = colors.length === 1;
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  movesFloorWasVisible = false;
  movesFloorEnterUntil = 0;
  if (!isWelcomeStage && singleLayer) renderedMovesFloorColor = colors[0];
  const welcomeWaveProfiles = [
    { baseline: 56, amplitude: 20.5, phase: 2.49, duration: 5.33, verticalDistance: 12, verticalDuration: 7.4, verticalBegin: -2.1, entryDelay: 40, entryDuration: 680, entryDepth: 9, entryDrift: 2, wavelength: 252, harmonicWeight: 0.045, harmonicPhase: -0.85, loopCycles: 3, wavelengthModulation: 0.16, modulationPhase: 0.35, crestHeightModulation: 0.025, crestHeightPhase: 2.2 },
    { baseline: 125, amplitude: 22.5, phase: 0.27, duration: 6.33, verticalDistance: 15, verticalDuration: 8.9, verticalBegin: -5.4, entryDelay: 120, entryDuration: 800, entryDepth: 8, entryDrift: 1.5, wavelength: 236, harmonicWeight: 0.075, harmonicPhase: -1.28, loopCycles: 3, wavelengthModulation: 0.3, modulationPhase: 2.1, crestHeightModulation: 0.035, crestHeightPhase: 4.35 },
    { baseline: 194, amplitude: 21, phase: 5.34, duration: 6.65, verticalDistance: 13, verticalDuration: 6.8, verticalBegin: -4.3, entryDelay: 220, entryDuration: 920, entryDepth: 7, entryDrift: 1, wavelength: 270, harmonicWeight: 0.055, harmonicPhase: -0.58, loopCycles: 3, wavelengthModulation: 0.21, modulationPhase: 4.35, crestHeightModulation: 0.03, crestHeightPhase: 0.75 },
  ].map((profile) => ({
    ...profile,
    begin: ((profile.entryDelay + profile.entryDuration) / 1000) - (profile.duration * profile.loopCycles),
  }));
  const profileForLayer = (index) => {
    if (isWelcomeStage) return welcomeWaveProfiles[index % welcomeWaveProfiles.length];
    const duration = 6.8 + (index * 0.48);
    return {
      baseline: singleLayer ? 96 : 86 + (index * 28),
      amplitude: 24 + ((index % 3) * 1.5),
      phase: 0.82 + (index * 0.61),
      duration,
      begin: waveClockBegin(duration, 1.8 + (index * 0.57)),
      wavelength: 232 + ((index % 3) * 7),
      harmonicPhase: 0.38 + ((index % 3) * 0.09),
    };
  };
  return `
    <div class="onboarding-wave-band" aria-hidden="true">
      <svg viewBox="-100 0 400 260" preserveAspectRatio="none">
        <defs>
          ${colors.map((color, index) => {
            const profile = profileForLayer(index);
            const baseline = profile.baseline;
            const isWelcomeCoral = isWelcomeStage && color === "#ff927d";
            const crestOpacity = singleLayer ? 0.34 : 0.5;
            const bodyOpacity = singleLayer ? 0.18 : (isWelcomeCoral ? 0.32 : 0.3);
            const tailOpacity = singleLayer ? 0.05 : (isWelcomeCoral ? 0.14 : 0.08);
            const tailOffset = isWelcomeCoral ? "70%" : "58%";
            return `
              <linearGradient id="onboarding-wave-fill-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${baseline - 24}" x2="0" y2="270">
                <stop data-onboarding-wave-color offset="0%" stop-color="${escapeAttr(color)}" stop-opacity="${crestOpacity}"></stop>
                <stop data-onboarding-wave-color offset="20%" stop-color="${escapeAttr(color)}" stop-opacity="${bodyOpacity}"></stop>
                <stop data-onboarding-wave-color offset="${tailOffset}" stop-color="${escapeAttr(color)}" stop-opacity="${tailOpacity}"></stop>
                <stop offset="100%" stop-color="var(--bg)" stop-opacity="0"></stop>
              </linearGradient>
            `;
          }).join("")}
        </defs>
        ${colors.map((color, index) => {
          const isWelcomeWave = isWelcomeStage;
          const profile = profileForLayer(index);
          const baseline = profile.baseline;
          const amplitude = profile.amplitude;
          const phase = profile.phase;
          const travelingWave = () => {
            const loopCycles = profile.loopCycles ?? 1;
            const pointSpacing = isWelcomeWave ? profile.wavelength / 16 : 20;
            const loopLength = profile.wavelength * loopCycles;
            const endX = Math.max(620, 300 + loopLength + (pointSpacing * 2));
            const geometry = { ...profile, startX: -420, endX, pointSpacing };
            const wave = personaTravelingWave(baseline, amplitude, phase, geometry);
            const travel = waveTravelAnimation(profile.wavelength, profile.duration, profile.begin, prefersReducedMotion, loopCycles);
            const verticalTravel = waveVerticalAnimation(profile.verticalDistance, profile.verticalDuration, profile.verticalBegin, prefersReducedMotion);
            return `
              <g class="onboarding-wave-vertical">
                ${verticalTravel}
                <g class="onboarding-wave-travel">
                  ${travel}
                  <path class="onboarding-wave-fill" fill="url(#onboarding-wave-fill-${index})" d="${escapeAttr(wave.fill)}"></path>
                  <path class="onboarding-wave-crest" data-onboarding-wave-color fill="none" stroke="${escapeAttr(color)}" d="${escapeAttr(wave.crest)}"></path>
                </g>
              </g>
            `;
          };
          const entranceAnimation = () => {
            if (!isWelcomeWave || prefersReducedMotion) return "";
            const begin = (profile.entryDelay / 1000).toFixed(2);
            const duration = (profile.entryDuration / 1000).toFixed(2);
            const translations = `${profile.entryDrift} ${profile.entryDepth};0 0`;
            const timing = `begin="${begin}s" dur="${duration}s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.16 1 0.3 1"`;
            return `
              <animateTransform attributeName="transform" type="translate" values="${translations}" ${timing}></animateTransform>
              <animate attributeName="opacity" values="0;1" ${timing}></animate>
            `;
          };
          return `
            <g class="onboarding-wave-layer" data-onboarding-wave-layer opacity="${isWelcomeWave && !prefersReducedMotion ? "0" : "1"}" style="--onboarding-wave:${escapeAttr(color)}">
              ${entranceAnimation()}
              ${travelingWave()}
            </g>
          `;
        }).join("")}
      </svg>
    </div>
  `;
}

function previewOnboardingWaveColor(colorName) {
  const color = DOMAIN_COLOR_VALUES[String(colorName || "").toLowerCase()] || "#eef1f2";
  onboardingWaveColorPreview = colorName || "";
  document.querySelectorAll("[data-onboarding-wave-color]").forEach((element) => {
    if (element.tagName.toLowerCase() === "stop") element.setAttribute("stop-color", color);
    if (element.tagName.toLowerCase() === "path") element.setAttribute("stroke", color);
  });
  document.querySelectorAll("[data-onboarding-wave-layer]").forEach((layer) => {
    layer.style.setProperty("--onboarding-wave", color);
  });
}

function renderTodayCalendarPanel() {
  return `
    <section class="today-calendar-panel">
      <div class="calendar-panel-heading">
        <h3>MEETINGS</h3>
        ${DEMO_SITE ? `
          <button class="calendar-manage-button demo-calendar-lock-button" type="button" data-action="open-demo-calendar-info" aria-label="Available in full Skwim" data-tooltip="Available in full Skwim">
            ${railIcon("lock")}
          </button>
        ` : `
          <button class="calendar-manage-button" type="button" data-action="open-calendar-connections" aria-label="Manage calendars" title="Manage calendars">
            ${railIcon("settings")}
          </button>
        `}
      </div>
      ${calendarState.status === "success" && calendarState.providerErrors.length
        ? renderCalendarWarning(calendarState.providerErrors)
        : ""}
      ${calendarState.status === "loading" || calendarState.status === "idle"
        ? renderCalendarSkeleton()
        : calendarState.status === "error"
          ? renderCalendarError(calendarState.error)
          : renderCalendarEvents(calendarState.events)}
    </section>
  `;
}

function renderCalendarSkeleton() {
  return `
    <div class="calendar-event-list" aria-label="Loading calendar events">
      ${Array.from({ length: 3 }, () => `
        <div class="calendar-event skeleton-event">
          <span></span>
          <strong></strong>
          <small></small>
        </div>
      `).join("")}
    </div>
  `;
}

function renderCalendarError(error) {
  const message = error === "No calendar providers configured"
    ? "Connect a calendar to see meetings here."
    : error === "Missing CALENDAR_ICS_URL"
      ? "Connect a calendar to see meetings here."
      : "Calendars couldn’t refresh.";
  return `<div class="calendar-message" role="status">${escapeHtml(message)}</div>`;
}

function renderCalendarWarning(errors) {
  const providers = [...new Set(errors.map((error) => providerLabel(error.provider)))].join(", ");
  return `<div class="calendar-warning" role="status" title="${escapeAttr(`${providers} calendar refresh issue`)}">Some calendars couldn’t refresh.</div>`;
}

function renderCalendarEvents(events) {
  const displayEvents = isSampleWorkspaceMode(state.settings.workspace_mode)
    ? demoCalendarEvents(selectedDate)
    : events;
  if (!displayEvents.length) return `<div class="calendar-message" role="status">No meetings today.</div>`;
  const featured = featuredCalendarEvent(displayEvents);
  const agendaEvents = featured
    ? displayEvents.filter((event) => String(event.id) !== String(featured.id))
    : displayEvents;
  return `
    ${featured ? renderFeaturedCalendarEvent(featured) : ""}
    <div class="calendar-event-list">
      ${agendaEvents.map((event) => {
        const personaId = calendarEventPersonaId(event);
        const personaAccent = personaId ? ` has-persona-accent ${colorClass(personaColor(personaId))}` : "";
        return `
        <article class="calendar-event${personaAccent}" data-calendar-event-id="${escapeAttr(event.id)}" tabindex="0" role="button" aria-label="Open details for ${escapeAttr(event.title)}">
          <div class="calendar-event-header">
            <div class="calendar-event-time">
              <strong>${escapeHtml(formatCalendarStart(event))}</strong>
              ${event.allDay ? "" : `
                <span class="calendar-time-separator" aria-hidden="true">–</span>
                <span class="calendar-end-time">${escapeHtml(formatCalendarEnd(event))}</span>
              `}
            </div>
            <button class="calendar-event-menu" type="button" data-calendar-details="${escapeAttr(event.id)}" aria-label="More about ${escapeAttr(event.title)}">⋯</button>
          </div>
          <div class="calendar-event-content">
            <h4 ${["Calendar event", "Untitled event"].includes(event.title) ? "" : "data-user-copy"}>${escapeHtml(event.title)}</h4>
          </div>
        </article>
      `;
      }).join("")}
    </div>
  `;
}

function featuredCalendarEvent(events) {
  if (isSampleWorkspaceMode(state.settings.workspace_mode)) {
    return events.find((event) => event.id === "demo-calendar-studio") || null;
  }
  const now = Date.now();
  const current = events.find((event) => {
    const start = new Date(event.start).getTime();
    const end = new Date(event.end).getTime();
    return !event.allDay && start <= now && end > now;
  });
  if (current) return current;
  return events.find((event) => {
    if (event.allDay) return false;
    const startsIn = new Date(event.start).getTime() - now;
    return startsIn > 0 && startsIn <= 60 * 60 * 1000;
  }) || null;
}

function renderFeaturedCalendarEvent(event) {
  const now = Date.now();
  const isCurrent = new Date(event.start).getTime() <= now && new Date(event.end).getTime() > now;
  const meetingUrl = safeExternalUrl(event.meetingUrl);
  const personaId = calendarEventPersonaId(event);
  const personaAccent = personaId ? ` has-persona-accent ${colorClass(personaColor(personaId))}` : "";
  return `
    <article class="featured-calendar-event${personaAccent}" data-calendar-event-id="${escapeAttr(event.id)}" tabindex="0" role="button" aria-label="Open details for ${escapeAttr(event.title)}">
      <div class="featured-calendar-event-header">
        <strong class="featured-calendar-timing">${calendarEventTimingLabel(event, isCurrent)}</strong>
        <button class="calendar-event-menu" type="button" data-calendar-details="${escapeAttr(event.id)}" aria-label="More about ${escapeAttr(event.title)}">⋯</button>
      </div>
      <div class="featured-calendar-event-copy">
        <div>
          <strong ${["Calendar event", "Untitled event"].includes(event.title) ? "" : "data-user-copy"}>${escapeHtml(event.title)}</strong>
          <span>${escapeHtml(formatCalendarStart(event))}${event.allDay ? "" : ` – ${escapeHtml(formatCalendarEnd(event))}`}</span>
        </div>
        ${meetingUrl ? `
          <a class="join-meeting-button featured-calendar-action" href="${escapeAttr(meetingUrl)}" target="_blank" rel="noreferrer">Join</a>
        ` : ""}
      </div>
    </article>
  `;
}

function calendarEventTimingLabel(event, isCurrent = false) {
  if (isCurrent) return "Happening now";
  const minutes = Math.max(1, Math.ceil((new Date(event.start).getTime() - Date.now()) / 60000));
  return `In ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
}

function calendarEventPersonaId(event) {
  const log = state.dailyLogs[selectedDate];
  const eventIds = new Set([event?.id, event?.legacyId].filter((value) => value != null).map(String));
  return (log?.calendar_commitments || []).find((commitment) => eventIds.has(String(commitment.event_id)))?.persona_id || "";
}

function calendarEventActionUrl(event) {
  return safeExternalUrl(event?.meetingUrl) || safeExternalUrl(state.settings.default_focus_url);
}

function safeExternalUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(String(value));
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function formatCalendarStart(event) {
  if (event.allDay) return "All day";
  return formatCalendarTime(event.start);
}

function formatCalendarEnd(event) {
  if (event.allDay) return "";
  return formatCalendarTime(event.end);
}

function formatCalendarTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(currentLocale(), { hour: "numeric", minute: "2-digit" }).format(date);
}

function calendarCommitmentsFromEvents(events, existingCommitments = []) {
  const existingById = new Map(existingCommitments.map((commitment) => [String(commitment.event_id), commitment]));
  return (events || []).filter((event) => !event.allDay).map((event) => {
    const existing = existingById.get(String(event.id))
      || (event.legacyId != null ? existingById.get(String(event.legacyId)) : null);
    return {
      event_id: String(event.id),
      title: event.title,
      start: event.start,
      end: event.end,
      meeting_url: event.meetingUrl || "",
      project_id: existing?.project_id || "",
      persona_id: existing?.persona_id || "",
      points: existing ? Number(existing.points || 0) : 0,
    };
  });
}

function syncMorningRitualCalendar(events) {
  if (activeRitual !== "morning") return;
  ritualDraft.calendar_commitments = calendarCommitmentsFromEvents(
    events,
    ritualDraft.calendar_commitments || [],
  );
}

function requestTodayCalendar(options = {}) {
  const { force = false, renderAfter = true } = options;
  if (
    activeSection !== "today"
    || (!force && ["loading", "success", "error"].includes(calendarState.status))
  ) return Promise.resolve(calendarState);
  const requestGeneration = ++calendarRequestGeneration;
  const requestMode = state.settings.workspace_mode;
  const requestDate = selectedDate;
  if (isSampleWorkspaceMode(requestMode)) {
    calendarState = { status: "success", events: demoCalendarEvents(selectedDate), error: "", providerErrors: [] };
    syncMorningRitualCalendar(calendarState.events);
    if (renderAfter) {
      requestAnimationFrame(() => {
        if (activeSection === "today") render({ autoFocus: false });
      });
    }
    return Promise.resolve(calendarState);
  }
  if (requestMode === "onboarding") {
    calendarState = { status: "success", events: [], error: "", providerErrors: [] };
    syncMorningRitualCalendar([]);
    return Promise.resolve(calendarState);
  }
  calendarState = { status: "loading", events: [], error: "", providerErrors: [] };
  return fetch("/api/calendar/today", { headers: { Accept: "application/json" } })
    .then((response) => {
      if (!response.ok) throw new Error("Calendar unavailable");
      return response.json();
    })
    .then((payload) => {
      if (
        requestGeneration !== calendarRequestGeneration
        || requestMode !== state.settings.workspace_mode
        || requestDate !== selectedDate
      ) return calendarState;
      const events = Array.isArray(payload) ? payload : Array.isArray(payload?.events) ? payload.events : [];
      const providerErrors = Array.isArray(payload?.errors) ? payload.errors : [];
      if (payload?.error) {
        calendarState = { status: "error", events, error: payload.error, providerErrors };
      } else {
        calendarState = { status: "success", events, error: "", providerErrors };
      }
      syncMorningRitualCalendar(events);
      if (renderAfter && activeSection === "today") render({ autoFocus: false });
      return calendarState;
    })
    .catch(() => {
      if (
        requestGeneration !== calendarRequestGeneration
        || requestMode !== state.settings.workspace_mode
        || requestDate !== selectedDate
      ) return calendarState;
      calendarState = { status: "error", events: [], error: "Calendar unavailable", providerErrors: [] };
      if (renderAfter && activeSection === "today") render({ autoFocus: false });
      return calendarState;
    });
}

function demoCalendarEvents(date) {
  const eventWindow = (start, duration) => {
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + duration);
    return [start.toISOString(), end.toISOString()];
  };
  const atTime = (hour, minute, duration) => {
    const start = byDate(date);
    start.setHours(hour, minute, 0, 0);
    return eventWindow(start, duration);
  };
  const nextDemoMeeting = () => {
    const cachedStart = demoCalendarUpcomingStarts.get(date);
    const now = new Date();
    const cachedDate = cachedStart ? new Date(cachedStart) : null;
    const start = cachedDate && cachedDate.getTime() > now.getTime()
      ? cachedDate
      : now;
    if (!cachedDate || cachedDate.getTime() <= now.getTime()) {
      start.setSeconds(0, 0);
      start.setMinutes(start.getMinutes() + 15);
      demoCalendarUpcomingStarts.set(date, start.toISOString());
    }
    return eventWindow(start, 50);
  };
  const event = (id, provider, title, timeWindow, extras = {}) => {
    const [start, end] = timeWindow;
    return { id, provider, title, start, end, allDay: false, ...extras };
  };
  const proposalFeedbackWindow = date === today() ? nextDemoMeeting() : atTime(15, 30, 50);
  return [
    event("demo-calendar-walk", "google", "Dissertation writing block", atTime(8, 30, 60), {
      location: "Campus library",
      sourceCalendar: "Writing",
    }),
    event("demo-calendar-team", "microsoft", "Lab meeting: paper revisions", atTime(10, 15, 45), {
      meetingUrl: "https://teams.microsoft.com/l/meetup-join/demo",
      sourceCalendar: "Research",
    }),
    event("demo-calendar-lunch", "google", "Lunch with Maya", atTime(12, 30, 45), {
      location: "Little Saigon",
      sourceCalendar: "Personal",
    }),
    event("demo-calendar-run", "google", "Hill loop with Lena", atTime(17, 30, 45), {
      location: "Interlaken Park",
      sourceCalendar: "Training",
    }),
    event("demo-calendar-rehearsal", "google", "Practice the three-song porch set", atTime(19, 0, 60), {
      location: "Eli’s porch",
      sourceCalendar: "Personal",
    }),
    event("demo-calendar-studio", "google", "Proposal feedback with Priya", proposalFeedbackWindow, {
      location: "Graduate lounge",
      meetingUrl: "https://zoom.us/j/1234567890",
      sourceCalendar: "Research",
    }),
  ].sort((first, second) => new Date(first.start).getTime() - new Date(second.start).getTime());
}

function providerLabel(provider) {
  if (provider === "microsoft") return "Microsoft";
  if (provider === "google") return "Google";
  return "Calendar";
}

function renderSetupRitual() {
  const needsPersona = !state.personas.length;
  const needsProject = !needsPersona && !activeProjects().length;
  const currentStep = needsPersona ? 1 : needsProject ? 2 : 3;
  const ritual = needsPersona
    ? {
        step: 1,
        title: "Define your first Persona",
        description: "Choose who you want to become through Projects you can finish.",
        examples: ["Artist", "Researcher", "Builder", "Leader", "Athlete"],
        action: "onboard-persona",
        why: "Everything else grows from your Personas. Projects become clearer when they help you become who you want to be.",
      }
    : needsProject ? {
        step: 2,
        title: "Create your first Project",
        description: "Choose a meaningful outcome you can finish in the next few weeks or months.",
        examples: ["Launch Skwim Beta", "Finish CHI Play Revision", "Learn 20 open mic songs"],
        action: "onboard-project",
        why: "Projects turn what matters into something you can focus on now. Daily Moves help you keep going.",
      } : {
        step: 3,
        title: "Plan your first day",
        description: "Review your schedule, choose a capacity, and commit to the first Move you’ll complete.",
        examples: ["Choose a steady capacity", "Add one meaningful Move", "Decide where to begin"],
        action: "start-morning",
        why: "A first Move turns identity and intention into one concrete beginning. You can adjust the rest as the day unfolds.",
      };

  return `
    <div class="setup-ritual">
      <section class="setup-ritual-card" aria-labelledby="setup-ritual-title">
        <div class="setup-ritual-meta">
          <span>Getting started</span>
        </div>
        <div class="setup-path" aria-label="Getting started progress">
          <div class="setup-path-stage ${currentStep === 1 ? "current" : "complete"}">
            <span class="setup-path-icon">${railIcon("personas")}</span>
            <span>Persona</span>
          </div>
          <span class="setup-path-connector" aria-hidden="true">→</span>
          <div class="setup-path-stage ${currentStep === 2 ? "current" : currentStep > 2 ? "complete" : "upcoming"}">
            <span class="setup-path-icon">${railIcon("projects")}</span>
            <span>Project</span>
          </div>
          <span class="setup-path-connector" aria-hidden="true">→</span>
          <div class="setup-path-stage ${currentStep === 3 ? "current" : "upcoming"}">
            <span class="setup-path-icon">${railIcon("today")}</span>
            <span>Move</span>
          </div>
        </div>
        <h3 id="setup-ritual-title">${escapeHtml(ritual.title)}</h3>
        <p class="setup-ritual-description">${escapeHtml(ritual.description)}</p>
        <div class="setup-ritual-examples">
          <span>Examples</span>
          <p>${ritual.examples.map(escapeHtml).join(" · ")}</p>
        </div>
        <button class="primary-button setup-ritual-action" data-action="${escapeAttr(ritual.action)}" data-primary-ritual>${currentStep === 3 ? "Plan today" : "Begin"}</button>
      </section>
      <section class="setup-why" aria-labelledby="setup-why-title">
        <h3 id="setup-why-title">Why start here?</h3>
        <p>${escapeHtml(ritual.why)}</p>
      </section>
    </div>
  `;
}

function renderRitualQueue() {
  const queue = getRitualQueue();
  return `
    <section class="ritual-queue" aria-label="Today’s check-ins">
      <div>
        <h3>Today’s Check-in</h3>
      </div>
      <div class="queue-list">
        ${queue.map((item, index) => `
          <button class="queue-item ${index === 0 ? "recommended" : ""}" ${queueItemAttributes(item, index)}>
            <strong>${escapeHtml(item.label)}</strong>
            <span>${escapeHtml(item.detail)}</span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function queueItemAttributes(item, index) {
  const primary = index === 0 ? "data-primary-ritual" : "";
  if (item.action) return `data-action="${escapeAttr(item.action)}" ${primary}`;
  return `data-start-ritual="${escapeAttr(item.type)}" ${primary}`;
}

function getRitualQueue() {
  const log = getDailyLog();
  const queue = [];
  if (!state.personas.length) {
    queue.push({ action: "onboard-persona", label: "Define your first Persona", detail: "Choose who you want your Projects to help you become." });
    return queue;
  }
  if (!activeProjects().length) {
    queue.push({ action: "onboard-project", label: "Create your first Project", detail: "Choose an outcome you can finish in the next few weeks or months." });
    return queue;
  }
  if (!log.morning_completed) {
    queue.push({ type: "morning", label: "Plan today", detail: "Choose what matters and where to begin." });
  }
  if (log.morning_completed && !log.evening_completed) {
    queue.push({ type: "morning", label: "Update plan", detail: "Adjust today’s Moves or first action." });
  }
  if (!queue.length) {
    queue.push({ type: "morning", label: "All set for today", detail: "Nothing else needs your attention right now." });
  }
  return queue;
}

function isPacificEvening() {
  if (selectedDate !== today()) return false;
  const hour = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "2-digit",
    hourCycle: "h23",
  }).format(new Date()));
  return hour >= 16;
}

function isWeeklyDue() {
  const latestFriday = mostRecentFriday(selectedDate);
  const reviewDates = Object.keys(state.weeklyReflections)
    .map((key) => key.split(":").at(-1))
    .filter((date) => date && date <= selectedDate)
    .sort();
  const lastReviewDate = reviewDates.at(-1);
  const meaningfulLogs = Object.values(state.dailyLogs)
    .filter((log) => log.date <= latestFriday && (!lastReviewDate || log.date > lastReviewDate) && (
      log.morning_completed
      || log.evening_completed
      || log.commitments?.length
      || log.reflection_what_moved
      || log.reflection_most_value
    ))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!meaningfulLogs.length) return false;
  const loggedDays = new Set(meaningfulLogs.map((log) => log.date)).size;
  return (!lastReviewDate || latestFriday > lastReviewDate) && loggedDays >= 3;
}

function mostRecentFriday(date) {
  const value = byDate(date);
  value.setDate(value.getDate() - ((value.getDay() - 5 + 7) % 7));
  return iso(value);
}

function isMonthlyDue() {
  const date = byDate(selectedDate);
  if (date.getDate() > 3) return false;
  const previous = new Date(date);
  previous.setMonth(previous.getMonth() - 1);
  const key = monthKey(iso(previous));
  return !state.monthlyReflections[key];
}

function renderBeforeMorning(log) {
  return renderMovesCommandDeck(log);
}

function movesCommandCount(count, singular, plural, englishLabels = null) {
  const value = Number(count) || 0;
  const label = value === 1 ? singular : plural;
  let localized = localizedCopy(`${value} ${label}`).trim();
  if (currentLanguage() === "en" && englishLabels) {
    localized = `${value} ${value === 1 ? englishLabels.singular : englishLabels.plural}`;
  }
  const numeral = localized.match(/[0-9٠-٩]+/)?.[0] || "";
  if (!numeral) {
    return `<span class="moves-command-count is-verbal">${escapeHtml(localized)}</span>`;
  }
  const numeralIndex = localized.indexOf(numeral);
  const localizedLabel = `${localized.slice(0, numeralIndex)} ${localized.slice(numeralIndex + numeral.length)}`
    .trim()
    .replace(/\s+/g, " ");
  const visibleLabel = currentLanguage() === "en" && englishLabels?.short
    ? englishLabels.short
    : localizedLabel;
  return `<span class="moves-command-count" aria-label="${escapeAttr(localized)}"><b aria-hidden="true">${escapeHtml(numeral)}</b><span aria-hidden="true">${escapeHtml(visibleLabel)}</span></span>`;
}

function movesCommandRingGradient(log, capacity) {
  const units = capacityRingLayers(log, capacity)[0];
  const total = Math.max(1, units.length);
  const arcs = capacityRingArcs(units);
  const stops = arcs.flatMap((arc, index) => {
    const unit = units[arc.start];
    const start = (arc.start / total) * 360;
    const end = (arc.end / total) * 360;
    const previousArc = arcs[(index - 1 + arcs.length) % arcs.length];
    const nextArc = arcs[(index + 1) % arcs.length];
    const ordinaryGap = Math.min(4.5, Math.max(1.2, (end - start) * 0.14));
    const meetingRegionGap = Math.min(10, Math.max(6, (360 / total) * 0.4), Math.max(1.2, (end - start) * 0.8));
    const startGap = previousArc?.scheduled !== arc.scheduled ? meetingRegionGap : ordinaryGap;
    const endGap = nextArc?.scheduled !== arc.scheduled ? meetingRegionGap : ordinaryGap;
    const baseColor = capacityRingUnitColor(unit);
    const color = unit?.completed
      ? `color-mix(in srgb, ${baseColor} 52%, #25272b)`
      : baseColor;
    return [
      `#1c1d20 ${start.toFixed(2)}deg ${(start + (startGap / 2)).toFixed(2)}deg`,
      `${color} ${(start + (startGap / 2)).toFixed(2)}deg ${(end - (endGap / 2)).toFixed(2)}deg`,
      `#1c1d20 ${(end - (endGap / 2)).toFixed(2)}deg ${end.toFixed(2)}deg`,
    ];
  });
  return `conic-gradient(from 0deg, ${stops.join(", ")})`;
}

function movesCommandPlanCue(log) {
  const moves = movesByProgressOrder(orderedCommitments(log.commitments || [], log.first_move_id || ""));
  const calendarMeetings = log.calendar_commitments || [];
  const meetings = calendarMeetings
    .filter((meeting) => Number(meeting.points || 0) > 0)
    .map((meeting, index) => ({
      ...meeting,
      id: meeting.id || meeting.event_id || `moves-command-meeting-${index}`,
      description: meeting.description || meeting.title || "Meeting",
      scheduled: true,
    }));
  const visualLog = { commitments: [...moves, ...meetings] };
  const allocated = dailyAllocatedPoints(log);
  const savedCapacity = Number(log.planned_capacity_points || 0);
  const capacity = Math.max(
    1,
    allocated,
    log.morning_completed && savedCapacity > 0 ? savedCapacity : planningCapacityStatus(allocated).capacity,
  );
  const firstMoveId = log.morning_completed
    ? (moves.find((move) => move.id === log.first_move_id && !move.completed)?.id || moves.find((move) => !move.completed)?.id || "")
    : "";
  const ringUnits = capacityRingLayers(visualLog, capacity)[0];
  const firstMoveArc = firstMoveId
    ? capacityRingArcs(ringUnits).find((arc) => arc.allocated && !arc.scheduled && arc.moveId === firstMoveId)
    : null;
  const firstMoveSpan = firstMoveArc
    ? ((firstMoveArc.end - firstMoveArc.start) / Math.max(1, ringUnits.length)) * 360
    : 0;
  const smallSegmentOpticalCorrection = firstMoveArc && firstMoveSpan <= 60 ? 1.5 : 0;
  const startAngle = firstMoveArc
    ? ((((firstMoveArc.start + firstMoveArc.end) / 2) / Math.max(1, ringUnits.length)) * 360) + smallSegmentOpticalCorrection
    : 0;
  const ringGradient = movesCommandRingGradient(visualLog, capacity);
  return `
    <span class="moves-command-plan-cue ${allocated ? "is-planned" : "is-open"} ${firstMoveId ? "has-start-marker" : ""}" style="--moves-command-ring:${escapeAttr(ringGradient)};--moves-command-start-angle:${startAngle.toFixed(2)}deg" aria-hidden="true">
      <span class="moves-command-plan-ring"></span>
    </span>
  `;
}

function movesCommandStashMoves(entries) {
  return entries.flatMap((entry) => (
    moveStashEntryKind(entry) === "routine"
      ? (entry.moves || [])
      : [entry]
  )).filter(Boolean).slice(0, 3);
}

function movesCommandStashCue(entries) {
  const moves = movesCommandStashMoves(entries);
  const tokens = moves.map((move, index) => {
    const project = state.projects.find((item) => item.id === move.project_id);
    const persona = getPersona(move.persona_id || project?.persona_id);
    return `<i class="moves-command-stash-token token-${index + 1}">${renderMoveGlyph(move, project, { className: "moves-command-stash-move", quiet: !persona, symbolCue: "crest" })}</i>`;
  }).join("");
  return `
    <span class="moves-command-stash-cue ${moves.length ? "is-stocked" : "is-empty"}" aria-hidden="true">
      <span class="moves-command-stash-tokens">${tokens || "<i class=\"moves-command-stash-token token-empty\"></i>"}</span>
    </span>
  `;
}

function renderMovesCommandDeck(log, options = {}) {
  const displayLog = activeRitual === "morning" && Array.isArray(ritualDraft.commitments)
    ? {
        ...log,
        commitments: ritualDraft.commitments,
        calendar_commitments: ritualDraft.calendar_commitments || [],
        planned_capacity_points: ritualDraft.planned_capacity_points,
        first_move_id: ritualDraft.first_move_id || "",
      }
    : log;
  const planned = Boolean(displayLog.morning_completed);
  const moveCount = (displayLog.commitments || []).length;
  const pointCount = dailyAllocatedPoints(displayLog);
  const capacityTone = planned
    ? ["#5fd39d", "#e5ba58", "#ef8075"][planningCapacityStatus(pointCount).activeIndex]
    : "";
  const stashEntries = [...(state.moveStash || [])].sort((a, b) => (
    moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a))
  ));
  const toDoCount = stashEntries.filter((entry) => moveStashEntryKind(entry) === "todo").length;
  const routineCount = stashEntries.filter((entry) => moveStashEntryKind(entry) === "routine").length;
  const todaySummary = planned
    ? `${movesCommandCount(moveCount, "Move", "Moves", { singular: "move", plural: "moves" })}${movesCommandCount(pointCount, "point", "points", { singular: "point", plural: "points", short: "pts" })}`
    : "<span>Choose what matters and where to begin.</span>";
  const todayCommand = options.stashOnly ? "" : `
    <button class="moves-command moves-command-today ${planned ? "is-planned" : "is-open"}" type="button" data-action="start-morning" data-primary-ritual style="${planned ? `--moves-command-color:${capacityTone}` : ""}">
      ${movesCommandPlanCue(displayLog)}
      <span class="moves-command-copy">
        <strong>${planned ? "Adjust today" : "Plan today"}</strong>
        <span class="moves-command-meta">${todaySummary}</span>
      </span>
    </button>
  `;
  return `
    <section class="moves-command-deck ${options.stashOnly ? "is-stash-only" : ""}" aria-label="${options.stashOnly ? "Move stash" : "Today and Move stash"}">
      ${todayCommand}
      <button class="moves-command moves-command-stash" type="button" data-action="open-move-stash">
        ${movesCommandStashCue(stashEntries)}
        <span class="moves-command-copy">
          <strong>Move stash</strong>
          <span class="moves-command-meta">
           ${movesCommandCount(toDoCount, "Todo", "Todos", { singular: "todo", plural: "todos" })}
            ${movesCommandCount(routineCount, "routine", "routines")}
          </span>
        </span>
      </button>
    </section>
  `;
}
function currentTodayMoveContext(log) {
  const orderedMoves = movesByProgressOrder(orderedCommitments(log.commitments, log.first_move_id));
  const incompleteMoves = orderedMoves.filter((commitment) => !commitment.completed);
  const nextMove = incompleteMoves[0];
  const nextProject = nextMove ? state.projects.find((project) => project.id === nextMove.project_id) : null;
  const nextPersona = getPersona(nextMove?.persona_id) || getPersona(nextProject?.persona_id) || null;
  return { orderedMoves, incompleteMoves, nextMove, nextProject, nextPersona };
}

function completionCopyForPage() {
  if (selectedCompletionCopy) return selectedCompletionCopy;
  let previousCopyId = "";
  try {
    previousCopyId = sessionStorage.getItem(COMPLETION_COPY_SESSION_KEY) || "";
  } catch {
    previousCopyId = "";
  }
  const freshOptions = COMPLETION_COPY_OPTIONS.filter((option) => option.id !== previousCopyId);
  const copyPool = freshOptions.length ? freshOptions : COMPLETION_COPY_OPTIONS;
  selectedCompletionCopy = copyPool[Math.floor(Math.random() * copyPool.length)] || COMPLETION_COPY_OPTIONS[0];
  try {
    sessionStorage.setItem(COMPLETION_COPY_SESSION_KEY, selectedCompletionCopy.id);
  } catch {
    // The page-scoped choice still works when session storage is unavailable.
  }
  return selectedCompletionCopy;
}

function completionMovePersonaColor(move) {
  const project = state.projects.find((item) => item.id === move?.project_id);
  const personaId = move?.persona_id || project?.persona_id || "";
  const persona = getPersona(personaId);
  const colorName = String(persona?.color || "neutral").toLowerCase();
  return {
    color: DOMAIN_COLOR_VALUES[colorName] || NEUTRAL_ALLOCATED_COLOR,
    colorName,
    key: persona?.id || "unassigned",
    name: persona?.name || "Unassigned",
  };
}

function completionPersonaEffort(moves) {
  const effortByPersona = new Map();
  moves.forEach((move) => {
    const identity = completionMovePersonaColor(move);
    if (!effortByPersona.has(identity.key)) {
      effortByPersona.set(identity.key, { ...identity, points: 0, moveCount: 0 });
    }
    const effort = effortByPersona.get(identity.key);
    effort.points += Math.max(1, Number(move.points || 1));
    effort.moveCount += 1;
  });
  return [...effortByPersona.values()];
}

function completionPersonaPalette(moves) {
  const personaColors = completionPersonaEffort(moves);
  const finalEntry = completionMovePersonaColor(moves.at(-1));
  const orderedColors = personaColors
    .filter((entry) => entry.key !== finalEntry.key)
    .map((entry) => entry.color);
  orderedColors.push(finalEntry.color);
  return orderedColors;
}

function completionAmbientPulseMarkup(moves) {
  const colors = completionPersonaPalette(moves);
  const supportingPositions = [
    [18, 30],
    [42, 78],
    [72, 24],
    [88, 66],
    [28, 82],
    [60, 56],
    [10, 66],
  ];
  return `
    <div class="completion-ambient-pulses" data-completion-ambient-pulses="${colors.length}" aria-hidden="true">
      ${colors.map((color, index) => {
        const isFinalPersona = index === colors.length - 1;
        const [x, y] = isFinalPersona
          ? [78, 72]
          : supportingPositions[index % supportingPositions.length];
        const duration = 10.8 + ((index % 4) * 1.04);
        const delay = waveClockBegin(duration, 0.9 + (index * 1.17));
        return `<span class="completion-ambient-pulse" style="--completion-pulse-color:${escapeAttr(color)};--completion-pulse-x:${x}%;--completion-pulse-y:${y}%;--completion-pulse-duration:${duration.toFixed(2)}s;--completion-pulse-delay:${delay.toFixed(2)}s"></span>`;
      }).join("")}
    </div>
  `;
}

function completionBloomStyle(moves) {
  const colors = completionPersonaPalette(moves);
  const layers = colors.map((color, index) => {
    const progress = colors.length === 1 ? 0.5 : index / (colors.length - 1);
    const centerX = 42 + (progress * 16);
    const centerY = 44 + (progress * 12);
    return `radial-gradient(ellipse 56% 72% at ${centerX.toFixed(2)}% ${centerY.toFixed(2)}%, color-mix(in srgb, ${color} 18%, transparent) 0%, color-mix(in srgb, ${color} 8%, transparent) 38%, transparent 72%)`;
  });
  return {
    colorCount: colors.length,
    finalColor: colors.at(-1),
    background: layers.join(", "),
  };
}

function completionReefMarkup(moves) {
  const personaEffort = completionPersonaEffort(moves);
  if (!personaEffort.length) return "";
  const finalPersonaKey = completionMovePersonaColor(moves.at(-1)).key;
  const finalPersona = personaEffort.find((entry) => entry.key === finalPersonaKey);
  const arrangedEffort = [
    ...(finalPersona ? [finalPersona] : []),
    ...personaEffort.filter((entry) => entry.key !== finalPersonaKey),
  ];
  const rootX = 77;
  const rootY = 102;
  const branchBottom = 84;
  const branchSpan = arrangedEffort.length > 1
    ? Math.min(60, (arrangedEffort.length - 1) * 20)
    : 0;
  const branchStep = arrangedEffort.length > 1
    ? branchSpan / (arrangedEffort.length - 1)
    : 0;
  const format = (value) => Number(value.toFixed(2));
  const armGeometry = arrangedEffort.map((entry, index) => {
    const growthPoints = Math.min(13, Math.max(1, entry.points));
    const growthRatio = Math.sqrt(growthPoints / 13);
    const direction = index % 2 === 0 ? 1 : -1;
    const originY = arrangedEffort.length === 1 ? 70 : branchBottom - (index * branchStep);
    const isCrown = arrangedEffort.length > 1 && index === arrangedEffort.length - 1;
    if (isCrown) {
      const reach = 12 + (growthRatio * 12);
      const lift = Math.min(originY - 5, 22 + (growthRatio * 20));
      const collarStartY = Math.min(rootY, originY + branchStep);
      const collarSpan = collarStartY - originY;
      const endX = rootX + (direction * reach);
      const endY = originY - lift;
      const path = [
        `M ${rootX} ${format(collarStartY)}`,
        `C ${rootX} ${format(collarStartY - (collarSpan * 0.36))}`,
        `${rootX} ${format(originY + (collarSpan * 0.22))}`,
        `${rootX} ${format(originY)}`,
        `C ${rootX} ${format(originY - (lift * 0.08))}`,
        `${format(rootX + (direction * reach * 0.2))} ${format(originY - (lift * 0.38))}`,
        `${format(rootX + (direction * reach * 0.55))} ${format(originY - (lift * 0.62))}`,
        `C ${format(rootX + (direction * reach * 0.72))} ${format(originY - (lift * 0.78))}`,
        `${format(endX)} ${format(originY - (lift * 0.9))}`,
        `${format(endX)} ${format(endY)}`,
      ].join(" ");
      return {
        entry,
        index,
        isCrown,
        originY,
        startX: rootX,
        startY: collarStartY,
        endX,
        endY,
        path,
      };
    }
    const reach = 28 + (growthRatio * 24);
    const lift = Math.min(originY - 8, 20 + (growthRatio * 18));
    const endX = Math.max(8, Math.min(232, rootX + (direction * reach)));
    const endY = originY - lift;
    const deltaX = endX - rootX;
    const path = [
      `M ${rootX} ${format(originY + 3)}`,
      `C ${rootX} ${format(originY + 1)}`,
      `${format(rootX + (deltaX * 0.58))} ${format(originY - (lift * 0.16))}`,
      `${format(rootX + (deltaX * 0.72))} ${format(originY - (lift * 0.38))}`,
      `C ${format(rootX + (deltaX * 0.88))} ${format(originY - (lift * 0.62))}`,
      `${format(endX)} ${format(originY - (lift * 0.82))}`,
      `${format(endX)} ${format(endY)}`,
    ].join(" ");
    return {
      entry,
      index,
      isCrown,
      originY,
      startX: rootX,
      startY: originY + 3,
      endX,
      endY,
      path,
    };
  });
  const topOriginY = Math.min(...armGeometry.map((arm) => arm.originY));
  const stemTop = arrangedEffort.length === 1 ? Math.max(8, topOriginY - 12) : topOriginY;
  const stemStops = [
    rootY,
    ...armGeometry.map((arm) => arm.originY).sort((a, b) => b - a),
    stemTop,
  ].filter((value, index, values) => index === 0 || value !== values[index - 1]);
  const stemPath = stemStops.slice(1).reduce((path, stopY, index) => {
    const startY = stemStops[index];
    const span = startY - stopY;
    const bend = index % 2 === 0 ? -0.8 : 0.8;
    return `${path} C ${format(rootX + bend)} ${format(startY - (span * 0.32))} ${format(rootX - bend)} ${format(stopY + (span * 0.32))} ${rootX} ${format(stopY)}`;
  }, `M ${rootX} ${rootY}`);
  const stemGrowthDuration = 400;
  const stemTravel = Math.max(1, rootY - stemTop);
  const gradients = armGeometry.map(({ entry, index, startX, startY, endX, endY }) => `
    <linearGradient
      id="completion-reef-gradient-${index}"
      class="completion-reef-gradient"
      gradientUnits="userSpaceOnUse"
      x1="${format(startX)}"
      y1="${format(startY)}"
      x2="${format(endX)}"
      y2="${format(endY)}"
      style="--reef-color:${escapeAttr(entry.color)}"
    >
      <stop class="completion-reef-gradient-root" offset="0%"></stop>
      <stop class="completion-reef-gradient-body" offset="52%"></stop>
      <stop class="completion-reef-gradient-tip" offset="100%"></stop>
    </linearGradient>
  `).join("");
  const arms = armGeometry.map(({ entry, index, isCrown, originY, path }) => {
    const stemProgressAtJunction = Math.max(0, Math.min(1, (rootY - (originY + 3)) / stemTravel));
    const growthDelay = 48 + Math.round(stemProgressAtJunction * stemGrowthDuration);
    const pointLabel = `${entry.points} ${entry.points === 1 ? "Move point" : "Move points"}`;
    const moveLabel = `${entry.moveCount} ${entry.moveCount === 1 ? "Move" : "Moves"}`;
    return `
      <g class="completion-reef-arm${isCrown ? " completion-reef-crown" : ""}" style="--reef-color:${escapeAttr(entry.color)};--reef-delay:${growthDelay}ms" data-completion-reef-arm data-completion-persona="${escapeAttr(entry.key)}" data-completion-persona-name="${escapeAttr(entry.name)}" data-completion-persona-points="${entry.points}" data-completion-persona-moves="${entry.moveCount}" tabindex="0" role="img" aria-label="${escapeAttr(`${entry.name}, ${pointLabel} across ${moveLabel}`)}">
        <path class="completion-reef-branch-hit" vector-effect="non-scaling-stroke" d="${escapeAttr(path)}"></path>
        <path class="completion-reef-branch" data-completion-reef-draw-path vector-effect="non-scaling-stroke" stroke="url(#completion-reef-gradient-${index})" d="${escapeAttr(path)}"></path>
      </g>
    `;
  }).join("");
  return `
    <svg class="completion-reef" viewBox="0 0 240 112" preserveAspectRatio="none" role="group" aria-label="Today’s completed Persona effort" focusable="false">
      <defs>${gradients}</defs>
      <path class="completion-reef-stem" data-completion-reef-draw-path vector-effect="non-scaling-stroke" aria-hidden="true" d="${escapeAttr(stemPath)}"></path>
      ${arms}
    </svg>
  `;
}

function renderMovesCurrentFloor(context) {
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const nextColor = context?.nextMove && context.nextPersona
    ? DOMAIN_COLOR_VALUES[String(context.nextPersona.color || "teal").toLowerCase()] || DOMAIN_COLOR_VALUES.teal
    : "";
  const previousColor = renderedMovesFloorColor;
  const exiting = !nextColor && movesFloorWasVisible && previousColor;
  if (!nextColor && !exiting) {
    movesFloorWasVisible = false;
    movesFloorEnterUntil = 0;
    renderedMovesFloorColor = "";
    return "";
  }

  const color = nextColor || previousColor;
  if (nextColor && !movesFloorWasVisible) movesFloorEnterUntil = Date.now() + 380;
  if (exiting) movesFloorEnterUntil = 0;
  const entering = Boolean(nextColor && Date.now() < movesFloorEnterUntil);
  const colorChanged = Boolean(nextColor && previousColor && previousColor !== nextColor);
  const wave = dispersiveWavePath({
    profile: "moves",
    baseY: 112,
    amplitude: 48,
    wavelength: 264,
    primaryPeriod: 6.1,
    phase: 2.34,
    tileCycles: 3,
    startX: -120,
    endX: 320,
    bottomY: 270,
    pointSpacing: 7,
    timeSeconds: prefersReducedMotion ? 0 : livingWaveClockSeconds(),
  });
  const colorAnimation = (attributeName) => colorChanged && !prefersReducedMotion
    ? `<animate attributeName="${attributeName}" from="${escapeAttr(previousColor)}" to="${escapeAttr(nextColor)}" dur="0.32s" fill="freeze"></animate>`
    : "";
  const verticalAnimation = waveVerticalAnimation(
    5,
    9.2,
    waveClockBegin(9.2, 1.4),
    prefersReducedMotion,
  );

  movesFloorWasVisible = Boolean(nextColor);
  renderedMovesFloorColor = nextColor;
  return `
    <div class="moves-current-floor ${entering ? "is-entering" : ""} ${exiting ? "is-exiting" : ""}" data-moves-current-floor aria-hidden="true" style="--moves-current-floor-color:${escapeAttr(color)}">
      <div class="moves-current-floor-aperture">
        <svg viewBox="-100 0 400 260" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="moves-current-floor-fill" gradientUnits="userSpaceOnUse" x1="0" y1="64" x2="0" y2="270">
              <stop offset="0%" stop-color="${escapeAttr(color)}" stop-opacity="0.5">${colorAnimation("stop-color")}</stop>
              <stop offset="24%" stop-color="${escapeAttr(color)}" stop-opacity="0.31">${colorAnimation("stop-color")}</stop>
              <stop offset="68%" stop-color="${escapeAttr(color)}" stop-opacity="0.11">${colorAnimation("stop-color")}</stop>
              <stop offset="100%" stop-color="var(--bg)" stop-opacity="0"></stop>
            </linearGradient>
          </defs>
          <g class="moves-current-floor-vertical">
            ${verticalAnimation}
            <g class="moves-current-floor-travel" data-living-wave="moves">
              <path class="moves-current-floor-fill" data-living-wave-fill fill="url(#moves-current-floor-fill)" d="${escapeAttr(wave.fill)}"></path>
              <path class="moves-current-floor-crest" data-living-wave-crest fill="none" stroke="${escapeAttr(color)}" d="${escapeAttr(wave.crest)}">${colorAnimation("stroke")}</path>
            </g>
          </g>
        </svg>
      </div>
    </div>
  `;
}

function renderTodayDashboard(log, context = currentTodayMoveContext(log)) {
  const { orderedMoves, incompleteMoves, nextMove, nextProject, nextPersona } = context;
  const allMovesComplete = orderedMoves.length > 0 && incompleteMoves.length === 0;
  const renderTime = performance.now();
  if (completionReloadMosaicNeedsAssessment) {
    completionReloadMosaicNeedsAssessment = false;
    if (allMovesComplete) completionReloadMosaicStartedAt = renderTime;
  }
  const completionReloadMosaicElapsed = completionReloadMosaicStartedAt
    ? Math.max(0, renderTime - completionReloadMosaicStartedAt)
    : Number.POSITIVE_INFINITY;
  const completionReloadMosaicActive = allMovesComplete
    && completionReloadMosaicElapsed < COMPLETION_RELOAD_MOSAIC_DURATION;
  const pendingCompletion = pendingAllMovesCompletion;
  const liveCompletionFlourishElapsed = pendingCompletion?.startedAt != null
    ? Math.max(0, renderTime - pendingCompletion.startedAt)
    : Number.POSITIVE_INFINITY;
  const liveCompletionFlourishActive = allMovesComplete
    && pendingCompletion?.date === selectedDate
    && pendingCompletion.moveId === orderedMoves.at(-1)?.id
    && liveCompletionFlourishElapsed < COMPLETION_FLOURISH_DURATION;
  const liveCompletionFlourishMoveId = liveCompletionFlourishActive
    ? pendingCompletion.moveId
    : "";
  const completionFlourishMoveId = liveCompletionFlourishMoveId;
  const completionTransitionElapsed = liveCompletionFlourishActive
    ? liveCompletionFlourishElapsed
    : Math.min(COMPLETION_RELOAD_MOSAIC_DURATION, completionReloadMosaicElapsed);
  const completionTransitionDuration = liveCompletionFlourishActive
    ? COMPLETION_FLOURISH_DURATION
    : COMPLETION_RELOAD_MOSAIC_DURATION;
  const completionFlourishRemaining = Math.max(
    0,
    completionTransitionDuration - completionTransitionElapsed,
  );
  const shouldAnnounceLiveCompletion = liveCompletionFlourishActive
    && pendingCompletion.announced !== true;
  if (shouldAnnounceLiveCompletion) pendingCompletion.announced = true;
  if (pendingCompletion && !liveCompletionFlourishActive) pendingAllMovesCompletion = null;
  const completionCopy = allMovesComplete ? completionCopyForPage() : null;
  const completionBloom = allMovesComplete ? completionBloomStyle(orderedMoves) : null;
  const completionTransitionActive = liveCompletionFlourishActive || completionReloadMosaicActive;
  const completionFlourishStyle = completionTransitionActive
    ? `;--completion-flourish-offset:-${Math.round(completionTransitionElapsed)}ms`
    : "";
  const completionBloomAttributes = completionBloom
    ? ` data-completion-persona-colors="${completionBloom.colorCount}" style="--completion-bloom-background:${escapeAttr(completionBloom.background)};--completion-final-color:${escapeAttr(completionBloom.finalColor)}${completionFlourishStyle}"`
    : "";
  const completionFlourishAttributes = completionTransitionActive
    ? ` data-completion-flourish-remaining="${Math.ceil(completionFlourishRemaining)}"`
    : "";
  const completionStatusLiveAttributes = shouldAnnounceLiveCompletion
    ? ' role="status" aria-live="polite" aria-atomic="true"'
    : "";
  const heroColorClass = nextPersona ? colorClass(nextPersona.color) : "project-neutral";
  return `
    <section class="dashboard">
      <section class="execution-hero ${heroColorClass} ${allMovesComplete ? "all-moves-complete" : ""} ${liveCompletionFlourishActive ? "is-completion-flourish-pending" : ""} ${completionReloadMosaicActive ? "is-completion-reload-mosaic-pending" : ""}" data-today-flow-drop-region ${allMovesComplete ? "data-all-moves-complete" : ""} aria-labelledby="today-focus-title"${completionBloomAttributes}${completionFlourishAttributes}>
        ${allMovesComplete ? completionAmbientPulseMarkup(orderedMoves) : ""}
        <div class="execution-hero-main">
          ${nextMove ? `
            <span class="execution-project-label" ${nextProject ? "data-user-copy" : ""} title="${escapeAttr(nextProject?.title || "Unassigned")}">
              <span class="execution-project-mark" aria-hidden="true">${railIcon("projects")}</span>
              <span class="execution-project-label-text">${escapeHtml(nextProject?.title || "Unassigned")}</span>
            </span>
            <div class="today-focus-primary">
              ${renderMoveGlyph(nextMove, nextProject, { symbolCue: "crest" })}
              <h3 id="today-focus-title" data-user-copy title="${escapeAttr(nextMove.description)}">${escapeHtml(nextMove.description)}</h3>
            </div>
            <div class="button-row today-focus-actions">
              <button class="primary-button" data-mark-move-done="${nextMove.id}" data-primary-focus-action>Done</button>
              ${incompleteMoves.length > 1 ? `<button class="ghost-button" data-defer-commitment="${nextMove.id}">Not Now</button>` : ""}
            </div>
          ` : allMovesComplete ? `
            <div class="all-moves-complete-status" data-all-moves-complete-status data-completion-copy="${escapeAttr(completionCopy.id)}"${completionStatusLiveAttributes} tabindex="-1">
              <h3 id="today-focus-title">${escapeHtml(completionCopy.heading)}</h3>
              <p>${escapeHtml(completionCopy.subheading)}</p>
            </div>
          ` : `
            <h3 id="today-focus-title">No Moves are planned.</h3>
            <p>Add a Move when you know what comes next.</p>
            <div class="button-row today-focus-actions">
              <button class="primary-button" data-action="open-new-move" data-primary-focus-action>New move</button>
            </div>
          `}
        </div>
        <div class="execution-hero-flow" aria-label="Today’s execution flow">
          <div class="flow-overview-layout">
            ${renderExecutionFlowColumns(orderedMoves, nextMove?.id || "", completionFlourishMoveId, { presentationHidden: allMovesComplete, completionReloadMosaic: completionReloadMosaicActive })}
            ${allMovesComplete ? completionReefMarkup(orderedMoves) : ""}
            <span class="move-flow-scroll-position" data-move-flow-scroll-position aria-hidden="true">
              <i></i>
            </span>
          </div>
        </div>
      </section>
      <section class="card spacious today-moves-card">
        <div class="section-heading today-moves-header">
          <h3>Today’s moves</h3>
          <div class="button-row">
            <button class="ghost-button" data-action="open-new-move">New move</button>
          </div>
        </div>
        ${renderTodayMoveGroups(log.commitments || [], nextMove?.id || "")}
      </section>
    </section>
  `;
}

function movesByProgressOrder(moves = []) {
  return [...moves].sort((a, b) => Number(Boolean(b.completed)) - Number(Boolean(a.completed)));
}

function renderExecutionFlowColumns(moves, currentMoveId = "", completionFlourishMoveId = "", options = {}) {
  if (!moves.length) return `<div class="move-column-chart empty" aria-label="No moves planned"></div>`;
  const presentationHidden = options.presentationHidden === true;
  const maxPoints = Math.max(...moves.map((move) => Math.max(1, Number(move.points || 1))));
  const densityClass = maxPoints > 5 ? "density-compact" : maxPoints > 3 ? "density-condensed" : "";
  const anchorMoveId = currentMoveId || moves.at(-1)?.id || "";
  return `
    <div class="move-column-chart ${densityClass}" data-today-flow-chart ${presentationHidden ? 'aria-hidden="true"' : 'role="list" aria-label="Today’s ordered moves. Drag to reorder."'}>
      <span class="move-column-drop-buffer move-column-drop-buffer-start" aria-hidden="true"></span>
      ${moves.map((move, moveIndex) => {
        const project = state.projects.find((item) => item.id === move.project_id);
        const personaId = move.persona_id || project?.persona_id || "";
        const persona = getPersona(personaId);
        const points = Math.max(1, Number(move.points || 1));
        const canReorder = !move.completed;
        const interactionLabel = move.completed
          ? "Completed move"
          : move.id === currentMoveId ? "Current move. Drag to reorder" : "Move. Drag to reorder";
        const completionFlourishTarget = move.id === completionFlourishMoveId;
        return `
          <div class="move-column ${canReorder ? "reorderable" : "locked"} ${move.completed ? "completed" : ""} ${move.id === currentMoveId ? "current" : ""} ${move.id === anchorMoveId ? "flow-anchor" : ""} ${completionFlourishTarget ? "completion-flourish-target" : ""} ${persona ? colorClass(persona.color) : "project-neutral"}" role="listitem" tabindex="${presentationHidden ? -1 : 0}" draggable="${canReorder}" data-today-flow-move="${move.id}" ${completionFlourishTarget ? "data-completion-flourish-target" : ""} ${options.completionReloadMosaic ? `style="--completion-mosaic-delay:${moves.length > 1 ? Math.round((moveIndex / (moves.length - 1)) * 440) : 0}ms"` : ""} data-move-title="${escapeAttr(move.description)}" data-project-title="${escapeAttr(project?.title || "Unassigned")}" data-move-points="${points}" aria-label="${escapeAttr(move.description)}, ${points} ${points === 1 ? "point" : "points"}${move.completed ? ", complete" : ""}. ${interactionLabel}.">
            ${Array.from({ length: points }, () => `<span class="move-column-segment"></span>`).join("")}
            ${move.id === currentMoveId ? `<span class="move-column-current-marker" aria-hidden="true"></span>` : ""}
          </div>
        `;
      }).join("")}
      <span class="move-column-drop-buffer move-column-drop-buffer-end" aria-hidden="true"></span>
    </div>
  `;
}

function renderTodayFollowUps(log) {
  const hasUnfinishedMoves = log.commitments.some((move) => !move.completed);
  const items = getRitualQueue().filter((item) => (
    ["evening", "weekly", "monthly"].includes(item.type)
    && (item.type !== "evening" || hasUnfinishedMoves)
  ));
  if (!items.length) return "";
  return `
    <section class="card today-followups">
      <h3>Reflection</h3>
      <div class="queue-list">
        ${items.map((item) => `
          <button class="queue-item" data-start-ritual="${escapeAttr(item.type)}">
            <strong>${escapeHtml(item.label)}</strong>
            <span>${escapeHtml(item.detail)}</span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function plannedPoints(log) {
  return log.commitments.reduce((sum, commitment) => sum + Number(commitment.points || 0), 0);
}

function completedPoints(log) {
  return log.commitments
    .filter((commitment) => commitment.completed)
    .reduce((sum, commitment) => sum + Number(commitment.points || 0), 0);
}

function groupMovesByProject(commitments) {
  const groups = new Map();
  commitments.forEach((move) => {
    const project = state.projects.find((item) => item.id === move.project_id);
    const key = move.project_id || `unassigned:${move.persona_id || ""}`;
    if (!groups.has(key)) {
      groups.set(key, {
        projectTitle: project?.title || "Unassigned",
        personaId: move.persona_id || project?.persona_id || "",
        moves: [],
        points: 0,
      });
    }
    const group = groups.get(key);
    group.moves.push(move);
    group.points += Number(move.points || 0);
  });
  return Array.from(groups.values());
}

function orderedCommitments(commitments, firstMoveId = "") {
  if (!firstMoveId) return [...commitments];
  const first = commitments.find((move) => move.id === firstMoveId);
  return first ? [first, ...commitments.filter((move) => move.id !== firstMoveId)] : [...commitments];
}

function capacityPointUnits(log, capacity, firstMoveId = "", options = {}) {
  const committed = (log.commitments || []).reduce((sum, move) => sum + Number(move.points || 0), 0);
  const total = options.showUnallocated === false ? Math.max(1, committed) : Math.max(1, Math.round(Number(capacity || 0)));
  const units = [];
  const moves = log.commitments || [];
  const flexibleMoves = moves.filter((move) => !move.scheduled);
  const scheduledMoves = moves.filter((move) => move.scheduled);
  const scheduledPoints = scheduledMoves.reduce((sum, move) => sum + Number(move.points || 0), 0);
  const flexibleLimit = Math.max(0, total - Math.min(total, scheduledPoints));
  const addMoveUnits = (move, limit = total) => {
    const personaId = move.persona_id || state.projects.find((project) => project.id === move.project_id)?.persona_id || "";
    const colorName = String(getPersona(personaId)?.color || "neutral").toLowerCase();
    for (let point = 0; point < Number(move.points || 0) && units.length < limit; point += 1) {
      units.push({ allocated: true, completed: Boolean(move.completed), scheduled: Boolean(move.scheduled), colorName, color: DOMAIN_COLOR_VALUES[colorName] || NEUTRAL_ALLOCATED_COLOR, moveId: move.id });
    }
  };
  flexibleMoves.forEach((move) => addMoveUnits(move, flexibleLimit));
  while (units.length < flexibleLimit) units.push({ allocated: false, scheduled: false, colorName: "", color: "#3a3d42", moveId: "" });
  scheduledMoves.forEach(addMoveUnits);
  while (units.length < total) units.push({ allocated: false, scheduled: false, colorName: "", color: "#3a3d42", moveId: "" });
  return units;
}

function selectedMoveSegmentAngle(log, capacity, firstMoveId, options = {}) {
  const layers = capacityRingLayers(log, capacity);
  const layer = layers.find((candidate) => candidate.some((unit) => unit.moveId === firstMoveId)) || layers[0];
  const moveUnitIndexes = layer
    .map((unit, index) => unit.moveId === firstMoveId ? index : -1)
    .filter((index) => index >= 0);
  if (!moveUnitIndexes.length) return 0;
  const step = 360 / layer.length;
  const visualStart = moveUnitIndexes[0] * step;
  const visualEnd = (moveUnitIndexes[moveUnitIndexes.length - 1] + 1) * step;
  return -90 + (visualStart + visualEnd) / 2;
}

function capacityRingRotation(log, capacity, firstMoveId, options = {}) {
  if (options.arrowTracksMove) return 0;
  const nowMarkerAngle = 30;
  return firstMoveId ? nowMarkerAngle - selectedMoveSegmentAngle(log, capacity, firstMoveId, options) : 0;
}

function capacityRingLayers(log, capacity) {
  const total = Math.max(1, Math.round(Number(capacity || 0)));
  const moves = log.commitments || [];
  const toUnits = (items, scheduled) => items.flatMap((move) => {
    const personaId = move.persona_id || state.projects.find((project) => project.id === move.project_id)?.persona_id || "";
    const persona = getPersona(personaId);
    const resolvedPersonaId = persona?.id || "";
    const colorName = String(persona?.color || "neutral").toLowerCase();
    const pointCount = Math.max(0, Number(move.points || 0));
    return Array.from({ length: pointCount }, (_, pointIndex) => ({
      allocated: true,
      completed: Boolean(move.completed),
      scheduled,
      personaId: resolvedPersonaId,
      colorName,
      color: DOMAIN_COLOR_VALUES[colorName] || NEUTRAL_ALLOCATED_COLOR,
      moveId: move.id,
      title: move.description || "Move",
      pointIndex,
      pointCount,
    }));
  });
  const flexibleUnits = toUnits(moves.filter((move) => !move.scheduled), false);
  const scheduledUnits = toUnits(moves.filter((move) => move.scheduled), true);
  const outerScheduled = scheduledUnits.slice(0, total);
  const outerFlexibleCount = Math.max(0, total - outerScheduled.length);
  const outerFlexible = flexibleUnits.slice(0, outerFlexibleCount);
  const outerEmpty = Array.from({ length: total - outerFlexible.length - outerScheduled.length }, () => ({
    allocated: false,
    completed: false,
    scheduled: false,
    colorName: "",
    color: "#3a3d42",
    moveId: "",
  }));
  const layers = [[...outerFlexible, ...outerEmpty, ...outerScheduled]];
  const overflow = [...flexibleUnits.slice(outerFlexibleCount), ...scheduledUnits.slice(outerScheduled.length)];
  for (let index = 0; index < overflow.length; index += total) {
    const chunk = overflow.slice(index, index + total);
    while (chunk.length < total) chunk.push({ allocated: false, completed: false, scheduled: false, colorName: "", color: "#3a3d42", moveId: "" });
    layers.push(chunk);
  }
  return layers;
}

function capacityRingGradientForUnits(units, showSegments = true) {
  const total = units.length;
  if (!showSegments || !units.some((unit) => unit.allocated)) return "conic-gradient(#3a3d42 0deg 360deg)";
  const step = 360 / total;
  const pointGap = Math.min(1.4, step * 0.045);
  const moveGap = Math.min(4.5, step * 0.16);
  const meetingGap = Math.min(10, step * 0.3);
  const stops = units.map((unit, index) => {
    const start = index * step;
    const end = (index + 1) * step;
    const next = units[(index + 1) % total];
    const crossesMeetingBoundary = Boolean((unit.allocated || next?.allocated) && unit.scheduled !== next.scheduled);
    const crossesMoveBoundary = Boolean(unit.allocated && (!next?.allocated || unit.moveId !== next.moveId));
    const baseColor = unit.scheduled
      ? `color-mix(in srgb, ${unit.color} 76%, #d9dde3)`
      : unit.color;
    const color = unit.completed ? `color-mix(in srgb, ${baseColor} 52%, #25272b)` : baseColor;
    const endGap = crossesMeetingBoundary ? meetingGap : crossesMoveBoundary ? moveGap : pointGap;
    return `${color} ${start}deg ${end - endGap}deg, #1c1d20 ${end - endGap}deg ${end}deg`;
  });
  return `conic-gradient(from -90deg, ${stops.join(", ")})`;
}

function capacityRingGradient(log, capacity) {
  return capacityRingGradientForUnits(capacityRingLayers(log, capacity)[0]);
}

function capacityRingArcs(units) {
  const arcs = [];
  units.forEach((unit, index) => {
    const allocated = Boolean(unit.allocated);
    const moveId = allocated ? unit.moveId : "__unallocated__";
    const scheduled = allocated && Boolean(unit.scheduled);
    const kind = scheduled ? "meeting" : allocated ? "move" : "open";
    const previous = arcs[arcs.length - 1];
    if (previous && previous.moveId === moveId && previous.scheduled === scheduled) {
      previous.end = index + 1;
      return;
    }
    arcs.push({
      moveId,
      allocated,
      scheduled,
      kind,
      start: index,
      end: index + 1,
    });
  });
  return arcs;
}

function capacityRingUnitColor(unit) {
  if (!unit.allocated) return "#3a3d42";
  return unit.scheduled
    ? `color-mix(in srgb, ${unit.color} 64%, #242426)`
    : unit.color;
}

function capacityRingPoint(percent, radius = 70) {
  const angle = ((percent * 3.6) - 90) * (Math.PI / 180);
  return {
    x: 84 + (radius * Math.cos(angle)),
    y: 84 + (radius * Math.sin(angle)),
  };
}

function capacityRingArcPath(startPercent, endPercent, radius = 70) {
  const start = capacityRingPoint(startPercent, radius);
  const end = capacityRingPoint(endPercent, radius);
  const span = Math.max(0.01, endPercent - startPercent);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${span > 50 ? 1 : 0} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function capacityRingSectorPath(startPercent, endPercent, options = {}) {
  const outerRadius = Number(options.outerRadius || 74.5);
  const innerRadius = Number(options.innerRadius || 65.5);
  const roundedStart = options.roundedStart === true;
  const roundedEnd = options.roundedEnd === true;
  const outerStart = capacityRingPoint(startPercent, outerRadius);
  const outerEnd = capacityRingPoint(endPercent, outerRadius);
  const innerEnd = capacityRingPoint(endPercent, innerRadius);
  const innerStart = capacityRingPoint(startPercent, innerRadius);
  const span = Math.max(0.01, endPercent - startPercent);
  const largeArc = span > 50 ? 1 : 0;
  const capRadius = (outerRadius - innerRadius) / 2;
  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    roundedEnd
      ? `A ${capRadius.toFixed(2)} ${capRadius.toFixed(2)} 0 0 1 ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`
      : `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    roundedStart
      ? `A ${capRadius.toFixed(2)} ${capRadius.toFixed(2)} 0 0 1 ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`
      : `L ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function capacityRingGeometry(units) {
  const total = Math.max(1, units.length);
  const sourceArcs = capacityRingArcs(units);
  const hasMeetings = sourceArcs.some((arc) => arc.allocated && arc.scheduled);
  const hasMoveRegion = sourceArcs.some((arc) => !arc.scheduled);
  const hasTwoRegions = hasMeetings && hasMoveRegion;
  const unitSpan = 100 / total;
  const boundary = (index) => index * unitSpan;
  // Two-region rings keep tight square internal cuts and reserve the larger
  // gaps for rounded region tips. Without Meetings, every arc is a standalone
  // macaroni and needs enough angular room for two semicircular ends.
  const internalGap = Math.min(0.82, unitSpan * 0.32);
  const singleRegionGap = Math.min(2.9, unitSpan * 0.8);
  const regionGap = Math.min(4.6, unitSpan * 0.9);
  const isRegionBoundary = (left, right) => Boolean(
    left
    && right
    && left.scheduled !== right.scheduled
    && (left.allocated || right.allocated)
  );
  const gapBetween = (left, right) => {
    if (isRegionBoundary(left, right)) return regionGap;
    return hasTwoRegions ? internalGap : singleRegionGap;
  };
  const arcs = sourceArcs.map((arc, index) => {
    const previous = sourceArcs[(index - 1 + sourceArcs.length) % sourceArcs.length];
    const next = sourceArcs[(index + 1) % sourceArcs.length];
    const startGap = gapBetween(previous, arc);
    const endGap = gapBetween(arc, next);
    const start = boundary(arc.start) + (startGap / 2);
    const end = boundary(arc.end) - (endGap / 2);
    return {
      ...arc,
      startPercent: start,
      endPercent: end,
      midpointPercent: start + ((end - start) / 2),
      regionStart: isRegionBoundary(previous, arc),
      regionEnd: isRegionBoundary(arc, next),
      roundedStart: hasTwoRegions ? isRegionBoundary(previous, arc) : true,
      roundedEnd: hasTwoRegions ? isRegionBoundary(arc, next) : true,
    };
  });
  return { arcs, hasTwoRegions, boundary, internalGap, singleRegionGap, regionGap, unitSpan };
}

function renderCapacityRingSegments(units, interactive = false, currentMoveId = "", options = {}) {
  const geometry = capacityRingGeometry(units);
  if (!geometry.arcs.length) {
    return "";
  }
  const showStartIndicator = options.showStartIndicator !== false;
  const details = options.details === true;
  const firstMoveArc = showStartIndicator ? geometry.arcs.find((arc) => (
    arc.allocated
    && !arc.scheduled
    && !units[arc.start]?.completed
    && (!currentMoveId || arc.moveId === currentMoveId)
  )) || geometry.arcs.find((arc) => (
    arc.allocated
    && !arc.scheduled
    && !units[arc.start]?.completed
  )) : null;
  const arcMarkup = geometry.arcs.map((arc) => {
    const unit = units[arc.start];
    const color = capacityRingUnitColor(unit);
    const bloomColor = unit?.allocated ? (unit.color || color) : color;
    const completed = Boolean(unit?.completed);
    const fillColor = completed
      ? `color-mix(in srgb, ${color} 12%, #242426)`
      : color;
    const strokeColor = completed ? bloomColor : color;
    const isInteractiveMove = interactive && arc.allocated && !arc.scheduled && !completed;
    const isDetailArc = details && arc.allocated;
    const isCurrentMove = firstMoveArc?.moveId === arc.moveId;
    const detailAction = completed
      ? "Preview details; completed Moves stay in today"
      : `Preview details; press to pin${arc.scheduled ? "" : " and show the removal action"}`;
    const sectorPath = capacityRingSectorPath(arc.startPercent, arc.endPercent, {
      roundedStart: arc.roundedStart,
      roundedEnd: arc.roundedEnd,
    });
    const classes = `capacity-ring-region-arc capacity-ring-${arc.kind} ${arc.allocated ? "allocated" : "unallocated"} ${arc.scheduled ? "scheduled" : "flexible"} ${arc.regionStart ? "region-start" : ""} ${arc.regionEnd ? "region-end" : ""} ${completed ? "completed locked" : ""} ${isInteractiveMove ? "interactive-move" : ""} ${isDetailArc ? "detail-arc" : ""} ${isCurrentMove ? "current" : ""}`;
    const personaLabel = unit?.personaId ? personaName(unit.personaId) : "No Persona";
    const pointCount = Math.max(1, Number(unit?.pointCount || arc.end - arc.start));
    const visualAttributes = isInteractiveMove
      ? `data-ring-visual="${escapeAttr(arc.moveId)}" data-ring-start="${arc.startPercent.toFixed(4)}" data-ring-end="${arc.endPercent.toFixed(4)}" data-ring-midpoint="${arc.midpointPercent.toFixed(4)}" tabindex="0" role="button" aria-label="${escapeAttr(unit?.title || "Move")}, ${escapeAttr(personaLabel)}, ${pointCount} ${pointCount === 1 ? "point" : "points"}. Move to the start of today"`
      : interactive && completed
        ? `role="img" aria-label="${escapeAttr(unit?.title || "Move")}, ${escapeAttr(personaLabel)}, ${pointCount} ${pointCount === 1 ? "point" : "points"}, complete. Order locked"`
        : isDetailArc
          ? `data-ring-detail="${escapeAttr(arc.moveId)}" tabindex="0" role="button" aria-pressed="false" aria-label="${escapeAttr(unit?.title || (arc.scheduled ? "Meeting" : "Move"))}, ${escapeAttr(personaLabel)}, ${pointCount} ${pointCount === 1 ? "point" : "points"}. ${detailAction}"`
        : "";
    const tooltip = !arc.allocated
      ? "Unallocated capacity"
      : arc.scheduled
        ? `Meeting commitment: ${unit?.title || "Meeting"}`
        : `Move: ${unit?.title || "Move"}${completed ? " (complete)" : ""}`;
    return `
      <g class="${classes}" style="--ring-color:${escapeAttr(bloomColor)}" ${visualAttributes}>
        ${isInteractiveMove || isDetailArc ? `<path class="capacity-ring-hit-path" d="${capacityRingArcPath(arc.startPercent, arc.endPercent)}" fill="none" stroke="rgba(0, 0, 0, 0.001)" stroke-width="29" pointer-events="stroke"></path>` : ""}
        <path class="capacity-ring-bloom-path capacity-ring-bloom-wide" d="${sectorPath}" fill="${bloomColor}" aria-hidden="true"></path>
        <path class="capacity-ring-bloom-path capacity-ring-bloom-tight" d="${sectorPath}" fill="${bloomColor}" aria-hidden="true"></path>
        <path class="capacity-ring-visible-path" d="${sectorPath}" fill="${fillColor}" stroke="${strokeColor}"></path>
        <title>${escapeHtml(tooltip)}</title>
      </g>`;
  }).join("");
  const firstMoveMarker = firstMoveArc ? (() => {
    const rotation = firstMoveArc.midpointPercent * 3.6;
    return `<path class="capacity-ring-start-marker" d="M84 7 L78 0 L90 0 Z" transform="rotate(${rotation.toFixed(2)} 84 84)" aria-hidden="true"></path>`;
  })() : "";
  return `
    ${arcMarkup}
    ${firstMoveMarker}
  `;
}

function renderCapacityRingDetailCards(log, options = {}) {
  const removableMoves = options.removableMoves !== false;
  const commitments = (log.commitments || []).filter((move, index, moves) => (
    move?.id && Number(move.points || 0) > 0 && moves.findIndex((candidate) => candidate.id === move.id) === index
  ));
  return `
    <div class="planning-ring-detail-tray" data-ring-detail-tray aria-live="polite">
      <article class="planning-ring-detail-card planning-ring-detail-empty" data-ring-detail-empty>
        <span class="planning-ring-detail-empty-cue" aria-hidden="true"></span>
        <div class="planning-ring-detail-copy">
          <strong class="planning-ring-detail-title">Touch a ring piece to see the Move.</strong>
          <span class="planning-ring-detail-subtitle">Press it to keep the card here.</span>
        </div>
      </article>
      ${commitments.map((move) => {
        const scheduled = Boolean(move.scheduled);
        const project = state.projects.find((item) => item.id === move.project_id);
        const persona = getPersona(move.persona_id || project?.persona_id);
        const time = scheduled
          ? [formatCalendarStart(move), formatCalendarEnd(move)].filter(Boolean).join(" – ")
          : "";
        const title = move.description || move.title || (scheduled ? "Meeting" : "Move");
        const subtitle = scheduled
          ? [time, project?.title].filter(Boolean).join(" · ")
          : project?.title || "";
        const removeLabel = scheduled ? "Remove Move points" : "Remove from today";
        return `
          <article class="planning-ring-detail-card ${persona ? colorClass(persona.color) : "project-neutral"}" data-ring-detail-card="${escapeAttr(move.id)}" hidden>
            ${renderMoveGlyph(move, project, { className: "planning-ring-detail-glyph", quiet: !persona, symbolCue: "crest" })}
            <div class="planning-ring-detail-copy">
              <strong class="planning-ring-detail-title" data-user-copy>${escapeHtml(title)}</strong>
              ${subtitle ? `<span class="planning-ring-detail-subtitle" data-user-copy>${escapeHtml(subtitle)}</span>` : ""}
            </div>
            ${move.completed ? `
              <span class="planning-ring-detail-complete" role="img" aria-label="Completed Move" title="Completed Move">✓</span>
            ` : scheduled || removableMoves ? `
              <button
                class="planning-capacity-remove"
                type="button"
                ${scheduled ? `data-calendar-remove-move="${escapeAttr(move.event_id)}"` : `data-delete-draft-move="${escapeAttr(move.id)}"`}
                aria-label="${removeLabel}"
                title="${removeLabel}"
              >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 5l10 10M15 5 5 15"></path>
                </svg>
              </button>
            ` : ""}
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderCapacityRing(log, capacity, firstMoveId = "", options = {}) {
  const committed = (log.commitments || []).reduce((sum, move) => sum + Number(move.points || 0), 0);
  const available = Math.max(0, capacity - committed);
  const over = Math.max(0, committed - capacity);
  const showUnallocated = options.showUnallocated !== false;
  const layers = capacityRingLayers(log, capacity);
  const ringUnits = layers[0];
  const interactive = Boolean(options.interactive);
  const details = options.details === true;
  const sharedPlanningRing = options.sharedPlanningRing === true;
  const ringAttributes = [
    interactive ? `data-capacity-ring-interactive data-ring-total="${ringUnits.length}"` : "",
    details ? `data-capacity-ring-details data-detail-side="right"` : "",
  ].filter(Boolean).join(" ");
  const ringRole = interactive || details ? "group" : "img";
  return `
    <div class="capacity-ring-wrap ${interactive ? "interactive" : ""} ${details ? "details" : ""}" ${ringAttributes}>
      <svg class="capacity-ring ${sharedPlanningRing ? "planning-ring-shared" : ""} ${options.animatePlanningRing ? "planning-ring-fallback-enter" : ""} ${options.animatePlanningRingReturn ? "planning-ring-fallback-return" : ""}" viewBox="0 0 168 168" role="${ringRole}" aria-label="${showUnallocated ? `${capacity} point capacity, ` : ""}${committed} ${committed === 1 ? "point" : "points"} allocated${showUnallocated ? (over ? `, ${over} ${over === 1 ? "point" : "points"} over capacity` : `, ${available} ${available === 1 ? "point" : "points"} unallocated`) : ""}">
        <defs aria-hidden="true">
          <filter id="capacity-ring-bloom-tight" x="-24" y="-24" width="216" height="216" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feGaussianBlur stdDeviation="2.25"></feGaussianBlur>
          </filter>
          <filter id="capacity-ring-bloom-wide" x="-24" y="-24" width="216" height="216" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feGaussianBlur stdDeviation="6"></feGaussianBlur>
          </filter>
        </defs>
        ${renderCapacityRingSegments(ringUnits, interactive, firstMoveId, {
          details,
          showStartIndicator: options.showStartIndicator !== false,
        })}
        <line class="capacity-ring-start-gate" data-ring-start-gate x1="84" y1="26" x2="84" y2="-2" hidden aria-hidden="true"></line>
        <line class="capacity-ring-drop-marker" data-ring-drop-marker x1="84" y1="24" x2="84" y2="-2" hidden></line>
      </svg>
      ${options.centerMarkup || ""}
      ${details ? renderCapacityRingDetailCards(log, { removableMoves: options.removableMoves }) : ""}
    </div>
  `;
}

function renderTodayMoveGroups(moves, currentMoveId = "") {
  if (!moves.length) return `<div class="empty">No Moves planned.</div>`;
  const personaGroups = groupMovesByPersonaAndProject(moves);
  return `<div class="today-persona-groups">${personaGroups.map((personaGroup) => `
    <section class="today-persona-group ${personaGroup.color ? colorClass(personaGroup.color) : "project-neutral"}">
      <div class="today-persona-header">
        ${personaGroup.color ? renderPersonaIdentityCue(personaGroup.color, "dot") : ""}
        <strong ${personaGroup.id ? "data-user-copy" : ""}>${escapeHtml(personaGroup.name)}</strong>
      </div>
      <div class="today-project-groups">${personaGroup.projects.map((projectGroup) => `
        <section class="today-project-group">
          <div class="today-project-group-header">
            <strong ${projectGroup.project ? "data-user-copy" : ""}>${escapeHtml(projectGroup.title)}</strong>
          </div>
          <div class="project-move-rows">${projectGroup.moves.map((move) => renderCommitment(move, true, currentMoveId)).join("")}</div>
        </section>
      `).join("")}</div>
    </section>
  `).join("")}</div>`;
}

function renderCommitment(commitment, compactContext = false, currentMoveId = "") {
  const project = state.projects.find((item) => item.id === commitment.project_id);
  const personaId = commitment.persona_id || project?.persona_id || "";
  const persona = getPersona(personaId);
  const points = Math.max(1, Number(commitment.points || 1));
  const pointLabel = `${points} ${points === 1 ? "point" : "points"}`;
  const current = commitment.id === currentMoveId;
  return `
    <article class="move commitment-card ${persona ? colorClass(persona.color) : "project-neutral"} ${commitment.completed ? "done" : ""} ${current ? "current" : ""}" data-open-move="${commitment.id}" tabindex="0" role="button" aria-label="Edit ${escapeAttr(commitment.description)}, ${pointLabel}, ${escapeAttr(persona?.name || "Unassigned")}">
      <label class="move-complete-control" aria-label="Mark ${escapeAttr(commitment.description)} ${commitment.completed ? "incomplete" : "complete"}">
        <input class="check-control" type="checkbox" ${commitment.completed ? "checked" : ""} data-complete-commitment="${commitment.id}" />
      </label>
      <div class="move-card-body">
        <div class="move-card-topline">
          <div class="item-title" data-user-copy>${escapeHtml(commitment.description)}</div>
          ${renderMoveGlyph(commitment, project, { className: "move-row-glyph" })}
        </div>
        ${compactContext ? "" : `<div class="move-context">
          <span class="move-project" ${project ? "data-user-copy" : ""}>${project ? escapeHtml(project.title) : "No project"}</span>
          <span class="move-persona-badge">
            ${persona ? renderPersonaIdentityCue(persona.color, "dot") : ""}
            <span ${persona ? "data-user-copy" : ""}>${escapeHtml(personaName(personaId))}</span>
          </span>
        </div>`}
      </div>
      <button class="small-button move-menu" type="button" data-edit-move="${commitment.id}" aria-label="Edit ${escapeAttr(commitment.description)}">&hellip;</button>
    </article>
  `;
}

function renderProjects() {
  if (!state.personas.length) {
    return `
      ${header("Projects", "Projects are outcomes you’re actively working toward. Create a Persona first so each Project helps you become who you want to be.")}
      <div class="content-grid section-stack">
        <section class="empty-state prerequisite-state">
          <span class="eyebrow">Go to Moves</span>
          <h3>Define your first Persona</h3>
          <p>Create a Persona for who you want to become, then add a Project and Move that help you become that person.</p>
          <button class="primary-button" data-section="today">Go to Moves</button>
        </section>
      </div>
    `;
  }
  const active = state.projects.filter((project) => project.status === "active");
  const completed = completedProjects();
  return `
    ${header("Projects", "Projects are meaningful outcomes that help you become the person you want to be.", active.length || completed.length ? "New" : "")}
    <div class="projects-lifecycle">
      <div class="project-lifecycle-switcher">
        <div class="project-lifecycle-tabs" role="tablist" aria-label="Project lifecycle">
          ${renderProjectLifecycleTab("active", "Active", active.length)}
          ${renderProjectLifecycleTab("archive", "Completed", completed.length)}
        </div>
        ${renderProjectFilters()}
      </div>
      <section
        class="project-lifecycle-panel active-projects-section"
        id="project-lifecycle-panel-active"
        role="tabpanel"
        aria-labelledby="project-lifecycle-tab-active"
        data-project-lifecycle-panel="active"
        ${projectLifecycleView === "active" ? "" : "hidden"}
      >
        ${active.length
          ? `${renderProjectPersonaGroups(active)}${renderProjectFilterEmpty()}`
          : `<div class="empty-state prerequisite-state"><span class="eyebrow">Go to Moves</span><h3>Create your first Project</h3><p>Choose an outcome, then define the first Move that supports it.</p><button class="primary-button" data-section="today">Go to Moves</button></div>`}
      </section>
      ${renderCompletedProjects(completed)}
    </div>
  `;
}

function renderProjectLifecycleTab(view, label, count) {
  const selected = projectLifecycleView === view;
  return `
    <button
      class="project-lifecycle-tab"
      id="project-lifecycle-tab-${view}"
      type="button"
      role="tab"
      aria-selected="${selected}"
      aria-controls="project-lifecycle-panel-${view}"
      tabindex="${selected ? "0" : "-1"}"
      data-project-lifecycle-tab="${view}"
    >
      <span>${label}</span>
      <span class="project-lifecycle-count">${count}</span>
    </button>
  `;
}

function renderProjectFilters() {
  const personaIds = state.personas.map((persona) => persona.id).filter(Boolean);
  if (projectArchivePersonaId !== "all" && !personaIds.includes(projectArchivePersonaId)) {
    projectArchivePersonaId = "all";
  }
  const selectedPersonaLabel = projectArchivePersonaId === "all"
    ? "All Personas"
    : personaName(projectArchivePersonaId);
  const selectedPersonaColorClass = projectArchivePersonaId === "all"
    ? ""
    : colorClass(personaColor(projectArchivePersonaId));
  const personaColors = state.personas
    .map((persona) => DOMAIN_COLOR_VALUES[String(persona.color).toLowerCase()])
    .filter(Boolean);
  const personaSpectrum = personaColors.length > 1
    ? `linear-gradient(90deg, ${personaColors.map((color, index) => `${color} ${Math.round((index / (personaColors.length - 1)) * 100)}%`).join(", ")})`
    : personaColors[0] || DOMAIN_COLOR_VALUES.teal;
  const personaMenuId = "project-archive-persona-menu";
  return `
    <div class="project-archive-toolbar">
      <div class="project-archive-field" style="--persona-spectrum: ${escapeAttr(personaSpectrum)}">
        <div class="project-archive-search-field">
          <svg class="project-archive-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7"></circle>
            <path d="m15.75 15.75 4.75 4.75"></path>
          </svg>
          <input type="search" data-project-archive-search value="${escapeAttr(projectArchiveQuery)}" aria-label="Search Projects" autocomplete="off" />
        </div>
        <div class="project-archive-persona-picker" data-project-archive-persona-picker>
          <button
            class="project-archive-persona-trigger ${selectedPersonaColorClass}"
            type="button"
            data-project-archive-persona-trigger
            aria-label="Filter Projects by Persona: ${escapeAttr(selectedPersonaLabel)}"
            aria-haspopup="listbox"
            aria-expanded="false"
            aria-controls="${personaMenuId}"
          >
            ${projectArchivePersonaId === "all"
              ? renderAllPersonasIdentityCue("bar")
              : renderPersonaIdentityCue(personaColor(projectArchivePersonaId), "bar")}
            <strong data-project-archive-persona-label ${projectArchivePersonaId === "all" ? "" : "data-user-copy"}>${escapeHtml(selectedPersonaLabel)}</strong>
          </button>
          <div class="project-archive-persona-menu" id="${personaMenuId}" data-project-archive-persona-menu role="listbox" aria-label="Filter Projects by Persona" hidden>
            <button
              class="project-archive-persona-option"
              type="button"
              role="option"
              aria-selected="${projectArchivePersonaId === "all"}"
              tabindex="${projectArchivePersonaId === "all" ? "0" : "-1"}"
              data-project-archive-persona-option="all"
              data-project-archive-persona-name="All Personas"
              data-project-archive-persona-color-class=""
            >
              ${renderAllPersonasIdentityCue("bar")}
              <strong>All Personas</strong>
            </button>
            ${personaIds.map((personaId) => {
              const personaColorClass = colorClass(personaColor(personaId));
              return `
                <button
                  class="project-archive-persona-option ${personaColorClass}"
                  type="button"
                  role="option"
                  aria-selected="${projectArchivePersonaId === personaId}"
                  tabindex="${projectArchivePersonaId === personaId ? "0" : "-1"}"
                  data-project-archive-persona-option="${escapeAttr(personaId)}"
                  data-project-archive-persona-name="${escapeAttr(personaName(personaId))}"
                  data-project-archive-persona-color="${escapeAttr(personaColor(personaId))}"
                  data-project-archive-persona-color-class="${personaColorClass}"
                >
                  ${renderPersonaIdentityCue(personaColor(personaId), "bar")}
                  <strong data-user-copy>${escapeHtml(personaName(personaId))}</strong>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function projectFilterSearchText(project) {
  return [
    project.title,
    project.desired_outcome || "",
    personaName(project.persona_id),
  ].map(demoDisplayCopy).join(" ").toLocaleLowerCase(currentLocale());
}

function renderProjectFilterResult(project, className = "") {
  return `
    <div
      class="project-filter-result${className ? ` ${className}` : ""}"
      data-project-filter-result
      data-project-filter-persona-id="${escapeAttr(project.persona_id || "")}"
      data-project-filter-search-text="${escapeAttr(projectFilterSearchText(project))}"
    >
      ${renderProjectCard(project)}
    </div>
  `;
}

function renderProjectPersonaGroups(projects) {
  const grouped = projects.reduce((groups, project) => {
    const personaId = project.persona_id || "unassigned";
    if (!groups.has(personaId)) groups.set(personaId, []);
    groups.get(personaId).push(project);
    return groups;
  }, new Map());
  return `
    <div class="project-persona-groups">
      ${[...grouped.entries()].map(([personaId, personaProjects]) => `
        <section class="persona-band" data-project-filter-persona-band>
          <h3 class="persona-band-heading">${renderPersonaIdentityCue(personaColor(personaId), "dot")}<span ${getPersona(personaId) ? "data-user-copy" : ""}>${escapeHtml(personaName(personaId))}</span></h3>
          <div class="card-grid">
            ${personaProjects.map((project) => renderProjectFilterResult(project)).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;
}

function renderProjectFilterEmpty() {
  return `<div class="empty project-filter-empty" data-project-filter-empty role="status" aria-live="polite" hidden><strong>Nothing surfaced.</strong><span>Try another phrase or Persona.</span></div>`;
}

function renderProjectChip(project, options = {}) {
  const title = project?.title || "Unassigned";
  const hasProjectTitle = Boolean(project?.title);
  const color = personaColor(project?.persona_id || "");
  const className = options.className ? ` ${options.className}` : "";
  return `
    <span class="project-chip ${colorClass(color)}${className}">
      <span class="project-chip-rule" aria-hidden="true"></span>
      <strong ${hasProjectTitle ? "data-user-copy" : ""}>${escapeHtml(title)}</strong>
    </span>
  `;
}

function renderMoveGlyph(move, project = null, options = {}) {
  const personaId = move?.persona_id || project?.persona_id || "";
  const persona = personaId ? getPersona(personaId) : null;
  const color = options.color || persona?.color || "";
  const pointValue = Number(move?.points);
  const points = Number.isFinite(pointValue) ? Math.max(1, Math.round(pointValue)) : 1;
  const pointDigits = String(points).length;
  const symbolsEnabled = options.symbolsEnabled ?? personaSymbolsEnabled();
  const crestMode = options.symbolCue === "crest" && symbolsEnabled && Boolean(color);
  const ringTone = options.quiet || !color ? "quiet" : options.neutral ? "neutral" : colorClass(color);
  const classes = [
    crestMode ? "move-glyph-crest" : "move-glyph-ring",
    crestMode ? colorClass(color) : ringTone,
    crestMode && pointDigits === 2 ? "move-glyph-double" : "",
    crestMode && pointDigits > 2 ? "move-glyph-wide" : "",
    move?.completed ? "completed" : "",
    options.className || "",
  ].filter(Boolean).join(" ");
  const personaLabel = options.personaName || persona?.name || "";
  const accessibilityLabel = `${points} Move ${points === 1 ? "point" : "points"}${personaLabel ? ` for ${personaLabel}` : ""}`;
  return `
    <span class="move-glyph ${classes}" role="img" aria-label="${escapeAttr(accessibilityLabel)}" data-move-cue="${crestMode ? "crest" : "ring"}" data-move-point-digits="${pointDigits}">
      ${crestMode ? renderPersonaSymbol(color, { className: "move-glyph-persona" }) : ""}
      <span class="move-glyph-value"><span class="move-glyph-number">${points}</span></span>
    </span>
  `;
}

function renderProjectCard(project) {
  const metrics = projectMoveMetrics(project.id);
  const isCompleted = ["complete", "completed"].includes(project.status);
  const lifecycleClass = isCompleted ? "completed-project-card" : "active-project-card";
  const completedDate = isCompleted ? formatProjectCardDate(project.completed_at) : "";
  const title = escapeHtml(project.title);
  return `
    <article class="project-card ${lifecycleClass} ${colorClass(personaColor(project.persona_id))}" data-open-project="${project.id}" tabindex="0" role="button" aria-label="Manage project ${title}">
      <div class="project-card-header">
        <h3 class="project-card-title" data-user-copy>${title}</h3>
        <button class="project-card-menu" data-project-menu="${project.id}" aria-label="Project actions for ${title}" title="Project actions">⋯</button>
      </div>
      <div class="project-card-section">
        <span>Outcome</span>
        <p ${project.desired_outcome ? "data-user-copy" : ""}>${escapeHtml(project.desired_outcome || "What will be true when this is finished?")}</p>
      </div>
      <div class="project-card-metrics">
        <span class="project-card-metric"><strong>${metrics.points}</strong><span>Points</span></span>
        <span class="project-card-metric"><strong>${metrics.completedMoves}</strong><span>Moves</span></span>
        ${isCompleted && completedDate ? `<span class="project-card-metric project-completion-metric"><strong>${escapeHtml(completedDate)}</strong><span>Completed</span></span>` : ""}
      </div>
    </article>
  `;
}

function projectHistoryTimestamp(value) {
  if (!value) return 0;
  const timestamp = new Date(value.length === 10 ? `${value}T12:00:00` : value).getTime();
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function completedProjects() {
  return state.projects
    .filter((project) => ["complete", "completed"].includes(project.status))
    .sort((a, b) => projectHistoryTimestamp(b.completed_at) - projectHistoryTimestamp(a.completed_at));
}

function renderCompletedProjects(projects) {
  if (!projects.length) {
    return `
      <section
        class="project-lifecycle-panel completed-project-history"
        id="project-lifecycle-panel-archive"
        role="tabpanel"
        aria-labelledby="project-lifecycle-tab-archive"
        data-project-lifecycle-panel="archive"
        ${projectLifecycleView === "archive" ? "" : "hidden"}
      >
        <div class="empty project-lifecycle-empty"><strong>No completed Projects yet.</strong><span>Completed Projects will collect here.</span></div>
      </section>
    `;
  }
  return `
    <section
      class="project-lifecycle-panel completed-project-history"
      id="project-lifecycle-panel-archive"
      role="tabpanel"
      aria-labelledby="project-lifecycle-tab-archive"
      data-project-lifecycle-panel="archive"
      ${projectLifecycleView === "archive" ? "" : "hidden"}
    >
      <div class="project-archive-results" aria-label="Completed Projects">
        ${projects.map((project) => renderProjectFilterResult(project, "project-archive-result")).join("")}
      </div>
      ${renderProjectFilterEmpty()}
    </section>
  `;
}

function projectMoveMetrics(projectId) {
  const moves = Object.values(state.dailyLogs).flatMap((log) => log.commitments || []).filter((move) => move.project_id === projectId);
  const completed = moves.filter((move) => move.completed);
  return {
    points: completed.reduce((sum, move) => sum + Number(move.points || 0), 0),
    completedMoves: completed.length,
  };
}

function formatProjectDate(value) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(currentLocale(), { month: "short", day: "numeric", year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
}

function formatProjectCardDate(value) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  if (Number.isNaN(date.getTime())) return value;
  const formatter = new Intl.DateTimeFormat(currentLocale(), { month: "long", year: "2-digit" });
  if (!currentLocale().startsWith("en")) return formatter.format(date);
  const parts = formatter.formatToParts(date);
  const month = parts.find((part) => part.type === "month")?.value;
  const year = parts.find((part) => part.type === "year")?.value;
  return month && year ? `${month} ’${year}` : formatter.format(date);
}

function formatProjectFullDate(value) {
  if (!value) return "";
  const date = new Date(value.length === 10 ? `${value}T12:00:00` : value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString(currentLocale(), { month: "long", day: "numeric", year: "numeric" });
}

function renderDirection() {
  const hasPersonas = Boolean(state.personas.length);
  return `
    ${header("Personas", "Personas are identities you cultivate by completing Projects.", hasPersonas ? "New" : "")}
    <div class="content-grid">
      ${hasPersonas
        ? renderDirectionBoard()
        : `<div class="empty-state prerequisite-state"><span class="eyebrow">Go to Moves</span><h3>Define your first Persona</h3><p>Choose who you want to become, then create a Project and Move that help you become that person.</p><button class="primary-button" data-section="today">Go to Moves</button></div>`}
    </div>
  `;
}

// Preserved as the recoverable Persona object-card reference documented in
// CARD_SURFACE_DESIGN.md. The Personas page intentionally does not render it.
function renderPersonaCard(persona) {
  const name = escapeHtml(persona.name);
  const activeProjectCount = state.projects.filter((project) => project.persona_id === persona.id && String(project.status).toLowerCase() === "active").length;
  return `
    <article class="direction-card persona-card ${colorClass(persona.color)}" data-open-persona="${persona.id}" tabindex="0" role="button" aria-label="Manage persona ${name}">
      <div class="persona-card-header">
        <div class="persona-title-block">
          ${renderPersonaIdentityCue(persona.color, "bar")}
          <h3 class="project-card-title persona-card-title" data-user-copy>${name}</h3>
        </div>
        <button class="project-card-menu" data-persona-menu="${persona.id}" aria-label="Persona actions for ${name}" title="Persona actions">⋯</button>
      </div>
      <div class="persona-card-section">
        <span>Why this matters</span>
        <p ${persona.why_it_matters ? "data-user-copy" : ""}>${escapeHtml(persona.why_it_matters || "Why is this important to you?")}</p>
        <div class="persona-project-scope" aria-label="${activeProjectCount} active ${activeProjectCount === 1 ? "Project" : "Projects"}">
          <strong>${activeProjectCount}</strong>
          <span>active ${activeProjectCount === 1 ? "Project" : "Projects"}</span>
        </div>
      </div>
    </article>
  `;
}

function personaConstellationForPage() {
  if (selectedPersonaConstellation) return selectedPersonaConstellation;
  let previousConstellationId = "";
  try {
    previousConstellationId = sessionStorage.getItem(PERSONA_CONSTELLATION_SESSION_KEY) || "";
  } catch {
    previousConstellationId = "";
  }
  selectedPersonaConstellation = choosePersonaConstellation(previousConstellationId, Math.random());
  try {
    sessionStorage.setItem(PERSONA_CONSTELLATION_SESSION_KEY, selectedPersonaConstellation.id);
  } catch {
    // A private browsing policy may make sessionStorage unavailable. The
    // page-scoped choice still remains stable for this document lifetime.
  }
  return selectedPersonaConstellation;
}

function fitPersonaConstellation(constellation) {
  const source = constellationViewBox(constellation, 6);
  const target = { x: 24, y: 12, width: 452, height: 158 };
  const scale = Math.min(target.width / source.width, target.height / source.height);
  const translateX = target.x + ((target.width - (source.width * scale)) / 2) - (source.x * scale);
  const translateY = target.y + ((target.height - (source.height * scale)) / 2) - (source.y * scale);
  return {
    scale,
    transform: `translate(${translateX.toFixed(3)} ${translateY.toFixed(3)}) scale(${scale.toFixed(5)})`,
  };
}

function renderPersonaConstellationSky() {
  const constellation = personaConstellationForPage();
  const backgroundStars = personaConstellationStarfield(constellation.id);
  const fitted = fitPersonaConstellation(constellation);
  const shouldEnter = !personaConstellationHasEntered;
  personaConstellationHasEntered = true;
  return `
    <div class="persona-constellation-sky ${shouldEnter ? "is-entering" : "is-settled"}" data-persona-constellation-sky data-constellation-id="${escapeAttr(constellation.id)}">
      <svg class="persona-constellation-field" viewBox="0 0 1000 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        ${backgroundStars.map((star) => `
          <circle class="persona-constellation-background-star" cx="${star.x}" cy="${star.y}" r="${star.radius}" style="--constellation-star-opacity:${star.opacity};--constellation-star-delay:${star.delay}ms"></circle>
        `).join("")}
      </svg>
      <div class="persona-constellation-feature">
        <svg class="persona-constellation-figure" viewBox="0 0 500 182" role="img" aria-label="${escapeAttr(constellation.name)}" focusable="false">
          <g class="persona-constellation-lines" transform="${fitted.transform}">
            ${constellation.lines.map(([startIndex, endIndex], index) => {
              const start = constellation.stars[startIndex];
              const end = constellation.stars[endIndex];
              return `<line pathLength="1" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}" style="--constellation-line-delay:${Math.min(420, index * 42)}ms"></line>`;
            }).join("")}
          </g>
          <g class="persona-constellation-stars" transform="${fitted.transform}">
            ${constellation.stars.map((star, index) => {
              const radius = Number((star[2] / fitted.scale).toFixed(4));
              const isAnchor = index === constellation.anchor;
              return `
                ${isAnchor ? `<circle class="persona-constellation-anchor-halo" cx="${star[0]}" cy="${star[1]}" r="${Number((8.5 / fitted.scale).toFixed(4))}"></circle>` : ""}
                <circle class="persona-constellation-star ${isAnchor ? "is-anchor" : ""}" cx="${star[0]}" cy="${star[1]}" r="${radius}" style="--constellation-point-delay:${Math.min(360, index * 34)}ms"></circle>
              `;
            }).join("")}
          </g>
        </svg>
      </div>
    </div>
  `;
}

function renderDirectionBoard() {
  const plotViewBoxHeight = 520;
  const plotFloor = 528;
  const metrics = personaEffortWaveMetrics();
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const orderedVisuals = layoutPersonaEffortWaves(metrics, {
    bottomBaseline: metrics.length === 2 ? 316 : undefined,
  });
  const visualById = new Map(orderedVisuals.map((metric) => [metric.id, metric]));
  const layerVisuals = metrics.map((metric, index) => ({ ...visualById.get(metric.id), index }));
  const monthDate = byDate(`${selectedDate.slice(0, 7)}-01`);
  const monthLabel = monthDate.toLocaleDateString(currentLocale(), {
    month: "long",
    year: monthDate.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
  const monthName = monthDate.toLocaleDateString(currentLocale(), { month: "long" });
  const monthMetricLabel = monthName.length > 5
    ? monthDate.toLocaleDateString(currentLocale(), { month: "short" })
    : monthName;
  const chartSummary = orderedVisuals.map((metric) => localizedCopy(
    `${metric.name}: ${metric.allTimePoints} ${metric.allTimePoints === 1 ? "point" : "points"} all time, ${metric.monthPoints} in ${monthLabel}`,
  )).join(". ");
  return `
    <section class="direction-board" aria-label="Persona effort waves for ${escapeAttr(monthLabel)}">
      <div class="persona-current" data-persona-current>
        ${renderPersonaConstellationSky()}
        <div class="persona-current-plot">
          <svg class="persona-current-svg" viewBox="0 0 1000 ${plotViewBoxHeight}" preserveAspectRatio="none" role="img" aria-label="${escapeAttr(`Persona effort currents from top to bottom. ${chartSummary}. Higher currents represent more completed Move points all time. Nearby and tied totals are separated for readability, so the cards give the exact values. Faster currents represent more completed Move points in ${monthLabel}; monthly totals are normalized into six calm-to-lively cadence bands, and ties share a cadence. Every current shares the same swell size and wavelength. Phase and overlap are ambient.`)}">
            <defs>
              ${layerVisuals.map((metric, index) => {
                const crestTop = metric.baseline - metric.amplitude;
                const isBottomCurrent = metric.gapBelow == null;
                const gapBelow = metric.gapBelow ?? Math.max(80, 420 - metric.baseline);
                const depthEnd = Math.min(plotViewBoxHeight, metric.baseline + Math.max(38, Math.min(58, gapBelow * 0.72)));
                const fillEnd = isBottomCurrent
                  ? plotViewBoxHeight
                  : Math.min(plotViewBoxHeight, metric.baseline + Math.max(108, gapBelow * 1.85));
                return `
                  <linearGradient id="persona-current-depth-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${Number(crestTop).toFixed(2)}" x2="0" y2="${Number(depthEnd).toFixed(2)}">
                    <stop offset="0%" stop-color="color-mix(in srgb, var(--panel) 82%, #000)" stop-opacity="0.82"></stop>
                    <stop offset="32%" stop-color="color-mix(in srgb, var(--panel) 88%, #000)" stop-opacity="0.38"></stop>
                    <stop offset="100%" stop-color="var(--panel)" stop-opacity="0"></stop>
                  </linearGradient>
                  <linearGradient id="persona-current-fill-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${Number(crestTop).toFixed(2)}" x2="0" y2="${Number(fillEnd).toFixed(2)}">
                    <stop offset="0%" stop-color="color-mix(in srgb, ${escapeAttr(metric.color)} 78%, var(--panel))" stop-opacity="0.78"></stop>
                    <stop offset="18%" stop-color="color-mix(in srgb, ${escapeAttr(metric.color)} 64%, var(--panel))" stop-opacity="0.56"></stop>
                    <stop offset="54%" stop-color="color-mix(in srgb, ${escapeAttr(metric.color)} 38%, var(--panel))" stop-opacity="0.26"></stop>
                    <stop offset="82%" stop-color="color-mix(in srgb, ${escapeAttr(metric.color)} 18%, var(--panel))" stop-opacity="0.1"></stop>
                    <stop offset="100%" stop-color="var(--panel)" stop-opacity="0"></stop>
                  </linearGradient>
                `;
              }).join("")}
            </defs>
            ${layerVisuals.map((metric, index) => {
              const amplitude = metric.amplitude;
              const wavelength = metric.wavelength;
              const phase = 0.24 + (index * 2.399963);
              const targetPixelsPerSecond = 64 * metric.tempoFactor;
              const duration = wavelength / targetPixelsPerSecond;
              const wave = dispersiveWavePath({
                profile: "personas",
                rhythmIndex: index,
                baseY: metric.baseline,
                amplitude,
                wavelength,
                primaryPeriod: duration,
                phase,
                tileCycles: 3,
                startX: -30,
                endX: 1030,
                bottomY: plotFloor,
                pointSpacing: 12,
                timeSeconds: prefersReducedMotion ? 0 : livingWaveClockSeconds(),
              });
              return `
                <g class="persona-current-layer ${metric.gapBelow == null ? "is-bottom-current" : ""}" data-persona-current-layer="${escapeAttr(metric.id)}" data-persona-current-baseline="${Number(metric.baseline).toFixed(2)}" data-persona-current-all-time-points="${metric.allTimePoints}" data-persona-current-month-points="${metric.monthPoints}" data-persona-current-tempo="${Number(metric.tempoFactor).toFixed(4)}" style="--wave-color:${escapeAttr(metric.color)}">
                  <g class="persona-current-wave-travel" data-living-wave="personas" data-living-wave-baseline="${Number(metric.baseline).toFixed(4)}" data-living-wave-amplitude="${Number(amplitude).toFixed(4)}" data-living-wave-wavelength="${Number(wavelength).toFixed(4)}" data-living-wave-period="${Number(duration).toFixed(4)}" data-living-wave-phase="${Number(phase).toFixed(6)}" data-living-wave-rhythm="${index}" data-living-wave-bottom-y="${plotFloor}">
                    <path class="persona-current-wave-depth" data-living-wave-fill fill="url(#persona-current-depth-${index})" d="${escapeAttr(wave.fill)}"></path>
                    <path class="persona-current-wave-fill" data-living-wave-fill fill="url(#persona-current-fill-${index})" d="${escapeAttr(wave.fill)}"></path>
                    <path class="persona-current-wave-stroke" data-living-wave-crest fill="none" stroke="${escapeAttr(metric.color)}" d="${escapeAttr(wave.crest)}"></path>
                  </g>
                </g>
              `;
            }).join("")}
          </svg>
          <div class="persona-current-legend" aria-label="Persona effort controls matching currents from top to bottom, highest all-time completed Move points first" data-horizontal-wheel-scroll>
          ${orderedVisuals.map((metric) => `
            <button class="persona-current-key ${colorClass(metric.colorName)}" type="button" data-persona-current-target="${escapeAttr(metric.id)}" aria-label="Edit ${escapeAttr(metric.name)} Persona. ${metric.allTimePoints} completed Move ${metric.allTimePoints === 1 ? "point" : "points"} all time set its wave position; ${metric.monthPoints} completed Move ${metric.monthPoints === 1 ? "point" : "points"} in ${escapeAttr(monthLabel)} set its travel cadence.">
              <span class="persona-current-key-name"><span>${renderPersonaIdentityCue(metric.colorName, "legend")}<strong data-user-copy>${escapeHtml(metric.name)}</strong></span><small>Points</small></span>
              <span class="persona-current-key-values">
                <span class="persona-current-key-primary"><b>${metric.allTimePoints}</b><span>all time</span></span>
                <span class="persona-current-key-secondary"><b>${metric.monthPoints}</b><span>${escapeHtml(monthMetricLabel)}</span></span>
              </span>
            </button>
          `).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function personaEffortWaveMetrics() {
  return derivePersonaEffortWaveMetrics({
    personas: state.personas,
    projects: state.projects,
    dailyLogs: state.dailyLogs,
    selectedDate,
    currentDate: today(),
  }).map((metric) => ({
    ...metric,
    color: DOMAIN_COLOR_VALUES[String(metric.colorName || "").toLowerCase()] || DOMAIN_COLOR_VALUES.teal,
  }));
}

function renderReflection() {
  return `
    ${header("Reflection", "Look back on your progress and notice what you’re learning.")}
    <div class="content-grid">
      ${renderInsights()}
      <section class="reflection-group">
        <h3>Daily Progress</h3>
        <div class="list">${renderDailyHistory()}</div>
      </section>
      <section class="reflection-group">
        <h3>Weekly Reflections</h3>
        <div class="list">${renderStoredReflections(state.weeklyReflections, "No weekly reflections yet.")}</div>
      </section>
      <section class="reflection-group">
        <h3>Monthly Reflections</h3>
        <div class="list">${renderStoredReflections(state.monthlyReflections, "No monthly reflections yet.")}</div>
      </section>
    </div>
  `;
}

function renderInsights() {
  const logs = Object.values(state.dailyLogs);
  const completedDays = logs.filter((log) => log.evening_completed).length;
  const totalPlanned = logs.reduce((sum, log) => sum + plannedPoints(log), 0);
  const totalCompleted = logs.reduce((sum, log) => sum + completedPoints(log), 0);
  const rate = totalPlanned ? Math.round((totalCompleted / totalPlanned) * 100) : 0;
  const byPersona = summarizeCompletedByPersona(dateOffset(selectedDate, -30), selectedDate);
  const mostPersona = topEntry(byPersona);
  const capacityAvg = logs.length
    ? Math.round(logs.reduce((sum, log) => sum + Number(log.planned_capacity_points || 0), 0) / logs.length)
    : 0;
  return `
    <section class="insights">
      <h3>Insights</h3>
      <div class="insight-grid">
        <div class="insight"><span>Moves completed</span><strong>${rate}%</strong><p>${totalCompleted} of ${totalPlanned} planned points completed.</p></div>
        <div class="insight"><span>Most attention</span><strong>${escapeHtml(mostPersona ? personaName(mostPersona[0]) : "None yet")}</strong><p>${mostPersona ? `${mostPersona[1]} points in the last 30 days.` : "Complete Moves to see where your effort went."}</p></div>
        <div class="insight"><span>Typical capacity</span><strong>${capacityAvg || "-"}</strong><p>Across ${logs.length} logged day${logs.length === 1 ? "" : "s"}.</p></div>
        <div class="insight"><span>Days reflected</span><strong>${completedDays}</strong><p>Days closed with an end-of-day check-in.</p></div>
      </div>
      ${renderPersonaAllocation(byPersona)}
    </section>
  `;
}

function renderPersonaAllocation(summary) {
  const entries = Object.entries(summary).sort((a, b) => b[1] - a[1]);
  return `
    <div class="persona-allocation">
      <h4>Where your effort went</h4>
      ${entries.length ? entries.map(([personaId, points]) => `
        <div class="allocation-row">
          <span>${renderPersonaIdentityCue(personaColor(personaId), "dot")}${escapeHtml(personaName(personaId))}</span>
          <strong>${points}</strong>
        </div>
      `).join("") : `<div class="empty">Complete Moves to see where your effort went.</div>`}
    </div>
  `;
}

function renderDailyHistory() {
  const logs = Object.values(state.dailyLogs).sort((a, b) => b.date.localeCompare(a.date));
  return logs.length ? logs.map((log) => `
    <article class="item">
      <div class="item-header">
        <div>
          <div class="item-title">${escapeHtml(log.date)}</div>
          <div class="meta">${completedPoints(log)} completed / ${plannedPoints(log)} planned Move points · ${log.planned_capacity_points} point capacity</div>
        </div>
      </div>
      <p>${escapeHtml(log.daily_summary || log.reflection_what_moved || "No reflection captured yet.")}</p>
    </article>
  `).join("") : `<div class="empty">No daily history yet.</div>`;
}

function renderStoredReflections(collection, emptyText) {
  const entries = Object.entries(collection || {}).sort((a, b) => b[0].localeCompare(a[0]));
  return entries.length ? entries.map(([key, reflection]) => `
    <article class="item">
      <div class="item-title">${escapeHtml(key)}</div>
      <p>${escapeHtml(reflection.summary || reflection.pattern || reflection.alignment || "Reflection saved.")}</p>
      <div class="meta">${Object.entries(reflection).filter(([, value]) => typeof value === "string" && value).map(([label, value]) => `${reflectionLabel(label)}: ${value}`).join(" · ")}</div>
    </article>
  `).join("") : `<div class="empty">${emptyText}</div>`;
}

function renderSettings() {
  if (!DEMO_SITE) requestCalendarStatus();
  return `
    ${header("Settings", "Adjust how Skwim works for you.", "", "settings-topbar")}
    <div class="content-grid settings-grid">
      <section class="settings-section">
        <header class="settings-section-heading">
          <h3>Language and reading</h3>
          <p>Choose the language and reading level Skwim uses. Your own Personas, Projects, Moves, and Meetings stay as you wrote them.</p>
        </header>
        ${renderPresentationPreferences("settings")}
      </section>
      ${DEMO_SITE ? `
        <section class="settings-section">
          <header class="settings-section-heading">
            <h3>Demo</h3>
            <p>A planned day with varied Personas, Projects, Moves, and Meetings.</p>
          </header>
          <div class="settings-control-group settings-data-group">
            <div class="settings-data-row">
              <span>
                <strong>Start over</strong>
                <small>Restore the sample Personas, Projects, Moves, and Meetings.</small>
              </span>
              <button class="ghost-button" type="button" data-action="relaunch-demo">Relaunch demo</button>
            </div>
          </div>
        </section>
      ` : `
        <section class="settings-section">
          <header class="settings-section-heading">
            <h3>Workspace state</h3>
            <p>Switch between your saved workspace and isolated states for trying Skwim. Your saved data stays untouched.</p>
          </header>
          <div class="workspace-state-choices" role="radiogroup" aria-label="Workspace state">
            ${workspaceStateChoice("saved", "Saved workspace", "Your own Personas, Projects, Moves, and Meetings.")}
            ${workspaceStateChoice("demo", "Demo", "A planned day with varied Personas, Projects, Moves, and Meetings.")}
            ${workspaceStateChoice("morning", "Morning", "A sample 9 a.m. day with Meetings, Todos, and routines—but no plan yet.")}
            ${workspaceStateChoice("onboarding", "Onboarding", "A clean workspace at the start of guided setup.")}
          </div>
        </section>
      `}
      <section class="settings-section">
        <header class="settings-section-heading">
          <h3>Label style</h3>
          <p>Choose whether Persona labels use color alone or color with a supporting shape.</p>
        </header>
        ${renderPersonaSymbolsSetting("settings")}
      </section>
      <section class="settings-section">
        <header class="settings-section-heading">
          <h3>Calendar</h3>
          <p>${DEMO_SITE ? "Demo uses a sample schedule, so calendar connections stay off here." : "Connect a private calendar so the Moves page can show your schedule beside today’s actions."}</p>
        </header>
        ${DEMO_SITE ? renderDemoCalendarLockNote() : `
          <div class="settings-control-group settings-calendar-group">
            <div class="calendar-provider-list" data-calendar-provider-list="settings">
              ${renderCalendarProviderRow("google", "Google Calendar")}
              ${renderCalendarProviderRow("microsoft", "Microsoft 365")}
            </div>
            <div class="setting-url-control" data-validation-root data-validation-type="setting-url">
              <span>
                <label for="default-focus-url"><strong>Default focus URL (optional)</strong></label>
                <small id="default-focus-url-help">Used by Run when a calendar event has no meeting link.</small>
              </span>
              <span class="setting-field-stack">
                <input id="default-focus-url" type="url" inputmode="url" data-default-focus-url data-validation-field="setting:default_focus_url" value="${escapeAttr(state.settings.default_focus_url)}" placeholder="https://…" aria-describedby="default-focus-url-help" />
              </span>
            </div>
          </div>
        `}
      </section>
      <section class="settings-section">
        <header class="settings-section-heading">
          <h3>Daily planning</h3>
          <p>Set the baseline Skwim uses to keep each plan realistic.</p>
        </header>
        <div class="settings-control-group settings-capacity-group">
          <div class="setting-control">
            <div>
              <strong>Usual daily capacity</strong>
              <p>What you can realistically take on in a normal day. Plans can stretch two levels beyond this, then stop.</p>
            </div>
            ${defaultCapacitySegment(state.settings.typical_daily_capacity)}
          </div>
        </div>
      </section>
      <section class="settings-section">
        <header class="settings-section-heading settings-section-heading-action">
          <div class="settings-section-heading-copy">
            <h3>Keyboard shortcuts</h3>
            <p>Click a shortcut field, then press the key combination you want. Tab and Shift+Tab stay native for navigation.</p>
          </div>
          <button class="ghost-button" type="button" data-action="reset-shortcuts">Reset shortcuts</button>
        </header>
        <div class="settings-control-group shortcut-list">
          ${SHORTCUT_GROUPS.map(renderShortcutGroup).join("")}
        </div>
      </section>
      ${DEMO_SITE ? "" : `
        <section class="settings-section">
          <header class="settings-section-heading">
            <h3>Local data</h3>
            <p>Your data stays in this browser. Export a copy whenever you want a backup.</p>
          </header>
          <div class="settings-control-group settings-data-group">
            <div class="settings-data-row">
              <span>
                <strong>Backup and restore</strong>
                <small>Export your workspace or restore it from a Skwim JSON file.</small>
              </span>
              <div class="button-row">
                <button class="ghost-button" data-action="export">Export JSON</button>
                <button class="ghost-button" data-action="import">Import JSON</button>
                <input class="import-input" type="file" accept="application/json" data-import-file />
              </div>
            </div>
            <div class="settings-data-row settings-danger-row">
              <span>
                <strong>Start over</strong>
                <small>Clear all Skwim data stored in this browser.</small>
              </span>
              <button class="danger-button" data-action="reset">Reset local data</button>
            </div>
          </div>
        </section>
      `}
    </div>
  `;
}

function renderDemoCalendarLockNote() {
  return `
    <div class="demo-feature-lock" role="note">
      <span class="demo-feature-lock-icon">${railIcon("lock")}</span>
      <strong>Available in full Skwim</strong>
    </div>
  `;
}

function renderPresentationPreferences(context = "settings") {
  const language = currentLanguage();
  const readingLevel = currentReadingLevel();
  const compact = context === "onboarding";
  const languages = languageOptions().map((option) => ({
    value: option.code,
    label: option.nativeLabel,
    lang: option.locale,
    direction: option.direction,
  }));
  const readingLevels = [
    { value: "kids", label: "Kids" },
    { value: "adults", label: "Grown-ups" },
  ];
  return `
    <div class="presentation-preferences ${compact ? "onboarding-presentation-preferences" : "settings-presentation-preferences"}" aria-label="Language and reading">
      ${renderPresentationPreferencePicker("language", "Language", language, languages, context)}
      ${renderPresentationPreferencePicker("reading-level", "Reading level", readingLevel, readingLevels, context)}
      ${compact ? "" : `<p class="presentation-preferences-help">Kids uses shorter sentences and everyday words. Grown-ups keeps the full product language.</p>`}
    </div>
  `;
}

function renderPresentationPreferencePicker(kind, label, value, options, context) {
  const selected = options.find((option) => option.value === value) || options[0];
  const idBase = `presentation-${context}-${kind}`;
  const menuId = `${idBase}-listbox`;
  const menuLabelId = `${idBase}-menu-label`;
  const triggerLabelId = `${idBase}-trigger-label`;
  const triggerValueId = `${idBase}-trigger-value`;
  return `
    <div class="presentation-preference" data-presentation-preference="${escapeAttr(kind)}" data-presentation-context="${escapeAttr(context)}">
      <button
        class="presentation-preference-trigger"
        type="button"
        role="combobox"
        data-presentation-preference-trigger="${escapeAttr(kind)}"
        data-presentation-context="${escapeAttr(context)}"
        aria-labelledby="${triggerLabelId} ${triggerValueId}"
        aria-haspopup="listbox"
        aria-expanded="false"
        aria-controls="${menuId}"
        data-tooltip="${escapeAttr(label)}"
      >
        ${renderPresentationPreferenceSymbol(kind, selected.value, { trigger: true })}
        <span class="visually-hidden" id="${triggerLabelId}">${escapeHtml(label)}</span>
        <span class="visually-hidden" id="${triggerValueId}">${escapeHtml(selected.label)}</span>
      </button>
      <div class="presentation-preference-menu" data-presentation-preference-menu hidden>
        <strong class="presentation-preference-menu-title" id="${menuLabelId}">${escapeHtml(label)}</strong>
        <div class="presentation-preference-options" id="${menuId}" role="listbox" aria-labelledby="${menuLabelId}">
          ${options.map((option) => {
            const selectedOption = option.value === selected.value;
            const languageAttribute = option.lang
              ? ` lang="${escapeAttr(option.lang)}"`
              : "";
            return `
              <button
                class="presentation-preference-option"
                type="button"
                role="option"
                aria-selected="${selectedOption}"
                tabindex="${selectedOption ? "0" : "-1"}"
                data-presentation-preference-option="${escapeAttr(kind)}"
                data-presentation-preference-value="${escapeAttr(option.value)}"
                ${languageAttribute}
              >
                <span class="presentation-preference-option-symbol" aria-hidden="true">${renderPresentationPreferenceSymbol(kind, option.value)}</span>
                <span class="presentation-preference-option-label">${escapeHtml(option.label)}</span>
                <svg class="presentation-preference-option-check" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7"></path></svg>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderPresentationPreferenceSymbol(kind, value, options = {}) {
  if (kind === "language") {
    if (options.trigger && value === "en") {
      return `
        <span class="presentation-preference-symbol presentation-language-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5"></circle>
            <path d="M3.5 12h17M12 3.5c2.2 2.3 3.4 5.1 3.4 8.5s-1.2 6.2-3.4 8.5M12 3.5C9.8 5.8 8.6 8.6 8.6 12s1.2 6.2 3.4 8.5"></path>
          </svg>
        </span>
      `;
    }
    const glyph = {
      en: "E",
      es: "Ñ",
      ar: "ع",
      zh: "文",
      vi: "Ă",
    }[value] || "A";
    const language = languageOptions().find((option) => option.code === value) || languageOptions()[0];
    return `<span class="presentation-preference-symbol presentation-language-symbol" aria-hidden="true" lang="${escapeAttr(language.locale)}" dir="${escapeAttr(language.direction)}">${glyph}</span>`;
  }
  const paths = value === "adults"
    ? '<path d="M4.5 7.2c2.8-.35 5.2.35 7.5 2v9.3c-2.3-1.65-4.7-2.35-7.5-2V7.2ZM19.5 7.2c-2.8-.35-5.2.35-7.5 2v9.3c2.3-1.65 4.7-2.35 7.5-2V7.2Z"></path><path d="M7 10.5h2.4M14.6 10.5H17M7 13.2h2.4M14.6 13.2H17"></path>'
    : '<path d="M5.2 8.5c2.5-.3 4.7.35 6.8 1.8v8.2c-2.1-1.45-4.3-2.1-6.8-1.8v-8.2ZM18.8 8.5c-2.5-.3-4.7.35-6.8 1.8v8.2c2.1-1.45 4.3-2.1 6.8-1.8v-8.2Z"></path>';
  return `<span class="presentation-preference-symbol presentation-reading-symbol" aria-hidden="true"><svg viewBox="0 0 24 24"><g>${paths}</g></svg></span>`;
}

function renderPersonaSymbolsSetting(context = "settings", color = "Coral") {
  const controlName = `${context}-persona-symbol-style`;
  const previewColor = color || "Coral";
  return `
    <div class="persona-cue-preference ${context === "onboarding" ? "onboarding-persona-cue-preference" : ""}">
      ${context === "onboarding" ? `<span class="field-label">Label style</span>` : ""}
      <div class="persona-cue-style-grid" role="radiogroup" aria-label="Label style">
        ${personaCueStyleChoice(context, controlName, "minimal", "Minimal", "Color and label", previewColor)}
        ${personaCueStyleChoice(context, controlName, "legible", "Legible", "Shape, color, and label", previewColor)}
      </div>
    </div>
  `;
}

function personaCueStyleChoice(context, controlName, value, label, description, color) {
  const usesSymbols = value === "legible";
  const selected = personaSymbolsEnabled() === usesSymbols;
  return `
    <label class="persona-cue-style-choice ${selected ? "selected" : ""}">
      <input
        class="setting-choice-input"
        type="radio"
        name="${controlName}"
        value="${value}"
        data-persona-symbols-setting="${context}"
        ${selected ? "checked" : ""}
      />
      <span class="persona-cue-choice-example-marker" aria-hidden="true" data-persona-cue-preview data-persona-cue-mode="${value}">${renderMoveGlyph(
        { points: 3 },
        null,
        {
          color,
          className: "persona-cue-move-example",
          symbolCue: usesSymbols ? "crest" : "ring",
          symbolsEnabled: usesSymbols,
        },
      )}</span>
      <span class="persona-cue-style-copy"><strong>${label}</strong><small>${description}</small></span>
    </label>
  `;
}

function workspaceStateChoice(value, label, description) {
  const selected = state.settings.workspace_mode === value;
  return `
    <label class="workspace-state-choice ${selected ? "selected" : ""}">
      <input type="radio" name="workspace-state" value="${value}" data-workspace-mode ${selected ? "checked" : ""} />
      <span>
        <strong>${label}</strong>
        <small>${description}</small>
      </span>
      <i aria-hidden="true"></i>
    </label>
  `;
}

function renderCalendarProviderRow(provider, label) {
  const status = calendarConnectionState[provider] || emptyCalendarProviderState();
  const isLoading = ["idle", "loading"].includes(calendarConnectionState.status);
  const action = calendarProviderAction(provider, status, isLoading);
  return `
    <div class="calendar-provider-row">
      <div>
        <strong>${escapeHtml(label)}</strong>
        <small>${escapeHtml(calendarProviderHelp(provider, status, isLoading))}</small>
      </div>
      ${action}
    </div>
  `;
}

function calendarProviderAction(provider, status, isLoading) {
  if (isLoading) return `<button class="ghost-button" type="button" disabled>Checking</button>`;
  if (status.connected) {
    return `<button class="ghost-button" type="button" data-action="disconnect-${provider}-calendar">Disconnect</button>`;
  }
  if (!status.configured) return `<button class="ghost-button" type="button" disabled>Needs setup</button>`;
  return `<button class="primary-button" type="button" data-action="connect-${provider}-calendar">Connect</button>`;
}

function calendarProviderHelp(provider, status, isLoading) {
  const name = provider === "microsoft" ? "Microsoft 365 Calendar" : "Google Calendar";
  if (isLoading) return "Checking connection status.";
  if (status.connected) return `${name} is connected.`;
  if (!status.configured) {
    return provider === "microsoft"
      ? "Add MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, and MICROSOFT_REDIRECT_URI to .env.local."
      : "Add GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and GOOGLE_REDIRECT_URI to .env.local.";
  }
  if (provider === "microsoft") {
    return "Connect with read-only calendar access. Some organizations require admin approval first.";
  }
  return `Connect ${name} with read-only calendar access.`;
}

function emptyCalendarProviderState() {
  return { configured: false, connected: false, calendars: [], error: "" };
}

function normalizeCalendarProviderState(payload, provider) {
  const source = payload?.[provider] && typeof payload[provider] === "object" ? payload[provider] : {};
  const calendars = Array.isArray(source.calendars)
    ? source.calendars
      .filter((calendar) => calendar && calendar.id != null)
      .map((calendar) => ({
        id: String(calendar.id),
        label: String(calendar.label || calendar.name || calendar.id),
        primary: Boolean(calendar.primary),
        enabled: Boolean(calendar.enabled),
      }))
      .sort((left, right) => Number(right.primary) - Number(left.primary) || left.label.localeCompare(right.label, currentLocale()))
    : [];
  return {
    configured: Boolean(source.configured),
    connected: Boolean(source.connected),
    calendars,
    error: String(source.error || ""),
  };
}

function renderCalendarProviderGroup(provider, label) {
  const status = calendarConnectionState[provider] || emptyCalendarProviderState();
  const calendars = status.connected ? status.calendars : [];
  return `
    <section class="calendar-provider-group" aria-label="${escapeAttr(label)}">
      ${renderCalendarProviderRow(provider, label)}
      ${status.error ? `<div class="calendar-provider-error" role="status">${escapeHtml(status.error)}</div>` : ""}
      ${calendars.length ? `
        <div class="calendar-selection-list" aria-label="${escapeAttr(`${label} calendars`)}">
          ${calendars.map((calendar) => `
            <label class="calendar-selection-row">
              <span>
                <strong data-user-copy>${escapeHtml(calendar.label)}</strong>
                ${calendar.primary ? `<small>Primary calendar</small>` : ""}
              </span>
              <input
                class="check-control"
                type="checkbox"
                data-calendar-selection
                data-calendar-provider="${escapeAttr(provider)}"
                data-calendar-id="${escapeAttr(calendar.id)}"
                aria-label="Show meetings from ${escapeAttr(calendar.label)}"
                ${calendar.enabled ? "checked" : ""}
              />
            </label>
          `).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function renderCalendarConnectionsContent() {
  if (calendarConnectionState.status === "error") {
    return `
      <div class="calendar-connections-error" role="status">
        <span>Calendar connections are unavailable right now.</span>
        <button class="ghost-button" type="button" data-action="retry-calendar-connections">Try again</button>
      </div>
    `;
  }
  return `
    <div class="calendar-provider-list calendar-connections-provider-list" data-calendar-provider-list="modal">
      ${renderCalendarProviderGroup("google", "Google Calendar")}
      ${renderCalendarProviderGroup("microsoft", "Microsoft 365")}
    </div>
  `;
}

function renderCalendarConnectionsBodyContent() {
  const demoNote = isSampleWorkspaceMode(state.settings.workspace_mode)
    ? `<div class="calendar-connections-note" role="note">Connected calendars appear in your Saved workspace. Sample workspaces keep their sample schedules.</div>`
    : "";
  return `${demoNote}${renderCalendarConnectionsContent()}`;
}

function requestCalendarStatus(options = {}) {
  if (DEMO_SITE) return Promise.resolve(calendarConnectionState);
  const { force = false, refresh = true } = options;
  const connectionsVisible = activeSection === "settings" || modal?.type === "calendar-connections";
  if (
    !connectionsVisible
    || (!force && ["loading", "success"].includes(calendarConnectionState.status))
  ) return Promise.resolve(calendarConnectionState);
  calendarConnectionState = { ...calendarConnectionState, status: "loading" };
  return fetch("/api/calendar/status", { headers: { Accept: "application/json" } })
    .then((response) => {
      if (!response.ok) throw new Error("Calendar connections are unavailable");
      return response.json();
    })
    .then((payload) => {
      calendarConnectionState = {
        status: "success",
        google: normalizeCalendarProviderState(payload, "google"),
        microsoft: normalizeCalendarProviderState(payload, "microsoft"),
      };
      if (refresh) refreshCalendarProviderList();
      return calendarConnectionState;
    })
    .catch(() => {
      calendarConnectionState = {
        status: "error",
        google: emptyCalendarProviderState(),
        microsoft: emptyCalendarProviderState(),
      };
      if (refresh) refreshCalendarProviderList();
      return calendarConnectionState;
    });
}

function refreshCalendarProviderList() {
  document.querySelectorAll('[data-calendar-provider-list="settings"]').forEach((list) => {
    list.innerHTML = `
      ${renderCalendarProviderRow("google", "Google Calendar")}
      ${renderCalendarProviderRow("microsoft", "Microsoft 365")}
    `;
  });
  const connectionsContent = document.querySelector("[data-calendar-connections-content]");
  if (connectionsContent) connectionsContent.innerHTML = renderCalendarConnectionsBodyContent();
  bindCalendarProviderActions(document);
}

function bindCalendarProviderActions(root = document) {
  root.querySelectorAll("[data-action='connect-google-calendar']").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "/api/auth/google/start";
    });
  });
  root.querySelectorAll("[data-action='disconnect-google-calendar']").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "/api/auth/google/disconnect";
    });
  });
  root.querySelectorAll("[data-action='connect-microsoft-calendar']").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "/api/auth/microsoft/start";
    });
  });
  root.querySelectorAll("[data-action='disconnect-microsoft-calendar']").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "/api/auth/microsoft/disconnect";
    });
  });
  root.querySelectorAll("[data-calendar-selection]").forEach((input) => {
    input.addEventListener("change", () => updateCalendarSelection(input));
  });
}

async function updateCalendarSelection(input) {
  const provider = input.dataset.calendarProvider;
  const calendarId = input.dataset.calendarId;
  const enabled = input.checked;
  const focusSelector = `[data-calendar-provider="${cssEscape(provider)}"][data-calendar-id="${cssEscape(calendarId)}"]`;
  input.disabled = true;
  input.closest(".calendar-selection-row")?.classList.add("saving");
  try {
    const response = await fetch("/api/calendar/selection", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ provider, calendarId, enabled }),
    });
    let payload = {};
    try {
      payload = await response.json();
    } catch {
      payload = {};
    }
    if (!response.ok) throw new Error(payload?.error || "Calendar selection could not be saved.");
    await Promise.all([
      requestCalendarStatus({ force: true, refresh: false }),
      requestTodayCalendar({ force: true, renderAfter: false }),
    ]);
    render({ autoFocus: false });
    restoreFocus(focusSelector);
  } catch (error) {
    const status = calendarConnectionState[provider] || emptyCalendarProviderState();
    calendarConnectionState = {
      ...calendarConnectionState,
      status: "success",
      [provider]: { ...status, error: error.message || "Calendar selection could not be saved." },
    };
    refreshCalendarProviderList();
    restoreFocus(focusSelector);
  }
}

function renderShortcutRow(key, label, help) {
  return `
    <label class="shortcut-row">
      <span>
        <strong>${escapeHtml(label)}</strong>
        <small>${escapeHtml(help)}</small>
      </span>
      <input readonly value="${escapeAttr(formatShortcut(state.settings.shortcuts[key]))}" data-shortcut="${key}" aria-label="${escapeAttr(label)} shortcut" />
    </label>
  `;
}

function renderShortcutGroup(group) {
  if (group.id === "move-sizing") return renderMoveSizeShortcutGroup(group);
  const rows = group.keys.map((key) => SHORTCUTS.find(([shortcutKey]) => shortcutKey === key)).filter(Boolean);
  return `
    <section class="shortcut-group" aria-labelledby="shortcut-group-${escapeAttr(group.id)}">
      <h4 id="shortcut-group-${escapeAttr(group.id)}">${escapeHtml(group.label)}</h4>
      <div class="shortcut-group-rows">
        ${rows.map(([key, label, help]) => renderShortcutRow(key, label, help)).join("")}
      </div>
    </section>
  `;
}

function renderMoveSizeShortcutGroup(group) {
  if (!MOVE_SIZE_SHORTCUT_KEYS.includes(selectedMoveSizeShortcut)) selectedMoveSizeShortcut = MOVE_SIZE_SHORTCUT_KEYS[0];
  const selectedPoints = selectedMoveSizeShortcut.replace("move_size_", "");
  const selectedPointsLabel = `${selectedPoints} ${selectedPoints === "1" ? "point" : "points"}`;
  const menuId = "move-size-shortcut-menu";
  return `
    <section class="shortcut-group move-size-shortcut-group" aria-labelledby="shortcut-group-${escapeAttr(group.id)}">
      <h4 id="shortcut-group-${escapeAttr(group.id)}">${escapeHtml(group.label)}</h4>
      <div class="shortcut-group-rows">
        <div class="move-size-shortcut-row">
          <span class="move-size-shortcut-copy">
            <strong>Set Move size</strong>
            <small>Choose a size and set its shortcut.</small>
          </span>
          <div class="move-size-shortcut-controls">
            <div class="move-size-shortcut-picker" data-move-size-shortcut-picker>
              <button
                class="move-size-shortcut-trigger"
                type="button"
                data-move-size-shortcut-trigger
                role="combobox"
                aria-label="Move point size for shortcut: ${escapeAttr(selectedPointsLabel)}"
                aria-haspopup="listbox"
                aria-expanded="false"
                aria-controls="${menuId}"
              >
                <span data-move-size-shortcut-label>${escapeHtml(selectedPointsLabel)}</span>
              </button>
              <div class="move-size-shortcut-menu" id="${menuId}" data-move-size-shortcut-menu role="listbox" aria-label="Move point size for shortcut" hidden>
                ${MOVE_SIZE_SHORTCUT_KEYS.map((key) => {
                  const points = key.replace("move_size_", "");
                  const selected = key === selectedMoveSizeShortcut;
                  const label = `${points} ${points === "1" ? "point" : "points"}`;
                  return `
                    <button
                      type="button"
                      role="option"
                      aria-selected="${selected}"
                      tabindex="${selected ? "0" : "-1"}"
                      data-move-size-shortcut-option="${escapeAttr(key)}"
                      data-move-size-shortcut-label-value="${escapeAttr(label)}"
                    >
                      <span>${escapeHtml(label)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
            <input readonly value="${escapeAttr(formatShortcut(state.settings.shortcuts[selectedMoveSizeShortcut]))}" data-shortcut="${escapeAttr(selectedMoveSizeShortcut)}" aria-label="${escapeAttr(`Move size ${selectedPoints} shortcut`)}" />
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderModal() {
  if (modal.type === "reset") {
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="reset-title">
        <div class="modal modal-sectioned confirmation-modal confirmation-modal-short">
          <div class="modal-sectioned-header">
            <h2 id="reset-title">Reset local data?</h2>
            <p class="modal-intro">This clears personas, projects, and daily logs stored in this browser.</p>
          </div>
          <div class="modal-sectioned-actions">
            <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
            <button class="danger-button" type="button" data-action="reset-confirm">Reset data</button>
          </div>
        </div>
      </div>
    `;
  }
  if (modal.type === "persona") return renderPersonaModal(modal.id);
  if (modal.type === "project") return renderProjectModal(modal.id);
  if (modal.type === "move") return renderMoveModal();
  if (modal.type === "move-stash") return renderMoveStashModal();
  if (modal.type === "calendar-event") return renderCalendarEventModal(modal.id);
  if (modal.type === "demo-calendar-info") return renderDemoCalendarInfoModal();
  if (modal.type === "calendar-connections") return renderCalendarConnectionsModal();
  return "";
}

function renderDemoCalendarInfoModal() {
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="demo-calendar-info-title">
      <div class="modal modal-sectioned calendar-connections-modal">
        <div class="modal-sectioned-header">
          <span class="section-kicker">Meetings</span>
          <h2 id="demo-calendar-info-title">Calendars</h2>
          <p class="modal-intro">Demo uses a sample schedule, so calendar connections stay off here.</p>
        </div>
        <div class="modal-sectioned-body calendar-connections-body">
          ${renderDemoCalendarLockNote()}
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="close-modal">Close</button>
        </div>
      </div>
    </div>
  `;
}

function renderCalendarConnectionsModal() {
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="calendar-connections-title">
      <div class="modal modal-sectioned calendar-connections-modal">
        <div class="modal-sectioned-header">
          <span class="section-kicker">Meetings</span>
          <h2 id="calendar-connections-title">Calendars</h2>
          <p class="modal-intro">Connect calendars and choose which ones contribute meetings to your day.</p>
        </div>
        <div class="modal-sectioned-body calendar-connections-body" data-calendar-connections-content>
          ${renderCalendarConnectionsBodyContent()}
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="close-modal">Close</button>
        </div>
      </div>
    </div>
  `;
}

function renderCalendarEventModal(eventId) {
  const event = calendarState.events.find((item) => String(item.id) === String(eventId));
  if (!event) return "";
  const actionUrl = calendarEventActionUrl(event);
  const actionLabel = event.meetingUrl ? "Join" : "Run";
  const time = event.allDay
    ? "All day"
    : `${formatCalendarStart(event)} – ${formatCalendarEnd(event)}`;
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="calendar-event-title">
      <div class="modal modal-sectioned calendar-event-modal">
        <div class="modal-sectioned-header calendar-event-modal-heading">
          <span class="section-kicker">Calendar event</span>
          <h2 id="calendar-event-title" ${["Calendar event", "Untitled event"].includes(event.title) ? "" : "data-user-copy"}>${escapeHtml(event.title)}</h2>
          <strong class="calendar-event-modal-time">${escapeHtml(time)}</strong>
        </div>
        <div class="modal-sectioned-body calendar-event-modal-body">
          <dl class="calendar-event-details">
            <div>
              <dt>Location</dt>
              <dd ${event.location ? "data-user-copy" : ""}>${escapeHtml(event.location || "No location specified")}</dd>
            </div>
            ${event.sourceCalendar ? `<div><dt>Calendar</dt><dd data-user-copy>${escapeHtml(event.sourceCalendar)}</dd></div>` : ""}
          </dl>
        </div>
        <div class="modal-sectioned-actions calendar-event-modal-actions">
          <button class="ghost-button" type="button" data-action="close-modal">Close</button>
          ${actionUrl
            ? `<a class="join-meeting-button modal-primary-action" href="${escapeAttr(actionUrl)}" target="_blank" rel="noreferrer">${actionLabel}</a>`
            : `<button class="join-meeting-button modal-primary-action" type="button" disabled title="Add a Default Focus URL in Settings">${actionLabel}</button>`}
        </div>
      </div>
    </div>
  `;
}

function unitGuide(title, test, examples) {
  return `
    <div class="unit-guide">
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(test)}</span>
      <p><b>Examples:</b> ${examples.map(escapeHtml).join(" · ")}</p>
    </div>
  `;
}

function renderPersonaModal(personaId) {
  const isFirstPersona = !personaId && !state.personas.length;
  const persona = state.personas.find((item) => item.id === personaId) || {
    name: "",
    color: defaultPersonaColor("", state.personas.length),
    why_it_matters: "",
    current_vision: "",
  };
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="persona-title">
      <form class="modal modal-sectioned modal-form" data-form="persona">
        <div class="modal-sectioned-header">
          <h2 id="persona-title">${personaId ? "Edit Persona" : isFirstPersona ? "Define your first Persona" : "New Persona"}</h2>
          ${isFirstPersona ? `<p class="modal-intro">Choose one identity you want to keep showing up as.</p>` : ""}
        </div>
        <div class="modal-sectioned-body">
          ${personaId ? "" : unitGuide("Persona", "An identity you cultivate over time.", ["Artist", "Researcher", "Builder", "Leader", "Athlete"])}
          ${input("modal:name", "Persona name", persona.name)}
          ${colorChoiceGroup("modal:color", "Color", persona.color, DOMAIN_COLORS)}
          ${textarea("modal:why_it_matters", "Why is this important to you?", persona.why_it_matters, { optional: true })}
          ${textarea("modal:current_vision", "What does success look like here?", persona.current_vision, { optional: true })}
        </div>
        <div class="modal-sectioned-actions">
          ${personaId ? `<button class="danger-button" type="button" data-delete-persona="${personaId}">Delete</button>` : ""}
          <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
          <button class="primary-button" type="submit">${personaId ? "Save" : "Create"}</button>
        </div>
      </form>
    </div>
  `;
}

function renderProjectModal(projectId) {
  if (!state.personas.length) return renderPersonaModal();
  const isFirstProject = !projectId && !activeProjects().length;
  const project = state.projects.find((item) => item.id === projectId) || {
    title: "",
    persona_id: activePersonas()[0]?.id || "",
    desired_outcome: "",
    time_estimate_number: 2,
    time_estimate_unit: "week",
    status: "active",
    notes: "",
  };
  const completedDate = ["complete", "completed"].includes(project.status)
    ? formatProjectFullDate(project.completed_at)
    : "";
  if (projectId && modal.step === "complete") return renderCompleteProjectStep(project);
  if (projectId && modal.step === "delete") return renderDeleteProjectStep(project);
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <form class="modal modal-sectioned ${projectId ? "manage-project-modal" : "new-project-modal"}" data-form="project">
        <div class="modal-sectioned-header">
          <h2 id="project-title">${projectId ? "Manage Project" : isFirstProject ? "Create your first Project" : "New Project"}</h2>
          ${completedDate ? `
            <p class="modal-intro project-completion-status">
              <span class="project-completion-check" aria-hidden="true">
                <svg viewBox="0 0 16 16" focusable="false">
                  <path d="m3.25 8.25 3 3 6.5-6.5"></path>
                </svg>
              </span>
              <span>Completed <time datetime="${escapeAttr(project.completed_at)}">${escapeHtml(completedDate)}</time></span>
            </p>
          ` : ""}
          ${isFirstProject ? `<p class="modal-intro">Aim for 2–12 weeks. If it will take longer, make the next meaningful milestone your Project.</p>` : ""}
        </div>
        <div class="modal-sectioned-body ${projectId ? "manage-project-modal-body" : ""}">
          ${projectId ? "" : unitGuide("Project", "A clear outcome you can move toward over days, weeks, or months.", ["Launch Skwim Beta", "Finish CHI Play Revision", "Learn 20 open mic songs"])}
          <div class="project-definition-fields">
            <h3>Project definition</h3>
            ${input("modal:title", "Project name", project.title)}
            ${personaSelect("modal:persona_id", "Persona", project.persona_id)}
            <label>${fieldLabel("Outcome", { optional: true })}
              <textarea class="project-outcome-field" data-field="modal:desired_outcome" data-source-value="${escapeAttr(project.desired_outcome)}">${escapeHtml(demoDisplayCopy(project.desired_outcome))}</textarea>
              <small class="field-help">What will be true when this Project is done?</small>
            </label>
            ${projectId ? `
              <div class="button-row definition-actions">
                <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
                <button class="primary-button" type="submit">Save changes</button>
              </div>
            ` : ""}
          </div>
          ${projectId ? renderProjectActions(project) : ""}
        </div>
        ${projectId ? "" : `
          <div class="modal-sectioned-actions">
            <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
            <button class="primary-button" type="submit">Create</button>
          </div>
        `}
      </form>
    </div>
  `;
}

function renderProjectActions(project) {
  const isActive = project.status === "active";
  return `
    <section class="project-actions" aria-labelledby="project-actions-title">
      <div class="project-actions-heading">
        <h3 id="project-actions-title">Project actions</h3>
        <p>Choose what should happen to this project.</p>
      </div>
      ${isActive ? `
        ${projectAction("Complete Project", "I achieved the intended outcome.", "project-complete")}
      ` : ""}
      ${projectAction("Delete Project", "This project shouldn’t exist.", "project-delete", true)}
    </section>
  `;
}

function projectAction(title, description, action, danger = false) {
  const buttonLabel = title === "Complete Project" ? "Complete" : title.replace(" Project", "");
  return `
    <div class="project-action-row ${danger ? "danger" : ""}">
      <div><strong>${title}</strong><span>${description}</span></div>
      <button class="${danger ? "danger-button" : "ghost-button"}" type="button" data-action="${action}">${buttonLabel}</button>
    </div>
  `;
}

function renderCompleteProjectStep(project) {
  const metrics = projectMoveMetrics(project.id);
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="complete-project-title">
      <form class="modal modal-sectioned confirmation-modal" data-form="project-complete">
        <div class="modal-sectioned-header">
          <span class="section-kicker">Complete Project</span>
          <h2 id="complete-project-title" data-user-copy>${escapeHtml(project.title)}</h2>
          <p class="modal-intro" ${project.desired_outcome ? "data-user-copy" : ""}>${escapeHtml(project.desired_outcome || "No outcome added.")}</p>
        </div>
        <div class="modal-sectioned-body">
          <div class="project-completion-metrics">
            <div><strong>${metrics.points}</strong><span>Move points invested</span></div>
            <div><strong>${metrics.completedMoves}</strong><span>Moves completed</span></div>
          </div>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="project-actions-back">Back</button>
          <button class="primary-button" type="submit">Complete Project</button>
        </div>
      </form>
    </div>
  `;
}

function renderDeleteProjectStep(project) {
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-project-title">
      <div class="modal modal-sectioned confirmation-modal confirmation-modal-short">
        <div class="modal-sectioned-header">
          <span class="section-kicker">Delete Project</span>
          <h2 id="delete-project-title">Delete ${escapeHtml(project.title)}?</h2>
          <p class="modal-intro">This project shouldn’t exist.</p>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="project-actions-back">Back</button>
          <button class="danger-button" type="button" data-confirm-delete-project="${project.id}">Delete Project</button>
        </div>
      </div>
    </div>
  `;
}

function renderMoveModal() {
  const existingMove = modal?.id
    ? state.dailyLogs[selectedDate]?.commitments?.find((move) => move.id === modal.id)
    : null;
  if (modal?.id && !existingMove) return "";
  if (existingMove) {
    const existingProject = state.projects.find((item) => item.id === existingMove.project_id);
    const points = Math.max(1, Number(existingMove.points || 1));
    if (modal.step === "delete") return renderDeleteMoveStep(existingMove, existingProject);
    return `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="commitment-title">
        <form class="modal modal-sectioned edit-move-modal" data-form="move">
          <div class="modal-sectioned-header">
            <h2 id="commitment-title">Edit Move</h2>
            <p class="modal-intro">Change this Move’s name or Project.</p>
          </div>
          <div class="modal-sectioned-body edit-move-modal-body">
            ${input("modal:description", "Move name", existingMove.description)}
            ${projectSelect("modal:project_id", "Project", existingProject?.id || "")}
            <div class="move-commitment-summary" aria-label="Committed effort">
              <div><span>Committed effort</span><strong>Move points stay fixed for today.</strong></div>
              ${renderMoveGlyph(existingMove, existingProject, { className: "edit-move-glyph" })}
            </div>
            ${renderMoveActions(existingMove)}
          </div>
          <div class="modal-sectioned-actions edit-move-actions">
            <div class="button-row">
              <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
              <button class="primary-button" type="submit">Save changes</button>
            </div>
          </div>
        </form>
      </div>
    `;
  }
  const suggestedStashEntry = state.moveStash?.find((entry) => entry.id === modal?.stashId);
  const suggestedProject = activeProjects().find((item) => item.id === suggestedStashEntry?.project_id);
  const project = suggestedProject || activeProjects()[0];
  if (!project) return renderProjectModal();
  const suggestedDescription = suggestedProject ? suggestedStashEntry.description : "";
  const suggestedPoints = suggestedProject
    ? Number(suggestedStashEntry.points || 1)
    : Number(modal?.points ?? 1);
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="commitment-title">
      <form class="modal modal-sectioned modal-form new-move-modal" data-form="move">
        <div class="modal-sectioned-header">
          <h2 id="commitment-title">New move</h2>
        </div>
        <div class="modal-sectioned-body">
          ${unitGuide("Move", "One thing you’ll get done today.", ["Rewrite discussion section", "Record open mic rehearsal", "Ship onboarding flow"])}
          ${projectSelect("modal:project_id", "Project", project?.id || "", "", { hideChevron: true })}
          <div class="move-stash-suggestion-field">
            ${input("modal:description", "What will you get done?", suggestedDescription)}
            ${suggestedStashEntry ? `<input type="hidden" value="${escapeAttr(suggestedStashEntry.id)}" data-field="modal:origin_stash_id" />` : ""}
            ${renderMoveStashSuggestions()}
          </div>
          <label>Move Points${pointSegment("modal:points", suggestedPoints)}</label>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="close-modal">Cancel</button>
          <button class="primary-button" type="submit">Create</button>
        </div>
      </form>
    </div>
  `;
}

function renderMoveActions(move) {
  const completionTitle = move.completed ? "Completed" : "Complete Move";
  const completionCopy = move.completed
    ? "This Move counts as done."
    : "Count this Move as done.";
  const completionAction = move.completed ? "move-uncomplete" : "move-complete";
  const completionLabel = move.completed ? "Undo" : "Done";
  return `
    <section class="move-actions" aria-labelledby="move-actions-title">
      <div class="move-actions-heading">
        <h3 id="move-actions-title">Move actions</h3>
        <p>Choose what should happen to this Move.</p>
      </div>
      ${moveAction(completionTitle, completionCopy, completionAction, completionLabel)}
      ${moveAction("Stash Move", "Save it for another day and remove it from today.", "move-stash", "Stash")}
      ${moveAction("Delete Move", "Remove this Move for good.", "move-delete", "Delete", true)}
    </section>
  `;
}

function moveAction(title, description, action, label, danger = false) {
  return `
    <div class="move-action-row ${danger ? "danger" : ""}">
      <div><strong>${title}</strong><span>${description}</span></div>
      <button class="${danger ? "danger-button" : "ghost-button"}" type="button" data-action="${action}">${label}</button>
    </div>
  `;
}

function renderDeleteMoveStep(move, project) {
  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-move-title">
      <div class="modal modal-sectioned confirmation-modal confirmation-modal-short">
        <div class="modal-sectioned-header">
          <span class="section-kicker">Delete Move</span>
          <h2 id="delete-move-title" data-user-copy>${escapeHtml(move.description)}</h2>
          <p class="modal-intro">This removes the Move from its day.</p>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="move-actions-back">Back</button>
          <button class="danger-button" type="button" data-delete-commitment="${move.id}">Delete Move</button>
        </div>
      </div>
    </div>
  `;
}

function moveStashEntryKind(entry) {
  return entry?.kind === "routine" || entry?.kind === "template" ? "routine" : "todo";
}

function moveStashEntryTimestamp(entry) {
  return String(entry?.updated_at || entry?.created_at || "");
}

function activeProjectForMoveStash(entry) {
  return activeProjects().find((project) => project.id === entry?.project_id);
}

function routineMoves(entry) {
  return moveStashEntryKind(entry) === "routine" && Array.isArray(entry?.moves) ? entry.moves : [];
}

function routineAvailable(entry) {
  const moves = routineMoves(entry);
  return Boolean(moves.length) && moves.every((move) => activeProjectForMoveStash(move));
}

function routineHasCompletedRun(routine, commitments = []) {
  const childIds = routineMoves(routine).map((move) => String(move.id || "")).filter(Boolean);
  if (!childIds.length) return false;
  const completedMoves = commitments.filter((move) => move.completed);
  const completedChildIds = new Set(completedMoves.map((move) => String(move.origin_routine_move_id || "")).filter(Boolean));
  if (completedChildIds.size) return childIds.every((childId) => completedChildIds.has(childId));
  return completedMoves.length >= childIds.length;
}

function routineScheduleSnapshotIds(moveStash = state.moveStash) {
  return (moveStash || [])
    .filter((entry) => moveStashEntryKind(entry) === "routine" && entry.active !== false)
    .map((entry) => String(entry.id));
}

function activeRoutinesForPlanning(log = {}) {
  const skippedIds = new Set((log.skipped_routine_ids || []).map(String));
  const scheduledIds = new Set((log.scheduled_routine_ids || []).map(String));
  const commitments = log.commitments || [];
  return (state.moveStash || []).filter((entry) => {
    if (moveStashEntryKind(entry) !== "routine" || !scheduledIds.has(String(entry.id)) || skippedIds.has(String(entry.id))) return false;
    const routineCommitments = commitments.filter((move) => move.origin_stash_id === entry.id);
    if (routineCommitments.length) return routineCommitments.every((move) => !move.completed);
    return !moveStashEntryUsedOnDate(entry, selectedDate);
  });
}

function activeRoutineDraftMoves(log = {}) {
  const existingOriginIds = new Set((log.commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  return activeRoutinesForPlanning(log)
    .filter((routine) => routineAvailable(routine) && !existingOriginIds.has(routine.id))
    .flatMap((routine) => copyRoutineMovesForDate(routine, selectedDate, { idFactory: id, now: new Date().toISOString() })
      .map((move) => ({ ...move, pending_stash_use: true })));
}

function moveStashEntryUsedToday(entry, usedOriginIds = new Set()) {
  return usedOriginIds.has(entry?.id) || moveStashEntryUsedOnDate(entry, selectedDate);
}

function renderMoveStashGlyph(entry, project, options = {}) {
  const wrapperClass = options.suggestion
    ? "move-stash-suggestion-glyph-slot"
    : "move-stash-glyph-slot";
  const glyphClass = options.suggestion
    ? "move-stash-suggestion-glyph"
    : "move-stash-glyph";
  const personaId = project?.persona_id || entry.persona_id;
  const persona = getPersona(personaId);
  const glyphEntry = personaId === entry.persona_id ? entry : { ...entry, persona_id: personaId };
  return `
    <span class="${wrapperClass}">
      ${renderMoveGlyph(glyphEntry, project, { className: glyphClass, quiet: !persona, symbolCue: "crest" })}
    </span>
  `;
}

function renderRoutineGlyphRow(routine) {
  const moves = routineMoves(routine);
  return `
    <div class="routine-glyph-row" role="list" aria-label="Routine Move sequence" data-horizontal-wheel-scroll>
      ${moves.map((move) => {
        const project = state.projects.find((item) => item.id === move.project_id);
        const persona = getPersona(project?.persona_id || move.persona_id);
        return `<span class="routine-glyph" role="listitem" data-tooltip="${escapeAttr(move.description)}">${renderMoveGlyph(move, project, { className: "routine-move-glyph", quiet: !persona, symbolCue: "crest" })}</span>`;
      }).join("")}
    </div>
  `;
}

function renderMoveStashSuggestions() {
  if (!state.moveStash?.length) return "";
  const todayMoveStashIds = new Set((getDailyLog().commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  const entries = state.moveStash
    .filter((entry) => {
      if (moveStashEntryKind(entry) !== "todo") return false;
      const project = activeProjectForMoveStash(entry);
      return project && !moveStashEntryUsedToday(entry, todayMoveStashIds);
    })
    .sort((a, b) => moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a)));
  if (!entries.length) return "";
  return `
    <div class="move-stash-suggestions" id="move-stash-suggestions" data-move-stash-suggestions role="listbox" aria-label="Move stash" hidden>
      ${entries.map((entry) => {
        const project = state.projects.find((item) => item.id === entry.project_id);
        const persona = getPersona(project?.persona_id || entry.persona_id);
        const kindLabel = "Todo";
        const context = [persona?.name, project?.title].filter(Boolean).join(" · ");
        const searchText = [entry.description, persona?.name, project?.title, kindLabel]
          .filter(Boolean)
          .map(demoDisplayCopy)
          .join(" ")
          .toLocaleLowerCase(currentLocale());
        return `
          <button class="move-stash-suggestion" type="button" role="option" aria-selected="false" data-use-stashed-move="${escapeAttr(entry.id)}" data-move-stash-suggestion-text="${escapeAttr(searchText)}">
            ${renderMoveStashGlyph(entry, project, { suggestion: true })}
            <span>
              <strong data-user-copy>${escapeHtml(entry.description)}</strong>
              <small><span>${kindLabel}</span>${context ? `<span class="visually-hidden">, </span><span aria-hidden="true"> · </span><span data-user-copy>${escapeHtml(context)}</span>` : ""}</small>
            </span>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderMoveStashTab(kind, label, count) {
  const selected = moveStashView === kind;
  return `
    <button
      class="project-lifecycle-tab move-stash-tab"
      id="move-stash-tab-${kind}"
      type="button"
      role="tab"
      aria-selected="${selected}"
      aria-controls="move-stash-panel-${kind}"
      tabindex="${selected ? "0" : "-1"}"
      data-move-stash-tab="${kind}"
    >
      <span>${label}</span>
      <span class="project-lifecycle-count">${count}</span>
    </button>
  `;
}

function renderMoveStashPanel(kind, entries, todayMoveStashIds) {
  const routine = kind === "routine";
  return `
    <section
      class="move-stash-panel"
      id="move-stash-panel-${kind}"
      role="tabpanel"
      aria-labelledby="move-stash-tab-${kind}"
      data-move-stash-panel="${kind}"
      ${moveStashView === kind ? "" : "hidden"}
    >
      ${entries.length ? `
        <div class="${routine ? "routine-card-grid" : "move-stash-list"}" data-move-stash-list>
          ${entries.map((entry) => routine
            ? renderRoutineCard(entry, { usedToday: moveStashEntryUsedToday(entry, todayMoveStashIds), management: true })
            : renderMoveStashRow(entry, moveStashEntryUsedToday(entry, todayMoveStashIds))).join("")}
        </div>
        <div class="empty subtle-empty move-stash-no-match" data-move-stash-no-match role="status" aria-live="polite" hidden>
          <strong>Nothing surfaced.</strong><span>Try another phrase.</span>
        </div>
      ` : `
        <div class="empty subtle-empty move-stash-empty">
          <strong>${routine ? "No routines yet." : "No todo Moves yet."}</strong>
          <span>${routine ? "Build an ordered set of Moves you expect to do again." : "Stash a Move or make one here for later."}</span>
        </div>
      `}
    </section>
  `;
}

function renderRoutineCard(routine, options = {}) {
  const moves = routineMoves(routine);
  const accentMove = moves.find((move) => {
    const project = state.projects.find((item) => item.id === move.project_id);
    return getPersona(project?.persona_id || move.persona_id);
  });
  const accentProject = accentMove
    ? state.projects.find((item) => item.id === accentMove.project_id)
    : null;
  const accentPersona = accentMove
    ? getPersona(accentProject?.persona_id || accentMove.persona_id)
    : null;
  const available = routineAvailable(routine);
  const usedToday = Boolean(options.usedToday);
  const todaySelected = Boolean(options.todaySelected);
  const todayCompleted = Boolean(options.todayCompleted);
  const active = routine.active !== false;
  const savedTodayMoves = (state.dailyLogs[selectedDate]?.commitments || [])
    .filter((move) => move.origin_stash_id === routine.id);
  const savedToday = usedToday || savedTodayMoves.length > 0;
  const savedTodayCompleted = routineHasCompletedRun(routine, savedTodayMoves);
  const savedTodayHasUnfinished = savedTodayMoves.some((move) => !move.completed);
  const displaysCompletion = options.toggleToday
    ? todayCompleted
    : Boolean(options.management && savedTodayCompleted);
  const skippedToday = (state.dailyLogs[selectedDate]?.skipped_routine_ids || []).includes(routine.id);
  const scheduleStatus = skippedToday
    ? "Skipped today"
    : active
      ? "Every day"
      : savedToday
        ? "Today"
        : "Not scheduled";
  const scheduleKind = skippedToday
    ? "resting"
    : active
      ? "recurring"
      : savedToday
        ? "today"
        : "resting";
  const recentlyUsed = recentMoveStashRoutineId === routine.id || ritualDraft.recent_routine_id === routine.id;
  const searchText = [routine.name, ...moves.flatMap((move) => {
    const project = state.projects.find((item) => item.id === move.project_id);
    const persona = getPersona(project?.persona_id || move.persona_id);
    return [move.description, project?.title, persona?.name];
  })]
    .filter(Boolean)
    .map(demoDisplayCopy)
    .join(" ")
    .toLocaleLowerCase(currentLocale());
  const actionAttribute = options.planning
      ? `data-add-routine-to-ritual="${escapeAttr(routine.id)}"`
      : `data-add-routine-to-today="${escapeAttr(routine.id)}"`;
  const planningAttributes = options.planning
    ? `data-ritual-stash-result data-ritual-stash-search-text="${escapeAttr(searchText)}"`
    : "";
  const actionLabel = options.management
    ? "Do today"
    : usedToday ? "Used today" : available ? "Do today" : "Unavailable";
  const actionDisabled = usedToday || !available;
  const todayToggleDisabled = !available;
  const cardInteractionAttributes = options.toggleToday
    ? `data-toggle-routine-for-today="${escapeAttr(routine.id)}" tabindex="${todayToggleDisabled ? "-1" : "0"}" role="switch" aria-checked="${todaySelected}" aria-disabled="${todayToggleDisabled}" aria-label="${escapeAttr(`${routine.name || localizedCopy("routine")}: ${todaySelected ? localizedCopy("Skip today") : todayCompleted ? localizedCopy("Do again today") : localizedCopy("Do today")}`)}"`
    : options.management
      ? `data-open-routine="${escapeAttr(routine.id)}" tabindex="0" role="button" aria-label="Edit routine ${escapeAttr(routine.name || "routine")}"`
      : "";
  return `
    <article class="routine-card ${active ? "is-active" : "is-inactive"} ${todaySelected ? "is-today-selected" : ""} ${displaysCompletion ? "is-today-completed" : ""} ${options.toggleToday ? "is-planning-inventory" : ""} ${options.management ? `is-management is-stash-${scheduleKind}` : ""} ${todayToggleDisabled && options.toggleToday ? "is-toggle-disabled" : ""} ${recentlyUsed ? "move-added" : ""} ${accentPersona ? colorClass(accentPersona.color) : "project-neutral"}" data-move-stash-result data-move-stash-kind="routine" data-move-stash-search-text="${escapeAttr(searchText)}" ${planningAttributes} data-routine-card="${escapeAttr(routine.id)}" ${cardInteractionAttributes}>
      <div class="routine-card-copy">
        <strong data-user-copy>${escapeHtml(routine.name || "routine")}</strong>
        ${options.management ? `
          <button class="routine-edit" type="button" data-edit-routine="${escapeAttr(routine.id)}" aria-label="Edit ${escapeAttr(routine.name || "routine")}" title="Edit routine">⋯</button>
        ` : ""}
        ${available ? "" : `<span class="routine-unavailable">One or more Projects are unavailable</span>`}
      </div>
      <div class="routine-card-symbols">${renderRoutineGlyphRow(routine)}</div>
      <div class="routine-card-actions ${options.management ? "is-management routine-card-footer" : ""}">
        ${options.toggleToday ? `
          <span class="switch-control routine-today-switch ${todaySelected ? "selected" : ""}" aria-hidden="true"><span></span></span>
        ` : options.management ? "" : `
          <button class="${options.management ? "ghost-button" : "primary-button"} compact-button routine-use" type="button" ${actionAttribute} ${options.management ? `aria-label="${escapeAttr(`${localizedCopy(actionLabel)}: ${routine.name || localizedCopy("routine")}`)}"` : ""} ${actionDisabled ? "disabled" : ""}>${actionLabel}</button>
        `}
        ${options.management ? `
          <span class="routine-card-footer-label" aria-label="Schedule: ${scheduleStatus}">${scheduleStatus}</span>
          <span class="routine-card-footer-actions">
            ${savedTodayCompleted ? `<span class="routine-completed-cue" role="img" aria-label="Completed today">✓</span>` : ""}
            ${renderRoutineSchedulePicker(routine, {
            active,
            available,
            usedToday: savedToday,
            completedToday: savedTodayCompleted,
            canRepeatToday: savedTodayCompleted && !savedTodayHasUnfinished,
            skippedToday,
            status: scheduleStatus,
            kind: scheduleKind,
            })}
          </span>
        ` : ""}
      </div>
      ${options.toggleToday && (todayCompleted || active) ? `
        <span class="routine-card-status-cues" aria-hidden="true">
          ${todayCompleted ? `<span class="routine-completed-cue">✓</span>` : ""}
          ${active ? `
            <span class="routine-everyday-cue">
              <svg viewBox="0 0 24 24" focusable="false"><path d="M18.75 14A7 7 0 1 1 16.35 6.75"></path><path d="M18.75 5.25v4h-4"></path></svg>
            </span>
          ` : ""}
        </span>
      ` : ""}
    </article>
  `;
}

function renderRoutineSchedulePicker(routine, options = {}) {
  const routineId = escapeAttr(routine.id);
  const name = routine.name || "routine";
  const status = options.status || (options.skippedToday ? "Skipped today" : options.active ? "Every day" : options.usedToday ? "Today" : "Not scheduled");
  const kind = options.kind || (options.skippedToday ? "resting" : options.active ? "recurring" : options.usedToday ? "today" : "resting");
  const menuId = `routine-schedule-${routineId}`;
  const todayChecked = Boolean(options.usedToday && !options.skippedToday);
  const skippedChecked = Boolean(options.skippedToday);
  return `
    <div class="routine-schedule-picker" data-routine-schedule-picker="${routineId}">
      <button
        class="routine-schedule-trigger is-${kind} ${options.active ? "has-repeat" : ""}"
        type="button"
        data-routine-schedule-trigger="${routineId}"
        aria-haspopup="menu"
        aria-expanded="false"
        aria-controls="${menuId}"
        aria-label="Schedule ${escapeAttr(name)}: ${status}"
        data-tooltip="${status}"
      >
        ${renderRoutineScheduleStateIcons({
          active: Boolean(options.active),
          today: !options.skippedToday && Boolean(options.active || options.usedToday),
        })}
      </button>
      <div class="routine-schedule-menu" id="${menuId}" role="menu" aria-label="Schedule ${escapeAttr(name)}" data-routine-schedule-menu hidden>
        <button type="button" role="menuitemcheckbox" aria-checked="${skippedChecked}" data-routine-schedule-action="skip" data-routine-id="${routineId}" ${options.completedToday ? "disabled" : ""}>
          ${renderRoutineScheduleIcon("resting", "routine-schedule-option-icon")}
          <span class="routine-schedule-option-label">Skip today</span>
          ${renderRoutineScheduleCheck()}
        </button>
        <button type="button" role="menuitemcheckbox" aria-checked="${todayChecked}" data-routine-schedule-action="today" data-routine-id="${routineId}" ${!options.available || options.usedToday ? "disabled" : ""}>
          ${renderRoutineScheduleIcon("today", "routine-schedule-option-icon")}
          <span class="routine-schedule-option-label">Do today</span>
          ${renderRoutineScheduleCheck()}
        </button>
        ${options.completedToday ? `
          <button type="button" role="menuitem" data-routine-schedule-action="repeat" data-routine-id="${routineId}" ${!options.available || !options.canRepeatToday ? "disabled" : ""}>
            ${renderRoutineScheduleIcon("recurring", "routine-schedule-option-icon")}
            <span class="routine-schedule-option-label">Do again</span>
          </button>
        ` : ""}
        <div class="routine-schedule-menu-divider" role="separator" aria-orientation="horizontal"></div>
        <button type="button" role="menuitemcheckbox" aria-checked="${options.active}" data-routine-schedule-action="everyday" data-routine-id="${routineId}">
          ${renderRoutineScheduleIcon("recurring", "routine-schedule-option-icon")}
          <span class="routine-schedule-option-label">Do every day</span>
          ${renderRoutineScheduleCheck()}
        </button>
      </div>
    </div>
  `;
}

function renderRoutineScheduleCheck() {
  return `<svg class="routine-schedule-check" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7"></path></svg>`;
}

function renderRoutineScheduleStateIcons(options = {}) {
  return `
    <span class="routine-schedule-state-icons ${options.active ? "has-repeat" : ""}" aria-hidden="true">
      ${options.active ? renderRoutineScheduleIcon("recurring", "routine-schedule-state-icon is-repeat") : ""}
      ${renderRoutineScheduleIcon(options.today ? "today" : "resting", "routine-schedule-state-icon is-today")}
    </span>
  `;
}

function renderRoutineScheduleIcon(kind, className = "") {
  if (kind === "today") {
    return `<span class="routine-schedule-icon ${className}" aria-hidden="true">${railIcon("today")}</span>`;
  }
  if (kind === "recurring") {
    return `<span class="routine-schedule-icon ${className}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M18.75 14A7 7 0 1 1 16.35 6.75"></path><path d="M18.75 5.25v4h-4"></path></svg></span>`;
  }
  return `<span class="routine-schedule-icon ${className}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19.3 15.1A8 8 0 0 1 8.9 4.7 8 8 0 1 0 19.3 15.1Z"></path></svg></span>`;
}

function renderMoveStashModal() {
  if (modal?.step === "routine-editor") return renderRoutineEditor();
  if (modal?.step === "new") return renderNewStashedMoveStep();
  if (modal?.step === "delete") {
    const entry = state.moveStash?.find((move) => move.id === modal.id);
    if (entry) return renderDeleteStashedMoveStep(entry);
  }
  const entries = [...(state.moveStash || [])].sort((a, b) => (
    moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a))
  ));
  const toDos = entries.filter((entry) => moveStashEntryKind(entry) === "todo");
  const routines = entries.filter((entry) => moveStashEntryKind(entry) === "routine");
  const todayMoveStashIds = new Set((getDailyLog().commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  return `
    <div class="modal-backdrop move-stash-backdrop" role="dialog" aria-modal="true" aria-labelledby="move-stash-title">
      <div class="modal modal-sectioned move-stash-modal">
        <div class="modal-sectioned-header">
          <h2 id="move-stash-title">Move stash</h2>
          <p class="modal-intro">Your unfinished Moves end up here. Add new ones to your backlog or build a routine.</p>
        </div>
        <div class="modal-sectioned-body move-stash-body">
          <div class="move-stash-toolbar">
            <div class="project-lifecycle-tabs move-stash-tabs" role="tablist" aria-label="Move stash collections">
              ${renderMoveStashTab("todo", "Todos", toDos.length)}
              ${renderMoveStashTab("routine", "Routines", routines.length)}
            </div>
            <label class="move-stash-search">
              <svg class="move-stash-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="7"></circle>
                <path d="m15.75 15.75 4.75 4.75"></path>
              </svg>
              <input type="search" value="${escapeAttr(moveStashQuery)}" data-move-stash-search aria-label="${moveStashView === "routine" ? "Search routines" : "Search todo Moves"}" autocomplete="off" />
            </label>
          </div>
          ${moveStashCapacityMessage ? `<div class="move-stash-capacity-message" role="alert">${escapeHtml(moveStashCapacityMessage)}</div>` : ""}
          ${renderMoveStashPanel("todo", toDos, todayMoveStashIds)}
          ${renderMoveStashPanel("routine", routines, todayMoveStashIds)}
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="close-modal">Close</button>
          <button class="primary-button" type="button" data-action="move-stash-new" data-move-stash-new>${moveStashView === "routine" ? "New routine" : "New todo Move"}</button>
        </div>
      </div>
    </div>
  `;
}

function renderNewStashedMoveStep() {
  const project = activeProjects()[0];
  if (!project) return renderProjectModal();
  return `
    <div class="modal-backdrop move-stash-backdrop" role="dialog" aria-modal="true" aria-labelledby="new-stashed-move-title">
      <form class="modal modal-sectioned modal-form move-stash-modal" data-form="move-stash-new">
        <div class="modal-sectioned-header">
          <h2 id="new-stashed-move-title">New todo Move</h2>
          <p class="modal-intro">Save one Move for later without adding it to a day.</p>
        </div>
        <div class="modal-sectioned-body">
          ${projectSelect("modal:project_id", "Project", project.id, "", { hideChevron: true })}
          ${input("modal:description", "Move name", "")}
          <label>Move Points${pointSegment("modal:points", 1)}</label>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="move-stash-new-back">Back</button>
          <button class="primary-button" type="submit">Save todo Move</button>
        </div>
      </form>
    </div>
  `;
}

function renderRoutineEditor() {
  const draft = routineEditorDraft || createRoutineEditorDraft();
  routineEditorDraft = draft;
  const selectedProject = activeProjects().find((project) => project.id === draft.new_move_project_id) || activeProjects()[0];
  if (selectedProject && draft.new_move_project_id !== selectedProject.id) draft.new_move_project_id = selectedProject.id;
  const editing = Boolean(draft.id);
  const todayCompleted = Boolean(draft.today_completed);
  return `
    <div class="modal-backdrop move-stash-backdrop" role="dialog" aria-modal="true" aria-labelledby="routine-editor-title">
      <div class="modal modal-sectioned routine-editor-modal" data-routine-editor>
        <div class="modal-sectioned-header">
          <h2 id="routine-editor-title">${editing ? "Edit routine" : "New routine"}</h2>
        </div>
        <div class="modal-sectioned-body routine-editor-body">
          ${input("routine:name", "Routine name", draft.name || "", "text", {
            labelClass: "routine-editor-name-field",
            inputClass: "routine-editor-name-input",
          })}
          <section class="routine-editor-section routine-editor-sequence" aria-labelledby="routine-editor-order-title">
            <div class="routine-editor-section-heading routine-editor-order-heading">
              <div>
                <h3 id="routine-editor-order-title">Routine order</h3>
                <span>Drag the Move cues into the order you usually follow.</span>
              </div>
              <span>${draft.moves.length} ${draft.moves.length === 1 ? "Move" : "Moves"}</span>
            </div>
            <div class="routine-editor-sequence-surface">
              ${draft.moves.length ? `
              <ol class="routine-editor-move-list" aria-label="Routine Move order" data-horizontal-wheel-scroll>
                ${draft.moves.map((move, index) => {
                  const project = state.projects.find((item) => item.id === move.project_id);
                  const persona = getPersona(project?.persona_id || move.persona_id);
                  const context = [persona?.name, project?.title].filter(Boolean).join(" · ");
                  return `
                    <li
                      class="routine-editor-move ${persona ? colorClass(persona.color) : "project-neutral"}"
                      data-routine-editor-move="${escapeAttr(move.id)}"
                      data-move-title="${escapeAttr(move.description)}"
                      data-project-title="${escapeAttr(context || "Unassigned")}"
                      draggable="true"
                      tabindex="0"
                      aria-label="${escapeAttr(move.description)}, ${Number(move.points || 1)} ${Number(move.points || 1) === 1 ? "point" : "points"}, ${escapeAttr(context || "Unassigned")}, position ${index + 1} of ${draft.moves.length}. Drag to reorder, or use Left and Right arrow keys."
                    >
                      ${renderMoveGlyph(move, project, { className: "routine-editor-move-glyph", quiet: !persona, symbolCue: "crest" })}
                      <button type="button" class="routine-editor-remove" data-routine-move-remove="${escapeAttr(move.id)}" aria-label="Remove ${escapeAttr(move.description)}">×</button>
                    </li>
                  `;
                }).join("")}
              </ol>
              ` : `<div class="empty subtle-empty routine-editor-empty"><strong>Add the first Move.</strong><span>A routine can contain one Move or several.</span></div>`}
            </div>
          </section>
          <section class="routine-editor-section" aria-labelledby="routine-add-move-title">
            <div class="routine-editor-section-heading">
              <div>
                <h3 id="routine-add-move-title">Add a Move</h3>
                <span>Choose a Project, name the Move, and set its points.</span>
              </div>
            </div>
            <div class="routine-editor-composer">
              ${selectedProject ? `
                <div class="routine-editor-composer-fields">
                  ${projectSelect("routine:new_move_project_id", "Project", selectedProject.id, "", { hideChevron: true })}
                  ${input("routine:new_move_description", "Move name", draft.new_move_description || "")}
                </div>
                <div class="routine-editor-points"><span class="section-kicker">Move Points</span>${pointSegment("routine:new_move_points", Number(draft.new_move_points || 1))}</div>
                <button class="ghost-button" type="button" data-action="routine-add-move">Add to routine</button>
              ` : `<div class="empty subtle-empty"><strong>No active Projects</strong><span>Create a Project before adding another Move.</span></div>`}
            </div>
          </section>
          <section class="routine-editor-section routine-editor-schedule" aria-label="Schedule">
            <div class="routine-editor-schedule-groups">
              <div class="routine-editor-schedule-group" aria-labelledby="routine-editor-usual-plan-title">
                <div class="routine-editor-schedule-group-heading">
                  <h3 id="routine-editor-usual-plan-title">Usual plan</h3>
                  <span>Choose when this routine is included by default.</span>
                </div>
                <div class="routine-editor-schedule-options">
                  <button class="routine-editor-schedule-option ${draft.active !== false ? "selected" : ""}" type="button" data-routine-editor-everyday role="switch" aria-checked="${draft.active !== false}">
                    ${renderRoutineScheduleIcon("recurring", "routine-editor-schedule-icon")}
                    <span><strong>Do every day</strong><small>Include this routine by default when you plan.</small></span>
                    <span class="routine-editor-schedule-check" aria-hidden="true">✓</span>
                  </button>
                </div>
              </div>
              <div class="routine-editor-schedule-group" aria-labelledby="routine-editor-today-title">
                <div class="routine-editor-schedule-group-heading">
                  <h3 id="routine-editor-today-title">Today</h3>
                  <span>Choose whether these Moves belong in today’s plan.</span>
                </div>
                <div class="routine-editor-schedule-options">
                  <button class="routine-editor-schedule-option ${draft.today_action === "today" ? "selected" : ""}" type="button" data-routine-editor-today-action="today" aria-pressed="${draft.today_action === "today"}" ${todayCompleted ? "disabled" : ""}>
                    ${renderRoutineScheduleIcon("today", "routine-editor-schedule-icon")}
                    <span><strong>Do today</strong><small>Add these Moves to today.</small></span>
                    <span class="routine-editor-schedule-check" aria-hidden="true">✓</span>
                  </button>
                  <button class="routine-editor-schedule-option ${draft.today_action === "skip" ? "selected" : ""}" type="button" data-routine-editor-today-action="skip" aria-pressed="${draft.today_action === "skip"}" ${todayCompleted ? "disabled" : ""}>
                    ${renderRoutineScheduleIcon("resting", "routine-editor-schedule-icon")}
                    <span><strong>Skip today</strong><small>Leave these Moves out today.</small></span>
                    <span class="routine-editor-schedule-check" aria-hidden="true">✓</span>
                  </button>
                </div>
              </div>
            </div>
            ${todayCompleted ? `<small class="routine-editor-schedule-note">Today’s Moves have already been completed, so today’s schedule can’t be changed here.</small>` : ""}
          </section>
          ${draft.error ? `<div class="validation-summary" role="alert">${escapeHtml(draft.error)}</div>` : ""}
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="routine-editor-back">Back</button>
          <button class="primary-button" type="button" data-action="routine-save">Save routine</button>
        </div>
      </div>
    </div>
  `;
}

function renderDeleteStashedMoveStep(entry) {
  const routine = moveStashEntryKind(entry) === "routine";
  return `
    <div class="modal-backdrop move-stash-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-stashed-move-title">
      <div class="modal modal-sectioned confirmation-modal confirmation-modal-short">
        <div class="modal-sectioned-header">
          <span class="section-kicker">${routine ? "Routine" : "Todo"}</span>
          <h2 id="delete-stashed-move-title" data-user-copy>${escapeHtml(routine ? entry.name : entry.description)}</h2>
          <p class="modal-intro">${routine ? "Remove this routine for good. Moves already added to a day stay there." : "Remove this todo Move for good."}</p>
        </div>
        <div class="modal-sectioned-actions">
          <button class="ghost-button" type="button" data-action="move-stash-back">Back</button>
          <button class="danger-button" type="button" data-confirm-delete-stashed-move="${entry.id}">Delete</button>
        </div>
      </div>
    </div>
  `;
}

function renderMoveStashRow(entry, addedToday = false) {
  const project = state.projects.find((item) => item.id === entry.project_id);
  const persona = getPersona(project?.persona_id || entry.persona_id);
  const projectAvailable = Boolean(activeProjectForMoveStash(entry));
  const todayMoves = (state.dailyLogs[selectedDate]?.commitments || [])
    .filter((move) => move.origin_stash_id === entry.id);
  const completedToday = todayMoves.some((move) => move.completed);
  const toggleDisabled = !projectAvailable || completedToday;
  const context = [persona?.name, project?.title].filter(Boolean).join(" · ");
  const searchText = [entry.description, persona?.name, project?.title]
    .filter(Boolean)
    .map(demoDisplayCopy)
    .join(" ")
    .toLocaleLowerCase(currentLocale());
  const actionLabel = completedToday
    ? "Done today"
    : addedToday
      ? "Skip today"
    : projectAvailable ? "Do today" : "Unavailable";
  return `
    <article class="move-stash-row is-toggleable ${addedToday ? "is-today-selected" : ""} ${toggleDisabled ? "is-toggle-disabled" : ""} ${persona ? colorClass(persona.color) : "project-neutral"}" data-move-stash-result data-move-stash-kind="todo" data-move-stash-search-text="${escapeAttr(searchText)}" data-toggle-stashed-move="${escapeAttr(entry.id)}" tabindex="${toggleDisabled ? "-1" : "0"}" role="switch" aria-checked="${addedToday}" aria-disabled="${toggleDisabled}" aria-label="${escapeAttr(`${entry.description}: ${actionLabel}`)}">
      ${renderMoveStashGlyph(entry, project)}
      <div class="move-stash-row-copy">
        <strong data-user-copy>${escapeHtml(entry.description)}</strong>
        ${context ? `<span data-user-copy>${escapeHtml(context)}</span>` : ""}
        ${projectAvailable ? "" : `<span>Project unavailable</span>`}
      </div>
      <button class="ghost-button move-stash-add" type="button" data-stashed-move-action="${entry.id}" ${toggleDisabled ? "disabled" : ""}>${actionLabel}</button>
      <button class="move-stash-delete" type="button" data-delete-stashed-move="${entry.id}" aria-label="Delete todo Move">×</button>
    </article>
  `;
}

function renderRitual() {
  const arrivalClass = ritualPanelEntering ? " ritual-panel-entering" : "";
  ritualPanelEntering = false;
  const steps = ritualSteps(activeRitual);
  const step = steps[ritualStep];
  const prompt = String(step.prompt || "").trim();
  const isLastStep = ritualStep === steps.length - 1;
  const actionDisabled = isLastStep
    ? step.canFinish && !step.canFinish()
    : step.canContinue && !step.canContinue();
  const overflow = activeRitual === "morning"
    ? Math.max(0, ritualAllocatedPoints() - planningCapacityCeiling())
    : 0;
  const needsFirstMove = activeRitual === "morning"
    && ritualStep > 0
    && !(ritualDraft.commitments || []).length;
  const movePlanningClass = activeRitual === "morning" && ritualStep === 1
    ? " ritual-panel-move-planning"
    : "";
  const commitmentReviewClass = activeRitual === "morning" && ritualStep === 0
    ? " ritual-panel-commitment-review"
    : "";
  const planningStepperClass = activeRitual === "morning" ? " ritual-stepper-planning" : "";
  const isAdjustingCompletedDay = activeRitual === "morning" && Boolean(ritualDraft.morning_completed);
  const promptClass = prompt ? "" : " ritual-panel-no-prompt";
  const progressLabel = `${ritualStep + 1} of ${steps.length}`;
  const planningStatus = activeRitual === "morning" ? planningCapacityStatus() : null;
  const ritualProgress = activeRitual === "morning"
    ? ""
    : `<div class="ritual-progress">
        <span>${escapeHtml(progressLabel)}</span>
        <button class="small-button" data-action="close-ritual">Exit</button>
      </div>`;
  const progressTrack = activeRitual === "morning"
    ? isAdjustingCompletedDay
      ? `<nav class="progress-track planning-stage-nav" data-planning-stage-nav aria-label="${escapeAttr(localizedCopy("Daily planning"))}">${steps.map((planningStep, index) => {
        const current = index === ritualStep;
        const stageLabel = planningStep.stageLabel || planningStep.title;
        const accessibleLabel = `${localizedCopy(stageLabel)}: ${localizedCopy(planningStep.title)}`;
        return `<button class="${current ? "is-current" : ""}" type="button" data-ritual-step-tab="${index}" ${current ? 'aria-current="step"' : ""} tabindex="${current ? "0" : "-1"}" aria-label="${escapeAttr(accessibleLabel)}"><span class="planning-stage-label">${escapeHtml(localizedCopy(stageLabel))}</span><span class="planning-stage-bar" aria-hidden="true"></span></button>`;
      }).join("")}</nav>`
      : `<div class="progress-track" aria-hidden="true">${steps.map((planningStep, index) => {
        const stateClass = `${index < ritualStep ? "is-complete" : ""} ${index === ritualStep ? "is-current" : ""}`.trim();
        return `<span class="${stateClass}"></span>`;
      }).join("")}</div>`
    : `<div class="progress-track"><div style="width: ${((ritualStep + 1) / steps.length) * 100}%"></div></div>`;
  return `
    <div class="ritual-backdrop ${shouldShowImmersiveOnboarding() ? "onboarding-ritual-backdrop" : ""}" role="dialog" aria-modal="true" aria-labelledby="ritual-title">
      <section class="ritual-panel${arrivalClass}${movePlanningClass}${commitmentReviewClass}${promptClass}">
        <div class="ritual-stepper${planningStepperClass}">
          ${ritualProgress}
          ${progressTrack}
        </div>
        <h2 id="ritual-title" tabindex="-1">${escapeHtml(step.title)}</h2>
        ${prompt ? `<p>${escapeHtml(prompt)}</p>` : ""}
        <div class="ritual-body">${step.body()}</div>
        <div class="ritual-actions">
          <button class="ghost-button" data-action="ritual-back" ${ritualStep === 0 ? "disabled" : ""}>Back</button>
          ${planningStatus
            ? renderPlanningFooterCapacity(planningStatus, { overflow, needsFirstMove })
            : `<div class="ritual-footer-status" aria-live="polite">
                ${overflow
                  ? `<strong>${overflow} ${overflow === 1 ? "point" : "points"} over your limit</strong><span>Remove or resize a Move to continue.</span>`
                  : needsFirstMove ? `<strong>Pick at least one Move</strong>` : ""}
              </div>`}
          <button class="primary-button" data-action="ritual-next" ${actionDisabled ? "disabled" : ""}>${isLastStep ? step.finishLabel || "Save" : step.continueLabel || "Next"}</button>
        </div>
      </section>
    </div>
  `;
}

function ritualSteps(type) {
  if (type === "evening") return eveningSteps();
  if (type === "weekly") return weeklySteps();
  if (type === "monthly") return monthlySteps();
  return morningSteps();
}

function morningSteps() {
  const isFirstPlan = shouldShowImmersiveOnboarding();
  const isAdjustingCompletedDay = Boolean(ritualDraft.morning_completed);
  return [
    {
      stageLabel: "Check",
      title: "What needs your attention today?",
      continueLabel: "Add Moves",
      canContinue: () => rolloverReviewComplete() && ritualAllocatedPoints() <= planningCapacityCeiling(),
      body: () => `
        ${renderUnfinishedMoveReview()}
        ${renderCommitmentReview(isFirstPlan)}
      `,
    },
    {
      stageLabel: "Add",
      title: "What else matters today?",
      continueLabel: "Choose where to start",
      canContinue: () => Boolean((ritualDraft.commitments || []).length) && ritualAllocatedPoints() <= planningCapacityCeiling(),
      body: () => renderCommitmentProjectStage(),
    },
    {
      stageLabel: "Choose",
      title: "Where will you start?",
      finishLabel: isAdjustingCompletedDay ? "Done" : "Confirm day",
      canFinish: () => Boolean((ritualDraft.commitments || []).length) && ritualAllocatedPoints() <= planningCapacityCeiling(),
      body: () => renderDayConfirmation(),
    },
  ];
}

function rolloverReviewComplete() {
  const items = ritualDraft.rollover_moves || [];
  const decisions = ritualDraft.rollover_decisions || {};
  return items.every((item) => Boolean(decisions[item.key]));
}

function renderUnfinishedMoveReview() {
  const items = ritualDraft.rollover_moves || [];
  if (!items.length) return "";
  const decisions = ritualDraft.rollover_decisions || {};
  return `
    <section class="unfinished-move-review" aria-labelledby="unfinished-moves-title">
      <div class="unfinished-move-review-heading">
        <span class="section-kicker">Before today</span>
        <h3 id="unfinished-moves-title">Unfinished Moves</h3>
        <p>Choose what happens to each one before you plan today.</p>
      </div>
      <div class="unfinished-move-list">
        ${items.map((item) => renderUnfinishedMoveRow(item, decisions[item.key] || "")).join("")}
      </div>
    </section>
  `;
}

function renderUnfinishedMoveRow(item, decision = "") {
  const move = item.move;
  const project = state.projects.find((candidate) => candidate.id === move.project_id);
  const persona = getPersona(move.persona_id || project?.persona_id);
  const canAddToday = project?.status === "active";
  const context = [formatProjectDate(item.source_date), persona?.name, project?.title].filter(Boolean).join(" · ");
  const actions = [
    ["complete", "Complete", false],
    ["today", "Today", !canAddToday],
    ["stash", "Stash", false],
    ["delete", "Delete", false],
  ];
  return `
    <article class="unfinished-move-row ${persona ? colorClass(persona.color) : "project-neutral"}" data-rollover-move-key="${escapeAttr(item.key)}">
      ${renderMoveGlyph(move, project, { className: "unfinished-move-glyph", quiet: !persona, symbolCue: "crest" })}
      <div class="unfinished-move-copy">
        <strong data-user-copy>${escapeHtml(move.description)}</strong>
        <span data-user-copy>${escapeHtml(context)}</span>
        ${canAddToday ? "" : `<span>Project unavailable</span>`}
      </div>
      <div class="unfinished-move-decisions" role="group" aria-label="Choose what happens to this unfinished Move">
        ${actions.map(([value, label, disabled]) => `
          <button class="unfinished-move-decision ${value} ${decision === value ? "selected" : ""}" type="button" data-rollover-decision="${value}" aria-pressed="${decision === value}" ${disabled ? "disabled" : ""}>${label}</button>
        `).join("")}
      </div>
    </article>
  `;
}

function renderCommitmentReviewTabIcon(kind) {
  if (kind === "meetings") {
    return `
      <svg class="commitment-review-tab-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="4.5" y="7.5" width="23" height="20" rx="3.5"></rect>
        <path d="M10 4.5v6M22 4.5v6M4.5 13h23"></path>
        <path class="commitment-review-tab-icon-detail" d="M9.5 18h3M15 18h3M20.5 18h2M9.5 22.5h3M15 22.5h3"></path>
      </svg>
    `;
  }
  if (kind === "routines") {
    return `
      <svg class="commitment-review-tab-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M25 18.7A10.5 10.5 0 1 1 21.4 7.8"></path>
        <path d="M25 5.5v6h-6"></path>
      </svg>
    `;
  }
  return `
    <svg class="commitment-review-tab-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="10.5"></circle>
      <path class="commitment-review-tab-icon-detail" d="m11.5 16 3 3 6-6"></path>
    </svg>
  `;
}

function renderCommitmentReviewTab(kind, label, count) {
  const selected = ritualCommitmentView === kind;
  return `
    <button class="project-lifecycle-tab commitment-review-tab" id="commitment-review-tab-${kind}" type="button" role="tab" aria-label="${escapeAttr(`${label}, ${count}`)}" aria-selected="${selected}" aria-controls="commitment-review-panel-${kind}" tabindex="${selected ? "0" : "-1"}" data-commitment-review-tab="${kind}">
      <span class="commitment-review-tab-count" aria-hidden="true">${count}</span>
      <span class="commitment-review-tab-label" aria-hidden="true">${label}</span>
      ${renderCommitmentReviewTabIcon(kind)}
    </button>
  `;
}

function renderCommitmentReviewPanel(kind, body) {
  return `
    <section class="commitment-review-panel" id="commitment-review-panel-${kind}" role="tabpanel" aria-labelledby="commitment-review-tab-${kind}" data-commitment-review-panel="${kind}" ${ritualCommitmentView === kind ? "" : "hidden"}>
      ${body}
    </section>
  `;
}

function renderCommitmentReview(isFirstPlan = false) {
  const meetings = ritualDraft.calendar_commitments || [];
  const routines = (state.moveStash || [])
    .filter((entry) => moveStashEntryKind(entry) === "routine")
    .sort((a, b) => moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a)));
  const scheduledRoutineCount = (ritualDraft.scheduled_routine_ids || []).length;
  const toDos = (state.moveStash || [])
    .filter((entry) => moveStashEntryKind(entry) === "todo")
    .sort((a, b) => moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a)));
  const usedOriginIds = new Set((ritualDraft.commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  return `
    <section class="commitment-review" aria-label="Commitment sources">
      <div class="project-lifecycle-tabs commitment-review-tabs" role="tablist" aria-label="Commitment sources">
        ${renderCommitmentReviewTab("meetings", "Meetings", meetings.length)}
        ${renderCommitmentReviewTab("routines", "Routines", scheduledRoutineCount)}
        ${renderCommitmentReviewTab("todos", "Todos", toDos.length)}
      </div>
      ${renderCommitmentReviewPanel("meetings", renderCalendarCommitmentStage(isFirstPlan))}
      ${renderCommitmentReviewPanel("routines", routines.length
        ? `<div class="routine-card-grid commitment-routine-grid">${routines.map((routine) => {
          const routineCommitments = (ritualDraft.commitments || []).filter((move) => move.origin_stash_id === routine.id);
          const skippedToday = (ritualDraft.skipped_routine_ids || []).includes(routine.id);
          return renderRoutineCard(routine, {
            planning: true,
            toggleToday: true,
            todaySelected: routineCommitments.some((move) => !move.completed),
            todayCompleted: routineCommitments.some((move) => move.completed),
            usedToday: !skippedToday && moveStashEntryUsedToday(routine, usedOriginIds),
          });
        }).join("")}</div>`
        : `<div class="empty subtle-empty"><strong>No routines yet.</strong><span>Build routines in the Move stash, then review them here before adding new Moves.</span></div>`)}
      ${renderCommitmentReviewPanel("todos", toDos.length
        ? `<div class="move-stash-list commitment-todo-list">${toDos.map((entry) => renderRitualMoveStashRow(entry, usedOriginIds, { commitmentReview: true })).join("")}</div>`
        : `<div class="empty subtle-empty"><strong>No todo Moves waiting.</strong><span>You can add a new Move in the next step.</span></div>`)}
    </section>
  `;
}

function calendarMoveDraft(commitment) {
  const stored = ritualDraft.calendar_move_drafts?.[String(commitment.event_id)];
  return stored || {
    project_id: String(commitment.project_id || ""),
    persona_id: String(commitment.persona_id || ""),
    points: Number(commitment.points || 0),
  };
}

function resetCalendarMoveDraft(commitment) {
  const eventId = String(commitment.event_id);
  ritualDraft.calendar_move_drafts ||= {};
  ritualDraft.calendar_move_drafts[eventId] = {
    project_id: String(commitment.project_id || ""),
    persona_id: String(commitment.persona_id || ""),
    points: Number(commitment.points || 0),
  };
}

function calendarMoveIsEditing(commitment) {
  const eventId = String(commitment.event_id);
  return (ritualDraft.calendar_move_editing_ids || []).some((candidateId) => String(candidateId) === eventId);
}

function setCalendarMoveEditing(eventId, editing) {
  const normalizedEventId = String(eventId);
  const editingIds = new Set((ritualDraft.calendar_move_editing_ids || []).map(String));
  if (editing) editingIds.add(normalizedEventId);
  else editingIds.delete(normalizedEventId);
  ritualDraft.calendar_move_editing_ids = [...editingIds];
}

function animateCalendarMoveCue(eventId, sourceRect) {
  if (!sourceRect || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
  const moveSwitch = document.querySelector(`[data-calendar-move-switch="${cssEscape(eventId)}"]`);
  const summary = moveSwitch?.closest(".calendar-commitment-summary-action")?.querySelector(".calendar-move-summary");
  if (!summary) return;
  const targetRect = summary.getBoundingClientRect();
  const sourceX = sourceRect.left + sourceRect.width / 2;
  const sourceY = sourceRect.top + sourceRect.height / 2;
  const targetX = targetRect.left + targetRect.width / 2;
  const targetY = targetRect.top + targetRect.height / 2;
  summary.animate([
    {
      opacity: 0.18,
      transform: `translate(${sourceX - targetX}px, ${sourceY - targetY}px) scale(0.64)`,
    },
    {
      offset: 0.72,
      opacity: 1,
      transform: "translate(0, -2px) scale(1.08)",
    },
    {
      opacity: 1,
      transform: "translate(0, 0) scale(1)",
    },
  ], {
    duration: 380,
    easing: "cubic-bezier(0.2, 0.82, 0.24, 1)",
  });
}

function renderCalendarProjectPicker(commitment, draft, menuId) {
  const projects = activeProjects();
  const selectedProject = projects.find((project) => project.id === draft.project_id);
  const selectedPersona = getPersona(selectedProject?.persona_id);
  const projectsByPersona = projects.reduce((groups, project) => {
    const groupId = project.persona_id || "unassigned";
    if (!groups.has(groupId)) groups.set(groupId, []);
    groups.get(groupId).push(project);
    return groups;
  }, new Map());
  const personaOrder = [
    ...state.personas.map((persona) => persona.id),
    ...projects.map((project) => project.persona_id || "unassigned"),
  ].filter((groupId, index, groupIds) => groupIds.indexOf(groupId) === index && projectsByPersona.has(groupId));
  const selectedCue = selectedProject
    ? renderPersonaIdentityCue(personaColor(selectedProject.persona_id), "chooser")
    : `<span class="calendar-project-empty-cue" aria-hidden="true">${railIcon("projects")}</span>`;
  return `
    <div class="calendar-custom-select calendar-project-picker" data-calendar-project-picker>
      <button class="calendar-custom-select-trigger calendar-compact-project-trigger ${selectedPersona ? colorClass(selectedPersona.color) : "project-neutral"}" type="button" data-calendar-project-trigger="${escapeAttr(commitment.event_id)}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${menuId}" aria-label="Project for ${escapeAttr(commitment.title)}: ${escapeAttr(selectedProject?.title || "None")}" data-tooltip="${escapeAttr(selectedProject?.title || "Choose Project")}">
        ${selectedCue}
      </button>
      <div class="calendar-custom-select-menu calendar-project-menu" id="${menuId}" data-calendar-project-menu role="listbox" aria-label="Project for ${escapeAttr(commitment.title)}" hidden>
        <button type="button" role="option" aria-selected="${!selectedProject}" data-calendar-event="${escapeAttr(commitment.event_id)}" data-calendar-project-option="" data-calendar-persona-option="">
          <span class="calendar-select-neutral-cue" aria-hidden="true"></span>
          <strong>None</strong>
        </button>
        ${personaOrder.map((groupId) => {
          const groupName = personaName(groupId);
          const groupColor = personaColor(groupId);
          return `
            <div class="project-select-group ${colorClass(groupColor)}" role="group" aria-label="${escapeAttr(groupName)}" ${getPersona(groupId) ? "data-user-copy" : ""}>
              <div class="project-select-group-heading" aria-hidden="true">
                ${renderPersonaIdentityCue(groupColor, "dot")}
                <strong ${getPersona(groupId) ? "data-user-copy" : ""}>${escapeHtml(groupName)}</strong>
              </div>
              ${projectsByPersona.get(groupId).map((project) => `
                <button class="calendar-project-option" type="button" role="option" aria-selected="${project.id === selectedProject?.id}" data-calendar-event="${escapeAttr(commitment.event_id)}" data-calendar-project-option="${escapeAttr(project.id)}" data-calendar-persona-option="${escapeAttr(project.persona_id || "")}">
                  <strong data-user-copy>${escapeHtml(project.title)}</strong>
                </button>
              `).join("")}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderCalendarPointsPicker(commitment, draft, menuId) {
  const selectedPoints = Number(draft.points || 0);
  return `
    <div class="calendar-custom-select calendar-points-picker" data-calendar-points-picker>
      <button class="calendar-custom-select-trigger calendar-compact-points-trigger ${selectedPoints ? "has-value" : "is-empty"}" type="button" data-calendar-points-trigger="${escapeAttr(commitment.event_id)}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${menuId}" aria-label="Move Points for ${escapeAttr(commitment.title)}: ${selectedPoints}" data-tooltip="${selectedPoints === 1 ? "1 point" : `${selectedPoints} points`}">
        <span aria-hidden="true">${selectedPoints}</span>
      </button>
      <div class="calendar-custom-select-menu calendar-points-menu" id="${menuId}" data-calendar-points-menu role="listbox" aria-label="Move Points for ${escapeAttr(commitment.title)}" hidden>
        ${[0, 1, 2, 3, 5].map((point) => `
          <button type="button" role="option" aria-selected="${selectedPoints === point}" data-calendar-event="${escapeAttr(commitment.event_id)}" data-calendar-points-option="${point}">
            <span class="calendar-point-cue" aria-hidden="true">${point}</span>
            <strong>${point === 1 ? "1 point" : `${point} points`}</strong>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function renderCalendarMoveSummary(commitment) {
  const points = Number(commitment.points || 0);
  if (!points) return "";
  const project = activeProjects().find((item) => item.id === commitment.project_id)
    || state.projects.find((item) => item.id === commitment.project_id);
  const persona = getPersona(project?.persona_id || commitment.persona_id);
  return `
    <span class="calendar-move-summary">
      ${renderMoveGlyph(commitment, project, { className: "calendar-move-glyph", quiet: !persona, symbolCue: "crest" })}
    </span>
  `;
}

function renderCalendarMoveSwitch(commitment, hasMove, draftReady, titleId) {
  return `
    <button class="calendar-move-switch" type="button" data-calendar-move-switch="${escapeAttr(commitment.event_id)}" role="switch" aria-checked="${hasMove}" aria-label="${hasMove ? "Remove Move" : "Make Move"}" aria-describedby="${escapeAttr(titleId)}" ${!hasMove && !draftReady ? `aria-disabled="true" data-tooltip="Choose points first"` : ""}>
      <span class="switch-control ${hasMove ? "selected" : ""}" aria-hidden="true"><span></span></span>
    </button>
  `;
}

function renderCalendarMoveEditor(commitment, moveDraft, projectMenuId, pointsMenuId, draftReady, titleId) {
  return `
    <div class="calendar-move-editor" data-calendar-move-editor>
      <button class="calendar-move-cancel" type="button" data-calendar-move-cancel="${escapeAttr(commitment.event_id)}" aria-label="Cancel" aria-describedby="${escapeAttr(titleId)}" data-tooltip="Cancel">&times;</button>
      <div class="calendar-move-picker-pill" data-calendar-move-picker-pill role="group" aria-label="Move" aria-describedby="${escapeAttr(titleId)}">
        ${renderCalendarPointsPicker(commitment, moveDraft, pointsMenuId)}
        ${renderCalendarProjectPicker(commitment, moveDraft, projectMenuId)}
      </div>
      ${renderCalendarMoveSwitch(commitment, false, draftReady, titleId)}
    </div>
  `;
}

function renderCalendarCommitmentStage(isFirstPlan = false) {
  const commitments = ritualDraft.calendar_commitments || [];
  const emptyState = calendarState.status === "loading" || calendarState.status === "idle"
    ? "Loading today’s meetings…"
    : calendarState.status === "error"
      ? "Meetings are unavailable right now."
      : "No meetings today.";
  const emptySchedule = calendarState.status === "loading" || calendarState.status === "idle" || calendarState.status === "error"
    ? `<div class="calendar-commitment-state" role="status">${escapeHtml(emptyState)}</div>`
    : `<div class="calendar-commitment-state calendar-commitment-empty" role="status">
        <strong>No meetings today</strong>
        <span>${isFirstPlan ? "You can connect a calendar later in Settings." : "Connect a calendar in Settings to see meetings here."}</span>
        ${isFirstPlan ? "" : `<button class="small-button" type="button" data-action="open-calendar-settings">Open calendar settings</button>`}
      </div>`;
  return `
    <section class="calendar-commitment-stage">
      <div class="calendar-commitment-list">
        ${commitments.length ? commitments.map((commitment, commitmentIndex) => {
          const moveDraft = calendarMoveDraft(commitment);
          const hasMove = Number(commitment.points || 0) > 0;
          const isEditingMove = !hasMove && calendarMoveIsEditing(commitment);
          const committedProject = state.projects.find((item) => item.id === commitment.project_id);
          const committedPersona = getPersona(committedProject?.persona_id || commitment.persona_id);
          const selectionColorClass = hasMove
            ? committedPersona ? colorClass(committedPersona.color) : "project-neutral"
            : "";
          const projectMenuId = `calendar-project-menu-${commitmentIndex}`;
          const pointsMenuId = `calendar-points-menu-${commitmentIndex}`;
          const titleId = `calendar-commitment-title-${commitmentIndex}`;
          const draftReady = Number(moveDraft.points || 0) > 0;
          return `
            <article class="calendar-commitment-item ${hasMove ? "has-move is-today-selected" : ""} ${isEditingMove ? "is-move-editing" : ""} ${selectionColorClass}" ${hasMove || isEditingMove ? `data-calendar-move-toggle-row="${escapeAttr(commitment.event_id)}"` : ""}>
              <div class="calendar-commitment-summary">
                <span class="calendar-commitment-time">${escapeHtml(formatCalendarTime(commitment.start))}</span>
                <strong id="${titleId}" data-user-copy>${escapeHtml(commitment.title)}</strong>
                <div class="calendar-commitment-summary-action">
                  ${hasMove
                    ? `${renderCalendarMoveSummary(commitment)}${renderCalendarMoveSwitch(commitment, true, true, titleId)}`
                    : isEditingMove
                      ? renderCalendarMoveEditor(commitment, moveDraft, projectMenuId, pointsMenuId, draftReady, titleId)
                      : `<button class="small-button calendar-move-start" type="button" data-calendar-move-start="${escapeAttr(commitment.event_id)}">Make Move</button>`}
                </div>
              </div>
            </article>
          `;
        }).join("") : emptySchedule}
      </div>
    </section>
  `;
}

function scheduledCapacityPoints() {
  return (ritualDraft.calendar_commitments || []).reduce((sum, commitment) => sum + Number(commitment.points || 0), 0);
}

function scheduledCapacityCopy() {
  const points = scheduledCapacityPoints();
  return points
    ? `${points} scheduled ${points === 1 ? "point is" : "points are"} already accounted for.`
    : "Meetings are not counted unless you assign points above.";
}

function renderScheduledLoadSummary() {
  const commitments = ritualDraft.calendar_commitments || [];
  const points = scheduledCapacityPoints();
  if (!commitments.length || !points) return "";
  return `
    <div class="scheduled-load-summary">
      <span>Scheduled load</span>
      <strong>${points} ${points === 1 ? "point" : "points"} across ${commitments.length} fixed ${commitments.length === 1 ? "Meeting" : "Meetings"}</strong>
    </div>
  `;
}

function calendarCapacityCommitments() {
  return (ritualDraft.calendar_commitments || []).filter((commitment) => Number(commitment.points) > 0).map((commitment) => ({
    id: `calendar-${commitment.event_id}`,
    event_id: commitment.event_id,
    project_id: commitment.project_id,
    persona_id: commitment.persona_id,
    description: commitment.title,
    points: Number(commitment.points),
    completed: false,
    scheduled: true,
    start: commitment.start,
    end: commitment.end,
  }));
}

function eveningSteps() {
  const log = getDailyLog();
  return [
    {
      title: "Completed Moves",
      prompt: "What did you get done today?",
      body: () => `<div class="move-list">${log.commitments.length ? log.commitments.map((commitment) => renderCommitment(commitment)).join("") : `<div class="empty">No moves were planned today.</div>`}</div>`,
    },
    {
      title: "Maintenance Review",
      prompt: "How did the basics go today?",
      body: () => `
        ${maintenancePicker("Body", "maintenance_body_color", log.maintenance_body_color)}
        ${maintenancePicker("Obligations", "maintenance_obligations_color", log.maintenance_obligations_color)}
        ${maintenancePicker("Relationships", "maintenance_relationships_color", log.maintenance_relationships_color)}
      `,
    },
    {
      title: "Reflection",
      prompt: "Before you finish, take a minute to reflect.",
      body: () => `
        ${textarea("ritual:reflection_what_moved", "What mattered most today?", ritualDraft.reflection_what_moved || log.reflection_what_moved)}
        ${textarea("ritual:reflection_most_value", "What made today feel worthwhile?", ritualDraft.reflection_most_value || log.reflection_most_value)}
        ${textarea("ritual:reflection_first_tomorrow", "What should you do first tomorrow?", ritualDraft.reflection_first_tomorrow || log.reflection_first_tomorrow)}
      `,
    },
    {
      title: "Close Day",
      prompt: "Your notes will be waiting in Reflection.",
      body: () => {
        const summary = dailySummary({ ...log, ...ritualDraft });
        ritualDraft.daily_summary = summary;
        return `<div class="summary-box">${escapeHtml(summary)}</div>`;
      },
    },
  ];
}

function weeklySteps() {
  const range = weekRange();
  const summary = weeklySummary(range[0], range[1]);
  return [
    {
      title: "Week in Review",
      prompt: "Here’s what happened this week.",
      body: () => renderGeneratedSummary(summary),
    },
    {
      title: "What Stood Out",
      prompt: "What stood out this week?",
      body: () => textarea("ritual:pattern", "Notes", ritualDraft.pattern || ""),
    },
    {
      title: "What Worked",
      prompt: "What worked well?",
      body: () => textarea("ritual:value", "What worked", ritualDraft.value || ""),
    },
    {
      title: "Needs Attention",
      prompt: "What needs more attention?",
      body: () => textarea("ritual:attention", "What needs attention", ritualDraft.attention || ""),
    },
    {
      title: "Make Next Week Easier",
      prompt: "What would make next week easier?",
      body: () => textarea("ritual:simplify", "What should change", ritualDraft.simplify || ""),
    },
  ];
}

function monthlySteps() {
  const key = previousMonthKey();
  const summary = monthlySummary(key);
  return [
    {
      title: "Month in Review",
      prompt: "Here’s what happened this month.",
      body: () => renderGeneratedSummary(summary),
    },
    {
      title: "Looking Ahead",
      prompt: "Does your current work still match what matters?",
      body: () => textarea("ritual:alignment", "What feels right or off?", ritualDraft.alignment || ""),
    },
    {
      title: "Try Next",
      prompt: "What would you like to start?",
      body: () => textarea("ritual:start", "Start", ritualDraft.start || ""),
    },
    {
      title: "Let Go",
      prompt: "What can you stop doing?",
      body: () => textarea("ritual:stop", "Stop", ritualDraft.stop || ""),
    },
    {
      title: "Finish",
      prompt: "What would feel good to finish?",
      body: () => textarea("ritual:finish", "Finish", ritualDraft.finish || ""),
    },
    {
      title: "Make Space",
      prompt: "What could be simpler next month?",
      body: () => textarea("ritual:simplify", "Simplify", ritualDraft.simplify || ""),
    },
  ];
}

function renderCommitmentProjectStage() {
  const sourceView = ritualMoveSourceView === "stash" ? "stash" : "projects";
  const status = planningCapacityStatus();
  return `
    ${renderPlanningCapacity(status)}
    <div class="planning-move-workbench planning-capacity-${status.tier.tone} ${status.over ? "is-over" : ""} ${sourceView === "stash" ? "is-stash" : ""}">
      <div class="planning-move-workbench-source">
        ${sourceView === "stash" ? renderRitualMoveStash() : renderRitualProjectChooser()}
      </div>
      ${renderPlanningMoveBudget(status)}
    </div>
  `;
}

function renderRitualProjectChooser() {
  const selectedProject = activeProjects().find((project) => project.id === ritualDraft.selected_project_id)
    || activeProjects()[0];
  if (selectedProject && ritualDraft.selected_project_id !== selectedProject.id) {
    ritualDraft.selected_project_id = selectedProject.id;
  }
  return `
    <section class="planning-move-source" aria-labelledby="planning-move-source-title">
      <div class="ritual-project-heading">
        <div>
          <h3 id="planning-move-source-title">Add a new Move</h3>
        </div>
      </div>
      ${ritualDraft.creating_project ? renderInlineProjectForm() : selectedProject ? `
        <div class="planning-move-composer" data-planning-move-composer data-validation-root data-validation-type="ritual-move">
          <div class="planning-move-composer-fields">
            ${projectSelect("ritual:selected_project_id", "Project", selectedProject.id, "", { newProjectAction: true, hideChevron: true })}
            ${input("ritual:new_commitment_description", "Move name", ritualDraft.new_commitment_description || "")}
          </div>
          <div class="planning-move-composer-points">
            <span class="section-kicker">Move Points</span>
            ${pointSegment("ritual:new_commitment_points", Number(ritualDraft.new_commitment_points || 1))}
          </div>
          <button class="primary-button add-move-button" type="button" data-action="ritual-add-commitment">Add Move</button>
        </div>
      ` : `<div class="empty subtle-empty"><strong>No active Projects</strong><span>Create a Project here before adding today’s first Move.</span><button class="ghost-button compact-button" type="button" data-action="ritual-new-project">+ New Project</button></div>`}
    </section>
  `;
}

function renderRitualMoveStashTab(kind, label, count) {
  const selected = ritualStashView === kind;
  return `
    <button
      class="project-lifecycle-tab move-stash-tab"
      id="ritual-move-stash-tab-${kind}"
      type="button"
      role="tab"
      aria-selected="${selected}"
      aria-controls="ritual-move-stash-panel-${kind}"
      tabindex="${selected ? "0" : "-1"}"
      data-ritual-stash-tab="${kind}"
    >
      <span>${label}</span>
      <span class="project-lifecycle-count">${count}</span>
    </button>
  `;
}

function renderRitualMoveStashRow(entry, usedOriginIds, options = {}) {
  const project = state.projects.find((item) => item.id === entry.project_id);
  const activeProject = activeProjectForMoveStash(entry);
  const persona = getPersona(activeProject?.persona_id || project?.persona_id || entry.persona_id);
  const addedToday = moveStashEntryUsedToday(entry, usedOriginIds);
  const recentlyAdded = ritualDraft.recent_stash_id === entry.id;
  const context = [persona?.name, project?.title].filter(Boolean).join(" · ");
  const searchText = [entry.description, persona?.name, project?.title]
    .filter(Boolean)
    .map(demoDisplayCopy)
    .join(" ")
    .toLocaleLowerCase(currentLocale());
  const todayToggleDisabled = !activeProject;
  return `
    <article class="move-stash-row ritual-move-stash-row commitment-todo-row ${recentlyAdded ? "move-added" : ""} ${addedToday ? "is-today-selected" : ""} ${todayToggleDisabled ? "is-toggle-disabled" : ""} ${persona ? colorClass(persona.color) : "project-neutral"}" data-ritual-stash-result data-ritual-stash-entry="${escapeAttr(entry.id)}" data-ritual-stash-search-text="${escapeAttr(searchText)}" data-toggle-unfinished-for-today="${escapeAttr(entry.id)}" tabindex="${todayToggleDisabled ? "-1" : "0"}" role="switch" aria-checked="${addedToday}" aria-disabled="${todayToggleDisabled}" aria-label="${escapeAttr(`${entry.description}: Do today`)}">
      ${renderMoveStashGlyph(entry, project)}
      <div class="move-stash-row-copy">
        <strong data-user-copy>${escapeHtml(entry.description)}</strong>
        ${context ? `<span data-user-copy>${escapeHtml(context)}</span>` : ""}
        ${activeProject ? "" : `<span>Project unavailable</span>`}
      </div>
      <span class="switch-control unfinished-today-switch ${addedToday ? "selected" : ""}" aria-hidden="true"><span></span></span>
    </article>
  `;
}

function renderRitualMoveStashPanel(kind, entries, usedOriginIds) {
  const routine = kind === "routine";
  return `
    <section
      class="move-stash-panel ritual-move-stash-panel"
      id="ritual-move-stash-panel-${kind}"
      role="tabpanel"
      aria-labelledby="ritual-move-stash-tab-${kind}"
      data-ritual-stash-panel="${kind}"
      ${ritualStashView === kind ? "" : "hidden"}
    >
      ${entries.length ? `
        <div class="${routine ? "routine-card-grid" : "move-stash-list ritual-move-stash-list"}">
          ${entries.map((entry) => routine
            ? renderRoutineCard(entry, { planning: true, usedToday: moveStashEntryUsedToday(entry, usedOriginIds) })
            : renderRitualMoveStashRow(entry, usedOriginIds)).join("")}
        </div>
        <div class="empty subtle-empty move-stash-no-match" data-ritual-stash-no-match role="status" aria-live="polite" hidden>
          <strong>Nothing surfaced.</strong><span>Try another phrase.</span>
        </div>
      ` : `
        <div class="empty subtle-empty move-stash-empty">
          <strong>${routine ? "No routines yet." : "No todo Moves yet."}</strong>
          <span>${routine ? "Build an ordered set of Moves you expect to do again." : "Stash a Move or make one here for later."}</span>
        </div>
      `}
    </section>
  `;
}

function renderRitualMoveStash() {
  const entries = [...(state.moveStash || [])].sort((a, b) => (
    moveStashEntryTimestamp(b).localeCompare(moveStashEntryTimestamp(a))
  ));
  const toDos = entries.filter((entry) => moveStashEntryKind(entry) === "todo");
  const routines = entries.filter((entry) => moveStashEntryKind(entry) === "routine" && entry.active !== false);
  const usedOriginIds = new Set((ritualDraft.commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  return `
    <section class="ritual-move-stash" aria-labelledby="ritual-move-stash-title">
      <div class="ritual-project-heading ritual-move-stash-heading">
        <div>
          <h3 id="ritual-move-stash-title">Move stash</h3>
          <span>Your unfinished Moves end up here. Add new ones to your backlog or build a routine.</span>
        </div>
        <button class="ghost-button compact-button" type="button" data-action="ritual-close-stash">Back to Projects</button>
      </div>
      <div class="move-stash-toolbar ritual-move-stash-toolbar">
        <div class="project-lifecycle-tabs move-stash-tabs" role="tablist" aria-label="Move stash collections">
          ${renderRitualMoveStashTab("todo", "Todos", toDos.length)}
          ${renderRitualMoveStashTab("routine", "Routines", routines.length)}
        </div>
        <label class="move-stash-search">
          <svg class="move-stash-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7"></circle>
            <path d="m15.75 15.75 4.75 4.75"></path>
          </svg>
          <input type="search" value="${escapeAttr(ritualStashQuery)}" data-ritual-stash-search aria-label="${ritualStashView === "routine" ? "Search routines" : "Search todo Moves"}" autocomplete="off" />
        </label>
      </div>
      ${renderRitualMoveStashPanel("todo", toDos, usedOriginIds)}
      ${renderRitualMoveStashPanel("routine", routines, usedOriginIds)}
    </section>
  `;
}

function planningCapacityTiers(typical = state.settings.typical_daily_capacity) {
  const baseline = Math.max(1, Number(typical || DEFAULT_SETTINGS.typical_daily_capacity));
  const sequence = [...FIBONACCI];
  while (sequence[sequence.length - 1] < baseline) {
    sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);
  }
  let baselineIndex = sequence.indexOf(baseline);
  if (baselineIndex < 0) baselineIndex = sequence.findIndex((points) => points > baseline);
  while (sequence.length <= baselineIndex + 2) {
    sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);
  }
  return [
    { level: "steady", tone: "green", points: sequence[baselineIndex], label: "Steady day", scaleLabel: "Usual" },
    { level: "full", tone: "yellow", points: sequence[baselineIndex + 1], label: "Full day", scaleLabel: "Full" },
    { level: "big", tone: "red", points: sequence[baselineIndex + 2], label: "Big day", scaleLabel: "Limit" },
  ];
}

function planningCapacityCeiling(typical = state.settings.typical_daily_capacity) {
  return planningCapacityTiers(typical).at(-1).points;
}

function dailyAllocatedPoints(log) {
  return [...(log?.calendar_commitments || []), ...(log?.commitments || [])]
    .reduce((sum, commitment) => sum + Number(commitment.points || 0), 0);
}

function dailyCapacityAdditionStatus(delta, log = getDailyLog(), typical = state.settings.typical_daily_capacity) {
  const added = Number(delta || 0);
  const current = dailyAllocatedPoints(log);
  const next = current + added;
  const ceiling = planningCapacityCeiling(typical);
  const allowed = added <= 0 || next <= ceiling;
  return {
    added,
    allowed,
    ceiling,
    current,
    next,
    message: allowed
      ? ""
      : `That would put today at ${next} points. Your current limit is ${ceiling}. Remove a Move from today or change Daily capacity in Settings.`,
  };
}

function syncDailyLogCapacity(log, typical = state.settings.typical_daily_capacity) {
  log.planned_capacity_points = planningCapacityStatus(dailyAllocatedPoints(log), typical).capacity;
}

function liveAdjustmentLog() {
  return activeRitual === "morning" && state.dailyLogs[selectedDate]?.morning_completed
    ? state.dailyLogs[selectedDate]
    : null;
}

function persistLiveAdjustmentMoves(moves) {
  const additions = (moves || []).filter((move) => move?.id);
  if (!additions.length) return;
  const log = liveAdjustmentLog();
  if (!log) return;
  const existingIds = new Set(log.commitments.map((move) => move.id));
  const freshMoves = additions.filter((move) => !existingIds.has(move.id));
  if (!freshMoves.length) return;
  log.commitments.push(...structuredClone(freshMoves));
  const usedAt = new Date().toISOString();
  new Set(freshMoves.map((move) => move.origin_stash_id).filter(Boolean)).forEach((stashId) => {
    markMoveStashEntryUsed(state, stashId, usedAt);
  });
  const currentMove = log.commitments.find((item) => item.id === log.first_move_id && !item.completed);
  if (!currentMove) {
    log.first_move_id = freshMoves[0].id;
    log.first_action = freshMoves[0].description || "";
  }
  syncDailyLogCapacity(log);
  saveState();
}

function persistLiveAdjustmentMove(move) {
  persistLiveAdjustmentMoves([move]);
}

function persistLiveAdjustmentSourceRemoval(stashId, removedIds, options = {}) {
  const log = liveAdjustmentLog();
  if (!log || !stashId || !removedIds?.size) return;
  const savedMoves = log.commitments.filter((move) => removedIds.has(move.id));
  if (!savedMoves.length || savedMoves.some((move) => move.completed)) return;
  log.commitments = log.commitments.filter((move) => !removedIds.has(move.id));
  const remainingSourceMoves = log.commitments.filter((move) => move.origin_stash_id === stashId);
  if (options.recordRoutineSkip && !remainingSourceMoves.some((move) => move.completed)) {
    log.skipped_routine_ids ||= [];
    if (!log.skipped_routine_ids.includes(stashId)) log.skipped_routine_ids.push(stashId);
  }
  if (!remainingSourceMoves.length) {
    const source = state.moveStash?.find((entry) => entry.id === stashId);
    if (source && moveStashEntryUsedOnDate(source, selectedDate)) source.last_used_at = "";
  }
  const nextMove = log.commitments.find((move) => !move.completed) || log.commitments[0];
  log.first_move_id = nextMove?.id || "";
  log.first_action = nextMove?.description || "";
  syncDailyLogCapacity(log);
  saveState();
}

function persistLiveAdjustmentCalendarCommitment(eventId) {
  const log = activeRitual === "morning" && state.dailyLogs[selectedDate]?.morning_completed
    ? state.dailyLogs[selectedDate]
    : null;
  if (!log) return;
  const commitment = (ritualDraft.calendar_commitments || [])
    .find((item) => String(item.event_id) === String(eventId));
  if (!commitment) return;
  const index = (log.calendar_commitments || [])
    .findIndex((item) => String(item.event_id) === String(eventId));
  if (index >= 0) log.calendar_commitments[index] = structuredClone(commitment);
  else log.calendar_commitments.push(structuredClone(commitment));
  syncDailyLogCapacity(log);
  saveState();
}

function preflightMoveStashCapacityAddition(delta, focusSelector) {
  const status = dailyCapacityAdditionStatus(delta);
  if (status.allowed) {
    moveStashCapacityMessage = "";
    return true;
  }
  moveStashCapacityMessage = status.message;
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector(focusSelector)?.focus({ preventScroll: true }));
  return false;
}

function planningCapacityStatus(allocated = ritualAllocatedPoints(), typical = state.settings.typical_daily_capacity) {
  const tiers = planningCapacityTiers(typical);
  const ceiling = tiers.at(-1).points;
  const over = Math.max(0, Number(allocated || 0) - ceiling);
  const index = tiers.findIndex((tier) => Number(allocated || 0) <= tier.points);
  const activeIndex = index < 0 ? tiers.length - 1 : index;
  const tier = tiers[activeIndex];
  const baseline = tiers[0].points;
  const summary = over
    ? `${allocated} points is past your ${ceiling}-point limit. Remove or resize a Move to keep planning.`
    : activeIndex === 0
      ? `${allocated} of ${tier.points} points. This fits your usual day.`
      : activeIndex === 1
        ? `${allocated} points. This is fuller than your usual ${baseline}-point day.`
        : `${allocated} points. This is the most Skwim will plan with your current Daily capacity setting.`;
  return {
    allocated: Number(allocated || 0),
    baseline,
    capacity: tier.points,
    ceiling,
    over,
    activeIndex,
    tier,
    tiers,
    summary,
  };
}

function tryApplyPlanningAllocationChange(delta, options = {}) {
  const numericDelta = Number(delta || 0);
  const current = ritualAllocatedPoints();
  const next = current + numericDelta;
  const ceiling = planningCapacityCeiling();
  if (numericDelta > 0 && next > ceiling) {
    ritualDraft.capacity_block_message = `That would put today at ${next} points. Your current limit is ${ceiling}. Remove or resize a Move, or change Daily capacity in Settings after you exit planning.`;
    render({ autoFocus: false, preserveRitualScroll: true });
    if (options.focusSelector) {
      requestAnimationFrame(() => document.querySelector(options.focusSelector)?.focus({ preventScroll: true }));
    }
    return false;
  }
  ritualDraft.capacity_block_message = "";
  options.mutate?.();
  ensureCommitmentCapacitySelectionValid();
  return true;
}

function renderPlanningCapacityScale(status) {
  const fill = Math.min(100, (status.allocated / Math.max(1, status.ceiling)) * 100);
  const baselineStop = (status.tiers[0].points / status.ceiling) * 100;
  const fullStop = (status.tiers[1].points / status.ceiling) * 100;
  const style = `--capacity-fill:${fill.toFixed(2)}%; --capacity-baseline:${baselineStop.toFixed(2)}%; --capacity-full:${fullStop.toFixed(2)}%`;
  return `
    <div class="planning-capacity-scale" style="${style}">
      <div class="planning-budget-track ${status.over ? "is-over" : ""}" role="meter" aria-label="Daily capacity used" aria-valuemin="0" aria-valuemax="${status.ceiling}" aria-valuenow="${Math.min(status.allocated, status.ceiling)}" aria-valuetext="${status.allocated} points planned. ${status.tier.label}. Limit ${status.ceiling} points.">
        <span class="planning-budget-track-fill" aria-hidden="true"></span>
        <span class="planning-budget-track-marker" aria-hidden="true"></span>
      </div>
      <div class="planning-capacity-thresholds" aria-hidden="true">
        <span class="${status.activeIndex === 0 ? "is-current" : ""}"><strong>${status.tiers[0].points}</strong> Usual</span>
        <span class="${status.activeIndex === 1 ? "is-current" : ""}"><strong>${status.tiers[1].points}</strong> Full</span>
        <span class="${status.activeIndex === 2 ? "is-current" : ""}"><strong>${status.tiers[2].points}</strong> Limit</span>
      </div>
    </div>
  `;
}

function renderPlanningFooterCapacity(status, options = {}) {
  const fill = Math.min(100, (status.allocated / Math.max(1, status.ceiling)) * 100);
  const baselineStop = (status.tiers[0].points / status.ceiling) * 100;
  const fullStop = (status.tiers[1].points / status.ceiling) * 100;
  const capacityBlocked = Boolean(options.overflow || ritualDraft.capacity_block_message);
  const blockedMessage = options.overflow
    ? `${options.overflow} ${options.overflow === 1 ? "point" : "points"} over your limit. Remove or resize a Move to continue.`
    : ritualDraft.capacity_block_message || (options.needsFirstMove ? "Pick at least one Move." : "");
  const style = `--capacity-fill:${fill.toFixed(2)}%; --capacity-baseline:${baselineStop.toFixed(2)}%; --capacity-full:${fullStop.toFixed(2)}%`;
  return `
    <div class="ritual-footer-capacity planning-capacity-${status.tier.tone} ${capacityBlocked ? "is-blocked" : ""}" style="${style}">
      <div class="planning-budget-track ${status.over ? "is-over" : ""}" role="meter" aria-label="Daily capacity used" aria-valuemin="0" aria-valuemax="${status.ceiling}" aria-valuenow="${Math.min(status.allocated, status.ceiling)}" aria-valuetext="${status.allocated} points planned. ${status.tier.label}. Limit ${status.ceiling} points.">
        <span class="planning-budget-track-fill" aria-hidden="true"></span>
        <span class="planning-budget-track-marker" aria-hidden="true"></span>
      </div>
      ${blockedMessage ? `<span class="visually-hidden" role="alert">${escapeHtml(blockedMessage)}</span>` : ""}
    </div>
  `;
}

function renderPlanningMoveBudget(status) {
  const remaining = Math.max(0, status.ceiling - status.allocated);
  const headline = status.over
    ? `${status.over} ${status.over === 1 ? "point" : "points"} over`
    : remaining
      ? `${remaining} ${remaining === 1 ? "point" : "points"} left`
      : "At your limit";
  return `
    <aside class="planning-move-budget" aria-labelledby="planning-move-budget-title">
      <div class="planning-move-budget-heading">
        <span class="section-kicker">${status.tier.label}</span>
        <strong id="planning-move-budget-title">${headline}</strong>
      </div>
      ${renderPlanningCapacityScale(status)}
      ${ritualDraft.capacity_block_message ? `<div class="planning-capacity-message" role="alert">${escapeHtml(ritualDraft.capacity_block_message)}</div>` : ""}
      <small>
        <button class="planning-budget-settings-link" type="button" data-action="open-planning-settings">
          Daily capacity · <span>Settings</span>
        </button>
      </small>
    </aside>
  `;
}

function renderPlanningCapacity(status = planningCapacityStatus()) {
  const scheduledCommitments = calendarCapacityCommitments();
  const moveCommitments = ritualDraft.commitments || [];
  const capacityLog = { commitments: [...moveCommitments, ...scheduledCommitments] };
  const centerMarkup = `
    <span class="planning-ring-center" aria-hidden="true">
      <strong>${status.allocated}</strong>
      <span>of ${status.capacity}</span>
    </span>
  `;
  return `
    <section class="planning-capacity planning-capacity-${status.tier.tone} ${status.over ? "is-over" : ""}" aria-labelledby="planning-capacity-title">
      <h3 id="planning-capacity-title" class="visually-hidden">${status.over ? "Day is over the limit" : status.tier.label}</h3>
      <div class="planning-capacity-ring-graphic">
        ${renderCapacityRing(capacityLog, status.capacity, "", {
          showUnallocated: true,
          showStartIndicator: false,
          details: true,
          removableMoves: true,
          centerMarkup,
          sharedPlanningRing: true,
          animatePlanningRingReturn: ritualDraft.ring_return_pending === true,
        })}
      </div>
    </section>
  `;
}

function ritualAllocatedPoints() {
  return [...calendarCapacityCommitments(), ...(ritualDraft.commitments || [])]
    .reduce((sum, move) => sum + Number(move.points || 0), 0);
}

function renderRitualProjectCard(project) {
  const expanded = project.id === ritualDraft.selected_project_id;
  const projectMoves = (ritualDraft.commitments || []).filter((move) => move.project_id === project.id);
  const recentlyAdded = ritualDraft.recent_project_id === project.id;
  const latestProject = ritualDraft.latest_project_id === project.id && projectMoves.length > 0;
  const chosenLabel = `${projectMoves.length} ${projectMoves.length === 1 ? "Move" : "Moves"} chosen`;
  return `
    <article class="commitment-project-card ${expanded ? "expanded selected" : ""} ${recentlyAdded ? "move-added" : ""} ${latestProject ? "latest-move" : ""} ${colorClass(personaColor(project.persona_id))}" data-ritual-project-card="${project.id}">
      <button class="ritual-project-summary" type="button" data-select-project="${project.id}" aria-expanded="${expanded}" aria-label="${escapeAttr(project.title)}, ${chosenLabel}${latestProject ? ", most recently updated" : ""}. ${expanded ? "Collapse" : "Add a Move"}">
        <span class="ritual-project-copy">
          <strong data-user-copy>${escapeHtml(project.title)}</strong>
          ${project.desired_outcome ? `<span data-user-copy>${escapeHtml(project.desired_outcome)}</span>` : ""}
        </span>
        <span class="ritual-project-status ${recentlyAdded ? "move-added" : ""} ${latestProject ? "latest-move" : ""}" ${recentlyAdded ? `role="status" aria-live="polite" aria-label="Move added to ${escapeAttr(project.title)}"` : ""}>${recentlyAdded ? "+1" : projectMoves.length ? projectMoves.length : ""}</span>
      </button>
      ${expanded ? renderExpandedProject(project, projectMoves) : ""}
    </article>
  `;
}

function renderExpandedProject(project, moves) {
  return `
    <div class="expanded-project-body" data-validation-root data-validation-type="ritual-move">
      <div class="commitment-field-group">
        <strong class="inline-move-form-heading">Add a Move</strong>
        ${input("ritual:new_commitment_description", "What will you get done?", ritualDraft.new_commitment_description || "")}
      </div>
      <div class="commitment-size-group">
        <span class="section-kicker">Move Points</span>
        ${pointSegment("ritual:new_commitment_points", Number(ritualDraft.new_commitment_points || 1))}
      </div>
      <button class="primary-button add-move-button" data-action="ritual-add-commitment">Add Move</button>
      <div class="project-move-list">
        <span class="section-kicker">Moves</span>
        ${moves.length ? moves.map((move) => `
          <div class="project-draft-move">
            <span data-user-copy>${escapeHtml(move.description)}</span>
            ${renderMoveGlyph(move, project, { className: "project-draft-move-glyph" })}
            <button class="move-delete icon-delete" type="button" data-delete-draft-move="${move.id}" aria-label="Remove ${escapeAttr(move.description)}">&times;</button>
          </div>
        `).join("") : `<span class="project-move-empty">No moves added yet.</span>`}
      </div>
    </div>
  `;
}

function renderDayConfirmation() {
  const animatePlanningRing = ritualDraft.ring_arrival_pending === true;
  const commitments = ritualDraft.commitments || [];
  if (!commitments.length) {
    return `<div class="empty"><strong>Pick at least one Move.</strong><span>Meetings can shape the day, but your first Move is where intentional progress begins.</span></div>`;
  }
  const queue = ritualQueueCommitments();
  const ringQueue = movesByProgressOrder(queue);
  const firstPendingMove = ringQueue.find((move) => !move.completed) || null;
  const queuedIds = new Set(queue.map((move) => move.id));
  const available = commitments.filter((move) => !queuedIds.has(move.id));
  ritualDraft.first_move_id = firstPendingMove?.id || "";
  ritualDraft.first_action = firstPendingMove?.description || "";
  const scheduledCommitments = calendarCapacityCommitments();
  const confirmationLog = {
    commitments: [...ringQueue, ...scheduledCommitments],
  };
  const capacity = planningCapacityStatus().capacity;
  return `
    <div class="day-commitment">
      <section class="commitment-ring-stage" aria-label="Committed day shape">
        ${renderCapacityRing(confirmationLog, capacity, firstPendingMove?.id || "", {
          showUnallocated: true,
          arrowTracksMove: false,
          interactive: true,
          sharedPlanningRing: true,
          animatePlanningRing,
        })}
      </section>
      <section class="commitment-columns">
        <div class="commitment-column">
          <div class="commitment-column-heading">
            <h3>Available Moves</h3>
            <button class="small-button" type="button" data-action="queue-add-rest" ${available.length ? "" : "disabled"}>Add Rest</button>
          </div>
          ${renderAvailableMoveGroups(available)}
        </div>
        <div class="commitment-column queue-column">
          <div class="commitment-column-heading">
            <h3>Today’s Queue</h3>
            <span class="commitment-heading-count">${queue.length}</span>
          </div>
          ${renderQueueMoves(ringQueue)}
          ${renderScheduledQueueMeetings()}
        </div>
      </section>
    </div>
  `;
}

function renderScheduledQueueMeetings() {
  const commitments = (ritualDraft.calendar_commitments || []).filter((commitment) => Number(commitment.points || 0) > 0);
  if (!commitments.length) return "";
  return `
    <section class="scheduled-queue-group" aria-label="Scheduled meetings with Move Points">
      <span class="scheduled-queue-label">Moves from Meetings</span>
      <div class="queue-move-list">
        ${commitments.map((commitment) => {
          const persona = getPersona(commitment.persona_id);
          return `
          <div class="queue-move scheduled-queue-move ${persona ? colorClass(persona.color) : "project-neutral"}">
            <span class="scheduled-calendar-icon" aria-hidden="true"></span>
            <div>
              <strong data-user-copy>${escapeHtml(commitment.title)}</strong>
              <span>${escapeHtml(formatCalendarTime(commitment.start))}</span>
            </div>
            ${renderMoveGlyph(commitment, null, { className: "queue-move-glyph", quiet: !persona, symbolCue: "crest" })}
            <span aria-hidden="true"></span>
          </div>
        `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderFixedCalendarCommitments() {
  const commitments = ritualDraft.calendar_commitments || [];
  if (!commitments.length) return "";
  return `
    <section class="fixed-calendar-commitments">
      <div>
        <h3>Fixed Schedule</h3>
        <span>Timed commitments stay outside the reorderable queue.</span>
      </div>
      <div class="fixed-calendar-list">
        ${commitments.map((commitment) => `
          <div>
            <time>${escapeHtml(formatCalendarTime(commitment.start))}</time>
            <strong data-user-copy>${escapeHtml(commitment.title)}</strong>
            <b>${commitment.points}</b>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function ritualQueueIds() {
  const moves = ritualDraft.commitments || [];
  const allIds = new Set(moves.map((move) => move.id));
  const completedIds = moves.filter((move) => move.completed).map((move) => move.id);
  const completedIdSet = new Set(completedIds);
  const queuedIds = (ritualDraft.queue_move_ids || []).filter((moveId) => allIds.has(moveId) && !completedIdSet.has(moveId));
  ritualDraft.queue_move_ids = [...completedIds, ...queuedIds];
  return ritualDraft.queue_move_ids;
}

function ritualQueueCommitments() {
  const moves = ritualDraft.commitments || [];
  return ritualQueueIds()
    .map((moveId) => moves.find((move) => move.id === moveId))
    .filter(Boolean);
}

function renderAvailableMoveGroups(moves) {
  if (!moves.length) {
    const hasRemovableQueuedMoves = ritualQueueCommitments().some((move) => !move.completed);
    return hasRemovableQueuedMoves
      ? `<div class="empty subtle-empty"><strong>All moves are queued.</strong><span>Remove one from the queue to make it available again.</span></div>`
      : `<div class="empty subtle-empty"><strong>Completed Moves stay queued.</strong><span>They’re locked in place as part of today.</span></div>`;
  }
  const personaGroups = groupMovesByPersonaAndProject(moves);
  return `
    <div class="available-move-groups">
      ${personaGroups.map((personaGroup) => `
        <section class="available-persona-group ${personaGroup.color ? colorClass(personaGroup.color) : "project-neutral"}">
          <div class="confirmation-persona-header">${personaGroup.color ? renderPersonaIdentityCue(personaGroup.color, "dot") : ""}<strong ${personaGroup.id ? "data-user-copy" : ""}>${escapeHtml(personaGroup.name)}</strong></div>
          ${personaGroup.projects.map((projectGroup) => `
            <div class="available-project-group">
              <span ${projectGroup.project ? "data-user-copy" : ""}>${escapeHtml(projectGroup.title)}</span>
              <div class="available-move-list">
                ${projectGroup.moves.map((move) => `
                  <button type="button" class="available-move" data-queue-add="${move.id}" aria-label="Add ${escapeAttr(move.description)} to today’s queue, ${Number(move.points || 1)} ${Number(move.points || 1) === 1 ? "point" : "points"} for ${escapeAttr(personaGroup.name)}">
                    <strong data-user-copy>${escapeHtml(move.description)}</strong>
                    ${renderMoveGlyph(move, projectGroup.project, { className: "available-move-glyph" })}
                  </button>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </section>
      `).join("")}
    </div>
  `;
}

function renderQueueMoves(moves) {
  if (!moves.length) return `<div class="queue-empty"><strong>Pick where to begin</strong><span>Select a Move from the left. Add more only if ordering them helps.</span></div>`;
  return `
    <div class="queue-move-list" data-flow-queue aria-label="Today’s Queue">
      ${moves.map((move) => {
        const project = state.projects.find((item) => item.id === move.project_id);
        const personaId = move.persona_id || project?.persona_id || "";
        const persona = getPersona(personaId);
        const canReorder = !move.completed;
        return `
          <div class="queue-move ${move.completed ? "completed locked" : "reorderable"} ${persona ? colorClass(persona.color) : "project-neutral"}" data-flow-move="${move.id}" draggable="${canReorder}" ${move.completed ? `aria-label="${escapeAttr(move.description)}, complete. Order locked"` : ""}>
            <span class="queue-handle ${canReorder ? "" : "queue-complete-mark"}" aria-hidden="true">${canReorder ? "⋮⋮" : "✓"}</span>
            <div>
              <strong data-user-copy>${escapeHtml(move.description)}</strong>
              <span ${project?.title ? "data-user-copy" : ""}>${escapeHtml(project?.title || "Unassigned")}</span>
            </div>
            ${renderMoveGlyph(move, project, { className: "queue-move-glyph", symbolCue: "crest" })}
            ${canReorder
              ? `<button type="button" data-queue-remove="${move.id}" aria-label="Remove ${escapeAttr(move.description)} from today’s queue">×</button>`
              : `<span class="queue-remove-slot" aria-hidden="true"></span>`}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function flowOrderedMoves(moves, firstMoveId) {
  const first = moves.find((move) => move.id === firstMoveId);
  if (!first) return [...moves];
  return [first, ...moves.filter((move) => move.id !== firstMoveId)];
}

function groupMovesByPersonaAndProject(moves) {
  const personaMap = new Map();
  moves.forEach((move) => {
    const project = state.projects.find((item) => item.id === move.project_id);
    const personaId = move.persona_id || project?.persona_id || "";
    const persona = getPersona(personaId);
    const groupId = persona?.id || "";
    if (!personaMap.has(groupId)) {
      personaMap.set(groupId, {
        id: groupId,
        name: persona?.name || "Unassigned",
        color: persona?.color || "",
        projects: new Map(),
      });
    }
    const personaGroup = personaMap.get(groupId);
    const projectId = move.project_id || "unassigned";
    if (!personaGroup.projects.has(projectId)) {
      personaGroup.projects.set(projectId, { id: projectId, title: project?.title || "Unassigned", project, moves: [] });
    }
    personaGroup.projects.get(projectId).moves.push(move);
  });
  const byName = (a, b) => a.localeCompare(b, currentLocale(), { sensitivity: "base" });
  const byCreated = (a, b) => {
    const aKey = `${a.created_at || ""}:${a.id || ""}`;
    const bKey = `${b.created_at || ""}:${b.id || ""}`;
    return aKey.localeCompare(bKey);
  };
  return Array.from(personaMap.values())
    .sort((a, b) => byName(a.name, b.name))
    .map((personaGroup) => ({
      ...personaGroup,
      projects: Array.from(personaGroup.projects.values())
        .sort((a, b) => byName(a.title, b.title))
        .map((projectGroup) => ({ ...projectGroup, moves: [...projectGroup.moves].sort(byCreated) })),
    }));
}

function renderInlineProjectForm() {
  const personaId = ritualDraft.new_project_persona_id || activePersonas()[0]?.id || "";
  return `
    <form class="inline-project-form" data-ritual-new-project-form data-validation-type="ritual-project">
      <div class="inline-project-form-heading">
        <strong>New Project</strong>
        <span>A finishable outcome that serves a Persona.</span>
      </div>
      <div class="inline-project-form-fields">
        ${input("ritual:new_project_title", "Project name", ritualDraft.new_project_title || "")}
        ${personaSelect("ritual:new_project_persona_id", "Persona", personaId)}
        <label>${fieldLabel("Outcome", { optional: true })}
          <textarea data-field="ritual:new_project_outcome">${escapeHtml(ritualDraft.new_project_outcome || "")}</textarea>
          <small class="field-help">What will be true when this Project is done?</small>
        </label>
      </div>
      <div class="button-row">
        <button class="primary-button" type="submit">Create Project</button>
        <button class="ghost-button" type="button" data-action="ritual-cancel-new-project">Cancel</button>
      </div>
    </form>
  `;
}

function pointSegment(field, value, options = {}) {
  const describedBy = options.describedBy ? ` aria-describedby="${escapeAttr(options.describedBy)}"` : "";
  return `
    <input type="hidden" value="${escapeAttr(value)}" data-field="${field}" />
    <div class="point-segment" role="radiogroup" aria-label="Move points"${describedBy}>
      ${[1, 2, 3, 5, 8].map((point) => `
        <button class="point-option ${Number(value) === point ? "selected" : ""}" type="button" data-point-field="${field}" data-point-value="${point}" role="radio" aria-label="${point} Move points" aria-checked="${Number(value) === point}">${point}</button>
      `).join("")}
    </div>
  `;
}

function defaultCapacitySegment(value) {
  return `
    <div class="point-segment capacity-default-segment" role="radiogroup" aria-label="Usual daily capacity">
      ${[2, 3, 5, 8, 13].map((point) => `
        <button class="point-option ${Number(value) === point ? "selected" : ""}" type="button" data-default-capacity="${point}" role="radio" aria-checked="${Number(value) === point}">${point}</button>
      `).join("")}
    </div>
  `;
}

function capacityPointSegment(field, value) {
  return `
    <input type="hidden" value="${escapeAttr(value)}" data-field="${field}" />
    <div class="point-segment capacity-point-segment" role="radiogroup" aria-label="Daily capacity points">
      ${FIBONACCI.map((point) => `
        <button class="point-option ${Number(value) === point ? "selected" : ""}" type="button" data-point-field="${field}" data-point-value="${point}" role="radio" aria-checked="${Number(value) === point}">${point}</button>
      `).join("")}
    </div>
  `;
}

function maintenancePicker(label, field, value) {
  return `
    <div class="maintenance-card" tabindex="0" data-maintenance-group="${field}">
      <strong>${label}</strong>
      <div class="button-row">
        ${COLORS.map((color) => `<button class="choice ${color} ${value === color ? "selected" : ""}" data-maintenance="${field}:${color}" type="button"><strong>${color}</strong></button>`).join("")}
      </div>
    </div>
  `;
}

function renderGeneratedSummary(summary) {
  return `
    <div class="generated-summary">
      ${Object.entries(summary).map(([label, value]) => `
        <div>
          <span>${escapeHtml(label.replaceAll("_", " "))}</span>
          <strong>${escapeHtml(Array.isArray(value) ? value.join(", ") : value)}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function initializeProjectSelect(picker) {
  if (!picker || picker.dataset.projectSelectBound === "true") return;
  picker.dataset.projectSelectBound = "true";
  const trigger = picker.querySelector("[data-project-select-trigger]");
  const menu = picker.querySelector("[data-project-select-menu]");
  const options = [...picker.querySelectorAll("[data-project-option]")];
  if (!trigger || !menu) return;
  const close = () => {
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    menu.classList.remove("opens-upward", "is-viewport-positioned");
    menu.style.removeProperty("--project-menu-available-height");
    menu.style.removeProperty("--project-menu-viewport-top");
    menu.style.removeProperty("--project-menu-viewport-left");
  };
  const open = () => {
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    menu.classList.remove("opens-upward", "is-viewport-positioned");
    menu.style.removeProperty("--project-menu-available-height");
    menu.style.removeProperty("--project-menu-viewport-top");
    menu.style.removeProperty("--project-menu-viewport-left");
    const triggerRect = trigger.getBoundingClientRect();
    const viewportInset = 16;
    const menuGap = 6;
    const preferredHeight = 456;
    const spaceBelow = Math.max(0, window.innerHeight - triggerRect.bottom - menuGap - viewportInset);
    const spaceAbove = Math.max(0, triggerRect.top - menuGap - viewportInset);
    const opensUpward = spaceBelow < Math.min(menu.scrollHeight, preferredHeight) && spaceAbove > spaceBelow;
    menu.classList.toggle("opens-upward", opensUpward);
    const availableHeight = Math.max(96, opensUpward ? spaceAbove : spaceBelow);
    menu.style.setProperty("--project-menu-available-height", `${availableHeight}px`);
    const menuRect = menu.getBoundingClientRect();
    const menuWidth = menuRect.width;
    const menuHeight = Math.min(menu.scrollHeight, preferredHeight, availableHeight);
    const menuTop = opensUpward ? triggerRect.top - menuGap - menuHeight : triggerRect.bottom + menuGap;
    const preferredLeft = document.documentElement.dir === "rtl"
      ? triggerRect.right - menuWidth
      : triggerRect.left;
    const menuLeft = Math.min(
      Math.max(viewportInset, preferredLeft),
      window.innerWidth - viewportInset - menuWidth,
    );
    menu.classList.add("is-viewport-positioned");
    menu.style.setProperty("--project-menu-viewport-top", `${menuTop}px`);
    menu.style.setProperty("--project-menu-viewport-left", `${menuLeft}px`);
  };
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    menu.hidden ? open() : close();
  });
  trigger.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    open();
    (options.find((option) => option.getAttribute("aria-selected") === "true") || options[0])?.focus();
  });
  options.forEach((option, index) => {
    option.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const field = picker.querySelector("input[data-field]");
      field.value = option.dataset.projectOption;
      const validationRoot = validationRootFor(field);
      updateField(field.dataset.field, field.value, { root: validationRoot });
      if (field.dataset.field === "ritual:selected_project_id") {
        render({ autoFocus: false, preserveRitualScroll: true });
        requestAnimationFrame(() => {
          document.querySelector('[data-field="ritual:selected_project_id"]')
            ?.closest("[data-project-select]")
            ?.querySelector("[data-project-select-trigger]")
            ?.focus({ preventScroll: true });
        });
        return;
      }
      replacePersonaIdentityCue(trigger.querySelector("[data-persona-marker]"), option.dataset.projectColor);
      trigger.querySelector("strong").textContent = option.dataset.projectName;
      if (picker.dataset.projectSelectLabel) {
        trigger.setAttribute("aria-label", `${localizedCopy(picker.dataset.projectSelectLabel)}: ${option.dataset.projectName}`);
      }
      options.forEach((choice) => choice.setAttribute("aria-selected", String(choice === option)));
      revalidateErroredField(validationRootFor(field), field.dataset.field);
      close();
      trigger.focus();
    });
    option.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        trigger.focus();
        return;
      }
      if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      const offset = event.key === "ArrowDown" ? 1 : -1;
      options[(index + offset + options.length) % options.length]?.focus();
    });
  });
  picker.addEventListener("focusout", () => {
    setTimeout(() => {
      if (!picker.contains(document.activeElement)) close();
    }, 0);
  });
}

function horizontalWheelDelta(event, scrollArea) {
  if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return 0;
  const rawDelta = event.deltaY;
  if (!rawDelta) return 0;
  const deltaModeScale = event.deltaMode === 1
    ? 16
    : event.deltaMode === 2
      ? Math.max(1, scrollArea.clientWidth)
      : 1;
  return rawDelta * deltaModeScale;
}

function horizontalWheelTarget(delta, scrollArea, rtl = false) {
  const maxScrollLeft = Math.max(0, scrollArea.scrollWidth - scrollArea.clientWidth);
  if (!maxScrollLeft) return null;
  const logicalScrollLeft = Math.max(0, Math.min(
    maxScrollLeft,
    rtl ? -scrollArea.scrollLeft : scrollArea.scrollLeft,
  ));
  const nextLogicalScrollLeft = Math.max(0, Math.min(maxScrollLeft, logicalScrollLeft + delta));
  if (Math.abs(nextLogicalScrollLeft - logicalScrollLeft) < 0.5) return null;
  return rtl ? -nextLogicalScrollLeft : nextLogicalScrollLeft;
}

function bindEvents(options = {}) {
  const { autoFocus = true } = options;
  bindCompletionReef();
  requestTodayCalendar();

  document.querySelectorAll("button:not([type])").forEach((button) => {
    button.type = "button";
  });

  document.querySelectorAll("[data-horizontal-wheel-scroll]").forEach((scrollArea) => {
    scrollArea.addEventListener("wheel", (event) => {
      if (event.ctrlKey || scrollArea.scrollWidth <= scrollArea.clientWidth) return;
      const delta = horizontalWheelDelta(event, scrollArea);
      if (!delta) return;
      const rtl = getComputedStyle(scrollArea).direction === "rtl";
      const nextScrollLeft = horizontalWheelTarget(delta, scrollArea, rtl);
      if (nextScrollLeft == null) return;
      event.preventDefault();
      scrollArea.scrollLeft = nextScrollLeft;
    }, { passive: false });
  });

  const manifestoTrigger = document.querySelector("[data-open-onboarding-manifesto]");
  const manifestoDialog = document.querySelector("[data-onboarding-manifesto-dialog]");
  if (manifestoTrigger && manifestoDialog) {
    const manifestoBody = manifestoDialog.querySelector("[data-onboarding-manifesto-body]");
    const manifestoTitle = manifestoDialog.querySelector("#onboarding-manifesto-title");
    manifestoTrigger.addEventListener("click", () => {
      if (manifestoDialog.open) return;
      if (manifestoBody) manifestoBody.scrollTop = 0;
      manifestoDialog.showModal();
      requestAnimationFrame(() => manifestoTitle?.focus({ preventScroll: true }));
    });
    manifestoDialog.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        manifestoDialog.close();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable(manifestoDialog);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!focusable.includes(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (first === last || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault();
        last.focus();
        return;
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    manifestoDialog.addEventListener("click", (event) => {
      if (event.target !== manifestoDialog) return;
      const bounds = manifestoDialog.getBoundingClientRect();
      const clickedBackdrop = event.clientX < bounds.left
        || event.clientX > bounds.right
        || event.clientY < bounds.top
        || event.clientY > bounds.bottom;
      if (clickedBackdrop) manifestoDialog.close();
    });
    manifestoDialog.addEventListener("close", () => {
      manifestoTrigger.focus({ preventScroll: true });
    });
  }

  document.querySelectorAll("select[data-selected]").forEach((selectEl) => {
    selectEl.value = selectEl.dataset.selected;
  });

  document.querySelectorAll("[data-open-today]").forEach((button) => {
    button.addEventListener("click", () => {
      const sectionChanged = state.settings.active_section !== "today";
      selectedDate = today();
      setActiveSection("today", { persist: false });
      if (sectionChanged) saveState();
      render();
    });
  });

  document.querySelectorAll("[data-section]").forEach((button) => {
    button.addEventListener("click", () => {
      const requestedSection = button.dataset.section;
      const nextSection = shouldShowImmersiveOnboarding() && ["direction", "projects"].includes(requestedSection)
        ? "today"
        : requestedSection;
      const wasNewSection = state.settings.new_sections?.includes(nextSection);
      if (wasNewSection) {
        state.settings.new_sections = state.settings.new_sections.filter((section) => section !== nextSection);
      }
      const sectionChanged = state.settings.active_section !== normalizeActiveSection(nextSection);
      setActiveSection(nextSection, { persist: false });
      if (wasNewSection || sectionChanged) saveState();
      render();
    });
  });

  document.querySelectorAll("input[data-field], textarea[data-field]").forEach((field) => {
    field.addEventListener("input", () => {
      updateField(field.dataset.field, field.value);
      revalidateErroredField(validationRootFor(field), field.dataset.field);
    });
  });

  document.querySelectorAll("select[data-field]").forEach((field) => {
    field.addEventListener("change", () => {
      updateField(field.dataset.field, field.value);
      revalidateErroredField(validationRootFor(field), field.dataset.field);
    });
  });

  document.querySelectorAll("[data-persona-select]").forEach((picker) => {
    const trigger = picker.querySelector("[data-persona-select-trigger]");
    const menu = picker.querySelector("[data-persona-select-menu]");
    const options = [...picker.querySelectorAll("[data-persona-option]")];
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    const open = () => {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    };
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      menu.hidden ? open() : close();
    });
    trigger.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      open();
      const selected = options.find((option) => option.getAttribute("aria-selected") === "true");
      (selected || options[0])?.focus();
    });
    options.forEach((option, index) => {
      option.addEventListener("click", (event) => {
        event.preventDefault();
        const field = picker.querySelector("input[data-field]");
        field.value = option.dataset.personaOption;
        const validationRoot = validationRootFor(field);
        updateField(field.dataset.field, field.value, { root: validationRoot });
        replacePersonaIdentityCue(trigger.querySelector("[data-persona-marker]"), option.dataset.personaColor);
        trigger.querySelector("strong").textContent = option.dataset.personaName;
        options.forEach((choice) => choice.setAttribute("aria-selected", String(choice === option)));
        revalidateErroredField(validationRoot, field.dataset.field);
        revalidateErroredField(validationRoot, "modal:project_id");
        close();
        trigger.focus();
      });
      option.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
          trigger.focus();
          return;
        }
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const offset = event.key === "ArrowDown" ? 1 : -1;
        options[(index + offset + options.length) % options.length]?.focus();
      });
    });
    picker.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!picker.contains(document.activeElement)) close();
      }, 0);
    });
  });

  document.querySelectorAll("[data-project-select]").forEach(initializeProjectSelect);
  if (document.querySelector("[data-project-select]")) {
    document.addEventListener("pointerdown", closeProjectSelectMenusOnOutsidePointerDown);
  }

  document.querySelectorAll("[data-color-choice]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const field = button.dataset.colorField;
      const value = button.dataset.colorChoice;
      const inputEl = document.querySelector(`[data-field="${field}"]`);
      if (inputEl) inputEl.value = value;
      updateField(field, value, { preserveFocusElement: button });
      document.querySelectorAll(`[data-color-field="${field}"]`).forEach((choice) => {
        choice.classList.toggle("selected", choice.dataset.colorChoice === value);
        choice.setAttribute("aria-checked", String(choice.dataset.colorChoice === value));
      });
      if (field === "modal:color" && document.querySelector(".onboarding-stage-persona")) {
        previewOnboardingWaveColor(value);
        updateOnboardingPersonaCuePreview(value);
      }
    });
  });

  document.querySelectorAll("[data-point-value]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      setPointValue(button.dataset.pointField, Number(button.dataset.pointValue));
      focusAfterPointSelection(button);
    });
  });

  document.querySelectorAll("[data-shortcut]").forEach((field) => {
    field.addEventListener("keydown", (event) => recordShortcut(event, field.dataset.shortcut));
    field.addEventListener("focus", () => {
      field.value = "Press keys...";
      field.select();
    });
    field.addEventListener("blur", () => {
      field.value = formatShortcut(state.settings.shortcuts[field.dataset.shortcut]);
    });
  });

  document.removeEventListener("pointerdown", closeMoveSizeShortcutMenuOnOutsidePointerDown);
  document.querySelectorAll("[data-move-size-shortcut-picker]").forEach((picker) => {
    const trigger = picker.querySelector("[data-move-size-shortcut-trigger]");
    const menu = picker.querySelector("[data-move-size-shortcut-menu]");
    const options = [...picker.querySelectorAll("[data-move-size-shortcut-option]")];
    const field = picker.closest(".move-size-shortcut-controls")?.querySelector("[data-shortcut]");
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    const focusOption = (index) => {
      options.forEach((option, optionIndex) => option.setAttribute("tabindex", optionIndex === index ? "0" : "-1"));
      options[index]?.focus();
    };
    const open = (focusTarget = "") => {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (!focusTarget) return;
      const selectedIndex = options.findIndex((option) => option.getAttribute("aria-selected") === "true");
      if (focusTarget === "first") focusOption(0);
      else if (focusTarget === "last") focusOption(options.length - 1);
      else focusOption(selectedIndex >= 0 ? selectedIndex : 0);
    };
    const choose = (option) => {
      selectedMoveSizeShortcut = MOVE_SIZE_SHORTCUT_KEYS.includes(option.dataset.moveSizeShortcutOption)
        ? option.dataset.moveSizeShortcutOption
        : MOVE_SIZE_SHORTCUT_KEYS[0];
      const points = selectedMoveSizeShortcut.replace("move_size_", "");
      const label = option.dataset.moveSizeShortcutLabelValue || `${points} points`;
      trigger.querySelector("[data-move-size-shortcut-label]").textContent = label;
      trigger.setAttribute("aria-label", `Move point size for shortcut: ${label}`);
      options.forEach((choice) => {
        const selected = choice === option;
        choice.setAttribute("aria-selected", String(selected));
        choice.setAttribute("tabindex", selected ? "0" : "-1");
      });
      if (field) {
        field.dataset.shortcut = selectedMoveSizeShortcut;
        field.value = formatShortcut(state.settings.shortcuts[selectedMoveSizeShortcut]);
        field.setAttribute("aria-label", `Move size ${points} shortcut`);
      }
      close();
      trigger.focus();
    };
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      menu.hidden ? open() : close();
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        event.preventDefault();
        close();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home") open("first");
      else if (event.key === "End") open("last");
      else open("selected");
    });
    options.forEach((option, index) => {
      option.addEventListener("click", (event) => {
        event.preventDefault();
        choose(option);
      });
      option.addEventListener("keydown", (event) => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          choose(option);
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          close();
          trigger.focus();
          return;
        }
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          focusOption(event.key === "Home" ? 0 : options.length - 1);
          return;
        }
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const offset = event.key === "ArrowDown" ? 1 : -1;
        focusOption((index + offset + options.length) % options.length);
      });
    });
    picker.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!picker.contains(document.activeElement)) close();
      }, 0);
    });
  });
  if (document.querySelector("[data-move-size-shortcut-picker]")) {
    document.addEventListener("pointerdown", closeMoveSizeShortcutMenuOnOutsidePointerDown);
  }

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      handleAction(button.dataset.action);
    });
  });

  const planningStepTabs = [...document.querySelectorAll("[data-ritual-step-tab]")];
  const selectPlanningStep = (tab) => {
    const nextStep = Number(tab.dataset.ritualStepTab);
    if (!Number.isInteger(nextStep) || nextStep === ritualStep) return;
    pendingPlanningStageFocus = `[data-ritual-step-tab="${nextStep}"]`;
    changeRitualStep(() => {
      ritualStep = nextStep;
    });
  };
  planningStepTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectPlanningStep(tab));
    tab.addEventListener("keydown", (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const nextIndex = event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? planningStepTabs.length - 1
          : (() => {
            const rtl = getComputedStyle(tab.closest("[data-planning-stage-nav]") || tab.parentElement).direction === "rtl";
            const movesForward = event.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
            return (index + (movesForward ? 1 : -1) + planningStepTabs.length) % planningStepTabs.length;
          })();
      selectPlanningStep(planningStepTabs[nextIndex]);
    });
  });

  const projectLifecycleTabs = [...document.querySelectorAll("[data-project-lifecycle-tab]")];
  const selectProjectLifecycleTab = (tab, focus = false) => {
    projectLifecycleView = tab.dataset.projectLifecycleTab || "active";
    syncProjectLifecycle();
    if (focus) tab.focus();
  };
  projectLifecycleTabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      selectProjectLifecycleTab(tab);
    });
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = projectLifecycleTabs.length - 1;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + projectLifecycleTabs.length) % projectLifecycleTabs.length;
      else nextIndex = (index + 1) % projectLifecycleTabs.length;
      selectProjectLifecycleTab(projectLifecycleTabs[nextIndex], true);
    });
  });
  syncProjectLifecycle();

  const projectArchiveSearch = document.querySelector("[data-project-archive-search]");
  projectArchiveSearch?.addEventListener("input", () => {
    projectArchiveQuery = projectArchiveSearch.value;
    syncProjectArchive();
  });
  const projectArchivePersonaPicker = document.querySelector("[data-project-archive-persona-picker]");
  document.removeEventListener("pointerdown", closeProjectArchivePersonaMenuOnOutsidePointerDown);
  if (projectArchivePersonaPicker) {
    const trigger = projectArchivePersonaPicker.querySelector("[data-project-archive-persona-trigger]");
    const menu = projectArchivePersonaPicker.querySelector("[data-project-archive-persona-menu]");
    const options = [...projectArchivePersonaPicker.querySelectorAll("[data-project-archive-persona-option]")];
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    const focusOption = (index) => {
      options.forEach((option, optionIndex) => option.setAttribute("tabindex", optionIndex === index ? "0" : "-1"));
      options[index]?.focus();
    };
    const open = (focusTarget = "") => {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (!focusTarget) return;
      const selectedIndex = options.findIndex((option) => option.getAttribute("aria-selected") === "true");
      if (focusTarget === "first") focusOption(0);
      else if (focusTarget === "last") focusOption(options.length - 1);
      else focusOption(selectedIndex >= 0 ? selectedIndex : 0);
    };
    const choose = (option) => {
      projectArchivePersonaId = option.dataset.projectArchivePersonaOption || "all";
      const personaNameLabel = option.dataset.projectArchivePersonaName || "All Personas";
      const personaColorClass = option.dataset.projectArchivePersonaColorClass || "";
      trigger.className = `project-archive-persona-trigger ${personaColorClass}`.trim();
      trigger.setAttribute("aria-label", `Filter Projects by Persona: ${personaNameLabel}`);
      const triggerLabel = trigger.querySelector("[data-project-archive-persona-label]");
      triggerLabel.toggleAttribute("data-user-copy", projectArchivePersonaId !== "all");
      triggerLabel.textContent = personaNameLabel;
      replacePersonaIdentityCue(trigger.querySelector("[data-persona-marker]"), option.dataset.projectArchivePersonaColor || "");
      options.forEach((choice) => {
        const selected = choice === option;
        choice.setAttribute("aria-selected", String(selected));
        choice.setAttribute("tabindex", selected ? "0" : "-1");
      });
      close();
      trigger.focus();
      syncProjectArchive();
    };
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      menu.hidden ? open() : close();
    });
    trigger.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home") open("first");
      else if (event.key === "End") open("last");
      else open("selected");
    });
    options.forEach((option, index) => {
      option.addEventListener("click", (event) => {
        event.preventDefault();
        choose(option);
      });
      option.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close();
          trigger.focus();
          return;
        }
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          focusOption(event.key === "Home" ? 0 : options.length - 1);
          return;
        }
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const offset = event.key === "ArrowDown" ? 1 : -1;
        focusOption((index + offset + options.length) % options.length);
      });
    });
    projectArchivePersonaPicker.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!projectArchivePersonaPicker.contains(document.activeElement)) close();
      }, 0);
    });
    document.addEventListener("pointerdown", closeProjectArchivePersonaMenuOnOutsidePointerDown);
  }
  syncProjectArchive();

  const commitmentReviewTabs = [...document.querySelectorAll("[data-commitment-review-tab]")];
  const selectCommitmentReviewTab = (tab, focus = false) => {
    ritualCommitmentView = tab.dataset.commitmentReviewTab || "meetings";
    syncCommitmentReview();
    if (focus) tab.focus();
  };
  commitmentReviewTabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      selectCommitmentReviewTab(tab);
    });
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = commitmentReviewTabs.length - 1;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + commitmentReviewTabs.length) % commitmentReviewTabs.length;
      else nextIndex = (index + 1) % commitmentReviewTabs.length;
      selectCommitmentReviewTab(commitmentReviewTabs[nextIndex], true);
    });
  });
  syncCommitmentReview();

  const moveStashTabs = [...document.querySelectorAll("[data-move-stash-tab]")];
  const selectMoveStashTab = (tab, focus = false) => {
    moveStashView = tab.dataset.moveStashTab === "routine" ? "routine" : "todo";
    syncMoveStashView();
    if (focus) tab.focus();
  };
  moveStashTabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      selectMoveStashTab(tab);
    });
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = moveStashTabs.length - 1;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + moveStashTabs.length) % moveStashTabs.length;
      else nextIndex = (index + 1) % moveStashTabs.length;
      selectMoveStashTab(moveStashTabs[nextIndex], true);
    });
  });
  syncMoveStashView();

  const moveStashSearch = document.querySelector("[data-move-stash-search]");
  moveStashSearch?.addEventListener("input", () => {
    moveStashQuery = moveStashSearch.value;
    syncMoveStashSearch();
  });
  syncMoveStashSearch();

  const ritualStashTabs = [...document.querySelectorAll("[data-ritual-stash-tab]")];
  const selectRitualStashTab = (tab, focus = false) => {
    ritualStashView = tab.dataset.ritualStashTab === "routine" ? "routine" : "todo";
    syncRitualStashView();
    if (focus) tab.focus();
  };
  ritualStashTabs.forEach((tab, index) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      selectRitualStashTab(tab);
    });
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = ritualStashTabs.length - 1;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + ritualStashTabs.length) % ritualStashTabs.length;
      else nextIndex = (index + 1) % ritualStashTabs.length;
      selectRitualStashTab(ritualStashTabs[nextIndex], true);
    });
  });
  syncRitualStashView();

  const ritualStashSearch = document.querySelector("[data-ritual-stash-search]");
  ritualStashSearch?.addEventListener("input", () => {
    ritualStashQuery = ritualStashSearch.value;
    syncRitualStashSearch();
  });
  syncRitualStashSearch();

  const moveStashSuggestionInput = document.querySelector('.new-move-modal [data-field="modal:description"]');
  const moveStashSuggestions = document.querySelector("[data-move-stash-suggestions]");
  if (moveStashSuggestionInput && moveStashSuggestions) {
    moveStashSuggestionInput.setAttribute("aria-autocomplete", "list");
    moveStashSuggestionInput.setAttribute("aria-controls", moveStashSuggestions.id);
    moveStashSuggestionInput.setAttribute("aria-expanded", "false");
  }
  const syncSuggestions = () => syncMoveStashSuggestions(moveStashSuggestionInput, moveStashSuggestions);
  moveStashSuggestionInput?.addEventListener("input", syncSuggestions);
  moveStashSuggestionInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      moveStashSuggestions?.setAttribute("hidden", "");
      moveStashSuggestionInput?.setAttribute("aria-expanded", "false");
      return;
    }
    if (event.key !== "ArrowDown") return;
    const firstSuggestion = moveStashSuggestions?.querySelector("[data-use-stashed-move]:not([hidden])");
    if (!firstSuggestion) return;
    event.preventDefault();
    firstSuggestion.focus();
  });
  document.querySelector(".move-stash-suggestion-field")?.addEventListener("focusout", (event) => {
    const field = event.currentTarget;
    setTimeout(() => {
      if (field.contains(document.activeElement)) return;
      moveStashSuggestions?.setAttribute("hidden", "");
      moveStashSuggestionInput?.setAttribute("aria-expanded", "false");
    }, 0);
  });
  document.querySelectorAll("[data-use-stashed-move]").forEach((button, index, buttons) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      modal.stashId = button.dataset.useStashedMove;
      render();
      requestAnimationFrame(() => {
        const description = document.querySelector('.new-move-modal [data-field="modal:description"]');
        description?.focus({ preventScroll: true });
        description?.select();
      });
    });
    button.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        moveStashSuggestions?.setAttribute("hidden", "");
        moveStashSuggestionInput?.focus();
        moveStashSuggestionInput?.setAttribute("aria-expanded", "false");
        return;
      }
      if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      const visible = Array.from(buttons).filter((candidate) => !candidate.hidden);
      const visibleIndex = visible.indexOf(button);
      visible[(visibleIndex + (event.key === "ArrowDown" ? 1 : -1) + visible.length) % visible.length]?.focus();
    });
  });

  document.querySelectorAll("[data-toggle-stashed-move]").forEach((row) => {
    const toggleStashedMove = () => {
      if (row.getAttribute("aria-disabled") === "true") return;
      const stashId = row.dataset.toggleStashedMove;
      if (row.getAttribute("aria-checked") === "true") skipStashedMoveForToday(stashId);
      else addStashedMoveToToday(stashId);
    };
    row.addEventListener("click", (event) => {
      if (event.target.closest("[data-delete-stashed-move]")) return;
      event.preventDefault();
      toggleStashedMove();
    });
    row.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== row) return;
      event.preventDefault();
      toggleStashedMove();
    });
  });

  document.querySelectorAll("[data-add-routine-to-today]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      addRoutineToToday(button.dataset.addRoutineToToday);
    });
  });

  document.querySelectorAll("[data-skip-routine-for-today]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      skipRoutineForToday(button.dataset.skipRoutineForToday);
    });
  });

  document.querySelectorAll("[data-toggle-routine-for-today]").forEach((card) => {
    const toggleRoutine = () => {
      if (card.getAttribute("aria-disabled") === "true") return;
      const routineId = card.dataset.toggleRoutineForToday;
      if (card.getAttribute("aria-checked") === "true") skipRoutineForToday(routineId);
      else addRoutineToRitual(routineId);
    };
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details")) return;
      event.preventDefault();
      toggleRoutine();
    });
    card.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== card) return;
      event.preventDefault();
      toggleRoutine();
    });
  });

  document.querySelectorAll("[data-toggle-routine-active]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      toggleRoutineActive(button.dataset.toggleRoutineActive, button);
    });
  });

  document.removeEventListener("pointerdown", closeRoutineScheduleMenusOnOutsidePointerDown);
  document.querySelectorAll("[data-routine-schedule-picker]").forEach((picker) => {
    const trigger = picker.querySelector("[data-routine-schedule-trigger]");
    const menu = picker.querySelector("[data-routine-schedule-menu]");
    const items = [...picker.querySelectorAll("[data-routine-schedule-action]")];
    if (!trigger || !menu || !items.length) return;
    const enabledItems = () => items.filter((item) => !item.disabled);
    const close = (restoreFocus = false) => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (restoreFocus) trigger.focus({ preventScroll: true });
    };
    const open = (focusEdge = "") => {
      closeRoutineScheduleMenus(picker);
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (!focusEdge) return;
      const available = enabledItems();
      (focusEdge === "last" ? available.at(-1) : available[0])?.focus();
    };
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      menu.hidden ? open() : close();
    });
    trigger.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Escape"].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.key === "Escape") close();
      else open(event.key === "ArrowUp" ? "last" : "first");
    });
    items.forEach((item) => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        chooseRoutineScheduleAction(item);
      });
      item.addEventListener("keydown", (event) => {
        const available = enabledItems();
        const currentIndex = available.indexOf(item);
        if (event.key === "Escape") {
          event.preventDefault();
          close(true);
          return;
        }
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const nextIndex = event.key === "Home"
          ? 0
          : event.key === "End"
            ? available.length - 1
            : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + available.length) % available.length;
        available[nextIndex]?.focus();
      });
    });
  });
  document.addEventListener("pointerdown", closeRoutineScheduleMenusOnOutsidePointerDown);

  document.querySelectorAll("[data-edit-routine]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const routine = state.moveStash.find((entry) => entry.id === button.dataset.editRoutine && moveStashEntryKind(entry) === "routine");
      if (!routine) return;
      routineEditorDraft = createRoutineEditorDraft(routine);
      modal.step = "routine-editor";
      modal.id = routine.id;
      render();
    });
  });

  document.querySelectorAll("[data-open-routine]").forEach((card) => {
    const openRoutine = () => {
      const routine = state.moveStash.find((entry) => entry.id === card.dataset.openRoutine && moveStashEntryKind(entry) === "routine");
      if (!routine) return;
      routineEditorDraft = createRoutineEditorDraft(routine);
      modal.step = "routine-editor";
      modal.id = routine.id;
      render();
    };
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details")) return;
      openRoutine();
    });
    card.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== card) return;
      event.preventDefault();
      openRoutine();
    });
  });

  document.querySelectorAll("[data-routine-editor-today-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!routineEditorDraft || button.disabled) return;
      routineEditorDraft.today_action = button.dataset.routineEditorTodayAction;
      document.querySelectorAll("[data-routine-editor-today-action]").forEach((option) => {
        const selected = option.dataset.routineEditorTodayAction === routineEditorDraft.today_action;
        option.classList.toggle("selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
    });
  });

  const routineEditorEveryday = document.querySelector("[data-routine-editor-everyday]");
  routineEditorEveryday?.addEventListener("click", () => {
    if (!routineEditorDraft) return;
    routineEditorDraft.active = routineEditorDraft.active === false;
    routineEditorEveryday.classList.toggle("selected", routineEditorDraft.active);
    routineEditorEveryday.setAttribute("aria-checked", String(routineEditorDraft.active));
  });

  document.querySelectorAll("[data-routine-move-remove]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      removeRoutineEditorMove(button.dataset.routineMoveRemove);
    });
  });

  const routineEditorMoveList = document.querySelector(".routine-editor-move-list");
  const routineEditorMoves = [...document.querySelectorAll("[data-routine-editor-move][draggable='true']")];
  const clearRoutineEditorDropPreview = () => {
    routineEditorMoves.forEach((item) => item.classList.remove("routine-drop-before", "routine-drop-after"));
  };
  const routineEditorInsertionTarget = (pointerX) => {
    const candidates = routineEditorMoves.filter((item) => item.dataset.routineEditorMove !== draggedRoutineMoveId);
    if (!candidates.length) return null;
    const rtl = getComputedStyle(routineEditorMoveList).direction === "rtl";
    const next = candidates.find((item) => {
      const bounds = item.getBoundingClientRect();
      return rtl
        ? pointerX > bounds.left + (bounds.width / 2)
        : pointerX < bounds.left + (bounds.width / 2);
    });
    return next ? { item: next, placeAfter: false } : { item: candidates[candidates.length - 1], placeAfter: true };
  };
  routineEditorMoves.forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      hideRoutineEditorMoveTooltip();
      draggedRoutineMoveId = item.dataset.routineEditorMove;
      item.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", draggedRoutineMoveId);
    });
    item.addEventListener("keydown", (event) => {
      if (event.target !== item || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const rtl = getComputedStyle(routineEditorMoveList).direction === "rtl";
      const offset = event.key === "ArrowLeft" ? (rtl ? 1 : -1) : (rtl ? -1 : 1);
      reorderRoutineEditorMove(item.dataset.routineEditorMove, offset);
    });
    item.addEventListener("pointerenter", () => showRoutineEditorMoveTooltip(item));
    item.addEventListener("pointerleave", () => {
      if (document.activeElement !== item) hideRoutineEditorMoveTooltip();
    });
    item.addEventListener("focus", () => showRoutineEditorMoveTooltip(item));
    item.addEventListener("blur", () => {
      if (!item.matches(":hover")) hideRoutineEditorMoveTooltip();
    });
    item.addEventListener("dragend", () => {
      draggedRoutineMoveId = "";
      item.classList.remove("dragging");
      clearRoutineEditorDropPreview();
      hideRoutineEditorMoveTooltip();
    });
  });
  routineEditorMoveList?.addEventListener("scroll", hideRoutineEditorMoveTooltip, { passive: true });
  routineEditorMoveList?.addEventListener("dragover", (event) => {
    if (!draggedRoutineMoveId) return;
    const insertion = routineEditorInsertionTarget(event.clientX);
    if (!insertion) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    clearRoutineEditorDropPreview();
    insertion.item.classList.add(insertion.placeAfter ? "routine-drop-after" : "routine-drop-before");
    const bounds = routineEditorMoveList.getBoundingClientRect();
    const edge = 48;
    if (event.clientX < bounds.left + edge) routineEditorMoveList.scrollLeft -= 10;
    else if (event.clientX > bounds.right - edge) routineEditorMoveList.scrollLeft += 10;
  });
  routineEditorMoveList?.addEventListener("drop", (event) => {
    if (!draggedRoutineMoveId) return;
    const insertion = routineEditorInsertionTarget(event.clientX);
    if (!insertion) return;
    event.preventDefault();
    const sourceId = draggedRoutineMoveId;
    draggedRoutineMoveId = "";
    clearRoutineEditorDropPreview();
    reorderRoutineEditorMoveAt(sourceId, insertion.item.dataset.routineEditorMove, insertion.placeAfter);
  });

  document.querySelectorAll("[data-delete-stashed-move]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      modal.step = "delete";
      modal.id = button.dataset.deleteStashedMove;
      render();
    });
  });

  document.querySelectorAll("[data-confirm-delete-stashed-move]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      deleteStashedMove(button.dataset.confirmDeleteStashedMove);
    });
  });

  document.querySelectorAll("[data-toggle-unfinished-for-today]").forEach((row) => {
    const toggleUnfinished = () => {
      if (row.getAttribute("aria-disabled") === "true") return;
      const stashId = row.dataset.toggleUnfinishedForToday;
      if (row.getAttribute("aria-checked") === "true") removeStashedMoveFromRitual(stashId);
      else addStashedMoveToRitual(stashId);
    };
    row.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details")) return;
      event.preventDefault();
      toggleUnfinished();
    });
    row.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== row) return;
      event.preventDefault();
      toggleUnfinished();
    });
  });

  document.querySelectorAll("[data-add-routine-to-ritual]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      addRoutineToRitual(button.dataset.addRoutineToRitual);
    });
  });

  document.querySelectorAll("[data-start-ritual]").forEach((button) => {
    button.addEventListener("click", () => startRitual(button.dataset.startRitual));
  });

  document.querySelectorAll("[data-complete-commitment]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => toggleCommitmentComplete(checkbox.dataset.completeCommitment, checkbox.checked, checkbox));
  });

  document.querySelectorAll("[data-open-move]").forEach((row) => {
    const openMove = () => {
      modal = { type: "move", id: row.dataset.openMove };
      render();
    };
    row.addEventListener("click", (event) => {
      if (event.target.closest(".move-complete-control, button")) return;
      openMove();
    });
    row.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target.closest(".move-complete-control, button")) return;
      event.preventDefault();
      openMove();
    });
  });

  document.querySelectorAll("[data-mark-move-done]").forEach((button) => {
    button.addEventListener("click", () => completeTodayMove(button.dataset.markMoveDone));
  });

  document.querySelectorAll("[data-defer-commitment]").forEach((button) => {
    button.addEventListener("click", () => deferTodayMove(button.dataset.deferCommitment));
  });

  document.querySelectorAll("[data-rollover-decision]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const row = button.closest("[data-rollover-move-key]");
      setRolloverDecision(row?.dataset.rolloverMoveKey || "", button.dataset.rolloverDecision, button);
    });
  });

  document.querySelectorAll("[data-delete-commitment]").forEach((button) => {
    button.addEventListener("click", () => {
      modal = null;
      deleteCommitment(button.dataset.deleteCommitment);
    });
  });

  document.querySelectorAll("[data-edit-move]").forEach((button) => {
    button.addEventListener("click", () => {
      modal = { type: "move", id: button.dataset.editMove };
      render();
    });
  });

  document.querySelectorAll("[data-attention-context]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      toggleAttentionContext(button.dataset.attentionContext, button);
    });
  });

  document.querySelectorAll("[data-select-project]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      selectCommitmentProject(button.dataset.selectProject);
    });
  });

  document.querySelectorAll("[data-first-move]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      selectFirstMove(button.dataset.firstMove, button);
    });
  });

  document.querySelectorAll("[data-queue-add]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      addMoveToQueue(button.dataset.queueAdd, button);
    });
  });

  document.querySelectorAll("[data-queue-remove]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      removeMoveFromQueue(button.dataset.queueRemove);
    });
  });

  document.querySelectorAll("[data-flow-move][draggable='true']").forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      draggedFlowMoveId = item.dataset.flowMove;
      item.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", draggedFlowMoveId);
    });
    item.addEventListener("dragend", () => {
      draggedFlowMoveId = "";
      item.classList.remove("dragging");
      clearPlanningQueueDropPreview();
    });
  });

  initializePlanningRingDetails();

  document.querySelectorAll("[data-capacity-ring-interactive]").forEach((wrap) => {
    const arcs = [...wrap.querySelectorAll("[data-ring-visual]")];
    const marker = wrap.querySelector("[data-ring-drop-marker]");
    const startGate = wrap.querySelector("[data-ring-start-gate]");
    const svg = wrap.querySelector("svg");
    let dragState = null;
    const startBoundaryPercent = arcs.length ? Number(arcs[0].dataset.ringStart) : 0;
    const reorderAngularGain = 1.35;
    if (startGate) {
      startGate.setAttribute("transform", `rotate(${(startBoundaryPercent * 3.6).toFixed(2)} 84 84)`);
    }
    const linkedQueueRow = (moveId) => document.querySelector(`.queue-move[data-flow-move="${cssEscape(moveId)}"]`);
    const setRingQueueLink = (moveId, active) => {
      arcs.find((candidate) => candidate.dataset.ringVisual === moveId)?.classList.toggle("hovered", active);
      linkedQueueRow(moveId)?.classList.toggle("ring-linked", active);
    };
    const pointerPercent = (event) => {
      if (!svg?.getScreenCTM()) return 0;
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const local = point.matrixTransform(svg.getScreenCTM().inverse());
      const degrees = (Math.atan2(local.y - 84, local.x - 84) * 180 / Math.PI) + 90;
      return (((degrees % 360) + 360) % 360) / 3.6;
    };
    const clockwiseMidpoint = (start, end) => {
      const span = (end - start + 100) % 100;
      return (start + (span / 2)) % 100;
    };
    const circularDistance = (left, right) => {
      const distance = Math.abs(left - right);
      return Math.min(distance, 100 - distance);
    };
    const insertionSlots = (sourceId) => {
      const remaining = arcs.filter((candidate) => candidate.dataset.ringVisual !== sourceId);
      if (!remaining.length) return [{ insertionIndex: 0, boundaryPercent: 0 }];
      const slots = arcs.map((candidate, index) => {
        const previous = index > 0 ? arcs[index - 1] : null;
        const boundaryPercent = previous
          ? clockwiseMidpoint(Number(previous.dataset.ringEnd), Number(candidate.dataset.ringStart))
          : Number(candidate.dataset.ringStart);
        const insertionIndex = arcs
          .slice(0, index)
          .filter((arc) => arc.dataset.ringVisual !== sourceId)
          .length;
        return { insertionIndex, boundaryPercent };
      });
      slots.push({
        insertionIndex: remaining.length,
        boundaryPercent: Number(arcs[arcs.length - 1].dataset.ringEnd),
      });
      return slots;
    };
    const previewInsertion = (event, sourceId) => {
      const rawPercent = pointerPercent(event);
      const signedDelta = dragState
        ? ((rawPercent - dragState.startPercent + 150) % 100) - 50
        : 0;
      const percent = dragState
        ? (dragState.startPercent + (signedDelta * reorderAngularGain) + 100) % 100
        : rawPercent;
      const slots = insertionSlots(sourceId);
      const selectedSlot = slots.reduce((closest, slot) => (
        circularDistance(percent, slot.boundaryPercent) < circularDistance(percent, closest.boundaryPercent)
          ? slot
          : closest
      ), slots[0]);
      const normalizedIndex = selectedSlot.insertionIndex;
      const boundaryPercent = selectedSlot.boundaryPercent;
      startGate?.classList.toggle("is-active", normalizedIndex === 0);
      if (marker) {
        const inner = capacityRingPoint(boundaryPercent, 56);
        const outer = capacityRingPoint(boundaryPercent, 80);
        marker.setAttribute("x1", inner.x.toFixed(2));
        marker.setAttribute("y1", inner.y.toFixed(2));
        marker.setAttribute("x2", outer.x.toFixed(2));
        marker.setAttribute("y2", outer.y.toFixed(2));
        marker.removeAttribute("hidden");
      }
      return normalizedIndex;
    };
    const clearRingDrag = () => {
      arcs.forEach((candidate) => candidate.classList.remove("dragging", "hovered"));
      document.querySelectorAll(".queue-move.ring-linked").forEach((row) => row.classList.remove("ring-linked"));
      wrap.classList.remove("ring-dragging");
      document.body.classList.remove("ring-reordering");
      if (startGate) {
        startGate.classList.remove("is-active");
        startGate.setAttribute("hidden", "");
      }
      if (marker) marker.setAttribute("hidden", "");
    };
    arcs.forEach((arc) => {
      const moveId = arc.dataset.ringVisual;
      arc.addEventListener("pointerenter", () => {
        if (!dragState) setRingQueueLink(moveId, true);
      });
      arc.addEventListener("pointerleave", () => {
        if (!dragState) setRingQueueLink(moveId, false);
      });
      arc.addEventListener("focus", () => setRingQueueLink(moveId, true));
      arc.addEventListener("blur", () => setRingQueueLink(moveId, false));
      arc.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        dragState = {
          moveId,
          pointerId: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          startPercent: pointerPercent(event),
          moved: false,
          insertionIndex: 0,
        };
        arc.setPointerCapture(event.pointerId);
      });
      arc.addEventListener("pointermove", (event) => {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        const distance = Math.hypot(event.clientX - dragState.startX, event.clientY - dragState.startY);
        if (!dragState.moved && distance < 5) return;
        event.preventDefault();
        dragState.moved = true;
        arc.classList.remove("hovered");
        arc.classList.add("dragging");
        wrap.classList.add("ring-dragging");
        document.body.classList.add("ring-reordering");
        startGate?.removeAttribute("hidden");
        dragState.insertionIndex = previewInsertion(event, moveId);
      });
      arc.addEventListener("pointerup", (event) => {
        if (!dragState || dragState.pointerId !== event.pointerId) return;
        event.preventDefault();
        const result = { ...dragState };
        dragState = null;
        clearRingDrag();
        reorderDraftFlowAt(result.moveId, result.moved ? result.insertionIndex : 0);
      });
      arc.addEventListener("pointercancel", () => {
        dragState = null;
        clearRingDrag();
      });
      arc.addEventListener("keydown", (event) => {
        if (!["Enter", " "].includes(event.key)) return;
        event.preventDefault();
        reorderDraftFlowAt(moveId, 0);
      });
    });
    document.querySelectorAll(".queue-move[data-flow-move]").forEach((row) => {
      const moveId = row.dataset.flowMove;
      if (!arcs.some((arc) => arc.dataset.ringVisual === moveId)) return;
      row.addEventListener("pointerenter", () => setRingQueueLink(moveId, true));
      row.addEventListener("pointerleave", () => {
        if (!row.contains(document.activeElement)) setRingQueueLink(moveId, false);
      });
      row.addEventListener("focusin", () => setRingQueueLink(moveId, true));
      row.addEventListener("focusout", (event) => {
        if (!row.contains(event.relatedTarget)) setRingQueueLink(moveId, false);
      });
    });
  });

  document.querySelectorAll("[data-today-flow-move][draggable='true']").forEach((column) => {
    column.addEventListener("dragstart", (event) => {
      hideMoveColumnTooltip();
      cancelTodayFlowAnimations();
      suppressNextTodayFlowClick = true;
      draggedTodayMoveId = column.dataset.todayFlowMove;
      column.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", draggedTodayMoveId);
    });
    column.addEventListener("dragend", (event) => {
      column.blur();
      draggedTodayMoveId = "";
      document.querySelectorAll("[data-today-flow-move].dragging").forEach((candidate) => candidate.classList.remove("dragging"));
      clearTodayFlowDropPreview();
      hideMoveColumnTooltip();
      const activeRegion = document.querySelector("[data-today-flow-drop-region]");
      if (!activeRegion?.classList.contains("flow-hover-suppressed")) {
        suppressTodayFlowHoverAfterDrop(event.clientX, event.clientY);
      }
    });
  });

  document.querySelectorAll("[data-today-flow-drop-region]").forEach((region) => {
    const chart = region.querySelector("[data-today-flow-chart]");
    if (!chart) return;
    const completionReefActive = region.hasAttribute("data-all-moves-complete");
    const dragScrollEdge = 56;
    const dragScrollMaxSpeed = 12;
    let dragScrollFrame = 0;
    let dragPointerX = null;
    let dragScrollSpeed = 0;
    const stopDragScroll = () => {
      if (dragScrollFrame) cancelAnimationFrame(dragScrollFrame);
      dragScrollFrame = 0;
      dragPointerX = null;
      dragScrollSpeed = 0;
    };
    const previewTodayFlowInsertion = (pointerX) => {
      const insertion = todayFlowInsertionTarget(chart, pointerX);
      if (!insertion) return null;
      clearTodayFlowDropPreview();
      insertion.column.classList.add(insertion.placeAfter ? "flow-drop-after" : "flow-drop-before");
      return insertion;
    };
    const continueDragScroll = () => {
      dragScrollFrame = 0;
      if (!draggedTodayMoveId || dragPointerX === null || !dragScrollSpeed) return;
      const previousScrollLeft = chart.scrollLeft;
      chart.scrollLeft += dragScrollSpeed;
      if (chart.scrollLeft === previousScrollLeft) {
        dragScrollSpeed = 0;
        return;
      }
      previewTodayFlowInsertion(dragPointerX);
      dragScrollFrame = requestAnimationFrame(continueDragScroll);
    };
    const updateDragScroll = (pointerX) => {
      const bounds = chart.getBoundingClientRect();
      dragPointerX = pointerX;
      const leftPressure = Math.max(0, Math.min(1, (bounds.left + dragScrollEdge - pointerX) / dragScrollEdge));
      const rightPressure = Math.max(0, Math.min(1, (pointerX - (bounds.right - dragScrollEdge)) / dragScrollEdge));
      dragScrollSpeed = (rightPressure - leftPressure) * dragScrollMaxSpeed;
      if (!dragScrollSpeed) {
        if (dragScrollFrame) cancelAnimationFrame(dragScrollFrame);
        dragScrollFrame = 0;
        return;
      }
      if (!dragScrollFrame) dragScrollFrame = requestAnimationFrame(continueDragScroll);
    };
    const updateScrollPosition = () => {
      const maxScrollLeft = Math.max(0, chart.scrollWidth - chart.clientWidth);
      const progress = maxScrollLeft ? Math.min(1, Math.max(0, chart.scrollLeft / maxScrollLeft)) : 0;
      region.classList.toggle("has-scrollable-flow", !completionReefActive && maxScrollLeft > 2);
      region.querySelector("[data-move-flow-scroll-position]")
        ?.style.setProperty("--move-flow-thumb-offset", `${progress * 39}px`);
    };
    chart.addEventListener("scroll", updateScrollPosition, { passive: true });
    chart.addEventListener("pointerdown", cancelTodayFlowAnimations, { passive: true });
    let observedChartWidth = chart.clientWidth;
    const flowTransition = pendingTodayFlowTransition;
    pendingTodayFlowTransition = null;
    positionTodayFlowAtCurrent(chart);
    updateScrollPosition();
    animateTodayFlowTransition(chart, flowTransition);
    todayFlowResizeObserver = new ResizeObserver(() => {
      const nextChartWidth = chart.clientWidth;
      if (Math.abs(nextChartWidth - observedChartWidth) > 0.5) {
        observedChartWidth = nextChartWidth;
        cancelTodayFlowAnimations();
        positionTodayFlowAtCurrent(chart);
      }
      updateScrollPosition();
    });
    todayFlowResizeObserver.observe(chart);
    region.addEventListener("wheel", (event) => {
      if (completionReefActive || event.ctrlKey || chart.scrollWidth <= chart.clientWidth) return;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (!delta) return;
      const maxScrollLeft = chart.scrollWidth - chart.clientWidth;
      const canScroll = delta < 0
        ? chart.scrollLeft > 1
        : chart.scrollLeft < maxScrollLeft - 1;
      if (!canScroll) return;
      event.preventDefault();
      cancelTodayFlowAnimations();
      chart.scrollLeft += delta;
    }, { passive: false });
    region.addEventListener("dragover", (event) => {
      if (!draggedTodayMoveId) return;
      const insertion = previewTodayFlowInsertion(event.clientX);
      if (!insertion) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      updateDragScroll(event.clientX);
    });
    region.addEventListener("drop", (event) => {
      if (!draggedTodayMoveId) return;
      const insertion = todayFlowInsertionTarget(chart, event.clientX);
      if (!insertion) return;
      event.preventDefault();
      stopDragScroll();
      document.activeElement?.closest?.("[data-today-flow-move]")?.blur();
      suppressNextTodayFlowClick = true;
      reorderTodayFlow(
        draggedTodayMoveId,
        insertion.column.dataset.todayFlowMove,
        insertion.placeAfter,
      );
      suppressTodayFlowHoverAfterDrop(event.clientX, event.clientY);
    });
    region.addEventListener("dragleave", (event) => {
      if (!region.contains(event.relatedTarget)) {
        stopDragScroll();
        clearTodayFlowDropPreview();
      }
    });
    region.addEventListener("dragend", stopDragScroll);
  });

  document.querySelectorAll("[data-today-flow-move]").forEach((column) => {
    const openMoveEditor = (event = null) => {
      if (suppressNextTodayFlowClick && Number(event?.detail || 0) > 0) {
        suppressNextTodayFlowClick = false;
        event?.preventDefault?.();
        return;
      }
      suppressNextTodayFlowClick = false;
      modal = { type: "move", id: column.dataset.todayFlowMove };
      render();
    };
    column.addEventListener("pointerdown", () => {
      if (!draggedTodayMoveId) suppressNextTodayFlowClick = false;
    });
    column.addEventListener("click", (event) => openMoveEditor(event));
    column.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      suppressNextTodayFlowClick = false;
      openMoveEditor();
    });
    column.addEventListener("mouseenter", () => {
      if (!column.closest("[data-today-flow-drop-region].flow-hover-suppressed")) showMoveColumnTooltip(column);
    });
    column.addEventListener("mouseleave", hideMoveColumnTooltip);
    column.addEventListener("focus", () => showMoveColumnTooltip(column));
    column.addEventListener("blur", hideMoveColumnTooltip);
  });

  document.querySelectorAll("[data-delete-draft-move]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      deleteDraftMove(button.dataset.deleteDraftMove);
    });
  });

  document.querySelectorAll("[data-ritual-new-project-form]").forEach((form) => {
    form.noValidate = true;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      createInlineProject(form);
    });
  });

  document.querySelectorAll("[data-default-capacity]").forEach((button) => {
    button.addEventListener("click", () => {
      setStatePreservingFocus((draft) => {
        draft.settings.typical_daily_capacity = Number(button.dataset.defaultCapacity);
      }, button);
    });
  });

  document.removeEventListener("pointerdown", closePresentationPreferenceMenusOnOutsidePointerDown);
  const presentationPreferencePickers = [...document.querySelectorAll("[data-presentation-preference]")];
  presentationPreferencePickers.forEach((picker) => {
    const trigger = picker.querySelector("[data-presentation-preference-trigger]");
    const menu = picker.querySelector("[data-presentation-preference-menu]");
    const options = [...picker.querySelectorAll("[data-presentation-preference-option]")];
    if (!trigger || !menu || !options.length) return;
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    const focusOption = (index) => {
      options.forEach((option, optionIndex) => option.setAttribute("tabindex", optionIndex === index ? "0" : "-1"));
      options[index]?.focus();
    };
    const open = (focusTarget = "") => {
      closePresentationPreferenceMenus(picker);
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (!focusTarget) return;
      const selectedIndex = options.findIndex((option) => option.getAttribute("aria-selected") === "true");
      if (focusTarget === "first") focusOption(0);
      else if (focusTarget === "last") focusOption(options.length - 1);
      else focusOption(selectedIndex >= 0 ? selectedIndex : 0);
    };
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      menu.hidden ? open() : close();
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        event.preventDefault();
        close();
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home") open("first");
      else if (event.key === "End") open("last");
      else open("selected");
    });
    options.forEach((option, index) => {
      option.addEventListener("click", (event) => {
        event.preventDefault();
        choosePresentationPreference(picker, option);
      });
      option.addEventListener("keydown", (event) => {
        if (["Enter", " "].includes(event.key)) {
          event.preventDefault();
          choosePresentationPreference(picker, option);
          return;
        }
        if (event.key === "Escape") {
          event.preventDefault();
          close();
          trigger.focus({ preventScroll: true });
          return;
        }
        if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          focusOption(event.key === "Home" ? 0 : options.length - 1);
          return;
        }
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const offset = event.key === "ArrowDown" ? 1 : -1;
        focusOption((index + offset + options.length) % options.length);
      });
    });
    picker.addEventListener("focusout", () => {
      setTimeout(() => {
        if (!picker.contains(document.activeElement)) close();
      }, 0);
    });
  });
  if (presentationPreferencePickers.length) {
    document.addEventListener("pointerdown", closePresentationPreferenceMenusOnOutsidePointerDown);
  }

  document.querySelectorAll("[data-persona-symbols-setting]").forEach((input) => {
    input.addEventListener("change", () => {
      if (!input.checked) return;
      const isOnboardingControl = input.dataset.personaSymbolsSetting === "onboarding";
      const shouldRestoreValidation = isOnboardingControl
        && input.closest("form")?.dataset.validationActive === "true";
      if (isOnboardingControl) captureOnboardingDraft();
      setStatePreservingFocus((draft) => {
        draft.settings.persona_symbols_enabled = input.value === "legible";
      }, input);
      if (shouldRestoreValidation) {
        requestAnimationFrame(() => {
          const form = document.querySelector(".onboarding-experience .onboarding-form");
          applyValidationErrors(form, validationErrorsForRoot(form), { focus: false, announce: false });
        });
      }
    });
  });

  document.querySelectorAll("[data-workspace-mode]").forEach((input) => {
    input.addEventListener("click", () => setWorkspaceMode(input.value));
    input.addEventListener("keydown", (event) => {
      if (!["Enter", " ", "Spacebar"].includes(event.key)) return;
      event.preventDefault();
      setWorkspaceMode(input.value);
    });
  });

  document.querySelectorAll("[data-default-focus-url]").forEach((input) => {
    const validationRoot = validationRootFor(input);
    input.addEventListener("input", () => {
      revalidateErroredField(validationRoot, input.dataset.validationField);
    });
    input.addEventListener("blur", () => {
      const errors = validationErrorsForRoot(validationRoot);
      if (!applyValidationErrors(validationRoot, errors, { focus: false })) return;
      const normalized = safeExternalUrl(input.value) || "";
      input.value = normalized;
      persistState((draft) => {
        draft.settings.default_focus_url = normalized;
      });
    });
  });

  document.querySelectorAll("[data-calendar-event-id]").forEach((row) => {
    const openDetails = () => {
      modal = { type: "calendar-event", id: row.dataset.calendarEventId };
      render();
    };
    row.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      openDetails();
    });
    row.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target.closest("a, button")) return;
      event.preventDefault();
      openDetails();
    });
  });

  document.querySelectorAll("[data-calendar-details]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      modal = { type: "calendar-event", id: button.dataset.calendarDetails };
      render();
    });
  });

  document.querySelectorAll("[data-calendar-move-start]").forEach((button) => {
    button.addEventListener("click", () => {
      const eventId = button.dataset.calendarMoveStart;
      const commitment = (ritualDraft.calendar_commitments || []).find((item) => String(item.event_id) === eventId);
      if (!commitment) return;
      const moveDraft = calendarMoveDraft(commitment);
      if (Number(moveDraft.points || 0) <= 0) {
        ritualDraft.calendar_move_drafts ||= {};
        ritualDraft.calendar_move_drafts[eventId] = { ...moveDraft, points: 1 };
      }
      setCalendarMoveEditing(eventId, true);
      render({ autoFocus: false, preserveRitualScroll: true });
      requestAnimationFrame(() => document.querySelector(`[data-calendar-points-trigger="${cssEscape(eventId)}"]`)?.focus({ preventScroll: true }));
    });
  });

  document.querySelectorAll("[data-calendar-move-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const eventId = button.dataset.calendarMoveCancel;
      const commitment = (ritualDraft.calendar_commitments || []).find((item) => String(item.event_id) === eventId);
      if (!commitment) return;
      resetCalendarMoveDraft(commitment);
      setCalendarMoveEditing(eventId, false);
      ritualDraft.capacity_block_message = "";
      render({ autoFocus: false, preserveRitualScroll: true });
      requestAnimationFrame(() => document.querySelector(`[data-calendar-move-start="${cssEscape(eventId)}"]`)?.focus({ preventScroll: true }));
    });
  });

  document.querySelectorAll("[data-calendar-move-toggle-row]").forEach((row) => {
    row.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details, [data-calendar-move-picker-pill]")) return;
      event.preventDefault();
      row.querySelector("[data-calendar-move-switch]")?.click();
    });
  });

  document.querySelectorAll("[data-calendar-move-switch]").forEach((button) => {
    button.addEventListener("click", () => {
      const eventId = button.dataset.calendarMoveSwitch;
      const commitment = (ritualDraft.calendar_commitments || []).find((item) => String(item.event_id) === eventId);
      if (!commitment) return;
      const hasMove = Number(commitment.points || 0) > 0;
      const moveDraft = calendarMoveDraft(commitment);
      if (!hasMove && Number(moveDraft.points || 0) <= 0) return;
      const pointCue = button.closest(".calendar-move-editor")?.querySelector(".calendar-compact-points-trigger > span");
      const pointCueRect = !hasMove && pointCue ? pointCue.getBoundingClientRect() : null;
      const cueSourceRect = pointCueRect
        ? { left: pointCueRect.left, top: pointCueRect.top, width: pointCueRect.width, height: pointCueRect.height }
        : null;
      const nextPoints = hasMove ? 0 : Number(moveDraft.points || 0);
      const delta = nextPoints - Number(commitment.points || 0);
      const applied = tryApplyPlanningAllocationChange(delta, {
        focusSelector: `[data-calendar-move-switch="${cssEscape(eventId)}"]`,
        mutate: () => {
          if (hasMove) {
            ritualDraft.calendar_move_drafts ||= {};
            ritualDraft.calendar_move_drafts[eventId] = {
              project_id: String(commitment.project_id || ""),
              persona_id: String(commitment.persona_id || ""),
              points: Number(commitment.points || 0),
            };
            commitment.points = 0;
            commitment.project_id = "";
            commitment.persona_id = "";
            setCalendarMoveEditing(eventId, true);
          } else {
            commitment.points = nextPoints;
            commitment.project_id = String(moveDraft.project_id || "");
            commitment.persona_id = String(moveDraft.persona_id || "");
            setCalendarMoveEditing(eventId, false);
          }
        },
      });
      if (!applied) return;
      persistLiveAdjustmentCalendarCommitment(eventId);
      ritualDraft.capacity_block_message = "";
      keepCapacitySelectionValid();
      render({ autoFocus: false, preserveRitualScroll: true });
      requestAnimationFrame(() => {
        document.querySelector(`[data-calendar-move-switch="${cssEscape(eventId)}"]`)?.focus({ preventScroll: true });
        if (!hasMove) animateCalendarMoveCue(eventId, cueSourceRect);
      });
    });
  });

  document.querySelectorAll("[data-calendar-remove-move]").forEach((button) => {
    button.addEventListener("click", () => {
      const eventId = button.dataset.calendarRemoveMove;
      const commitment = (ritualDraft.calendar_commitments || []).find((item) => String(item.event_id) === eventId);
      if (!commitment) return;
      commitment.points = 0;
      commitment.project_id = "";
      commitment.persona_id = "";
      resetCalendarMoveDraft(commitment);
      persistLiveAdjustmentCalendarCommitment(eventId);
      ritualDraft.capacity_block_message = "";
      keepCapacitySelectionValid();
      render({ autoFocus: false, preserveRitualScroll: true });
      requestAnimationFrame(() => {
        const focusTarget = document.querySelector(`[data-calendar-move-switch="${cssEscape(eventId)}"]`)
          || document.querySelector('[data-field="ritual:new_commitment_description"]')
          || document.querySelector("#ritual-title");
        focusTarget?.focus({ preventScroll: true });
      });
    });
  });

  const bindCalendarPicker = ({ pickerSelector, triggerSelector, menuSelector, optionSelector, valueFromOption, focusSelector }) => {
    document.querySelectorAll(pickerSelector).forEach((picker) => {
      const trigger = picker.querySelector(triggerSelector);
      const menu = picker.querySelector(menuSelector);
      const pickerOptions = [...picker.querySelectorAll(optionSelector)];
      if (!trigger || !menu) return;
      const close = () => {
        menu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        menu.classList.remove("opens-upward", "is-viewport-positioned");
        menu.style.removeProperty("--calendar-menu-available-height");
        menu.style.removeProperty("--calendar-menu-inline-shift");
        menu.style.removeProperty("--calendar-menu-viewport-top");
        menu.style.removeProperty("--calendar-menu-viewport-left");
      };
      const open = () => {
        menu.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        menu.classList.remove("opens-upward", "is-viewport-positioned");
        menu.style.removeProperty("--calendar-menu-available-height");
        menu.style.removeProperty("--calendar-menu-inline-shift");
        menu.style.removeProperty("--calendar-menu-viewport-top");
        menu.style.removeProperty("--calendar-menu-viewport-left");
        const triggerRect = trigger.getBoundingClientRect();
        const viewportInset = 16;
        const menuGap = 6;
        const spaceBelow = Math.max(0, window.innerHeight - triggerRect.bottom - menuGap - viewportInset);
        const spaceAbove = Math.max(0, triggerRect.top - menuGap - viewportInset);
        const preferredHeight = menu.matches("[data-calendar-project-menu]") ? 456 : 260;
        const opensUpward = spaceBelow < Math.min(menu.scrollHeight, preferredHeight) && spaceAbove > spaceBelow;
        menu.classList.toggle("opens-upward", opensUpward);
        const availableHeight = Math.max(96, opensUpward ? spaceAbove : spaceBelow);
        menu.style.setProperty("--calendar-menu-available-height", `${availableHeight}px`);
        if (menu.matches("[data-calendar-project-menu]")) {
          const pillRect = trigger.closest(".calendar-move-picker-pill")?.getBoundingClientRect() || triggerRect;
          const menuWidth = menu.getBoundingClientRect().width;
          const menuHeight = Math.min(menu.scrollHeight, preferredHeight, availableHeight);
          const menuTop = opensUpward ? triggerRect.top - menuGap - menuHeight : triggerRect.bottom + menuGap;
          const menuLeft = Math.min(
            Math.max(viewportInset, pillRect.right - menuWidth),
            window.innerWidth - viewportInset - menuWidth,
          );
          menu.classList.add("is-viewport-positioned");
          menu.style.setProperty("--calendar-menu-viewport-top", `${menuTop}px`);
          menu.style.setProperty("--calendar-menu-viewport-left", `${menuLeft}px`);
          return;
        }
        const menuRect = menu.getBoundingClientRect();
        const inlineShift = menuRect.left < viewportInset
          ? viewportInset - menuRect.left
          : menuRect.right > window.innerWidth - viewportInset
            ? window.innerWidth - viewportInset - menuRect.right
            : 0;
        menu.style.setProperty("--calendar-menu-inline-shift", `${inlineShift}px`);
      };
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        menu.hidden ? open() : close();
      });
      trigger.addEventListener("keydown", (event) => {
        if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
        event.preventDefault();
        open();
        (pickerOptions.find((option) => option.getAttribute("aria-selected") === "true") || pickerOptions[0])?.focus();
      });
      pickerOptions.forEach((option, optionIndex) => {
        option.addEventListener("click", (event) => {
          event.preventDefault();
          const eventId = option.dataset.calendarEvent;
          const commitment = (ritualDraft.calendar_commitments || []).find((item) => String(item.event_id) === eventId);
          if (!commitment) return;
          ritualDraft.calendar_move_drafts ||= {};
          ritualDraft.calendar_move_drafts[eventId] = {
            ...calendarMoveDraft(commitment),
            ...valueFromOption(option),
          };
          render({ autoFocus: false, preserveRitualScroll: true });
          requestAnimationFrame(() => document.querySelector(`${focusSelector}[data-calendar-${focusSelector.includes("project") ? "project" : "points"}-trigger="${cssEscape(eventId)}"]`)?.focus({ preventScroll: true }));
        });
        option.addEventListener("keydown", (event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
            trigger.focus();
            return;
          }
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          const nextIndex = event.key === "Home"
            ? 0
            : event.key === "End"
              ? pickerOptions.length - 1
              : (optionIndex + (event.key === "ArrowDown" ? 1 : -1) + pickerOptions.length) % pickerOptions.length;
          pickerOptions[nextIndex]?.focus();
        });
      });
      picker.addEventListener("focusout", () => {
        setTimeout(() => {
          if (!picker.contains(document.activeElement)) close();
        }, 0);
      });
    });
  };

  bindCalendarPicker({
    pickerSelector: "[data-calendar-project-picker]",
    triggerSelector: "[data-calendar-project-trigger]",
    menuSelector: "[data-calendar-project-menu]",
    optionSelector: "[data-calendar-project-option]",
    valueFromOption: (option) => ({
      project_id: option.dataset.calendarProjectOption,
      persona_id: option.dataset.calendarPersonaOption,
    }),
    focusSelector: "[data-calendar-project-trigger]",
  });
  bindCalendarPicker({
    pickerSelector: "[data-calendar-points-picker]",
    triggerSelector: "[data-calendar-points-trigger]",
    menuSelector: "[data-calendar-points-menu]",
    optionSelector: "[data-calendar-points-option]",
    valueFromOption: (option) => ({ points: Number(option.dataset.calendarPointsOption) }),
    focusSelector: "[data-calendar-points-trigger]",
  });

  bindCalendarProviderActions();

  document.querySelectorAll("[data-maintenance]").forEach((button) => {
    button.addEventListener("click", () => {
      const [field, color] = button.dataset.maintenance.split(":");
      setStatePreservingFocus((draft) => {
        draft.dailyLogs[selectedDate][field] = color;
      }, button);
    });
  });

  document.querySelectorAll("[data-edit-persona]").forEach((button) => {
    button.addEventListener("click", () => {
      modal = { type: "persona", id: button.dataset.editPersona };
      render();
    });
  });

  document.querySelectorAll("[data-open-persona]").forEach((card) => {
    const openPersona = () => {
      modal = { type: "persona", id: card.dataset.openPersona };
      render();
    };
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details")) return;
      openPersona();
    });
    card.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== card) return;
      event.preventDefault();
      openPersona();
    });
  });

  document.querySelectorAll("[data-persona-menu]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      modal = { type: "persona", id: button.dataset.personaMenu };
      render();
    });
  });

  document.querySelectorAll("[data-edit-project]").forEach((button) => {
    button.addEventListener("click", () => {
      modal = { type: "project", id: button.dataset.editProject };
      render();
    });
  });

  document.querySelectorAll("[data-open-project]").forEach((card) => {
    const openProject = () => {
      modal = { type: "project", id: card.dataset.openProject };
      render();
    };
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label, details")) return;
      openProject();
    });
    card.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key) || event.target !== card) return;
      event.preventDefault();
      openProject();
    });
  });

  document.querySelectorAll("[data-project-menu]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      modal = { type: "project", id: button.dataset.projectMenu };
      render();
    });
  });

  document.querySelectorAll("[data-delete-persona]").forEach((button) => {
    button.addEventListener("click", () => deletePersona(button.dataset.deletePersona));
  });

  document.querySelectorAll("[data-delete-project]").forEach((button) => {
    button.addEventListener("click", () => deleteProject(button.dataset.deleteProject));
  });

  document.querySelectorAll("[data-confirm-delete-project]").forEach((button) => {
    button.addEventListener("click", () => deleteProject(button.dataset.confirmDeleteProject));
  });

  initializePersonaCurrent();

  document.querySelectorAll("[data-form]").forEach((form) => {
    form.noValidate = true;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (form.closest(".onboarding-experience")) {
        submitOnboardingForm(form.dataset.form, form);
        return;
      }
      submitModalForm(form.dataset.form, form);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target !== backdrop) return;
      if (modal?.type === "move-stash" && modal.step === "new") {
        returnToUnfinishedMoveStash();
        return;
      }
      if (modal?.type === "move-stash" && modal.step === "routine-editor") {
        returnToMoveStashFromRoutineEditor();
        return;
      }
      closeModal();
    });
  });

  document.querySelectorAll(".ritual-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target !== backdrop) return;
      closeRitual();
    });
  });

  const importFile = document.querySelector("[data-import-file]");
  if (importFile) importFile.addEventListener("change", importJson);

  document.onkeydown = handleShortcuts;
  if (autoFocus) {
    focusActiveOverlay();
    focusOnboardingForm();
    focusTodayLaunchTrigger();
  }
}

function initializePlanningRingDetails() {
  const wrap = document.querySelector("[data-capacity-ring-details]");
  if (!wrap) {
    selectedPlanningRingDetailId = "";
    previewedPlanningRingDetailId = "";
    return;
  }
  const arcs = [...wrap.querySelectorAll("[data-ring-detail]")];
  const validIds = new Set(arcs.map((arc) => arc.dataset.ringDetail));
  if (!validIds.has(selectedPlanningRingDetailId)) selectedPlanningRingDetailId = "";
  previewedPlanningRingDetailId = "";
  syncPlanningRingDetails();
  arcs.forEach((arc) => {
    const moveId = arc.dataset.ringDetail;
    const preview = () => {
      previewedPlanningRingDetailId = moveId;
      syncPlanningRingDetails();
    };
    const clearPreview = () => {
      if (previewedPlanningRingDetailId !== moveId) return;
      previewedPlanningRingDetailId = "";
      syncPlanningRingDetails();
    };
    const togglePin = () => {
      selectedPlanningRingDetailId = selectedPlanningRingDetailId === moveId ? "" : moveId;
      previewedPlanningRingDetailId = moveId;
      syncPlanningRingDetails();
    };
    arc.addEventListener("pointerenter", preview);
    arc.addEventListener("pointerleave", clearPreview);
    arc.addEventListener("focus", preview);
    arc.addEventListener("blur", clearPreview);
    arc.addEventListener("click", (event) => {
      event.preventDefault();
      togglePin();
    });
    arc.addEventListener("keydown", (event) => {
      if (!["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      togglePin();
    });
  });
  wrap.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || (!selectedPlanningRingDetailId && !previewedPlanningRingDetailId)) return;
    event.preventDefault();
    event.stopPropagation();
    selectedPlanningRingDetailId = "";
    previewedPlanningRingDetailId = "";
    syncPlanningRingDetails();
  });
}

function syncPlanningRingDetails() {
  const wrap = document.querySelector("[data-capacity-ring-details]");
  if (!wrap) return;
  const activeId = previewedPlanningRingDetailId || selectedPlanningRingDetailId;
  wrap.querySelectorAll("[data-ring-detail-card]").forEach((card) => {
    card.hidden = card.dataset.ringDetailCard !== activeId;
  });
  const emptyCard = wrap.querySelector("[data-ring-detail-empty]");
  if (emptyCard) emptyCard.hidden = Boolean(activeId);
  wrap.querySelectorAll("[data-ring-detail]").forEach((arc) => {
    const isActive = arc.dataset.ringDetail === activeId;
    const isSelected = arc.dataset.ringDetail === selectedPlanningRingDetailId;
    arc.classList.toggle("hovered", isActive);
    arc.classList.toggle("is-pinned", isSelected);
    arc.setAttribute("aria-pressed", String(isSelected));
  });
}

function initializePersonaCurrent() {
  const current = document.querySelector("[data-persona-current]");
  if (!current) {
    previewedPersonaCurrentId = "";
    return;
  }
  const targets = [...current.querySelectorAll(".persona-current-key[data-persona-current-target]")];
  previewedPersonaCurrentId = "";
  syncPersonaCurrentSelection();
  targets.forEach((target) => {
    const preview = () => {
      previewedPersonaCurrentId = target.dataset.personaCurrentTarget;
      syncPersonaCurrentSelection();
    };
    const clearPreview = () => {
      if (previewedPersonaCurrentId === target.dataset.personaCurrentTarget) {
        previewedPersonaCurrentId = "";
        syncPersonaCurrentSelection();
      }
    };
    target.addEventListener("mouseenter", preview);
    target.addEventListener("mouseleave", clearPreview);
    target.addEventListener("focus", preview);
    target.addEventListener("blur", clearPreview);
    target.addEventListener("click", () => {
      modal = { type: "persona", id: target.dataset.personaCurrentTarget };
      render();
    });
  });
}

function syncPersonaCurrentSelection() {
  const current = document.querySelector("[data-persona-current]");
  if (!current) return;
  const emphasizedPersonaId = previewedPersonaCurrentId;
  current.classList.toggle("has-emphasis", Boolean(emphasizedPersonaId));
  current.querySelectorAll("[data-persona-current-layer]").forEach((layer) => {
    layer.classList.toggle("is-emphasized", layer.dataset.personaCurrentLayer === emphasizedPersonaId);
  });
  current.querySelectorAll(".persona-current-key[data-persona-current-target]").forEach((button) => {
    const isEmphasized = button.dataset.personaCurrentTarget === emphasizedPersonaId;
    button.classList.toggle("is-emphasized", isEmphasized);
  });
}

function updateField(field, value, options = {}) {
  const [scope, name] = field.split(":");
  if (
    scope === "modal"
    && modal?.type === "move"
    && modal.stashId
    && ["persona_id", "project_id", "description", "points"].includes(name)
  ) {
    delete modal.stashId;
    document.querySelector('.new-move-modal [data-field="modal:origin_stash_id"]')?.remove();
  }
  if (scope === "setting") {
    const mutator = () => {};
    if (options.preserveFocusElement) {
      setStatePreservingFocus(mutator, options.preserveFocusElement);
    } else {
      persistState(mutator);
    }
    return;
  }
  if (scope === "ritual") {
    ritualDraft[name] = value;
    saveState();
    return;
  }
  if (scope === "routine" && routineEditorDraft) {
    routineEditorDraft[name] = value;
    routineEditorDraft.error = "";
    return;
  }
  if (scope === "modal" && name === "persona_id") {
    const root = options.root || document;
    const projectField = root.querySelector('[data-field="modal:project_id"]');
    const customProjectSelect = projectField?.closest("[data-project-select]");
    if (customProjectSelect) {
      const currentLabel = customProjectSelect.closest(".persona-select-field");
      const template = document.createElement("template");
      template.innerHTML = projectSelect(projectField.dataset.field, "Project", projectField.value, value).trim();
      const nextLabel = template.content.firstElementChild;
      currentLabel.replaceWith(nextLabel);
      localizeRenderedCopy(nextLabel);
      initializeProjectSelect(nextLabel.querySelector("[data-project-select]"));
      return;
    }
    if (projectField) projectField.innerHTML = projectOptions(value);
  }
}

function closeModal() {
  const returnFocusSelector = modal?.returnFocusSelector || "";
  modal = null;
  routineEditorDraft = null;
  if (dateRolloverPending && reconcileLocalDate()) return;
  render({ autoFocus: !returnFocusSelector });
  if (returnFocusSelector) restoreFocus(returnFocusSelector);
}

function returnToUnfinishedMoveStash() {
  if (modal?.type !== "move-stash") return;
  moveStashView = "todo";
  delete modal.step;
  delete modal.stashKind;
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector('[data-action="move-stash-new"]')?.focus());
}

function returnToMoveStashFromRoutineEditor() {
  if (modal?.type !== "move-stash") return;
  routineEditorDraft = null;
  delete modal.step;
  delete modal.id;
  delete modal.stashKind;
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector('[data-action="move-stash-new"]')?.focus());
}

function handleAction(action) {
  if (action === "demo-intro-continue") {
    onboardingViewStage = "";
    setState((draft) => {
      draft.settings.onboarding_stage = "model";
    });
    return;
  }
  if (action === "enter-demo") {
    onboardingViewStage = "";
    selectedDate = today();
    setActiveSection("today", { persist: false });
    setState((draft) => {
      draft.settings.demo_intro_visible = false;
    });
    return;
  }
  if (action === "relaunch-demo") {
    setWorkspaceMode("demo", { showIntro: true });
    return;
  }
  if (action === "onboarding-previous") {
    navigateOnboarding(-1);
    return;
  }
  if (action === "onboarding-next") {
    navigateOnboarding(1);
    return;
  }
  if (action === "onboarding-start") {
    onboardingViewStage = "";
    setState((draft) => {
      draft.settings.onboarding_stage = "model";
    });
    return;
  }
  if (action === "onboarding-continue") {
    onboardingViewStage = "";
    setState((draft) => {
      draft.settings.onboarding_stage = "persona";
    });
    return;
  }
  if (action === "open-new") {
    modal = {
      type: activeSection === "direction" || (activeSection === "projects" && !state.personas.length)
        ? "persona"
        : "project",
    };
    render();
  }
  if (action === "onboard-persona") {
    modal = { type: "persona" };
    render();
  }
  if (action === "onboard-project") {
    modal = { type: "project" };
    render();
  }
  if (action === "open-new-move") {
    modal = { type: "move", points: 1 };
    render();
  }
  if (action === "open-move-stash") {
    moveStashView = "todo";
    moveStashQuery = "";
    moveStashCapacityMessage = "";
    modal = {
      type: "move-stash",
      returnFocusSelector: '[data-action="open-move-stash"]',
    };
    render();
  }
  if (action === "move-stash-new" && modal?.type === "move-stash") {
    modal.stashKind = moveStashView;
    if (moveStashView === "routine") {
      routineEditorDraft = createRoutineEditorDraft();
      modal.step = "routine-editor";
    } else {
      modal.step = "new";
    }
    render();
  }
  if (action === "move-stash-new-back" && modal?.type === "move-stash") returnToUnfinishedMoveStash();
  if (action === "routine-editor-back" && modal?.type === "move-stash") {
    returnToMoveStashFromRoutineEditor();
  }
  if (action === "routine-add-move") addRoutineEditorMove();
  if (action === "routine-save") saveRoutine();
  if (action === "open-calendar-connections") {
    if (DEMO_SITE) {
      modal = {
        type: "demo-calendar-info",
        returnFocusSelector: '[data-action="open-demo-calendar-info"]',
      };
      render();
      return;
    }
    modal = {
      type: "calendar-connections",
      returnFocusSelector: '[data-action="open-calendar-connections"]',
    };
    requestCalendarStatus({ force: true });
    render();
  }
  if (action === "open-demo-calendar-info") {
    modal = {
      type: "demo-calendar-info",
      returnFocusSelector: '[data-action="open-demo-calendar-info"]',
    };
    render();
  }
  if (action === "retry-calendar-connections") {
    requestCalendarStatus({ force: true }).then(() => {
      const nextAction = document.querySelector(".calendar-connections-modal .calendar-provider-row button:not(:disabled), .calendar-connections-modal [data-action='close-modal']");
      nextAction?.focus({ preventScroll: true });
    });
    render({ autoFocus: false });
  }
  if (action === "close-modal") {
    closeModal();
  }
  if (action === "reset") {
    modal = { type: "reset" };
    render();
  }
  if (action === "reset-confirm") resetLocalData();
  if (action === "export") exportJson();
  if (action === "import") document.querySelector("[data-import-file]")?.click();
  if (action === "close-ritual") closeRitual();
  if (action === "open-calendar-settings" || action === "open-planning-settings") {
    clearTimeout(ritualMoveFeedbackTimer);
    activeRitual = null;
    ritualStep = 0;
    ritualDraft = {};
    setActiveSection("settings", { persist: false });
    render();
  }
  if (action === "ritual-next") advanceOrSaveRitual();
  if (action === "ritual-back" && ritualStep > 0) {
    changeRitualStep(() => {
      ritualStep -= 1;
    });
  }
  if (action === "ritual-add-commitment") addDraftCommitment();
  if (action === "ritual-open-stash") {
    ritualMoveSourceView = "stash";
    ritualStashView = "todo";
    ritualStashQuery = "";
    render({ autoFocus: false, preserveRitualScroll: true });
    requestAnimationFrame(() => document.querySelector("[data-ritual-stash-search]")?.focus());
  }
  if (action === "ritual-close-stash") {
    ritualMoveSourceView = "projects";
    render({ autoFocus: false, preserveRitualScroll: true });
    requestAnimationFrame(() => document.querySelector('[data-action="ritual-open-stash"]')?.focus());
  }
  if (action === "ritual-new-project") {
    ritualDraft.creating_project = true;
    render({ autoFocus: false, preserveRitualScroll: true });
    revealRitualTarget(
      '[data-field="ritual:new_project_title"]',
      "[data-ritual-new-project-form]",
    );
  }
  if (action === "ritual-cancel-new-project") {
    ritualDraft.creating_project = false;
    ritualDraft.new_project_title = "";
    ritualDraft.new_project_outcome = "";
    render({ autoFocus: false });
    requestAnimationFrame(() => document.querySelector('[data-action="ritual-new-project"]')?.focus());
  }
  if (action === "queue-add-rest") addRestToQueue();
  if (action === "project-complete" && modal?.id) {
    modal.step = "complete";
    render();
  }
  if (action === "project-delete" && modal?.id) {
    modal.step = "delete";
    render();
  }
  if (action === "project-actions-back" && modal?.id) {
    delete modal.step;
    render();
  }
  if (action === "move-complete" && modal?.type === "move" && modal.id) {
    setMoveCompletionFromModal(modal.id, true);
  }
  if (action === "move-uncomplete" && modal?.type === "move" && modal.id) {
    setMoveCompletionFromModal(modal.id, false);
  }
  if (action === "move-stash" && modal?.type === "move" && modal.id) {
    stashCommitment(modal.id);
  }
  if (action === "move-delete" && modal?.type === "move" && modal.id) {
    modal.step = "delete";
    render();
  }
  if (action === "move-actions-back" && modal?.type === "move" && modal.id) {
    delete modal.step;
    render();
  }
  if (action === "move-stash-back" && modal?.type === "move-stash") {
    delete modal.step;
    delete modal.id;
    delete modal.stashKind;
    render({ autoFocus: false });
    requestAnimationFrame(() => document.querySelector("[data-move-stash-search]")?.focus());
  }
  if (action === "start-morning") startRitual("morning");
  if (action === "reset-shortcuts") {
    setStatePreservingFocus((draft) => {
      draft.settings.shortcuts = { ...DEFAULT_SETTINGS.shortcuts };
    }, document.activeElement);
  }
}

function syncProjectLifecycle() {
  const tabs = [...document.querySelectorAll("[data-project-lifecycle-tab]")];
  if (!tabs.length) return;
  const selectedTab = tabs.find((tab) => tab.dataset.projectLifecycleTab === projectLifecycleView) || tabs[0];
  projectLifecycleView = selectedTab.dataset.projectLifecycleTab || "active";
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });
  document.querySelectorAll("[data-project-lifecycle-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.projectLifecyclePanel !== projectLifecycleView;
  });
  const menu = document.querySelector("[data-project-archive-persona-menu]");
  const trigger = document.querySelector("[data-project-archive-persona-trigger]");
  if (menu) menu.hidden = true;
  trigger?.setAttribute("aria-expanded", "false");
}

function syncProjectArchive() {
  const results = [...document.querySelectorAll("[data-project-filter-result]")];
  if (!results.length) return;
  const query = projectArchiveQuery.trim().toLocaleLowerCase(currentLocale());
  results.forEach((result) => {
    const matchesPersona = projectArchivePersonaId === "all"
      || result.dataset.projectFilterPersonaId === projectArchivePersonaId;
    const matchesQuery = !query || (result.dataset.projectFilterSearchText || "").includes(query);
    result.hidden = !(matchesPersona && matchesQuery);
  });
  document.querySelectorAll("[data-project-filter-persona-band]").forEach((band) => {
    band.hidden = !band.querySelector("[data-project-filter-result]:not([hidden])");
  });
  document.querySelectorAll("[data-project-lifecycle-panel]").forEach((panel) => {
    const empty = panel.querySelector("[data-project-filter-empty]");
    if (!empty) return;
    empty.hidden = Boolean(panel.querySelector("[data-project-filter-result]:not([hidden])"));
  });
}

function syncMoveStashView() {
  const tabs = [...document.querySelectorAll("[data-move-stash-tab]")];
  if (!tabs.length) return;
  const selectedTab = tabs.find((tab) => tab.dataset.moveStashTab === moveStashView) || tabs[0];
  moveStashView = selectedTab.dataset.moveStashTab === "routine" ? "routine" : "todo";
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });
  document.querySelectorAll("[data-move-stash-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.moveStashPanel !== moveStashView;
  });
  const search = document.querySelector("[data-move-stash-search]");
  search?.setAttribute("aria-label", localizedCopy(moveStashView === "routine" ? "Search routines" : "Search todo Moves"));
  const newButton = document.querySelector("[data-move-stash-new]");
  if (newButton) newButton.textContent = localizedCopy(moveStashView === "routine" ? "New routine" : "New todo Move");
  syncMoveStashSearch();
}

function syncCommitmentReview() {
  const tabs = [...document.querySelectorAll("[data-commitment-review-tab]")];
  if (!tabs.length) return;
  const selectedTab = tabs.find((tab) => tab.dataset.commitmentReviewTab === ritualCommitmentView) || tabs[0];
  ritualCommitmentView = selectedTab.dataset.commitmentReviewTab || "meetings";
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });
  document.querySelectorAll("[data-commitment-review-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.commitmentReviewPanel !== ritualCommitmentView;
  });
}

function syncMoveStashSearch() {
  const panel = document.querySelector(`[data-move-stash-panel="${moveStashView}"]`);
  if (!panel) return;
  const results = [...panel.querySelectorAll("[data-move-stash-result]")];
  const query = moveStashQuery.trim().toLocaleLowerCase(currentLocale());
  results.forEach((result) => {
    result.hidden = Boolean(query) && !(result.dataset.moveStashSearchText || "").includes(query);
  });
  const noMatch = panel.querySelector("[data-move-stash-no-match]");
  if (noMatch) noMatch.hidden = !query || results.some((result) => !result.hidden);
}

function syncRitualStashView() {
  const tabs = [...document.querySelectorAll("[data-ritual-stash-tab]")];
  if (!tabs.length) return;
  const selectedTab = tabs.find((tab) => tab.dataset.ritualStashTab === ritualStashView) || tabs[0];
  ritualStashView = selectedTab.dataset.ritualStashTab === "routine" ? "routine" : "todo";
  tabs.forEach((tab) => {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });
  document.querySelectorAll("[data-ritual-stash-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.ritualStashPanel !== ritualStashView;
  });
  const search = document.querySelector("[data-ritual-stash-search]");
  search?.setAttribute("aria-label", localizedCopy(ritualStashView === "routine" ? "Search routines" : "Search todo Moves"));
  syncRitualStashSearch();
}

function syncRitualStashSearch() {
  const panel = document.querySelector(`[data-ritual-stash-panel="${ritualStashView}"]`);
  if (!panel) return;
  const results = [...panel.querySelectorAll("[data-ritual-stash-result]")];
  const query = ritualStashQuery.trim().toLocaleLowerCase(currentLocale());
  results.forEach((result) => {
    result.hidden = Boolean(query) && !(result.dataset.ritualStashSearchText || "").includes(query);
  });
  const noMatch = panel.querySelector("[data-ritual-stash-no-match]");
  if (noMatch) noMatch.hidden = !query || results.some((result) => !result.hidden);
}

function syncMoveStashSuggestions(input, suggestions) {
  if (!input || !suggestions) return;
  const query = input.value.trim().toLocaleLowerCase(currentLocale());
  let matches = 0;
  suggestions.querySelectorAll("[data-move-stash-suggestion-text]").forEach((suggestion) => {
    suggestion.hidden = !query || !(suggestion.dataset.moveStashSuggestionText || "").includes(query);
    if (!suggestion.hidden) matches += 1;
  });
  suggestions.hidden = !matches;
  input.setAttribute("aria-expanded", String(Boolean(matches)));
}

function closeProjectArchivePersonaMenuOnOutsidePointerDown(event) {
  const picker = document.querySelector("[data-project-archive-persona-picker]");
  if (!picker || picker.contains(event.target)) return;
  const menu = picker.querySelector("[data-project-archive-persona-menu]");
  const trigger = picker.querySelector("[data-project-archive-persona-trigger]");
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  trigger?.setAttribute("aria-expanded", "false");
}

function closeProjectSelectMenus(exceptPicker = null) {
  document.querySelectorAll("[data-project-select]").forEach((picker) => {
    if (picker === exceptPicker) return;
    const menu = picker.querySelector("[data-project-select-menu]");
    const trigger = picker.querySelector("[data-project-select-trigger]");
    if (menu) menu.hidden = true;
    trigger?.setAttribute("aria-expanded", "false");
  });
}

function closeProjectSelectMenusOnOutsidePointerDown(event) {
  const activePicker = event.target instanceof Element
    ? event.target.closest("[data-project-select]")
    : null;
  closeProjectSelectMenus(activePicker);
}

function closePresentationPreferenceMenus(exceptPicker = null) {
  document.querySelectorAll("[data-presentation-preference]").forEach((picker) => {
    if (picker === exceptPicker) return;
    const menu = picker.querySelector("[data-presentation-preference-menu]");
    const trigger = picker.querySelector("[data-presentation-preference-trigger]");
    if (menu) menu.hidden = true;
    trigger?.setAttribute("aria-expanded", "false");
  });
}

function closePresentationPreferenceMenusOnOutsidePointerDown(event) {
  const activePicker = event.target instanceof Element
    ? event.target.closest("[data-presentation-preference]")
    : null;
  closePresentationPreferenceMenus(activePicker);
}

function closeRoutineScheduleMenus(exceptPicker = null) {
  document.querySelectorAll("[data-routine-schedule-picker]").forEach((picker) => {
    if (picker === exceptPicker) return;
    const menu = picker.querySelector("[data-routine-schedule-menu]");
    const trigger = picker.querySelector("[data-routine-schedule-trigger]");
    if (menu) menu.hidden = true;
    trigger?.setAttribute("aria-expanded", "false");
  });
}

function closeRoutineScheduleMenusOnOutsidePointerDown(event) {
  const activePicker = event.target instanceof Element
    ? event.target.closest("[data-routine-schedule-picker]")
    : null;
  closeRoutineScheduleMenus(activePicker);
}

function chooseRoutineScheduleAction(item) {
  const routineId = item.dataset.routineId;
  const action = item.dataset.routineScheduleAction;
  closeRoutineScheduleMenus();
  if (action === "today") {
    addRoutineToToday(routineId);
    return;
  }
  if (action === "repeat") {
    addRoutineToToday(routineId, { allowRepeat: true });
    return;
  }
  if (action === "skip") {
    skipSavedRoutineForToday(routineId);
    return;
  }
  if (action === "everyday") {
    const trigger = item.closest("[data-routine-schedule-picker]")?.querySelector("[data-routine-schedule-trigger]");
    toggleRoutineActive(routineId, trigger);
  }
}

function choosePresentationPreference(picker, option) {
  const kind = picker.dataset.presentationPreference;
  const context = picker.dataset.presentationContext || "settings";
  const isLanguage = kind === "language";
  const value = isLanguage
    ? normalizeLanguage(option.dataset.presentationPreferenceValue)
    : normalizeReadingLevel(option.dataset.presentationPreferenceValue);
  const currentValue = isLanguage ? currentLanguage() : currentReadingLevel();
  const trigger = picker.querySelector("[data-presentation-preference-trigger]");
  closePresentationPreferenceMenus();
  if (value === currentValue) {
    trigger?.focus({ preventScroll: true });
    return;
  }
  const isOnboardingControl = context === "onboarding";
  const shouldRestoreValidation = isOnboardingControl
    && picker.closest(".onboarding-experience")?.querySelector(".onboarding-form")?.dataset.validationActive === "true";
  if (isOnboardingControl) captureOnboardingDraft();
  state.settings[isLanguage ? "language" : "reading_level"] = value;
  saveState();
  render({ autoFocus: false });
  const selector = `[data-presentation-preference-trigger="${cssEscape(kind)}"][data-presentation-context="${cssEscape(context)}"]`;
  restoreFocus(selector, { preventScroll: true });
  requestAnimationFrame(() => {
    if (!shouldRestoreValidation) return;
    const form = document.querySelector(".onboarding-experience .onboarding-form");
    applyValidationErrors(form, validationErrorsForRoot(form), { focus: false, announce: false });
  });
}

function closeMoveSizeShortcutMenuOnOutsidePointerDown(event) {
  const picker = document.querySelector("[data-move-size-shortcut-picker]");
  if (!picker || picker.contains(event.target)) return;
  const menu = picker.querySelector("[data-move-size-shortcut-menu]");
  const trigger = picker.querySelector("[data-move-size-shortcut-trigger]");
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  trigger?.setAttribute("aria-expanded", "false");
}

function startRitual(type) {
  if (!type) return;
  activeRitual = type;
  pendingPlanningStageFocus = "";
  ritualMoveSourceView = "projects";
  ritualStashView = "todo";
  ritualStashQuery = "";
  ritualCommitmentView = "meetings";
  ritualPanelEntering = true;
  ritualStep = 0;
  const log = getDailyLog();
  if (type === "morning" && log.morning_completed) ritualStep = 1;
  const calendarSourceEvents = isSampleWorkspaceMode(state.settings.workspace_mode)
    ? demoCalendarEvents(selectedDate)
    : state.settings.workspace_mode === "onboarding"
      ? []
      : (calendarState.events || []).length
      ? calendarState.events
      : (log.calendar_commitments || []).map((commitment) => ({
          id: commitment.event_id,
          title: commitment.title,
          start: commitment.start,
          end: commitment.end,
          meetingUrl: commitment.meeting_url || "",
          allDay: false,
        }));
  const calendarCommitments = type === "morning"
    ? calendarCommitmentsFromEvents(calendarSourceEvents, log.calendar_commitments || [])
    : structuredClone(log.calendar_commitments || []);
  const calendarMoveDrafts = Object.fromEntries(calendarCommitments.map((commitment) => [
    String(commitment.event_id),
    {
      project_id: String(commitment.project_id || ""),
      persona_id: String(commitment.persona_id || ""),
      points: Number(commitment.points || 0),
    },
  ]));
  const isFirstPlan = type === "morning" && !isOnboardingComplete();
  const startingCommitments = structuredClone(log.commitments || []);
  if (type === "morning") {
    startingCommitments.push(...activeRoutineDraftMoves({
      ...log,
      commitments: startingCommitments,
    }));
  }
  const rolloverMoves = type === "morning"
    ? unfinishedMoveCandidates(state, selectedDate)
    : [];
  ritualDraft = {
    ...structuredClone(log),
    commitments: startingCommitments,
    calendar_commitments: calendarCommitments,
    calendar_move_drafts: calendarMoveDrafts,
    calendar_move_editing_ids: [],
    queue_move_ids: type === "morning" ? startingCommitments.map((move) => move.id) : [],
    first_move_id: isFirstPlan ? "" : log.first_move_id || "",
    first_action: isFirstPlan ? "" : log.first_action || "",
    carry_forward_action: type === "morning" && !log.morning_completed ? log.first_action || "" : "",
    rollover_moves: rolloverMoves,
    rollover_decisions: {},
    new_commitment_points: 1,
  };
  if (type === "morning" && state.settings.workspace_mode === "saved" && calendarState.status !== "success") {
    requestTodayCalendar();
  }
  if (type === "morning") ensureCommitmentCapacitySelectionValid();
  render();
}

function setRolloverDecision(key, decision, focusElement) {
  const item = (ritualDraft.rollover_moves || []).find((candidate) => candidate.key === key);
  if (!item || !["complete", "today", "stash", "delete"].includes(decision)) return;
  if (decision === "today") {
    const project = state.projects.find((candidate) => candidate.id === item.move.project_id);
    if (project?.status !== "active") return;
  }
  const previousDecision = ritualDraft.rollover_decisions?.[key] || "";
  const points = Number(item.move.points || 0);
  const delta = decision === "today" && previousDecision !== "today"
    ? points
    : previousDecision === "today" && decision !== "today"
      ? -points
      : 0;
  const applied = tryApplyPlanningAllocationChange(delta, {
    focusSelector: focusSelector(focusElement),
    mutate: () => {
      ritualDraft.rollover_decisions ||= {};
      ritualDraft.rollover_decisions[key] = decision;
      syncRolloverTodayMoves();
    },
  });
  if (!applied) return;
  render({ autoFocus: false, preserveRitualScroll: true });
  restoreFocus(focusSelector(focusElement));
}

function syncRolloverTodayMoves() {
  const items = ritualDraft.rollover_moves || [];
  const decisions = ritualDraft.rollover_decisions || {};
  const itemKeys = new Set(items.map((item) => item.key));
  const existingClones = new Map((ritualDraft.commitments || [])
    .filter((move) => move.origin_date && move.origin_move_id)
    .map((move) => [`${move.origin_date}:${move.origin_move_id}`, move]));
  const ordinaryMoves = (ritualDraft.commitments || []).filter((move) => (
    !itemKeys.has(`${move.origin_date}:${move.origin_move_id}`)
  ));
  const todayMoves = items
    .filter((item) => decisions[item.key] === "today")
    .map((item) => existingClones.get(item.key) || copyMoveForDate(
      item.move,
      selectedDate,
      { moveId: item.source_move_id, date: item.source_date },
      id,
    ));
  const rolloverCloneIds = new Set(existingClones.values().map((move) => move.id));
  const ordinaryQueueIds = (ritualDraft.queue_move_ids || []).filter((moveId) => !rolloverCloneIds.has(moveId));
  ritualDraft.commitments = [...todayMoves, ...ordinaryMoves];
  ritualDraft.queue_move_ids = [...todayMoves.map((move) => move.id), ...ordinaryQueueIds]
    .filter((moveId, index, ids) => ids.indexOf(moveId) === index);
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
}

function applyRolloverReviewDecisions(draft, items, decisions, todayMoves) {
  items.forEach((item) => {
    const decision = decisions[item.key];
    const sourceLog = draft.dailyLogs[item.source_date];
    const sourceMove = sourceLog?.commitments?.find((move) => move.id === item.source_move_id);
    if (!sourceLog || !sourceMove || !decision) return;
    if (decision === "delete") {
      sourceLog.commitments = sourceLog.commitments.filter((move) => move.id !== item.source_move_id);
      if (sourceLog.first_move_id === item.source_move_id) {
        const nextMove = sourceLog.commitments.find((move) => !move.completed) || sourceLog.commitments[0];
        sourceLog.first_move_id = nextMove?.id || "";
        sourceLog.first_action = nextMove?.description || "";
      }
      return;
    }
    sourceMove.rollover_status = decision === "today" ? "carried" : decision;
    sourceMove.rollover_resolved_on = selectedDate;
    if (decision === "complete") {
      sourceMove.completed = true;
      sourceMove.completed_at = new Date().toISOString();
      return;
    }
    if (decision === "stash") {
      upsertMoveStashEntry(draft, sourceMove, {
        sourceDate: item.source_date,
        idFactory: id,
      });
      return;
    }
    const target = todayMoves.find((move) => (
      move.origin_date === item.source_date && move.origin_move_id === item.source_move_id
    ));
    sourceMove.rollover_target_id = target?.id || "";
  });
}

function suggestedCalendarPoints(event) {
  const start = new Date(event.start).getTime();
  const end = new Date(event.end).getTime();
  const minutes = Number.isFinite(start) && Number.isFinite(end) ? Math.max(0, (end - start) / 60000) : 30;
  if (minutes <= 30) return 1;
  if (minutes <= 60) return 2;
  if (minutes <= 90) return 3;
  return 5;
}

function closeRitual() {
  clearTimeout(ritualMoveFeedbackTimer);
  activeRitual = null;
  pendingPlanningStageFocus = "";
  ritualStep = 0;
  ritualDraft = {};
  ritualMoveSourceView = "projects";
  ritualStashView = "todo";
  ritualStashQuery = "";
  ritualCommitmentView = "meetings";
  if (dateRolloverPending && reconcileLocalDate()) return;
  render();
}

function nextRitualStep() {
  const steps = ritualSteps(activeRitual);
  const step = steps[ritualStep];
  if (step?.canContinue && !step.canContinue()) return;
  if (ritualStep < steps.length - 1) {
    const enteringFirstOnboardingQueue = activeRitual === "morning"
      && ritualStep === 1
      && shouldShowImmersiveOnboarding()
      && !ritualDraft.onboarding_queue_presented;
    if (enteringFirstOnboardingQueue) {
      ritualDraft.queue_move_ids = [];
      ritualDraft.first_move_id = "";
      ritualDraft.first_action = "";
      ritualDraft.onboarding_queue_presented = true;
    }
    changeRitualStep(() => {
      ritualStep += 1;
    });
  }
}

function changeRitualStep(updateStep) {
  const previousStep = ritualStep;
  const coordinatesPlanningRing = activeRitual === "morning"
    && [1, 2].includes(ritualStep)
    && typeof document.startViewTransition === "function"
    && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (!coordinatesPlanningRing) {
    updateStep();
    const motionAllowed = !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    ritualDraft.ring_arrival_pending = motionAllowed && previousStep === 1 && ritualStep === 2;
    ritualDraft.ring_return_pending = motionAllowed && previousStep === 2 && ritualStep === 1;
    render();
    ritualDraft.ring_arrival_pending = false;
    ritualDraft.ring_return_pending = false;
    return;
  }
  document.startViewTransition(() => {
    updateStep();
    render();
  });
}

function advanceOrSaveRitual() {
  const steps = ritualSteps(activeRitual);
  if (ritualStep === steps.length - 1) {
    completeRitual();
    return;
  }
  nextRitualStep();
}

function completeRitual() {
  const steps = ritualSteps(activeRitual);
  const finalStep = steps[steps.length - 1];
  if (finalStep?.canFinish && !finalStep.canFinish()) return;
  if (activeRitual === "morning") {
    setState((draft) => {
      const queue = ritualQueueCommitments();
      const queuedIds = new Set(queue.map((move) => move.id));
      const remainingMoves = (ritualDraft.commitments || []).filter((move) => !queuedIds.has(move.id));
      const orderedMoves = queue.length
        ? [...queue, ...remainingMoves]
        : orderedCommitments(ritualDraft.commitments || [], ritualDraft.first_move_id);
      const pendingStashMoves = orderedMoves.filter((move) => move.pending_stash_use && move.origin_stash_id);
      const {
        capacity_tiers,
        capacity_block_message,
        queue_move_ids,
        onboarding_queue_presented,
        rollover_moves,
        rollover_decisions,
        ...ritualFields
      } = ritualDraft;
      draft.dailyLogs[selectedDate] = normalizeLog(selectedDate, {
        ...draft.dailyLogs[selectedDate],
        ...ritualFields,
        commitments: orderedMoves,
        first_move_id: orderedMoves[0]?.id || "",
        first_action: orderedMoves[0]?.description || "",
        morning_completed: true,
      }, {}, draft.projects);
      const usedAt = new Date().toISOString();
      new Set(pendingStashMoves.map((move) => move.origin_stash_id)).forEach((stashId) => {
        markMoveStashEntryUsed(draft, stashId, usedAt);
      });
      applyRolloverReviewDecisions(draft, rollover_moves || [], rollover_decisions || {}, orderedMoves);
      draft.settings.onboarding_completed = true;
    });
  }
  if (activeRitual === "evening") {
    setState((draft) => {
      draft.dailyLogs[selectedDate] = normalizeLog(selectedDate, {
        ...draft.dailyLogs[selectedDate],
        ...ritualDraft,
        evening_completed: true,
        daily_summary: ritualDraft.daily_summary || dailySummary({ ...draft.dailyLogs[selectedDate], ...ritualDraft }),
      }, {}, draft.projects);
    });
  }
  if (activeRitual === "weekly") {
    const range = weekRange();
    setState((draft) => {
      draft.weeklyReflections[`${range[0]}:${range[1]}`] = {
        ...weeklySummary(range[0], range[1]),
        pattern: ritualDraft.pattern || "",
        value: ritualDraft.value || "",
        attention: ritualDraft.attention || "",
        simplify: ritualDraft.simplify || "",
        summary: ritualDraft.pattern || "Weekly reflection saved.",
      };
    });
  }
  if (activeRitual === "monthly") {
    const key = previousMonthKey();
    setState((draft) => {
      draft.monthlyReflections[key] = {
        ...monthlySummary(key),
        alignment: ritualDraft.alignment || "",
        start: ritualDraft.start || "",
        stop: ritualDraft.stop || "",
        finish: ritualDraft.finish || "",
        simplify: ritualDraft.simplify || "",
        summary: ritualDraft.alignment || "Monthly reflection saved.",
      };
    });
  }
  closeRitual();
}

function toggleAttentionContext(tag, focusElement) {
  ritualDraft.capacity_context_tags ||= [];
  ritualDraft.capacity_context_tags = ritualDraft.capacity_context_tags.includes(tag)
    ? ritualDraft.capacity_context_tags.filter((item) => item !== tag)
    : [...ritualDraft.capacity_context_tags, tag];
  saveState();
  render({ autoFocus: false });
  restoreFocus(focusSelector(focusElement));
}

function selectCommitmentProject(projectId) {
  ritualDraft.selected_project_id = projectId;
  ritualDraft.new_commitment_description ||= "";
  ritualDraft.new_commitment_points ||= 1;
  render({ autoFocus: false, preserveRitualScroll: true });
  revealRitualTarget(
    '[data-field="ritual:new_commitment_description"]',
    `[data-ritual-project-card="${cssEscape(projectId)}"]`,
  );
}

function addDraftCommitment(root = document.querySelector('[data-validation-type="ritual-move"]')) {
  if (!applyValidationErrors(root, validationErrorsForRoot(root))) return;
  const project = state.projects.find((item) => item.id === ritualDraft.selected_project_id);
  if (!project) return;
  ritualDraft.commitments ||= [];
  const move = {
    id: id(),
    daily_log_id: selectedDate,
    project_id: project.id,
    persona_id: project.persona_id,
    description: ritualDraft.new_commitment_description.trim(),
    points: Number(ritualDraft.new_commitment_points || 1),
    completed: false,
    created_at: new Date().toISOString(),
  };
  const applied = tryApplyPlanningAllocationChange(move.points, {
    focusSelector: '[data-action="ritual-add-commitment"]',
    mutate: () => ritualDraft.commitments.push(move),
  });
  if (!applied) return;
  persistLiveAdjustmentMove(move);
  scheduleRitualMoveAddedFeedback(move);
  ritualDraft.queue_move_ids = ritualQueueIds();
  if (!ritualDraft.queue_move_ids.includes(move.id)) {
    ritualDraft.queue_move_ids.push(move.id);
  }
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  ritualDraft.new_commitment_description = "";
  ritualDraft.new_commitment_points = 1;
  render({ autoFocus: false, preserveRitualScroll: true });
  requestAnimationFrame(() => {
    document.querySelector('[data-field="ritual:new_commitment_description"]')?.focus({ preventScroll: true });
  });
}

function scheduleRitualMoveAddedFeedback(move, source = "composer") {
  clearTimeout(ritualMoveFeedbackTimer);
  ritualDraft.recent_move_id = move.id;
  ritualDraft.recent_stash_id = source === "stash" ? move.origin_stash_id || "" : "";
  ritualMoveFeedbackTimer = setTimeout(() => {
    if (ritualDraft.recent_move_id !== move.id) return;
    ritualDraft.recent_move_id = "";
    ritualDraft.recent_stash_id = "";
    document.querySelector(`[data-planning-capacity-allocation="${cssEscape(move.id)}"]`)?.classList.remove("move-added");
    if (move.origin_stash_id) {
      document.querySelector(`[data-ritual-stash-entry="${cssEscape(move.origin_stash_id)}"]`)?.classList.remove("move-added");
    }
  }, RITUAL_MOVE_ADDED_FEEDBACK_DURATION);
}

function addStashedMoveToRitual(stashId) {
  const stashEntry = state.moveStash?.find((entry) => entry.id === stashId);
  const project = activeProjectForMoveStash(stashEntry);
  const usedOriginIds = new Set((ritualDraft.commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  if (!stashEntry || moveStashEntryKind(stashEntry) !== "todo" || !project || moveStashEntryUsedToday(stashEntry, usedOriginIds)) return;
  const move = {
    id: id(),
    daily_log_id: selectedDate,
    project_id: project.id,
    persona_id: project.persona_id,
    description: stashEntry.description,
    points: Number(stashEntry.points || 1),
    completed: false,
    created_at: new Date().toISOString(),
    origin_stash_id: stashEntry.id,
    pending_stash_use: true,
  };
  ritualDraft.commitments ||= [];
  const applied = tryApplyPlanningAllocationChange(move.points, {
    focusSelector: `[data-toggle-unfinished-for-today="${cssEscape(stashId)}"]`,
    mutate: () => ritualDraft.commitments.push(move),
  });
  if (!applied) return;
  persistLiveAdjustmentMove(move);
  scheduleRitualMoveAddedFeedback(move, "stash");
  ritualDraft.queue_move_ids = ritualQueueIds();
  if (!ritualDraft.queue_move_ids.includes(move.id)) ritualDraft.queue_move_ids.push(move.id);
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  render({ autoFocus: false, preserveRitualScroll: true });
  requestAnimationFrame(() => {
    document.querySelector(`[data-toggle-unfinished-for-today="${cssEscape(stashId)}"]`)
      ?.focus({ preventScroll: true });
  });
}

function removeStashedMoveFromRitual(stashId) {
  const stashEntry = state.moveStash?.find((entry) => entry.id === stashId);
  if (!stashEntry || moveStashEntryKind(stashEntry) !== "todo") return;
  const removedIds = new Set((ritualDraft.commitments || [])
    .filter((move) => move.origin_stash_id === stashId)
    .map((move) => move.id));
  if (!removedIds.size) return;
  ritualDraft.commitments = (ritualDraft.commitments || []).filter((move) => !removedIds.has(move.id));
  persistLiveAdjustmentSourceRemoval(stashId, removedIds);
  ritualDraft.queue_move_ids = (ritualDraft.queue_move_ids || []).filter((moveId) => !removedIds.has(moveId));
  ritualDraft.first_move_id = ritualQueueIds()[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  if (ritualDraft.recent_stash_id === stashId) {
    ritualDraft.recent_stash_id = "";
    ritualDraft.recent_move_id = "";
  }
  ritualDraft.capacity_block_message = "";
  ensureCommitmentCapacitySelectionValid();
  render({ autoFocus: false, preserveRitualScroll: true });
  requestAnimationFrame(() => {
    document.querySelector(`[data-toggle-unfinished-for-today="${cssEscape(stashId)}"]`)
      ?.focus({ preventScroll: true });
  });
}

function addRoutineToRitual(routineId) {
  const routine = state.moveStash?.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
  const usedOriginIds = new Set((ritualDraft.commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  const skippedToday = (ritualDraft.skipped_routine_ids || []).includes(routineId);
  const routineCommitments = (ritualDraft.commitments || []).filter((move) => move.origin_stash_id === routineId);
  const completedToday = routineCommitments.some((move) => move.completed);
  if (!routine || !routineAvailable(routine) || (!completedToday && !skippedToday && moveStashEntryUsedToday(routine, usedOriginIds))) return;
  const moves = copyRoutineMovesForDate(routine, selectedDate, { idFactory: id, now: new Date().toISOString() })
    .map((move) => ({ ...move, pending_stash_use: true }));
  if (!moves.length) return;
  ritualDraft.commitments ||= [];
  const addedPoints = moves.reduce((sum, move) => sum + Number(move.points || 0), 0);
  const applied = tryApplyPlanningAllocationChange(addedPoints, {
    focusSelector: `[data-toggle-routine-for-today="${cssEscape(routineId)}"]`,
    mutate: () => {
      ritualDraft.commitments.push(...moves);
      ritualDraft.skipped_routine_ids = (ritualDraft.skipped_routine_ids || []).filter((id) => id !== routineId);
    },
  });
  if (!applied) return;
  persistLiveAdjustmentMoves(moves);
  ritualDraft.queue_move_ids = ritualQueueIds();
  moves.forEach((move) => {
    if (!ritualDraft.queue_move_ids.includes(move.id)) ritualDraft.queue_move_ids.push(move.id);
  });
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  ritualDraft.recent_routine_id = routineId;
  ritualDraft.recent_move_id = moves[0].id;
  clearTimeout(ritualMoveFeedbackTimer);
  ritualMoveFeedbackTimer = setTimeout(() => {
    if (ritualDraft.recent_routine_id !== routineId) return;
    ritualDraft.recent_routine_id = "";
    ritualDraft.recent_move_id = "";
    document.querySelector(`[data-routine-card="${cssEscape(routineId)}"]`)?.classList.remove("move-added");
  }, RITUAL_MOVE_ADDED_FEEDBACK_DURATION);
  render({ autoFocus: false, preserveRitualScroll: true });
  requestAnimationFrame(() => {
    const nextAction = document.querySelector(`[data-commitment-review-panel="routines"] [data-toggle-routine-for-today="${cssEscape(routineId)}"]`)
      || document.querySelector('[data-commitment-review-panel="routines"] [data-add-routine-to-ritual]:not(:disabled)')
      || document.querySelector('[data-ritual-stash-panel="routine"] [data-add-routine-to-ritual]:not(:disabled)')
      || document.querySelector('[data-action="ritual-next"]');
    nextAction?.focus();
  });
}

function skipRoutineForToday(routineId) {
  const routine = state.moveStash?.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
  const routineCommitments = (ritualDraft.commitments || []).filter((move) => move.origin_stash_id === routineId);
  const unfinishedCommitments = routineCommitments.filter((move) => !move.completed);
  if (!routine || !unfinishedCommitments.length) return;
  if (!routineCommitments.some((move) => move.completed)) {
    ritualDraft.skipped_routine_ids ||= [];
    if (!ritualDraft.skipped_routine_ids.includes(routineId)) ritualDraft.skipped_routine_ids.push(routineId);
  }
  const removedIds = new Set(unfinishedCommitments.map((move) => move.id));
  ritualDraft.commitments = (ritualDraft.commitments || []).filter((move) => !removedIds.has(move.id));
  persistLiveAdjustmentSourceRemoval(routineId, removedIds, {
    recordRoutineSkip: !routineCommitments.some((move) => move.completed),
  });
  ritualDraft.queue_move_ids = (ritualDraft.queue_move_ids || []).filter((moveId) => !removedIds.has(moveId));
  ritualDraft.first_move_id = ritualQueueIds()[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  ritualDraft.capacity_block_message = "";
  ensureCommitmentCapacitySelectionValid();
  render({ autoFocus: false, preserveRitualScroll: true });
  requestAnimationFrame(() => {
    const nextAction = document.querySelector(`[data-commitment-review-panel="routines"] [data-toggle-routine-for-today="${cssEscape(routineId)}"]`)
      || document.querySelector('[data-commitment-review-panel="routines"] [data-toggle-routine-for-today]:not([aria-disabled="true"])')
      || document.querySelector('[data-commitment-review-tab="routines"]');
    nextAction?.focus();
  });
}

function selectFirstMove(moveId, focusElement) {
  const move = ritualDraft.commitments?.find((item) => item.id === moveId);
  if (!move) return;
  ritualDraft.first_move_id = moveId;
  ritualDraft.first_action = move.description;
  saveState();
  render({ autoFocus: false });
  restoreFocus(focusSelector(focusElement));
}

function reorderDraftFlow(sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  if ((ritualDraft.queue_move_ids || []).includes(sourceId) && (ritualDraft.queue_move_ids || []).includes(targetId)) {
    const queue = [...ritualQueueIds()];
    const moveById = new Map((ritualDraft.commitments || []).map((move) => [move.id, move]));
    const reorderableIds = queue.filter((moveId) => !moveById.get(moveId)?.completed);
    const sourceIndex = reorderableIds.indexOf(sourceId);
    const targetIndex = reorderableIds.indexOf(targetId);
    if (sourceIndex < 0 || targetIndex < 0) return;
    reorderDraftFlowAt(sourceId, targetIndex);
    return;
  }
  const moves = [...(ritualDraft.commitments || [])];
  const sourceIndex = moves.findIndex((move) => move.id === sourceId);
  const targetIndex = moves.findIndex((move) => move.id === targetId);
  if (sourceIndex < 0 || targetIndex < 0) return;
  const [moved] = moves.splice(sourceIndex, 1);
  moves.splice(targetIndex, 0, moved);
  ritualDraft.commitments = moves;
  ritualDraft.flow_order_customized = true;
  draggedFlowMoveId = "";
  render({ autoFocus: false });
}

function reorderDraftFlowAt(sourceId, insertionIndex) {
  const queue = [...ritualQueueIds()];
  const moveById = new Map((ritualDraft.commitments || []).map((move) => [move.id, move]));
  const reorderableIds = queue.filter((moveId) => !moveById.get(moveId)?.completed);
  const sourceIndex = reorderableIds.indexOf(sourceId);
  if (sourceIndex < 0) return;
  const [moved] = reorderableIds.splice(sourceIndex, 1);
  reorderableIds.splice(Math.max(0, Math.min(reorderableIds.length, insertionIndex)), 0, moved);
  let reorderableIndex = 0;
  ritualDraft.queue_move_ids = queue.map((moveId) => (
    moveById.get(moveId)?.completed
      ? moveId
      : reorderableIds[reorderableIndex++]
  ));
  const firstPendingMove = ritualQueueCommitments().find((move) => !move.completed) || null;
  ritualDraft.first_move_id = firstPendingMove?.id || "";
  ritualDraft.first_action = firstPendingMove?.description || "";
  draggedFlowMoveId = "";
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector(`[data-ring-visual="${cssEscape(sourceId)}"]`)?.focus());
}

function clearPlanningQueueDropPreview() {
  document.querySelectorAll(".queue-move.queue-drop-before, .queue-move.queue-drop-after").forEach((row) => {
    row.classList.remove("queue-drop-before", "queue-drop-after");
  });
}

function planningQueueInsertion(pointerY) {
  const queue = document.querySelector("[data-flow-queue]");
  if (!queue || !draggedFlowMoveId) return null;
  const candidates = [...queue.querySelectorAll("[data-flow-move][draggable='true']")]
    .filter((row) => row.dataset.flowMove !== draggedFlowMoveId);
  if (!candidates.length) return { insertionIndex: 0, row: null, placeAfter: false };
  const nextIndex = candidates.findIndex((row) => {
    const bounds = row.getBoundingClientRect();
    return pointerY < bounds.top + (bounds.height / 2);
  });
  if (nextIndex >= 0) {
    return { insertionIndex: nextIndex, row: candidates[nextIndex], placeAfter: false };
  }
  return {
    insertionIndex: candidates.length,
    row: candidates[candidates.length - 1],
    placeAfter: true,
  };
}

function previewPlanningQueueInsertion(pointerY) {
  const insertion = planningQueueInsertion(pointerY);
  clearPlanningQueueDropPreview();
  insertion?.row?.classList.add(insertion.placeAfter ? "queue-drop-after" : "queue-drop-before");
  return insertion;
}

function clearTodayFlowDropPreview() {
  document.querySelectorAll(".move-column.flow-drop-before, .move-column.flow-drop-after").forEach((column) => {
    column.classList.remove("flow-drop-before", "flow-drop-after");
  });
}

function suppressTodayFlowHoverAfterDrop(pointerX, pointerY) {
  releaseTodayFlowHoverSuppression?.();
  const region = document.querySelector("[data-today-flow-drop-region]");
  if (!region) return;
  region.classList.add("flow-hover-suppressed");
  hideMoveColumnTooltip();
  const cleanup = () => {
    region.classList.remove("flow-hover-suppressed");
    region.removeEventListener("pointermove", release);
    region.removeEventListener("pointerleave", release);
    if (releaseTodayFlowHoverSuppression === cleanup) releaseTodayFlowHoverSuppression = null;
  };
  const release = (event) => {
    if (event.type === "pointermove" && Math.hypot(event.clientX - pointerX, event.clientY - pointerY) < 6) return;
    cleanup();
  };
  region.addEventListener("pointermove", release, { passive: true });
  region.addEventListener("pointerleave", release, { passive: true });
  releaseTodayFlowHoverSuppression = cleanup;
}

function todayFlowInsertionTarget(chart, pointerX) {
  const activeColumns = [...chart.querySelectorAll("[data-today-flow-move]:not(.completed)")]
    .filter((column) => column.dataset.todayFlowMove !== draggedTodayMoveId);
  if (!activeColumns.length) return null;

  const nextColumn = activeColumns.find((column) => {
    const bounds = column.getBoundingClientRect();
    return pointerX < bounds.left + (bounds.width / 2);
  });
  if (nextColumn) return { column: nextColumn, placeAfter: false };
  return { column: activeColumns[activeColumns.length - 1], placeAfter: true };
}

function completionReefScreenLength(path) {
  const pathLength = path.getTotalLength();
  const matrix = path.getScreenCTM();
  if (!matrix || !pathLength) return pathLength;
  const sampleCount = Math.max(24, Math.min(160, Math.ceil(pathLength / 2)));
  const toScreenPoint = (point) => ({
    x: (matrix.a * point.x) + (matrix.c * point.y) + matrix.e,
    y: (matrix.b * point.x) + (matrix.d * point.y) + matrix.f,
  });
  let previous = toScreenPoint(path.getPointAtLength(0));
  let screenLength = 0;
  for (let index = 1; index <= sampleCount; index += 1) {
    const next = toScreenPoint(path.getPointAtLength((pathLength * index) / sampleCount));
    screenLength += Math.hypot(next.x - previous.x, next.y - previous.y);
    previous = next;
  }
  return screenLength;
}

function bindCompletionReef() {
  const hero = document.querySelector(".execution-hero:is(.is-completion-flourish-pending, .is-completion-reload-mosaic-pending)");
  const arms = [...document.querySelectorAll("[data-completion-reef-arm]")];

  arms.forEach((arm) => {
    arm.addEventListener("mouseenter", () => {
      delete arm.dataset.reefTooltipDismissed;
      showCompletionReefTooltip(arm);
    });
    arm.addEventListener("mouseleave", () => {
      const focusedArm = document.activeElement?.closest?.("[data-completion-reef-arm]");
      if (focusedArm && focusedArm.dataset.reefTooltipDismissed !== "true") {
        showCompletionReefTooltip(focusedArm);
      } else {
        hideCompletionReefTooltip();
      }
    });
    arm.addEventListener("focus", () => {
      delete arm.dataset.reefTooltipDismissed;
      showCompletionReefTooltip(arm);
    });
    arm.addEventListener("blur", () => {
      delete arm.dataset.reefTooltipDismissed;
      if (arm.matches(":hover")) showCompletionReefTooltip(arm);
      else hideCompletionReefTooltip();
    });
    arm.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      arm.dataset.reefTooltipDismissed = "true";
      hideCompletionReefTooltip();
    });
  });

  if (!hero) return;
  const drawPaths = [...hero.querySelectorAll("[data-completion-reef-draw-path]")];
  drawPaths.forEach((path) => {
    const measuredLength = completionReefScreenLength(path);
    path.style.setProperty("--reef-draw-length", `${Math.ceil(measuredLength + 2)}px`);
  });
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !drawPaths.length) {
    hero.classList.remove("is-completion-flourish-pending", "is-completion-reload-mosaic-pending");
    return;
  }

  const isReloadMosaic = hero.classList.contains("is-completion-reload-mosaic-pending");
  const pendingClass = isReloadMosaic ? "is-completion-reload-mosaic-pending" : "is-completion-flourish-pending";
  const activeClass = isReloadMosaic ? "is-completion-reload-mosaic" : "is-completion-flourish";
  const remaining = Math.max(0, Number(hero.dataset.completionFlourishRemaining || 0));
  const bindingStartedAt = performance.now();
  const finalBranch = hero.querySelector(".completion-reef-arm:last-of-type .completion-reef-branch");
  let fallbackTimer = 0;
  let settled = false;
  const settle = () => {
    if (settled) return;
    settled = true;
    hero.classList.remove(pendingClass, activeClass);
    hero.removeAttribute("data-completion-flourish-remaining");
    finalBranch?.removeEventListener("animationend", onFinalBranchAnimationEnd);
    window.removeEventListener("resize", settle);
    if (fallbackTimer) window.clearTimeout(fallbackTimer);
  };
  const onFinalBranchAnimationEnd = (event) => {
    if (
      event.animationName === "completion-reef-arm-grow"
      && performance.now() - bindingStartedAt >= remaining - 40
    ) settle();
  };
  finalBranch?.addEventListener("animationend", onFinalBranchAnimationEnd);
  window.addEventListener("resize", settle, { once: true });
  requestAnimationFrame(() => {
    if (!hero.isConnected || remaining <= 0) {
      settle();
      return;
    }
    hero.classList.remove(pendingClass);
    hero.classList.add(activeClass);
    if (isReloadMosaic) {
      const chart = hero.querySelector("[data-today-flow-chart]");
      if (chart) animateCompletionReloadMosaicPan(chart, remaining);
    }
    fallbackTimer = window.setTimeout(settle, remaining + 120);
  });
}

function showFloatingDataTooltip(anchor, className, title, detail, options = {}) {
  const tooltip = document.createElement("div");
  tooltip.className = `data-tooltip-floating ${className}`;
  tooltip.setAttribute("role", "tooltip");
  tooltip.innerHTML = `
    <strong data-user-copy>${escapeHtml(title)}</strong>
    <span class="data-tooltip-detail">
      ${options.detailIcon || ""}
      <span data-user-copy>${escapeHtml(detail)}</span>
    </span>
  `;
  if (options.projectColor) tooltip.style.setProperty("--project-color", options.projectColor);
  document.body.appendChild(tooltip);
  const bounds = anchor.getBoundingClientRect();
  const halfWidth = tooltip.offsetWidth / 2;
  const center = bounds.left + (bounds.width / 2);
  tooltip.style.left = `${Math.max(halfWidth + 8, Math.min(window.innerWidth - halfWidth - 8, center))}px`;
  const top = bounds.top - 10;
  if (top - tooltip.offsetHeight < 8) {
    tooltip.classList.add("is-below");
    tooltip.style.top = `${bounds.bottom + 10}px`;
  } else {
    tooltip.style.top = `${top}px`;
  }
}

function showMoveColumnTooltip(column) {
  hideMoveColumnTooltip();
  hideCompletionReefTooltip();
  showFloatingDataTooltip(
    column,
    "move-column-tooltip-floating",
    column.dataset.moveTitle || "Move",
    column.dataset.projectTitle || "Unassigned",
    {
      detailIcon: `<span class="data-tooltip-project-mark" aria-hidden="true">${railIcon("projects")}</span>`,
      projectColor: getComputedStyle(column).getPropertyValue("--project-color").trim(),
    },
  );
}

function hideMoveColumnTooltip() {
  document.querySelector(".move-column-tooltip-floating")?.remove();
}

function showRoutineEditorMoveTooltip(move) {
  hideRoutineEditorMoveTooltip();
  showFloatingDataTooltip(
    move,
    "routine-editor-move-tooltip-floating",
    move.dataset.moveTitle || "Move",
    move.dataset.projectTitle || "Unassigned",
  );
}

function hideRoutineEditorMoveTooltip() {
  document.querySelector(".routine-editor-move-tooltip-floating")?.remove();
}

function showCompletionReefTooltip(arm) {
  hideMoveColumnTooltip();
  hideCompletionReefTooltip();
  const points = Math.max(0, Number(arm.dataset.completionPersonaPoints || 0));
  const moves = Math.max(0, Number(arm.dataset.completionPersonaMoves || 0));
  const branch = arm.querySelector(".completion-reef-branch") || arm;
  showFloatingDataTooltip(
    branch,
    "completion-reef-tooltip-floating",
    arm.dataset.completionPersonaName || "Persona",
    `${points} ${points === 1 ? "Move point" : "Move points"} · ${moves} ${moves === 1 ? "Move" : "Moves"}`,
  );
}

function hideCompletionReefTooltip() {
  document.querySelector(".completion-reef-tooltip-floating")?.remove();
}

function reorderTodayFlow(sourceId, targetId, placeAfter = false) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  setState((draft) => {
    const log = draft.dailyLogs[selectedDate];
    if (!log) return;
    const moves = movesByProgressOrder(log.commitments || []);
    const sourceIndex = moves.findIndex((move) => move.id === sourceId);
    if (sourceIndex < 0) return;
    const sourceMove = moves[sourceIndex];
    const targetMove = moves.find((move) => move.id === targetId);
    if (!targetMove || sourceMove.completed || targetMove.completed) return;
    const [moved] = moves.splice(sourceIndex, 1);
    const targetIndex = moves.findIndex((move) => move.id === targetId);
    if (targetIndex < 0) return;
    moves.splice(targetIndex + (placeAfter ? 1 : 0), 0, moved);

    const completed = moves.filter((move) => move.completed);
    const upcoming = moves.filter((move) => !move.completed);
    log.commitments = [...completed, ...upcoming];
    log.first_move_id = upcoming[0]?.id || "";
    log.first_action = upcoming[0]?.description || "";
  });
  draggedTodayMoveId = "";
}

function cancelTodayFlowAnimations() {
  todayFlowAnimations.forEach((animation) => animation.cancel());
  todayFlowAnimations = [];
  if (todayFlowScrollAnimationFrame) cancelAnimationFrame(todayFlowScrollAnimationFrame);
  todayFlowScrollAnimationFrame = 0;
}

function captureTodayFlowTransition() {
  const chart = document.querySelector("[data-today-flow-chart]");
  if (!chart) return null;
  const maxScrollLeft = Math.max(0, chart.scrollWidth - chart.clientWidth);
  const thumbTrack = chart.closest("[data-today-flow-drop-region]")?.querySelector("[data-move-flow-scroll-position]");
  const thumb = thumbTrack?.querySelector("i");
  const trackBounds = thumbTrack?.getBoundingClientRect();
  const thumbBounds = thumb?.getBoundingClientRect();
  return {
    moveLeftById: Object.fromEntries(
      [...chart.querySelectorAll("[data-today-flow-move]")].map((column) => [
        column.dataset.todayFlowMove,
        column.getBoundingClientRect().left,
      ]),
    ),
    thumbOffset: trackBounds && thumbBounds
      ? thumbBounds.left - trackBounds.left
      : maxScrollLeft ? (chart.scrollLeft / maxScrollLeft) * 39 : 0,
  };
}

function todayFlowAnchorScrollLeft(chart) {
  const maxScrollLeft = Math.max(0, chart.scrollWidth - chart.clientWidth);
  if (maxScrollLeft <= 2) return 0;
  const anchorMove = chart.querySelector(".move-column.flow-anchor");
  if (!anchorMove) return 0;
  const chartStyles = getComputedStyle(chart);
  const anchorValue = Number.parseFloat(chartStyles.getPropertyValue("--move-flow-anchor"));
  const anchorRatio = Number.isFinite(anchorValue) ? anchorValue / 100 : 0.32;
  const inlineStart = Number.parseFloat(chartStyles.paddingInlineStart) || 0;
  const inlineEnd = Number.parseFloat(chartStyles.paddingInlineEnd) || 0;
  const contentWidth = Math.max(0, chart.clientWidth - inlineStart - inlineEnd);
  const anchorX = inlineStart + (contentWidth * anchorRatio);
  const chartBounds = chart.getBoundingClientRect();
  const moveBounds = anchorMove.getBoundingClientRect();
  const moveCenterInScroll = chart.scrollLeft
    + moveBounds.left
    - chartBounds.left
    + (moveBounds.width / 2);
  return Math.min(maxScrollLeft, Math.max(0, moveCenterInScroll - anchorX));
}

function animateCompletionReloadMosaicPan(chart, transitionRemaining) {
  const maxScrollDistance = Math.max(0, chart.scrollWidth - chart.clientWidth);
  if (maxScrollDistance <= 2) return;
  const targetScrollLeft = getComputedStyle(chart).direction === "rtl"
    ? -maxScrollDistance
    : maxScrollDistance;
  if (todayFlowScrollAnimationFrame) cancelAnimationFrame(todayFlowScrollAnimationFrame);
  const elapsedBeforeBinding = Math.max(0, COMPLETION_RELOAD_MOSAIC_DURATION - transitionRemaining);
  const animationStartedAt = performance.now();
  const tick = (frameTime) => {
    if (!chart.isConnected) {
      todayFlowScrollAnimationFrame = 0;
      return;
    }
    const elapsed = elapsedBeforeBinding + frameTime - animationStartedAt;
    const progress = Math.min(1, Math.max(0, elapsed / COMPLETION_RELOAD_MOSAIC_PAN_DURATION));
    const easedProgress = 0.5 - (Math.cos(Math.PI * progress) / 2);
    chart.scrollLeft = targetScrollLeft * easedProgress;
    if (progress < 1) {
      todayFlowScrollAnimationFrame = requestAnimationFrame(tick);
      return;
    }
    todayFlowScrollAnimationFrame = 0;
  };
  todayFlowScrollAnimationFrame = requestAnimationFrame(tick);
}

function animateTodayFlowTransition(chart, transition) {
  if (!transition || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const deltas = [...chart.querySelectorAll("[data-today-flow-move]")]
    .map((column) => ({
      column,
      delta: Number(transition.moveLeftById[column.dataset.todayFlowMove]) - column.getBoundingClientRect().left,
    }))
    .filter(({ delta }) => Number.isFinite(delta) && Math.abs(delta) >= 0.5);
  const maxDistance = deltas.reduce((largest, { delta }) => Math.max(largest, Math.abs(delta)), 0);
  const duration = Math.min(320, Math.max(200, maxDistance * 1.5));
  deltas.forEach(({ column, delta }) => {
    todayFlowAnimations.push(column.animate(
      [
        { transform: `translateX(${delta}px)` },
        { transform: "translateX(0px)" },
      ],
      { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    ));
  });
  const maxScrollLeft = Math.max(0, chart.scrollWidth - chart.clientWidth);
  const finalThumbOffset = maxScrollLeft ? (chart.scrollLeft / maxScrollLeft) * 39 : 0;
  const thumb = chart.closest("[data-today-flow-drop-region]")?.querySelector("[data-move-flow-scroll-position] i");
  if (thumb && Math.abs(finalThumbOffset - transition.thumbOffset) >= 0.5) {
    todayFlowAnimations.push(thumb.animate(
      [
        { transform: `translateX(${transition.thumbOffset}px)` },
        { transform: `translateX(${finalThumbOffset}px)` },
      ],
      { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    ));
  }
}

function positionTodayFlowAtCurrent(chart) {
  if (chart.closest(".is-completion-reload-mosaic-pending")) {
    chart.scrollLeft = 0;
    return;
  }
  chart.scrollLeft = todayFlowAnchorScrollLeft(chart);
}

function keepCapacitySelectionValid() {
  ensureCommitmentCapacitySelectionValid();
}

function ensureCommitmentCapacitySelectionValid() {
  const status = planningCapacityStatus();
  ritualDraft.capacity_level = status.tier.level;
  ritualDraft.capacity_color = status.tier.tone;
  ritualDraft.planned_capacity_points = status.capacity;
}

function deleteDraftMove(moveId) {
  const removedMove = (ritualDraft.commitments || []).find((move) => move.id === moveId);
  if (!removedMove || removedMove.completed) return;
  const liveAdjustmentLog = activeRitual === "morning" && state.dailyLogs[selectedDate]?.morning_completed
    ? state.dailyLogs[selectedDate]
    : null;
  const removesSavedMove = Boolean(
    removedMove && liveAdjustmentLog?.commitments?.some((move) => move.id === moveId),
  );
  const rolloverKey = removedMove?.origin_date && removedMove?.origin_move_id
    ? `${removedMove.origin_date}:${removedMove.origin_move_id}`
    : "";
  ritualDraft.commitments = (ritualDraft.commitments || []).filter((move) => move.id !== moveId);
  ritualDraft.queue_move_ids = (ritualDraft.queue_move_ids || []).filter((id) => id !== moveId);
  if (removedMove && !ritualDraft.commitments.some((move) => move.project_id === removedMove.project_id)) {
    if (ritualDraft.latest_project_id === removedMove.project_id) ritualDraft.latest_project_id = "";
    if (ritualDraft.recent_project_id === removedMove.project_id) ritualDraft.recent_project_id = "";
  }
  if (ritualDraft.first_move_id === moveId) ritualDraft.first_move_id = ritualDraft.commitments[0]?.id || "";
  if (rolloverKey && ritualDraft.rollover_decisions?.[rolloverKey] === "today") {
    delete ritualDraft.rollover_decisions[rolloverKey];
    ritualStep = 0;
  }
  ritualDraft.capacity_block_message = "";
  ensureCommitmentCapacitySelectionValid();
  if (removesSavedMove) {
    liveAdjustmentLog.commitments = liveAdjustmentLog.commitments.filter((move) => move.id !== moveId);
    if (liveAdjustmentLog.first_move_id === moveId) {
      const nextMove = liveAdjustmentLog.commitments.find((move) => move.id === ritualDraft.first_move_id)
        || liveAdjustmentLog.commitments.find((move) => !move.completed)
        || liveAdjustmentLog.commitments[0];
      liveAdjustmentLog.first_move_id = nextMove?.id || "";
      liveAdjustmentLog.first_action = nextMove?.description || "";
    }
    syncDailyLogCapacity(liveAdjustmentLog);
  }
  saveState();
  render({ autoFocus: false });
  requestAnimationFrame(() => {
    if (rolloverKey) {
      document.querySelector(`[data-rollover-move-key="${cssEscape(rolloverKey)}"] [data-rollover-decision]`)?.focus();
      return;
    }
    document.querySelector('[data-field="ritual:new_commitment_description"]')?.focus();
  });
}

function addMoveToQueue(moveId, focusElement) {
  const move = (ritualDraft.commitments || []).find((item) => item.id === moveId);
  if (!move) return;
  ritualDraft.queue_move_ids = ritualQueueIds();
  if (!ritualDraft.queue_move_ids.includes(moveId)) ritualDraft.queue_move_ids.push(moveId);
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector(`[data-queue-remove="${cssEscape(moveId)}"]`)?.focus());
}

function removeMoveFromQueue(moveId) {
  const move = (ritualDraft.commitments || []).find((item) => item.id === moveId);
  if (!move || move.completed) return;
  ritualDraft.queue_move_ids = ritualQueueIds().filter((id) => id !== moveId);
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector(`[data-queue-add="${cssEscape(moveId)}"]`)?.focus());
}

function addRestToQueue() {
  ritualDraft.queue_move_ids = ritualQueueIds();
  const queued = new Set(ritualDraft.queue_move_ids);
  (ritualDraft.commitments || []).forEach((move) => {
    if (!queued.has(move.id)) {
      ritualDraft.queue_move_ids.push(move.id);
      queued.add(move.id);
    }
  });
  ritualDraft.first_move_id = ritualDraft.queue_move_ids[0] || "";
  ritualDraft.first_action = ritualQueueCommitments()[0]?.description || "";
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector("[data-queue-remove]")?.focus());
}

function validationRootFor(element) {
  return element?.closest?.("form, [data-validation-root]") || null;
}

function validationFieldSource(root, field) {
  if (!root || !field) return null;
  return Array.from(root.querySelectorAll("[data-field], [data-validation-field]"))
    .find((element) => (element.dataset.field || element.dataset.validationField) === field) || null;
}

function validationFieldTarget(source) {
  if (!source) return null;
  const customSelect = source.closest("[data-persona-select], [data-project-select]");
  return customSelect?.querySelector("[data-persona-select-trigger], [data-project-select-trigger]") || source;
}

function validationErrorForField(root, field) {
  return Array.from(root?.querySelectorAll?.("[data-validation-error-field]") || [])
    .find((element) => element.dataset.validationErrorField === field) || null;
}

function removeErrorDescription(target, errorId) {
  if (!target || !errorId) return;
  const describedBy = (target.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (describedBy.length) target.setAttribute("aria-describedby", describedBy.join(" "));
  else target.removeAttribute("aria-describedby");
}

function clearFieldError(root, field) {
  const source = validationFieldSource(root, field);
  const target = validationFieldTarget(source);
  const error = validationErrorForField(root, field);
  const errorId = error?.id || target?.dataset.validationErrorId || "";
  error?.remove();
  removeErrorDescription(target, errorId);
  target?.removeAttribute("aria-invalid");
  if (target) delete target.dataset.validationErrorId;
  const wrapper = source?.closest("label, .commitment-field-group, .setting-field-stack");
  if (wrapper && !wrapper.querySelector(".field-error")) wrapper.classList.remove("has-error");
  if (root && !root.querySelector(".field-error, [data-validation-summary]")) {
    delete root.dataset.validationActive;
  }
}

function clearValidationErrors(root) {
  if (!root) return;
  const errorIds = new Set(Array.from(root.querySelectorAll(".field-error[id]")).map((error) => error.id));
  root.querySelectorAll('[aria-invalid="true"]').forEach((target) => {
    const describedBy = (target.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && !errorIds.has(id));
    if (describedBy.length) target.setAttribute("aria-describedby", describedBy.join(" "));
    else target.removeAttribute("aria-describedby");
    target.removeAttribute("aria-invalid");
    delete target.dataset.validationErrorId;
  });
  root.querySelectorAll(".field-error, [data-validation-summary]").forEach((element) => element.remove());
  root.querySelectorAll(".has-error").forEach((element) => element.classList.remove("has-error"));
  delete root.dataset.validationActive;
}

function showFieldError(root, field, message, options = {}) {
  const source = validationFieldSource(root, field);
  const target = validationFieldTarget(source);
  if (!source || !target) return null;
  const customSelect = source.closest("[data-persona-select], [data-project-select]");
  const wrapper = source.closest("label, .commitment-field-group, .setting-field-stack") || source.parentElement;
  const helper = wrapper?.querySelector(":scope > .field-help");
  const implicitLabel = source.closest("label");
  const anchor = implicitLabel || helper || customSelect || source;
  const error = document.createElement("small");
  error.className = "field-error";
  if (implicitLabel) error.classList.add("validation-sibling-error");
  error.id = `field-error-${++validationMessageSequence}`;
  error.dataset.validationErrorField = field;
  error.textContent = message;
  if (options.announce) error.setAttribute("role", "alert");
  anchor.insertAdjacentElement("afterend", error);
  target.setAttribute("aria-invalid", "true");
  const describedBy = new Set((target.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
  describedBy.add(error.id);
  target.setAttribute("aria-describedby", Array.from(describedBy).join(" "));
  target.dataset.validationErrorId = error.id;
  wrapper?.classList.add("has-error");
  return target;
}

function showValidationSummary(root, messages) {
  const summary = document.createElement("div");
  summary.className = "validation-summary";
  summary.dataset.validationSummary = "true";
  summary.setAttribute("role", "alert");
  summary.tabIndex = -1;
  summary.textContent = Array.from(new Set(messages)).join(" ");
  const host = root.querySelector(".modal-sectioned-body") || root;
  const action = host.querySelector(".button-row, button[type='submit'], .add-move-button");
  if (action) action.insertAdjacentElement("beforebegin", summary);
  else host.append(summary);
  return summary;
}

function applyValidationErrors(root, errors, options = {}) {
  if (!root) return false;
  clearValidationErrors(root);
  const entries = Object.entries(errors || {}).filter(([, message]) => message);
  if (!entries.length) return true;
  root.dataset.validationActive = "true";
  entries.sort(([fieldA], [fieldB]) => {
    const nodeA = validationFieldSource(root, fieldA);
    const nodeB = validationFieldSource(root, fieldB);
    if (!nodeA || !nodeB || nodeA === nodeB) return 0;
    return nodeA.compareDocumentPosition(nodeB) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
  let firstTarget = null;
  const unmapped = [];
  entries.forEach(([field, message], index) => {
    const target = showFieldError(root, field, message, {
      announce: options.announce !== false && index === 0,
    });
    if (!firstTarget && target) firstTarget = target;
    if (!target) unmapped.push(message);
  });
  const summary = unmapped.length ? showValidationSummary(root, unmapped) : null;
  if (options.focus !== false) {
    const focusTarget = firstTarget || summary;
    focusTarget?.focus?.({ preventScroll: true });
    focusTarget?.scrollIntoView?.({ block: "nearest" });
  }
  return false;
}

function coreFormValidationErrors(type, values, root = null) {
  const errors = {};
  if (type === "persona" && !values.name?.trim()) {
    errors["modal:name"] = "Enter a Persona name.";
  }
  if (type === "project") {
    if (!values.title?.trim()) errors["modal:title"] = "Enter a Project name.";
    if (!state.personas.some((persona) => persona.id === values.persona_id)) {
      errors["modal:persona_id"] = "Choose a Persona.";
    }
  }
  if (["move", "move-stash-new"].includes(type)) {
    if (!values.description?.trim()) {
      errors["modal:description"] = root?.classList.contains("edit-move-modal")
        ? "Enter a Move name."
        : "Enter what you’ll get done.";
    }
    if (!values.project_id) {
      errors["modal:project_id"] = "Choose a Project.";
    } else if (!activeProjects().some((project) => project.id === values.project_id)) {
      errors["modal:project_id"] = "Choose an active Project.";
    }
  }
  return errors;
}

function validationErrorsForRoot(root) {
  if (!root) return {};
  const type = root.dataset.validationType || root.dataset.form || "";
  if (["persona", "project", "move", "move-stash-new"].includes(type)) {
    return coreFormValidationErrors(type, readModalValues(root), root);
  }
  if (type === "ritual-project") {
    const values = readScopedValues(root, "ritual");
    const errors = {};
    if (!values.new_project_title?.trim()) errors["ritual:new_project_title"] = "Enter a Project name.";
    if (!state.personas.some((persona) => persona.id === values.new_project_persona_id)) {
      errors["ritual:new_project_persona_id"] = "Choose a Persona.";
    }
    return errors;
  }
  if (type === "ritual-move") {
    const values = readScopedValues(root, "ritual");
    const errors = {};
    if (!values.new_commitment_description?.trim()) {
      errors["ritual:new_commitment_description"] = "Enter what you’ll get done.";
    }
    if (!values.selected_project_id) {
      errors["ritual:selected_project_id"] = "Choose a Project.";
    } else if (!activeProjects().some((project) => project.id === values.selected_project_id)) {
      errors["ritual:selected_project_id"] = "Choose an active Project.";
    }
    return errors;
  }
  if (type === "setting-url") {
    const input = validationFieldSource(root, "setting:default_focus_url");
    const value = String(input?.value || "").trim();
    return value && !safeExternalUrl(value)
      ? { "setting:default_focus_url": "Enter a URL beginning with http:// or https://." }
      : {};
  }
  return {};
}

function revalidateErroredField(root, field) {
  if (!root || !validationErrorForField(root, field)) return;
  const errors = validationErrorsForRoot(root);
  if (!errors[field]) clearFieldError(root, field);
}

function createInlineProject(form = document.querySelector("[data-ritual-new-project-form]")) {
  const title = String(ritualDraft.new_project_title || "").trim();
  const personaId = ritualDraft.new_project_persona_id || activePersonas()[0]?.id || "";
  if (!applyValidationErrors(form, validationErrorsForRoot(form))) return;
  const projectId = id();
  state.projects.push({
    id: projectId,
    title,
    persona_id: personaId,
    desired_outcome: String(ritualDraft.new_project_outcome || "").trim(),
    time_estimate_number: 2,
    time_estimate_unit: "week",
    status: "active",
    created_at: new Date().toISOString(),
    notes: "",
  });
  ritualDraft.selected_project_id = projectId;
  ritualDraft.creating_project = false;
  ritualDraft.new_project_title = "";
  ritualDraft.new_project_outcome = "";
  ritualDraft.new_commitment_description = "";
  ritualDraft.new_commitment_points ||= 1;
  saveState();
  render({ autoFocus: false, preserveRitualScroll: true });
  revealRitualTarget(
    '[data-field="ritual:new_commitment_description"]',
    "[data-planning-move-composer]",
  );
}

function submitModalForm(type, form) {
  const values = readModalValues(form);
  if (!applyValidationErrors(form, coreFormValidationErrors(type, values, form))) return;
  if (type === "persona") savePersona(values);
  if (type === "project") saveProject(values);
  if (type === "project-complete") completeProject(values);
  if (type === "move") saveMove(values);
  if (type === "move-stash-new") saveStashedMove(values);
}

function submitOnboardingForm(type, form) {
  const values = readModalValues(form);
  const editId = form.dataset.editId || "";
  if (!applyValidationErrors(form, coreFormValidationErrors(type, values, form))) return;
  delete onboardingDrafts[type];
  onboardingViewStage = "";
  if (type === "persona") savePersona(values, editId);
  if (type === "project") saveProject(values, editId);
  if (type === "move") saveMove(values, editId);
}

function readScopedValues(root = document, scope = "modal") {
  return Array.from(root.querySelectorAll("[data-field]")).reduce((acc, field) => {
    const [fieldScope, name] = field.dataset.field.split(":");
    if (fieldScope !== scope || !name) return acc;
    const sourceValue = field.dataset.sourceValue;
    acc[name] = isSampleWorkspaceMode(state.settings.workspace_mode)
      && sourceValue !== undefined
      && field.value === demoDisplayCopy(sourceValue)
      ? sourceValue
      : field.value;
    return acc;
  }, {});
}

function readModalValues(root = document) {
  return readScopedValues(root, "modal");
}

function savePersona(values, personaIdOverride = "") {
  if (!values.name?.trim()) return;
  const personaId = personaIdOverride || modal?.id;
  const isFirstPersona = !personaId && !state.personas.length;
  setState((draft) => {
    if (personaId) {
      const persona = draft.personas.find((item) => item.id === personaId);
      Object.assign(persona, {
        name: values.name.trim(),
        color: values.color || "Teal",
        why_it_matters: values.why_it_matters || "",
        current_vision: values.current_vision || "",
      });
    } else {
      draft.personas.push({
        id: id(),
        name: values.name.trim(),
        color: values.color || defaultPersonaColor(values.name.trim(), draft.personas.length),
        why_it_matters: values.why_it_matters || "",
        current_vision: values.current_vision || "",
      });
    }
    if (isFirstPersona) draft.settings.active_section = "today";
  });
  if (isFirstPersona) setActiveSection("today", { persist: false });
  modal = null;
  render();
}

function saveProject(values, projectIdOverride = "") {
  const personaExists = state.personas.some((persona) => persona.id === values.persona_id);
  if (!values.title?.trim() || !personaExists) return;
  const normalized = {
    title: values.title.trim(),
    persona_id: values.persona_id,
    desired_outcome: values.desired_outcome || "",
  };
  const projectId = projectIdOverride || modal?.id;
  const isFirstProject = !projectId && !state.projects.length;
  setState((draft) => {
    if (projectId) {
      Object.assign(draft.projects.find((item) => item.id === projectId), normalized);
      Object.values(draft.dailyLogs).forEach((log) => {
        log.commitments.forEach((commitment) => {
          if (commitment.project_id === projectId) commitment.persona_id = normalized.persona_id;
        });
      });
      (draft.moveStash || []).forEach((entry) => {
        if (moveStashEntryKind(entry) === "routine") {
          (entry.moves || []).forEach((move) => {
            if (move.project_id === projectId) move.persona_id = normalized.persona_id;
          });
          return;
        }
        if (entry.project_id === projectId) entry.persona_id = normalized.persona_id;
      });
    } else {
      draft.projects.push({
        id: id(),
        ...normalized,
        time_estimate_number: 2,
        time_estimate_unit: "week",
        status: "active",
        created_at: new Date().toISOString(),
        notes: "",
      });
    }
    if (isFirstProject) draft.settings.active_section = "today";
  });
  if (isFirstProject) setActiveSection("today", { persist: false });
  modal = null;
  render();
}

function completeProject(values) {
  const projectId = modal?.id;
  if (!projectId) return;
  setState((draft) => {
    const project = draft.projects.find((item) => item.id === projectId);
    if (!project) return;
    project.status = "complete";
    project.completed_at = new Date().toISOString();
    project.completion_reflection = String(values.completion_reflection || "").trim();
  });
  modal = null;
  render();
}

function saveMove(values, moveIdOverride = "") {
  if (!values.description?.trim()) return;
  if (moveIdOverride || modal?.id) {
    const moveId = moveIdOverride || modal.id;
    const project = state.projects.find((item) => item.id === values.project_id && item.status === "active");
    if (!project) return;
    setState((draft) => {
      const move = draft.dailyLogs[selectedDate]?.commitments?.find((item) => item.id === moveId);
      if (move) {
        move.description = values.description.trim();
        move.project_id = project.id;
        move.persona_id = project.persona_id || "";
        move.points = Number(values.points || move.points || 1);
      }
    });
    modal = null;
    render();
    return;
  }
  if (!values.project_id) return;
  const project = activeProjects().find((item) => item.id === values.project_id);
  if (!project) return;
  const requestedStashEntry = state.moveStash?.find((entry) => entry.id === values.origin_stash_id);
  const usedOriginIds = new Set((getDailyLog().commitments || []).map((move) => move.origin_stash_id).filter(Boolean));
  const stashEntryAvailable = requestedStashEntry
    && activeProjectForMoveStash(requestedStashEntry)
    && !moveStashEntryUsedToday(requestedStashEntry, usedOriginIds);
  const originStashId = stashEntryAvailable ? requestedStashEntry.id : "";
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const now = new Date().toISOString();
    draft.dailyLogs[selectedDate].commitments.push({
      id: id(),
      daily_log_id: selectedDate,
      project_id: values.project_id,
      persona_id: project?.persona_id || "",
      description: values.description.trim(),
      points: Number(values.points || 1),
      completed: false,
      created_at: now,
      origin_stash_id: originStashId,
    });
    if (originStashId) markMoveStashEntryUsed(draft, originStashId, now);
  });
  modal = null;
  render();
}

function saveStashedMove(values) {
  const project = activeProjects().find((item) => item.id === values.project_id);
  if (!values.description?.trim() || !project) return;
  let entryId = "";
  moveStashView = "todo";
  modal = {
    type: "move-stash",
    returnFocusSelector: '[data-action="open-move-stash"]',
  };
  setState((draft) => {
    const entry = upsertMoveStashEntry(draft, {
      project_id: project.id,
      persona_id: project.persona_id || "",
      description: values.description.trim(),
      points: Number(values.points || 1),
    }, {
      idFactory: id,
      kind: "todo",
    });
    entryId = entry.id;
  });
  requestAnimationFrame(() => document.querySelector(`[data-toggle-stashed-move="${cssEscape(entryId)}"]`)?.focus());
}

function createRoutineEditorDraft(routine = null) {
  const firstProject = activeProjects()[0];
  const dailyLog = state.dailyLogs[selectedDate];
  const todayMoves = routine?.id
    ? (dailyLog?.commitments || []).filter((move) => move.origin_stash_id === routine.id)
    : [];
  const skippedToday = routine?.id && (dailyLog?.skipped_routine_ids || []).includes(routine.id);
  return {
    id: routine?.id || "",
    name: routine?.name || "",
    active: routine?.active !== false,
    today_action: skippedToday ? "skip" : todayMoves.length || (routine && moveStashEntryUsedOnDate(routine, selectedDate)) ? "today" : "",
    today_completed: todayMoves.some((move) => move.completed),
    moves: structuredClone(routineMoves(routine)),
    new_move_project_id: firstProject?.id || "",
    new_move_description: "",
    new_move_points: 1,
    error: "",
  };
}

function addRoutineEditorMove() {
  if (!routineEditorDraft) return;
  const project = activeProjects().find((item) => item.id === routineEditorDraft.new_move_project_id);
  const description = String(routineEditorDraft.new_move_description || "").trim();
  if (!project || !description) {
    routineEditorDraft.error = !project ? "Choose an active Project." : "Enter a Move name.";
    render({ autoFocus: false });
    requestAnimationFrame(() => document.querySelector(`[data-field="routine:${project ? "new_move_description" : "new_move_project_id"}"]`)?.focus());
    return;
  }
  routineEditorDraft.moves.push({
    id: id(),
    project_id: project.id,
    persona_id: project.persona_id || "",
    description,
    points: Number(routineEditorDraft.new_move_points || 1),
  });
  routineEditorDraft.new_move_description = "";
  routineEditorDraft.new_move_points = 1;
  routineEditorDraft.error = "";
  render({ autoFocus: false });
  requestAnimationFrame(() => document.querySelector('[data-field="routine:new_move_description"]')?.focus({ preventScroll: true }));
}

function reorderRoutineEditorMove(moveId, offset) {
  if (!routineEditorDraft) return;
  const index = routineEditorDraft.moves.findIndex((move) => move.id === moveId);
  const nextIndex = index + offset;
  if (index < 0 || nextIndex < 0 || nextIndex >= routineEditorDraft.moves.length) return;
  const scrollLeft = document.querySelector(".routine-editor-move-list")?.scrollLeft || 0;
  const [move] = routineEditorDraft.moves.splice(index, 1);
  routineEditorDraft.moves.splice(nextIndex, 0, move);
  render({ autoFocus: false });
  requestAnimationFrame(() => {
    const list = document.querySelector(".routine-editor-move-list");
    if (list) list.scrollLeft = scrollLeft;
    document.querySelector(`[data-routine-editor-move="${cssEscape(moveId)}"]`)?.focus({ preventScroll: true });
  });
}

function reorderRoutineEditorMoveAt(moveId, targetId, placeAfter) {
  if (!routineEditorDraft || moveId === targetId) return;
  const scrollLeft = document.querySelector(".routine-editor-move-list")?.scrollLeft || 0;
  const sourceIndex = routineEditorDraft.moves.findIndex((move) => move.id === moveId);
  if (sourceIndex < 0) return;
  const [move] = routineEditorDraft.moves.splice(sourceIndex, 1);
  const targetIndex = routineEditorDraft.moves.findIndex((candidate) => candidate.id === targetId);
  if (targetIndex < 0) {
    routineEditorDraft.moves.splice(sourceIndex, 0, move);
    return;
  }
  routineEditorDraft.moves.splice(targetIndex + (placeAfter ? 1 : 0), 0, move);
  render({ autoFocus: false });
  requestAnimationFrame(() => {
    const list = document.querySelector(".routine-editor-move-list");
    if (list) list.scrollLeft = scrollLeft;
  });
}

function removeRoutineEditorMove(moveId) {
  if (!routineEditorDraft) return;
  const index = routineEditorDraft.moves.findIndex((move) => move.id === moveId);
  if (index < 0) return;
  routineEditorDraft.moves.splice(index, 1);
  render({ autoFocus: false });
  requestAnimationFrame(() => {
    const moves = document.querySelectorAll("[data-routine-editor-move]");
    (moves[Math.min(index, moves.length - 1)] || document.querySelector('[data-action="routine-add-move"]'))?.focus({ preventScroll: true });
  });
}

function saveRoutine() {
  if (!routineEditorDraft) return;
  const name = String(routineEditorDraft.name || "").trim();
  if (!name || !routineEditorDraft.moves.length) {
    routineEditorDraft.error = !name ? "Enter a routine name." : "Add at least one Move.";
    render({ autoFocus: false });
    requestAnimationFrame(() => document.querySelector(!name ? '[data-field="routine:name"]' : '[data-field="routine:new_move_description"]')?.focus());
    return;
  }
  const savedId = routineEditorDraft.id || id();
  const now = new Date().toISOString();
  const todayAction = routineEditorDraft.today_action;
  const nextRoutine = {
    id: savedId,
    kind: "routine",
    name,
    active: routineEditorDraft.active !== false,
    moves: routineEditorDraft.moves.map((move) => ({
      id: move.id || id(),
      project_id: move.project_id || "",
      persona_id: move.persona_id || state.projects.find((project) => project.id === move.project_id)?.persona_id || "",
      description: String(move.description || "").trim(),
      points: Number(move.points || 1),
    })),
    created_at: state.moveStash.find((entry) => entry.id === savedId)?.created_at || now,
    updated_at: now,
    last_used_at: state.moveStash.find((entry) => entry.id === savedId)?.last_used_at || "",
  };
  const currentDailyLog = getDailyLog();
  const currentRoutineMoves = currentDailyLog.commitments.filter((move) => move.origin_stash_id === savedId);
  if (todayAction === "today" && !currentRoutineMoves.length && !moveStashEntryUsedOnDate(nextRoutine, selectedDate)) {
    const addedPoints = routineMoves(nextRoutine).reduce((sum, move) => sum + Number(move.points || 0), 0);
    const capacityStatus = dailyCapacityAdditionStatus(addedPoints, currentDailyLog);
    if (!capacityStatus.allowed) {
      routineEditorDraft.error = capacityStatus.message;
      render({ autoFocus: false });
      requestAnimationFrame(() => document.querySelector('[data-action="routine-save"]')?.focus({ preventScroll: true }));
      return;
    }
  }
  moveStashView = "routine";
  moveStashCapacityMessage = "";
  routineEditorDraft = null;
  modal = { type: "move-stash", returnFocusSelector: '[data-action="open-move-stash"]' };
  setState((draft) => {
    const existingIndex = (draft.moveStash || []).findIndex((entry) => entry.id === savedId);
    if (existingIndex >= 0) draft.moveStash.splice(existingIndex, 1, nextRoutine);
    else draft.moveStash.push(nextRoutine);
    const dailyLog = draft.dailyLogs[selectedDate] ||= normalizeDailyLog({}, selectedDate);
    const savedMoves = dailyLog.commitments.filter((move) => move.origin_stash_id === savedId);
    if (todayAction === "today") {
      dailyLog.skipped_routine_ids = (dailyLog.skipped_routine_ids || []).filter((routineId) => routineId !== savedId);
      if (!savedMoves.length && !moveStashEntryUsedOnDate(nextRoutine, selectedDate)) {
        const moves = copyRoutineMovesForDate(nextRoutine, selectedDate, { idFactory: id, now });
        dailyLog.commitments.push(...moves);
        syncDailyLogCapacity(dailyLog, draft.settings.typical_daily_capacity);
        markMoveStashEntryUsed(draft, savedId, now);
        if (!dailyLog.first_move_id && moves.length) {
          dailyLog.first_move_id = moves[0].id;
          dailyLog.first_action = moves[0].description;
        }
      }
    }
    if (todayAction === "skip" && !savedMoves.some((move) => move.completed)) {
      const removedIds = new Set(savedMoves.map((move) => move.id));
      dailyLog.commitments = dailyLog.commitments.filter((move) => !removedIds.has(move.id));
      dailyLog.skipped_routine_ids ||= [];
      if (!dailyLog.skipped_routine_ids.includes(savedId)) dailyLog.skipped_routine_ids.push(savedId);
      if (moveStashEntryUsedOnDate(nextRoutine, selectedDate)) nextRoutine.last_used_at = "";
      const nextMove = dailyLog.commitments.find((move) => !move.completed) || dailyLog.commitments[0];
      dailyLog.first_move_id = nextMove?.id || "";
      dailyLog.first_action = nextMove?.description || "";
      syncDailyLogCapacity(dailyLog, draft.settings.typical_daily_capacity);
    }
  });
  requestAnimationFrame(() => document.querySelector(`[data-routine-card="${cssEscape(savedId)}"] [data-edit-routine]`)?.focus());
}

function toggleRoutineActive(routineId, focusElement) {
  const trigger = focusElement?.matches?.("[data-routine-schedule-trigger]")
    ? focusElement
    : document.querySelector(`[data-routine-schedule-trigger="${cssEscape(routineId)}"]`);
  const previousWidth = trigger?.getBoundingClientRect().width;
  setStatePreservingFocus((draft) => {
    const routine = (draft.moveStash || []).find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
    if (routine) routine.active = routine.active === false;
  }, focusElement);
  animateRoutineScheduleWidth(routineId, previousWidth);
}

function animateRoutineScheduleWidth(routineId, previousWidth) {
  if (!previousWidth || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  requestAnimationFrame(() => {
    const trigger = document.querySelector(`[data-routine-schedule-trigger="${cssEscape(routineId)}"]`);
    const nextWidth = trigger?.getBoundingClientRect().width;
    if (!trigger || !nextWidth || Math.abs(nextWidth - previousWidth) < 1) return;
    trigger.animate(
      { width: [`${previousWidth}px`, `${nextWidth}px`] },
      { duration: 190, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  });
}

function setMoveCompletionFromModal(commitmentId, completed) {
  modal = null;
  if (completed) {
    completeTodayMove(commitmentId);
    return;
  }
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const log = draft.dailyLogs[selectedDate];
    const move = log?.commitments?.find((item) => item.id === commitmentId);
    if (!move) return;
    move.completed = false;
    move.completed_at = "";
    log.commitments = movesByProgressOrder(log.commitments);
  });
  requestAnimationFrame(() => document.querySelector(`[data-open-move="${cssEscape(commitmentId)}"]`)?.focus());
}

function stashCommitment(commitmentId) {
  modal = null;
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const log = draft.dailyLogs[selectedDate];
    const move = log?.commitments?.find((item) => item.id === commitmentId);
    if (!move) return;
    upsertMoveStashEntry(draft, move, {
      sourceDate: selectedDate,
      idFactory: id,
      kind: "todo",
    });
    log.commitments = log.commitments.filter((item) => item.id !== commitmentId);
    const nextMove = log.commitments.find((item) => !item.completed) || log.commitments[0];
    log.first_move_id = nextMove?.id || "";
    log.first_action = nextMove?.description || "";
  });
  requestAnimationFrame(() => document.querySelector('[data-action="open-move-stash"]')?.focus());
}

function addStashedMoveToToday(stashId) {
  const stashEntry = state.moveStash?.find((entry) => entry.id === stashId);
  const project = activeProjectForMoveStash(stashEntry);
  if (!stashEntry || moveStashEntryKind(stashEntry) !== "todo" || !project || moveStashEntryUsedToday(stashEntry)) return;
  const focusSelector = `[data-toggle-stashed-move="${cssEscape(stashId)}"]`;
  if (!preflightMoveStashCapacityAddition(Number(stashEntry.points || 1), focusSelector)) return;
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const entry = draft.moveStash.find((item) => item.id === stashId);
    const log = draft.dailyLogs[selectedDate];
    if (!entry || !log || moveStashEntryUsedOnDate(entry, selectedDate) || log.commitments.some((move) => move.origin_stash_id === stashId)) return;
    const now = new Date().toISOString();
    const move = copyMoveForDate(
      entry,
      selectedDate,
      { moveId: "", date: "", stashId: entry.id },
      id,
      now,
    );
    move.persona_id = project.persona_id || entry.persona_id || "";
    log.commitments.push(move);
    syncDailyLogCapacity(log, draft.settings.typical_daily_capacity);
    entry.last_used_at = now;
    if (!log.first_move_id) {
      log.first_move_id = move.id;
      log.first_action = move.description;
    }
  });
  settleStashedMoveToggle(stashId);
}

function skipStashedMoveForToday(stashId) {
  const log = state.dailyLogs[selectedDate];
  const todayMoves = (log?.commitments || []).filter((move) => move.origin_stash_id === stashId);
  if (!todayMoves.length || todayMoves.some((move) => move.completed)) return;
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const entry = draft.moveStash.find((item) => item.id === stashId && moveStashEntryKind(item) === "todo");
    const dailyLog = draft.dailyLogs[selectedDate];
    if (!entry || !dailyLog) return;
    const savedMoves = dailyLog.commitments.filter((move) => move.origin_stash_id === stashId);
    if (!savedMoves.length || savedMoves.some((move) => move.completed)) return;
    const removedIds = new Set(savedMoves.map((move) => move.id));
    dailyLog.commitments = dailyLog.commitments.filter((move) => !removedIds.has(move.id));
    if (moveStashEntryUsedOnDate(entry, selectedDate)) entry.last_used_at = "";
    const nextMove = dailyLog.commitments.find((move) => !move.completed) || dailyLog.commitments[0];
    dailyLog.first_move_id = nextMove?.id || "";
    dailyLog.first_action = nextMove?.description || "";
    syncDailyLogCapacity(dailyLog, draft.settings.typical_daily_capacity);
  });
  settleStashedMoveToggle(stashId);
}

function settleStashedMoveToggle(stashId) {
  requestAnimationFrame(() => {
    const row = document.querySelector(`[data-toggle-stashed-move="${cssEscape(stashId)}"]`);
    row?.focus({ preventScroll: true });
    if (!row || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    row.querySelector("[data-stashed-move-action]")?.animate(
      [
        { opacity: 0.35, transform: "translateY(2px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 160, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  });
}

function addRoutineToToday(routineId, options = {}) {
  const routine = state.moveStash?.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
  const currentRoutineMoves = (state.dailyLogs[selectedDate]?.commitments || [])
    .filter((move) => move.origin_stash_id === routineId);
  const canRepeat = routineHasCompletedRun(routine, currentRoutineMoves)
    && !currentRoutineMoves.some((move) => !move.completed);
  if (
    !routine
    || !routineAvailable(routine)
    || (options.allowRepeat ? !canRepeat : moveStashEntryUsedToday(routine))
  ) return;
  const addedPoints = routineMoves(routine).reduce((sum, move) => sum + Number(move.points || 0), 0);
  const focusSelector = `[data-routine-schedule-trigger="${cssEscape(routineId)}"]`;
  if (!preflightMoveStashCapacityAddition(addedPoints, focusSelector)) return;
  clearTimeout(moveStashRoutineFeedbackTimer);
  recentMoveStashRoutineId = routineId;
  moveStashRoutineFeedbackTimer = setTimeout(() => {
    if (recentMoveStashRoutineId !== routineId) return;
    recentMoveStashRoutineId = "";
    document.querySelector(`[data-routine-card="${cssEscape(routineId)}"]`)?.classList.remove("move-added");
  }, RITUAL_MOVE_ADDED_FEEDBACK_DURATION);
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const source = draft.moveStash.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
    const log = draft.dailyLogs[selectedDate];
    if (!source || !log) return;
    const savedRoutineMoves = log.commitments.filter((move) => move.origin_stash_id === routineId);
    const repeatAllowed = routineHasCompletedRun(source, savedRoutineMoves)
      && !savedRoutineMoves.some((move) => !move.completed);
    const alreadyUsed = moveStashEntryUsedOnDate(source, selectedDate) || savedRoutineMoves.length > 0;
    if (options.allowRepeat ? !repeatAllowed : alreadyUsed) return;
    const now = new Date().toISOString();
    const moves = copyRoutineMovesForDate(source, selectedDate, { idFactory: id, now });
    if (!moves.length || moves.some((move) => !activeProjects().some((project) => project.id === move.project_id))) return;
    log.commitments.push(...moves);
    syncDailyLogCapacity(log, draft.settings.typical_daily_capacity);
    log.skipped_routine_ids = (log.skipped_routine_ids || []).filter((id) => id !== routineId);
    markMoveStashEntryUsed(draft, routineId, now);
    const currentFirstMove = log.commitments.find((move) => move.id === log.first_move_id);
    if (!log.first_move_id || !currentFirstMove || currentFirstMove.completed) {
      log.first_move_id = moves[0].id;
      log.first_action = moves[0].description;
    }
  });
  requestAnimationFrame(() => {
    const nextAction = document.querySelector(`[data-routine-schedule-trigger="${cssEscape(routineId)}"]`)
      || document.querySelector("[data-move-stash-new]");
    nextAction?.focus();
  });
}

function skipSavedRoutineForToday(routineId) {
  const routine = state.moveStash?.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
  const log = state.dailyLogs[selectedDate];
  const routineMovesToday = (log?.commitments || []).filter((move) => move.origin_stash_id === routineId);
  if (!routine || routineMovesToday.some((move) => move.completed)) return;
  moveStashCapacityMessage = "";
  pendingAllMovesCompletion = null;
  setState((draft) => {
    const source = draft.moveStash.find((entry) => entry.id === routineId && moveStashEntryKind(entry) === "routine");
    const dailyLog = draft.dailyLogs[selectedDate];
    if (!source || !dailyLog) return;
    const savedMoves = dailyLog.commitments.filter((move) => move.origin_stash_id === routineId);
    if (savedMoves.some((move) => move.completed)) return;
    const removedIds = new Set(savedMoves.map((move) => move.id));
    dailyLog.commitments = dailyLog.commitments.filter((move) => !removedIds.has(move.id));
    dailyLog.skipped_routine_ids ||= [];
    if (!dailyLog.skipped_routine_ids.includes(routineId)) dailyLog.skipped_routine_ids.push(routineId);
    if (moveStashEntryUsedOnDate(source, selectedDate)) source.last_used_at = "";
    const nextMove = dailyLog.commitments.find((move) => !move.completed) || dailyLog.commitments[0];
    dailyLog.first_move_id = nextMove?.id || "";
    dailyLog.first_action = nextMove?.description || "";
    syncDailyLogCapacity(dailyLog, draft.settings.typical_daily_capacity);
  });
  requestAnimationFrame(() => {
    document.querySelector(`[data-routine-schedule-trigger="${cssEscape(routineId)}"]`)?.focus({ preventScroll: true });
  });
}

function deleteStashedMove(stashId) {
  modal = {
    type: "move-stash",
    returnFocusSelector: '[data-action="open-move-stash"]',
  };
  setState((draft) => {
    draft.moveStash = (draft.moveStash || []).filter((entry) => entry.id !== stashId);
  });
}

function stageAllMovesCompletion(commitmentId, shouldComplete = true) {
  pendingAllMovesCompletion = null;
  if (!shouldComplete || activeSection !== "today" || activeRitual || modal) return false;
  const moves = state.dailyLogs[selectedDate]?.commitments || [];
  const move = moves.find((item) => item.id === commitmentId);
  const incompleteMoves = moves.filter((item) => !item.completed);
  if (!move || move.completed || incompleteMoves.length !== 1 || incompleteMoves[0].id !== commitmentId) return false;
  pendingAllMovesCompletion = {
    date: selectedDate,
    moveId: commitmentId,
    startedAt: performance.now(),
    announced: false,
  };
  return true;
}

function toggleCommitmentComplete(commitmentId, checked, focusElement) {
  stageAllMovesCompletion(commitmentId, checked);
  pendingTodayFlowTransition = captureTodayFlowTransition();
  setStatePreservingFocus((draft) => {
    const log = draft.dailyLogs[selectedDate];
    const commitment = log.commitments.find((item) => item.id === commitmentId);
    if (commitment) {
      commitment.completed = checked;
      commitment.completed_at = checked ? new Date().toISOString() : "";
    }
    log.commitments = movesByProgressOrder(log.commitments);
    if (activeRitual) {
      const draftCommitment = ritualDraft.commitments?.find((item) => item.id === commitmentId);
      if (draftCommitment) draftCommitment.completed = checked;
    }
  }, focusElement);
}

function completeTodayMove(commitmentId) {
  const completesAllMoves = stageAllMovesCompletion(commitmentId);
  pendingTodayFlowTransition = captureTodayFlowTransition();
  setState((draft) => {
    const moves = draft.dailyLogs[selectedDate].commitments;
    const move = moves.find((item) => item.id === commitmentId);
    if (move) {
      move.completed = true;
      move.completed_at = new Date().toISOString();
    }
    draft.dailyLogs[selectedDate].commitments = movesByProgressOrder(moves);
  });
  requestAnimationFrame(() => {
    const focusTarget = completesAllMoves
      ? document.querySelector("[data-all-moves-complete-status]")
      : document.querySelector("[data-primary-focus-action]");
    focusTarget?.focus({ preventScroll: true });
  });
}

function deferTodayMove(commitmentId) {
  pendingTodayFlowTransition = captureTodayFlowTransition();
  setState((draft) => {
    const log = draft.dailyLogs[selectedDate];
    const moves = log.commitments;
    const index = moves.findIndex((move) => move.id === commitmentId);
    if (index < 0) return;
    const [move] = moves.splice(index, 1);
    moves.push(move);
    const nextMove = moves.find((item) => !item.completed);
    log.first_move_id = nextMove?.id || "";
    log.first_action = nextMove?.description || "";
  });
  requestAnimationFrame(() => document.querySelector("[data-primary-focus-action]")?.focus());
}

function deleteCommitment(commitmentId) {
  setState((draft) => {
    const log = draft.dailyLogs[selectedDate];
    log.commitments = log.commitments.filter((commitment) => commitment.id !== commitmentId);
    const nextMove = log.commitments.find((move) => !move.completed) || log.commitments[0];
    log.first_move_id = nextMove?.id || "";
    log.first_action = nextMove?.description || "";
  });
}

function deletePersona(personaId) {
  setState((draft) => {
    draft.personas = draft.personas.filter((persona) => persona.id !== personaId);
  });
  modal = null;
  render();
}

function deleteProject(projectId) {
  setState((draft) => {
    draft.projects = draft.projects.filter((project) => project.id !== projectId);
  });
  modal = null;
  render();
}

function resetLocalData() {
  if (DEMO_SITE) {
    setWorkspaceMode("demo", { showIntro: true });
    return;
  }
  clearAppStorage();
  state = structuredClone(sampleState);
  selectedDate = today();
  setActiveSection("today", { persist: false });
  resetWorkspaceTransientState();
  saveState();
  render();
}

function resetWorkspaceTransientState() {
  calendarRequestGeneration += 1;
  pendingAllMovesCompletion = null;
  dateRolloverPending = false;
  moveStashView = "todo";
  moveStashQuery = "";
  modal = null;
  activeRitual = null;
  ritualStep = 0;
  ritualDraft = {};
  onboardingWaveColorPreview = "";
  onboardingViewStage = "";
  onboardingDrafts = {};
  calendarState = { status: "idle", events: [], error: "", providerErrors: [] };
}

function setWorkspaceMode(mode, options = {}) {
  if (DEMO_SITE && mode !== "demo") return;
  if (!WORKSPACE_MODES.includes(mode)) return;
  const currentMode = state.settings.workspace_mode;
  const personaSymbolsPreference = state.settings.persona_symbols_enabled === true;
  const languagePreference = currentLanguage();
  const readingLevelPreference = currentReadingLevel();
  if (mode === currentMode && mode === "saved") return;
  if (currentMode === "saved" && mode !== "saved") {
    localStorage.setItem(USER_DATA_KEY, JSON.stringify({
      ...state,
      settings: {
        ...state.settings,
        demo_mode: false,
        workspace_mode: "saved",
      },
    }));
  }
  if (mode === "demo") {
    selectedDate = today();
    demoCalendarUpcomingStarts.delete(selectedDate);
    state = createDemoState(selectedDate, { showIntro: DEMO_SITE && Boolean(options.showIntro) });
  } else if (mode === "morning") {
    selectedDate = today();
    demoCalendarUpcomingStarts.delete(selectedDate);
    state = createMorningState(selectedDate);
  } else if (mode === "onboarding") {
    state = createOnboardingState();
  } else {
    const stored = localStorage.getItem(USER_DATA_KEY);
    if (stored) {
      try {
        state = normalizeState(JSON.parse(stored));
      } catch {
        state = structuredClone(sampleState);
      }
    } else {
      state = structuredClone(sampleState);
    }
    state.settings.demo_mode = false;
    state.settings.workspace_mode = "saved";
  }
  state.settings.persona_symbols_enabled = personaSymbolsPreference;
  state.settings.language = languagePreference;
  state.settings.reading_level = readingLevelPreference;
  const destinationSection = mode === "demo" || mode === "morning" || mode === "onboarding" ? "today" : activeSection;
  setActiveSection(destinationSection, { persist: false });
  resetWorkspaceTransientState();
  saveState();
  render({ autoFocus: false });
  if (destinationSection === "settings") {
    requestAnimationFrame(() => {
      document.querySelector(`[data-workspace-mode][value="${mode}"]`)?.focus({ preventScroll: true });
    });
  }
}

function clearAppStorage() {
  if (DEMO_SITE) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  Object.keys(localStorage)
    .filter((key) => key.startsWith("tsunami-") || key.startsWith("slowmo-") || key.startsWith("rudio-") || key.startsWith("productivity-flow-"))
    .forEach((key) => localStorage.removeItem(key));
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `skwim-${today()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}

async function importJson(event) {
  if (DEMO_SITE) return;
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    state = normalizeState(JSON.parse(await file.text()));
    state.settings.workspace_mode = "saved";
    state.settings.demo_mode = false;
    selectedDate = today();
    resetWorkspaceTransientState();
    saveState();
    render();
  } catch {
    alert(localizedCopy("That JSON file could not be imported."));
  } finally {
    event.target.value = "";
  }
}

function weekRange() {
  const end = byDate(selectedDate);
  const start = new Date(end);
  start.setDate(start.getDate() - 6);
  return [iso(start), iso(end)];
}

function dateOffset(date, days) {
  const value = byDate(date);
  value.setDate(value.getDate() + days);
  return iso(value);
}

function previousMonthKey() {
  const value = byDate(selectedDate);
  value.setMonth(value.getMonth() - 1);
  return monthKey(iso(value));
}

function weeklySummary(start, end) {
  const logs = Object.values(state.dailyLogs).filter((log) => log.date >= start && log.date <= end);
  const projectPoints = summarizeCompletedByProject(start, end);
  const projectEntries = Object.entries(projectPoints).sort((a, b) => b[1] - a[1]);
  return {
    progress_by_persona: personaSummaryText(summarizeCompletedByPersona(start, end)),
    progress_by_project: projectSummaryText(projectPoints),
    how_the_basics_went: maintenanceSummary(logs),
    days_reflected: logs.filter((log) => log.evening_completed).length,
    typical_daily_capacity: average(logs.map((log) => log.planned_capacity_points)),
    most_active_project: projectEntries[0] ? state.projects.find((project) => project.id === projectEntries[0][0])?.title || projectEntries[0][0] : "None",
    quietest_project: projectEntries.at(-1) ? state.projects.find((project) => project.id === projectEntries.at(-1)[0])?.title || projectEntries.at(-1)[0] : "None",
  };
}

function monthlySummary(month) {
  const start = `${month}-01`;
  const end = `${month}-31`;
  const logs = Object.values(state.dailyLogs).filter((log) => log.date >= start && log.date <= end);
  return {
    progress_by_persona: personaSummaryText(summarizeCompletedByPersona(start, end)),
    progress_by_project: projectSummaryText(summarizeCompletedByProject(start, end)),
    current_projects: activeProjects().map((project) => project.title).join(", ") || "No active Projects",
    how_the_basics_went: maintenanceSummary(logs),
    weekly_highlights: Object.entries(state.weeklyReflections).filter(([key]) => key.startsWith(month)).map(([, value]) => value.summary || value.pattern).filter(Boolean),
  };
}

function summarizeCompletedByPersona(start, end) {
  return summarizeCompleted(start, end, (commitment) => commitment.persona_id || state.projects.find((project) => project.id === commitment.project_id)?.persona_id || "unassigned");
}

function summarizeCompletedByProject(start, end) {
  return summarizeCompleted(start, end, (commitment) => commitment.project_id || "Unassigned");
}

function summarizeCompleted(start, end, keyFn) {
  return Object.values(state.dailyLogs).reduce((acc, log) => {
    if (log.date < start || log.date > end) return acc;
    log.commitments
      .filter((commitment) => commitment.completed)
      .forEach((commitment) => {
        const key = keyFn(commitment);
        acc[key] = (acc[key] || 0) + Number(commitment.points || 0);
      });
    return acc;
  }, {});
}

function summaryText(summary) {
  const entries = Object.entries(summary);
  return entries.length ? entries.map(([key, value]) => `${key}: ${value}`).join("; ") : "No completed points yet";
}

function personaSummaryText(summary) {
  const entries = Object.entries(summary);
  return entries.length ? entries.map(([key, value]) => `${personaName(key)}: ${value}`).join("; ") : "No completed points yet";
}

function projectSummaryText(summary) {
  const entries = Object.entries(summary);
  return entries.length ? entries.map(([key, value]) => `${state.projects.find((project) => project.id === key)?.title || key}: ${value}`).join("; ") : "No completed points yet";
}

function maintenanceSummary(logs) {
  if (!logs.length) return "No maintenance ratings yet";
  const counts = { green: 0, yellow: 0, red: 0 };
  logs.forEach((log) => {
    [log.maintenance_body_color, log.maintenance_obligations_color, log.maintenance_relationships_color].forEach((color) => {
      counts[color] += 1;
    });
  });
  return `Green ${counts.green}, yellow ${counts.yellow}, red ${counts.red}`;
}

function average(values) {
  const filtered = values.filter((value) => Number.isFinite(Number(value)));
  return filtered.length ? Math.round(filtered.reduce((sum, value) => sum + Number(value), 0) / filtered.length) : 0;
}

function topEntry(summary) {
  return Object.entries(summary).sort((a, b) => b[1] - a[1])[0];
}

function dailySummary(log) {
  return `${completedPoints(log)} of ${plannedPoints(log)} planned points completed. What felt worthwhile: ${sentenceFragment(log.reflection_most_value || "not captured")} First tomorrow: ${sentenceFragment(log.reflection_first_tomorrow || "not set")}`;
}

function reflectionLabel(label) {
  return {
    pattern: "what stood out",
    value: "what worked",
    attention: "what needs attention",
    simplify: "what should change",
    alignment: "looking ahead",
    start: "start",
    stop: "stop",
    finish: "finish",
    summary: "summary",
  }[label] || label.replaceAll("_", " ");
}

function sentenceFragment(value) {
  const text = String(value || "").trim();
  return /[.!?]$/.test(text) ? `${text} ` : `${text}. `;
}

function fieldLabel(label, options = {}) {
  const marker = options.required ? `<span class="field-required-mark" aria-hidden="true">*</span>` : "";
  return `<span class="field-label">${escapeHtml(label)}${marker}</span>`;
}

function input(field, label, value, type = "text", options = {}) {
  const placeholder = options.placeholder ? ` placeholder="${escapeAttr(options.placeholder)}"` : "";
  const list = options.list ? ` list="${escapeAttr(options.list)}"` : "";
  const labelClass = options.labelClass ? ` class="${escapeAttr(options.labelClass)}"` : "";
  const inputClass = options.inputClass ? ` class="${escapeAttr(options.inputClass)}"` : "";
  return `<label${labelClass}>${fieldLabel(label, { required: true })}<input${inputClass} type="${type}" value="${escapeAttr(demoDisplayCopy(value))}" data-source-value="${escapeAttr(value)}" data-field="${field}"${placeholder}${list} required aria-required="true" /></label>`;
}

function textarea(field, label, value, options = {}) {
  const placeholder = options.placeholder ? ` placeholder="${escapeAttr(options.placeholder)}"` : "";
  return `<label>${fieldLabel(label, options)}<textarea data-field="${field}" data-source-value="${escapeAttr(value)}"${placeholder}>${escapeHtml(demoDisplayCopy(value))}</textarea></label>`;
}

function select(field, label, value, options) {
  return selectHtml(field, label, value, options.map((option) => `<option value="${escapeAttr(option)}">${escapeHtml(option)}</option>`).join(""));
}

function selectHtml(field, label, value, optionsHtml, options = {}) {
  const required = options.required ? ` required aria-required="true"` : "";
  return `<label>${fieldLabel(label, { required: options.required, optional: options.optional })}<select data-field="${field}" data-selected="${escapeAttr(value)}"${required}>${optionsHtml}</select></label>`;
}

function personaSelect(field, label, value) {
  const personas = state.personas;
  const selected = personas.find((persona) => persona.id === value) || personas[0] || {
    id: value,
    name: personaName(value),
    color: "Teal",
  };
  return `
    <label class="persona-select-field">${fieldLabel(label, { required: true })}
      <div class="persona-select" data-persona-select>
        <input type="hidden" value="${escapeAttr(selected.id)}" data-field="${field}" />
        <button class="persona-select-trigger" type="button" data-persona-select-trigger aria-haspopup="listbox" aria-expanded="false" aria-required="true">
          ${renderPersonaIdentityCue(selected.color, "bar")}
          <strong data-user-copy>${escapeHtml(selected.name)}</strong>
          <span class="persona-select-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="persona-select-menu" data-persona-select-menu role="listbox" aria-label="${escapeAttr(label)}" hidden>
          ${personas.map((persona) => `
            <button type="button" role="option" aria-selected="${persona.id === selected.id}" data-persona-option="${escapeAttr(persona.id)}" data-persona-name="${escapeAttr(persona.name)}" data-persona-color="${escapeAttr(persona.color)}" data-persona-color-class="${colorClass(persona.color)}">
              ${renderPersonaIdentityCue(persona.color, "bar")}
              <strong data-user-copy>${escapeHtml(persona.name)}</strong>
            </button>
          `).join("")}
        </div>
      </div>
    </label>
  `;
}

function projectSelect(field, label, value, personaId = "", options = {}) {
  const projects = activeProjects().filter((project) => !personaId || project.persona_id === personaId);
  const selected = projects.find((project) => project.id === value) || projects[0];
  const projectsByPersona = projects.reduce((groups, project) => {
    const groupId = project.persona_id || "unassigned";
    if (!groups.has(groupId)) groups.set(groupId, []);
    groups.get(groupId).push(project);
    return groups;
  }, new Map());
  const personaOrder = [
    ...state.personas.map((persona) => persona.id),
    ...projects.map((project) => project.persona_id || "unassigned"),
  ].filter((groupId, index, groupIds) => groupIds.indexOf(groupId) === index && projectsByPersona.has(groupId));
  const selectedMarker = selected
    ? renderPersonaIdentityCue(personaColor(selected.persona_id), "bar")
    : `<span class="persona-select-placeholder-marker" aria-hidden="true"></span>`;
  const selectControl = `
      <div class="persona-select" data-project-select${options.newProjectAction ? ` data-project-select-label="${escapeAttr(label)}"` : ""}>
        <input type="hidden" value="${escapeAttr(selected?.id || "")}" data-field="${field}" />
        <button class="persona-select-trigger${options.hideChevron ? " without-chevron" : ""}" type="button" data-project-select-trigger aria-haspopup="listbox" aria-expanded="false" aria-required="true"${options.newProjectAction ? ` aria-label="${escapeAttr(`${label}: ${selected?.title || "No active Projects"}`)}"` : ""}>
          ${selectedMarker}
          <strong ${selected ? "data-user-copy" : ""}>${escapeHtml(selected?.title || "No active Projects")}</strong>
          ${options.hideChevron ? "" : `<span class="persona-select-chevron" aria-hidden="true">▾</span>`}
        </button>
        <div class="persona-select-menu project-select-menu" data-project-select-menu role="listbox" aria-label="${escapeAttr(label)}" hidden>
          ${personaOrder.map((groupId) => {
            const groupName = personaName(groupId);
            const groupColor = personaColor(groupId);
            return `
              <div class="project-select-group ${colorClass(groupColor)}" role="group" aria-label="${escapeAttr(groupName)}" ${getPersona(groupId) ? "data-user-copy" : ""}>
                <div class="project-select-group-heading" aria-hidden="true">
                  ${renderPersonaIdentityCue(groupColor, "dot")}
                  <strong ${getPersona(groupId) ? "data-user-copy" : ""}>${escapeHtml(groupName)}</strong>
                </div>
                ${projectsByPersona.get(groupId).map((project) => `
                  <button class="project-select-option" type="button" role="option" aria-selected="${project.id === selected.id}" data-project-option="${escapeAttr(project.id)}" data-project-name="${escapeAttr(project.title)}" data-project-color="${escapeAttr(groupColor)}" data-project-color-class="${colorClass(groupColor)}">
                    <strong data-user-copy>${escapeHtml(project.title)}</strong>
                  </button>
                `).join("")}
              </div>
            `;
          }).join("") || `<span class="persona-select-empty">Create an active Project for this Persona.</span>`}
        </div>
      </div>`;
  if (options.newProjectAction) {
    return `
      <div class="persona-select-field planning-project-select-field">
        <div class="planning-field-heading">
          ${fieldLabel(label, { required: true })}
          <button class="planning-field-action" type="button" data-action="ritual-new-project" aria-label="New Project"><span aria-hidden="true">+</span> New</button>
        </div>
        ${selectControl}
      </div>
    `;
  }
  return `
    <label class="persona-select-field">${fieldLabel(label, { required: true })}
      ${selectControl}
    </label>
  `;
}

function colorChoiceGroup(field, label, value, colors) {
  return `
    <div class="color-choice-field">
      <span class="color-choice-label">${escapeHtml(label)}</span>
      <input type="hidden" value="${escapeAttr(value)}" data-field="${field}" />
      <div class="color-choice-grid" role="radiogroup" aria-label="${escapeAttr(label)}">
        ${colors.map((color) => `
          <button class="color-choice ${colorClass(color)} ${value === color ? "selected" : ""}" type="button" data-color-field="${field}" data-color-choice="${escapeAttr(color)}" role="radio" aria-label="${escapeAttr(color)}" aria-checked="${value === color}" style="--color-choice-preview:${escapeAttr(DOMAIN_COLOR_VALUES[String(color).toLowerCase()] || "#eef1f2")}">
            ${renderPersonaIdentityCue(color, "chooser")}
            <strong>${escapeHtml(color)}</strong>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function updateOnboardingPersonaCuePreview(color) {
  document.querySelectorAll(".onboarding-persona-cue-preference [data-persona-cue-preview]").forEach((preview) => {
    const usesSymbols = preview.dataset.personaCueMode === "legible";
    preview.innerHTML = renderMoveGlyph(
      { points: 3 },
      null,
      {
        color,
        className: "persona-cue-move-example",
        symbolCue: usesSymbols ? "crest" : "ring",
        symbolsEnabled: usesSymbols,
      },
    );
  });
}

function setPointValue(field, value) {
  const inputEl = document.querySelector(`[data-field="${field}"]`);
  if (inputEl) inputEl.value = value;
  if (field.startsWith("modal:")) updateField(field, value);
  if (field.startsWith("ritual:")) {
    ritualDraft[field.split(":")[1]] = value;
    if (field === "ritual:planned_capacity_points") ritualDraft.capacity_level = "custom";
    saveState();
  }
  if (field.startsWith("routine:") && routineEditorDraft) {
    routineEditorDraft[field.split(":")[1]] = value;
    routineEditorDraft.error = "";
  }
  document.querySelectorAll(`[data-point-field="${field}"]`).forEach((choice) => {
    const selected = Number(choice.dataset.pointValue) === Number(value);
    choice.classList.toggle("selected", selected);
    choice.setAttribute("aria-checked", String(selected));
  });
}

function focusAfterPointSelection(element) {
  const modalSubmit = element.closest(".modal")?.querySelector('button[type="submit"]');
  const addMove = element.closest(".planning-move-composer, .expanded-project-body")?.querySelector('[data-action="ritual-add-commitment"]');
  const addRoutineMove = element.closest(".routine-editor-composer")?.querySelector('[data-action="routine-add-move"]');
  requestAnimationFrame(() => (modalSubmit || addMove || addRoutineMove)?.focus());
}

function projectOptions(personaId = "", selected = "") {
  const projects = activeProjects().filter((project) => !personaId || project.persona_id === personaId);
  const options = projects.map((project) => `<option value="${escapeAttr(project.id)}" data-user-copy>${escapeHtml(project.title)}</option>`);
  if (!options.length) options.push(`<option value="" disabled>No active Projects</option>`);
  if (selected && !projects.some((project) => project.id === selected)) {
    const project = state.projects.find((item) => item.id === selected);
    options.unshift(`<option value="${escapeAttr(selected)}" data-user-copy>${escapeHtml(project?.title || selected)}</option>`);
  }
  return options.join("");
}

function colorClass(color = "Teal") {
  return `project-${color.toLowerCase()}`;
}

function recordShortcut(event, shortcutKey) {
  if (event.key === "Tab") return;
  event.preventDefault();
  event.stopPropagation();
  const combo = comboFromEvent(event);
  if (!combo) return;
  persistState((draft) => {
    draft.settings.shortcuts[shortcutKey] = combo;
  });
  event.currentTarget.value = formatShortcut(combo);
  event.currentTarget.select();
}

function comboFromEvent(event) {
  const key = normalizeKey(event.key);
  if (!key || key === "Meta" || key === "Shift" || key === "Alt" || key === "Control") return "";
  return [
    event.metaKey ? "Meta" : "",
    event.ctrlKey ? "Control" : "",
    event.altKey ? "Alt" : "",
    event.shiftKey ? "Shift" : "",
    key,
  ].filter(Boolean).join("+");
}

function normalizeKey(key) {
  if (!key) return "";
  if (key === " ") return "Space";
  if (key.length === 1) return key.toUpperCase();
  return key;
}

function formatShortcut(combo = "") {
  return combo
    .replaceAll("Meta", "Cmd")
    .replaceAll("Alt", "Option")
    .replaceAll("Control", "Ctrl")
    .replaceAll("+", " + ");
}

function isShortcut(event, shortcutKey) {
  return comboFromEvent(event) === state.settings.shortcuts[shortcutKey];
}

function isTextEditingElement(element = document.activeElement) {
  if (!element) return false;
  const tag = element.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || element.isContentEditable;
}

function isInteractiveElement(element = document.activeElement) {
  if (!element) return false;
  return Boolean(element.closest?.("button, input, select, textarea, a[href], [role='button']"));
}

function focusSelector(element) {
  if (!element || element === document.body) return "";
  if (element.dataset?.personaSymbolsSetting) {
    return `[data-persona-symbols-setting="${cssEscape(element.dataset.personaSymbolsSetting)}"][value="${cssEscape(element.value)}"]`;
  }
  if (element.dataset?.defaultCapacity) return `[data-default-capacity="${cssEscape(element.dataset.defaultCapacity)}"]`;
  if (element.dataset?.attentionContext) return `[data-attention-context="${cssEscape(element.dataset.attentionContext)}"]`;
  if (element.dataset?.pointField && element.dataset?.pointValue) {
    return `[data-point-field="${cssEscape(element.dataset.pointField)}"][data-point-value="${cssEscape(element.dataset.pointValue)}"]`;
  }
  if (element.dataset?.colorField && element.dataset?.colorChoice) {
    return `[data-color-field="${cssEscape(element.dataset.colorField)}"][data-color-choice="${cssEscape(element.dataset.colorChoice)}"]`;
  }
  if (element.dataset?.maintenance) return `[data-maintenance="${cssEscape(element.dataset.maintenance)}"]`;
  if (element.dataset?.completeCommitment) return `[data-complete-commitment="${cssEscape(element.dataset.completeCommitment)}"]`;
  if (element.dataset?.rolloverDecision) {
    const key = element.closest?.("[data-rollover-move-key]")?.dataset.rolloverMoveKey || "";
    return `[data-rollover-move-key="${cssEscape(key)}"] [data-rollover-decision="${cssEscape(element.dataset.rolloverDecision)}"]`;
  }
  if (element.dataset?.openMove) return `[data-open-move="${cssEscape(element.dataset.openMove)}"]`;
  if (element.dataset?.routineScheduleTrigger) {
    return `[data-routine-schedule-trigger="${cssEscape(element.dataset.routineScheduleTrigger)}"]`;
  }
  if (element.dataset?.selectProject) return `[data-select-project="${cssEscape(element.dataset.selectProject)}"]`;
  if (element.dataset?.firstMove) return `[data-first-move="${cssEscape(element.dataset.firstMove)}"]`;
  if (element.dataset?.action) return `[data-action="${cssEscape(element.dataset.action)}"]`;
  if (element.dataset?.field) return `[data-field="${cssEscape(element.dataset.field)}"]`;
  return "";
}

function restoreFocus(selector, options) {
  if (!selector) return;
  const restoreIfFocusIsUnclaimed = () => {
    if (document.activeElement && ![document.body, document.documentElement].includes(document.activeElement)) return;
    document.querySelector(selector)?.focus(options);
  };
  setTimeout(restoreIfFocusIsUnclaimed, 0);
  setTimeout(restoreIfFocusIsUnclaimed, 40);
}

function revealRitualTarget(focusSelector, revealSelector = focusSelector) {
  requestAnimationFrame(() => {
    const focusTarget = document.querySelector(focusSelector);
    const revealTarget = document.querySelector(revealSelector) || focusTarget;
    const ritualBody = revealTarget?.closest(".ritual-body");
    if (!focusTarget || !revealTarget || !ritualBody) return;
    focusTarget.focus({ preventScroll: true });
    const bodyRect = ritualBody.getBoundingClientRect();
    const targetRect = revealTarget.getBoundingClientRect();
    const targetTop = ritualBody.scrollTop + targetRect.top - bodyRect.top - 8;
    const maxScrollTop = Math.max(0, ritualBody.scrollHeight - ritualBody.clientHeight);
    ritualBody.scrollTo({
      top: Math.max(0, Math.min(targetTop, maxScrollTop)),
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth",
    });
  });
}

function cssEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function focusActiveOverlay() {
  const overlay = document.querySelector(".modal, .ritual-panel");
  if (!overlay) {
    pendingPlanningStageFocus = "";
    return;
  }
  if (pendingPlanningStageFocus) {
    const stageTarget = overlay.querySelector(pendingPlanningStageFocus);
    pendingPlanningStageFocus = "";
    if (stageTarget) {
      stageTarget.focus({ preventScroll: true });
      return;
    }
  }
  if (overlay.contains(document.activeElement) && document.activeElement !== document.body) return;
  if (overlay.classList.contains("ritual-panel")) {
    const ritualBody = overlay.querySelector(".ritual-body");
    if (ritualBody) ritualBody.scrollTop = 0;
    overlay.querySelector("#ritual-title")?.focus({ preventScroll: true });
    return;
  }
  const firstTextField = overlay.querySelector('input[data-field]:not([type="hidden"]):not([disabled]), textarea[data-field]:not([disabled])');
  const first = firstTextField || getFocusable(overlay.querySelector(".ritual-body") || overlay)[0];
  first?.focus();
}

function focusOnboardingForm() {
  const form = document.querySelector(".onboarding-experience .onboarding-form");
  if (!form || form.contains(document.activeElement)) return;
  form.querySelector('input[data-field]:not([type="hidden"]):not([disabled]), textarea[data-field]:not([disabled])')?.focus({ preventScroll: true });
}

function focusTodayLaunchTrigger() {
  if (modal || activeRitual || activeSection !== "today") return;
  if (document.activeElement && document.activeElement !== document.body) return;
  document.querySelector("[data-primary-ritual]")?.focus();
}

function trapFocus(event) {
  if (event.key !== "Tab") return false;
  const overlay = document.querySelector(".modal, .ritual-panel");
  if (!overlay) return false;
  const focusable = getFocusable(overlay);
  if (!focusable.length) return false;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
    return true;
  }
  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
    return true;
  }
  return false;
}

function getFocusable(root) {
  return Array.from(root.querySelectorAll("button, input, select, textarea, [tabindex]:not([tabindex='-1'])"))
    .filter((element) => !element.disabled && element.offsetParent !== null);
}

function openContextualNew() {
  if (activeSection === "today") {
    if (!state.personas.length) modal = { type: "persona" };
    else if (!activeProjects().length) modal = { type: "project" };
    else modal = { type: "move", points: 1 };
  }
  if (activeSection === "projects") modal = { type: state.personas.length ? "project" : "persona" };
  if (activeSection === "direction") modal = { type: "persona" };
  render();
}

function activateQueueItem(item) {
  if (!item) return;
  if (item.action) {
    handleAction(item.action);
    return;
  }
  startRitual(item.type);
}

function handleShortcuts(event) {
  if (event.defaultPrevented) return;
  if (trapFocus(event)) return;

  if (isShortcut(event, "launch_ritual")) {
    event.preventDefault();
    activateQueueItem(getRitualQueue()[0]);
    return;
  }

  if (isShortcut(event, "new_object")) {
    event.preventDefault();
    openContextualNew();
    return;
  }

  const active = document.activeElement;
  const pointValue = pointValueFromKey(event);
  const pointScope = active?.closest?.(".point-segment, .point-option");
  if (pointValue && pointScope) {
    event.preventDefault();
    const field = pointScope.dataset.pointField || pointScope.querySelector("[data-point-field]")?.dataset.pointField;
    if (field) {
      setPointValue(field, pointValue);
      focusAfterPointSelection(active);
    }
    return;
  }

  const onboardingDirection = isShortcut(event, "previous_step")
    ? -1
    : isShortcut(event, "next_step")
      ? 1
      : 0;
  const onboardingNavigationActive = activeSection === "today"
    && shouldShowImmersiveOnboarding()
    && !activeRitual
    && !modal;
  const onboardingArrowKeyBlocked = isTextEditingElement(active)
    || active?.matches?.("select")
    || Boolean(active?.closest?.('[role="radiogroup"], [role="listbox"], [data-presentation-preference]'));
  if (
    onboardingNavigationActive
    && onboardingDirection
    && !onboardingArrowKeyBlocked
  ) {
    event.preventDefault();
    navigateOnboarding(onboardingDirection);
    return;
  }

  if (!activeRitual && active?.matches?.("[data-primary-ritual]") && isShortcut(event, "continue_step")) {
    event.preventDefault();
    if (active.dataset.action) {
      handleAction(active.dataset.action);
    } else {
      startRitual(active.dataset.startRitual);
    }
    return;
  }

  const maintenanceGroup = active?.closest?.("[data-maintenance-group]");
  const maintenanceColor = isShortcut(event, "maintenance_green")
    ? "green"
    : isShortcut(event, "maintenance_yellow")
      ? "yellow"
      : isShortcut(event, "maintenance_red")
        ? "red"
        : "";
  if (maintenanceGroup && maintenanceColor) {
    event.preventDefault();
    const field = maintenanceGroup.dataset.maintenanceGroup;
    setState((draft) => {
      draft.dailyLogs[selectedDate][field] = maintenanceColor;
    });
    return;
  }

  if (activeRitual && isShortcut(event, "finish_ritual")) {
    event.preventDefault();
    completeRitual();
    return;
  }

  if (activeRitual && isShortcut(event, "continue_step") && ritualStep === ritualSteps(activeRitual).length - 1) {
    event.preventDefault();
    completeRitual();
    return;
  }

  if (
    activeRitual
    && isShortcut(event, "next_step")
  ) {
    event.preventDefault();
    nextRitualStep();
    return;
  }

  if (activeRitual && isShortcut(event, "continue_step") && !isTextEditingElement(active) && !isInteractiveElement(active)) {
    event.preventDefault();
    nextRitualStep();
    return;
  }

  if (activeRitual && isShortcut(event, "previous_step")) {
    event.preventDefault();
    if (ritualStep > 0) {
      changeRitualStep(() => {
        ritualStep -= 1;
      });
    }
    return;
  }

  if (isShortcut(event, "close_overlay")) {
    if (modal) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (activeRitual) {
      event.preventDefault();
      closeRitual();
      return;
    }
    if (previewedPersonaCurrentId) {
      event.preventDefault();
      previewedPersonaCurrentId = "";
      syncPersonaCurrentSelection();
      return;
    }
    active?.blur?.();
  }
}

function pointValueFromKey(event) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return 0;
  const configured = [
    ["move_size_1", 1],
    ["move_size_2", 2],
    ["move_size_3", 3],
    ["move_size_5", 5],
    ["move_size_8", 8],
  ].find(([shortcutKey]) => isShortcut(event, shortcutKey));
  if (configured) return configured[1];
  return {
    j: 1,
    k: 2,
    l: 3,
    m: 5,
    ",": 8,
  }[event.key.toLowerCase()] || 0;
}

resetEntryScrollPosition();
render();
scheduleDateRollover();
window.addEventListener("focus", reconcileLocalDate);
window.addEventListener("pageshow", () => {
  resetEntryScrollPosition();
  reconcileLocalDate();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") reconcileLocalDate();
});
document.addEventListener("dragover", (event) => {
  if (!draggedFlowMoveId) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  previewPlanningQueueInsertion(event.clientY);
});
document.addEventListener("drop", (event) => {
  if (!draggedFlowMoveId) return;
  event.preventDefault();
  const sourceId = draggedFlowMoveId;
  const insertion = planningQueueInsertion(event.clientY);
  draggedFlowMoveId = "";
  clearPlanningQueueDropPreview();
  if (insertion) reorderDraftFlowAt(sourceId, insertion.insertionIndex);
});
