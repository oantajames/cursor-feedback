/* ===================================================================
   Cursor Feedback — Animated Plan-to-Build Demo
   States: empty → prompting → thinking → idle → building → done
   =================================================================== */

const PROMPT_TEXT =
  "Build a complete login and registration flow with Firebase email auth, form validation, error handling, and session routing. Match the existing dark UI design system.";

const AGENT_RESPONSE_TEXT =
  "I reviewed the codebase and prepared a comprehensive implementation plan. The solution covers Firebase email/password auth, full form validation with error states, session-aware routing, and a polished login/register experience that matches your dark UI design system.";

const DEFAULT_THREAD_TITLE = "New implementation request";
const DEFAULT_THREAD_SUBTITLE = "Waiting for your prompt";
const ACTIVE_THREAD_TITLE = "Login registration onboarding";
const ACTIVE_THREAD_SUBTITLE = "Codex 5.3 High performance";

const TYPEWRITER_SPEED_MS = 28;
const AGENT_TYPE_SPEED_MS = 12;
const THINKING_DURATION_MS = 2200;
const PHASE_REVEAL_GAP_MS = 400;
const PLAN_HIGHLIGHT_DURATION_MS = 2200;
const RIGHT_PANE_REVEAL_DELAY_MS = 220;

const DEFAULT_TASK = {
  title: "New implementation request",
  branch: "cursor/new-request",
  delta: "— —",
  time: "draft",
};

const ACTIVE_TASK = {
  title: "Login registration onboarding",
  branch: "cursor/login-flow-demo",
  delta: "+148 -19",
  time: "now",
};

const phaseBlueprint = [
  {
    id: "phase-auth",
    title: "Phase 1: Auth skeleton",
    description: "Create routes, auth layout, and form containers.",
    eta: "2m",
    changes: { plus: 34, minus: 8 },
    subtasks: [
      "Add missing dependencies",
      "Create feature modules",
      "Dependency injection update",
    ],
    durationMs: 7000,
    logs: [
      { kind: "phase", text: "Planning auth skeleton..." },
      { kind: "code", text: "create file app/auth/layout.tsx" },
      { kind: "code", text: "create file app/auth/login/page.tsx" },
      { kind: "code", text: "create file app/auth/register/page.tsx" },
      { kind: "git", text: "$ npm run lint -- app/auth" },
    ],
  },
  {
    id: "phase-login",
    title: "Phase 2: Login form + validation",
    description: "Implement fields, validators, and form errors.",
    eta: "3m",
    changes: { plus: 28, minus: 6 },
    subtasks: [
      "Build login/register screens and validation",
      "Auth state handling and guards",
    ],
    durationMs: 8000,
    logs: [
      { kind: "phase", text: "Implementing login form..." },
      { kind: "code", text: "add zod schema: email + password" },
      { kind: "code", text: "wire useForm() with resolver" },
      { kind: "code", text: "add inline validation + disabled submit state" },
      { kind: "git", text: "$ npm test -- auth/login-form.test.tsx" },
    ],
  },
  {
    id: "phase-register",
    title: "Phase 3: Register flow",
    description: "Add register form, submit handling, and transitions.",
    eta: "3m",
    changes: { plus: 41, minus: 11 },
    subtasks: [
      "Implement onboarding screens in required order",
      "Persist step progress and resume on relaunch",
    ],
    durationMs: 8000,
    logs: [
      { kind: "phase", text: "Implementing register flow..." },
      { kind: "code", text: "add confirm-password field and checks" },
      { kind: "code", text: "link register success -> login page" },
      { kind: "code", text: "style parity with login components" },
      { kind: "git", text: "$ npm run test -- auth/register-flow.test.tsx" },
    ],
  },
  {
    id: "phase-polish",
    title: "Phase 4: Polish + handoff",
    description: "Run checks, summarize changes, and finalize output.",
    eta: "2m",
    changes: { plus: 17, minus: 4 },
    subtasks: [
      "Lint/tests pass",
      "Plan and progress artifacts documented",
      "Final UX polish and regression pass",
    ],
    durationMs: 6000,
    logs: [
      { kind: "phase", text: "Running final checks..." },
      { kind: "git", text: "$ npm run lint && npm run test" },
      { kind: "code", text: "update docs/auth-flow.md with setup notes" },
      { kind: "git", text: "$ git status --short" },
      { kind: "phase", text: "Preparing final summary for review." },
    ],
  },
];

const planDocument = {
  title: "Implementation Plan - Login/Registration/Splash + Full Onboarding Flow",
  summary:
    "We will implement a production-ready authentication flow that matches the provided dark UI design system. The plan includes Firebase email/password authentication, a clear login/register experience, robust validation and error states, and reliable user-session routing.",
  journey: [
    "Splash",
    "First-time intro slides (only once per install/session memory)",
    "Get Started",
    "Login/Register (Firebase email auth)",
    "First-time onboarding steps (name, phone, mocked OTP, permissions, vehicle, home location, dynamic quiz)",
    "Final screen with logout",
  ],
  returningUsers:
    "Returning users will be routed intelligently based on auth state and onboarding completion state.",
  phases: [
    {
      title: "Phase 1 - Foundation & Architecture Setup",
      tasks: [
        {
          label: "Add missing dependencies",
          items: [
            "`firebase_auth` for email auth.",
            "`shared_preferences` for local first-time intro persistence.",
            "`video_player` for the \"Let's get to know each other\" media screen.",
            "`permission_handler` for runtime camera/location permissions.",
          ],
        },
        {
          label: "Create feature modules (clean architecture style)",
          items: [
            "`features/auth`",
            "`features/onboarding`",
            "`features/app_flow` (or equivalent startup decision feature)",
            "`features/account` (final screen/logout)",
          ],
        },
        {
          label: "Dependency injection update",
          items: [
            "Register FirebaseAuth.",
            "Register auth/onboarding/user repositories and their data sources.",
            "Register cubits/view-models for new flow.",
          ],
        },
      ],
    },
    {
      title: "Phase 2 - Authentication Flow",
      tasks: [
        {
          label: "Build login/register screens and validation",
          items: [
            "Form validation and error states.",
            "Firebase email/password sign-in and sign-up.",
            "Loading states and disabled submit handling.",
          ],
        },
        {
          label: "Auth state handling and guards",
          items: [
            "Route by auth state at app startup.",
            "Redirect incomplete users into onboarding.",
          ],
        },
      ],
    },
    {
      title: "Phase 3 - Full Onboarding Pipeline",
      tasks: [
        {
          label: "Implement onboarding screens in required order",
          items: [
            "Name, phone, mocked OTP, permissions, vehicle, home location, dynamic quiz.",
            "Persist step progress and resume on relaunch.",
          ],
        },
      ],
    },
    {
      title: "Phase 4 - Finalization & QA",
      tasks: [
        {
          label: "Stabilize and handoff",
          items: [
            "Lint/tests pass.",
            "Plan and progress artifacts are documented.",
            "Final UX polish and regression pass.",
          ],
        },
      ],
    },
  ],
};

/* ---- Profile demo data ---- */

const HEATMAP_COLS = 53;
const HEATMAP_ROWS = 7;
const CHART_POINTS = 48;

const profileData = {
  user: {
    name: "James Oanta",
    handle: "jameso",
    initials: "JO",
    joinedDaysAgo: 545,
    tier: "Ultra",
    badge: "Cursor Ambassador",
  },
  stats: [
    { label: "Longest Agent", value: "4.4h" },
    { label: "Agents", value: "125" },
    { label: "Longest Streak", value: "17d" },
    { label: "Current Streak", value: "0d" },
  ],
  social: [
    { id: "x", label: "jamesoanta", href: "https://x.com/jamesoanta" },
    { id: "github", label: "oantajames", href: "https://github.com/oantajames" },
  ],
  models: [
    { name: "Composer 2.5", icon: "C", rank: 1 },
    { name: "Claude Opus 4.7", icon: "AI", rank: 2 },
    { name: "Claude Opus 4.8", icon: "AI", rank: 3 },
  ],
  tokensTotal: "675.1M tokens",
  agentsTotal: "125 agents",
  agentsLegend: { local: 107, cloud: 18 },
};

function heatmapLevel(col, row) {
  const seed = ((col * 7 + row) * 9301 + 49297) % 233280;
  const r = seed / 233280;
  if (col > 34) return 0;
  if (col > 28) return r > 0.82 ? 1 : 0;
  if (r < 0.22) return 0;
  if (r < 0.45) return 1;
  if (r < 0.68) return 2;
  if (r < 0.86) return 3;
  return 4;
}

function generateHeatmapData() {
  const cells = [];
  for (let col = 0; col < HEATMAP_COLS; col += 1) {
    for (let row = 0; row < HEATMAP_ROWS; row += 1) {
      cells.push(heatmapLevel(col, row));
    }
  }
  return cells;
}

function generateTokensSeries() {
  const points = [];
  for (let i = 0; i < CHART_POINTS; i += 1) {
    const t = i / (CHART_POINTS - 1);
    const wave = Math.sin(t * Math.PI * 3.2) * 0.18;
    const spike = i === 12 || i === 28 || i === 40 ? 0.35 : 0;
    const base = 0.25 + t * 0.35 + wave + spike;
    points.push(Math.min(1, Math.max(0.08, base)));
  }
  return points;
}

function generateAgentsSeries() {
  const bars = [];
  for (let i = 0; i < CHART_POINTS; i += 1) {
    const t = i / (CHART_POINTS - 1);
    const cloud = 0.12 + Math.sin(t * Math.PI * 2.5) * 0.06 + (i % 7 === 0 ? 0.08 : 0);
    const local = 0.35 + Math.cos(t * Math.PI * 1.8) * 0.12 + (i % 5 === 0 ? 0.1 : 0);
    bars.push({
      cloud: Math.min(0.45, Math.max(0.08, cloud)),
      local: Math.min(0.85, Math.max(0.2, local)),
    });
  }
  return bars;
}

const profileHeatmapData = generateHeatmapData();
const profileTokensSeries = generateTokensSeries();
const profileAgentsSeries = generateAgentsSeries();

/* ---- Agent window demo data ---- */

const agentWindowData = [
  {
    name: "aldie",
    items: [
      "iOS design system with glassmorphism",
      "Skills and projects display",
      "Article number on warranty card",
    ],
    seeMore: true,
  },
  {
    name: "Cafe Cursor",
    items: [
      "Skills and projects display",
      "Article number on warranty card",
      "iOS design system with glassmorphism",
    ],
    seeMore: true,
  },
  {
    name: "cv",
    items: [
      "Article number on warranty card",
      "iOS design system with glassmorphism",
      "Skills and projects display",
    ],
    seeMore: true,
  },
  {
    name: "Cursor-Feedback",
    items: [
      "iOS design system with glassmorphism",
      "Skills and projects display",
      "Article number on warranty card",
    ],
    seeMore: true,
  },
  {
    name: "casa-peia",
    items: [
      "Skills and projects display",
      "Article number on warranty card",
      "iOS design system with glassmorphism",
    ],
    seeMore: true,
  },
  {
    name: "Treehouse-MCP",
    items: [
      "Article number on warranty card",
      "iOS design system with glassmorphism",
      "Skills and projects display",
    ],
    seeMore: true,
  },
  {
    name: "Omni-5ToGgo-Bitbucket",
    items: [
      "iOS design system with glassmorphism",
      "Skills and projects display",
      "Article number on warranty card",
    ],
    seeMore: true,
  },
];

let agentWindowMounted = false;

const HEATMAP_MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const HEATMAP_DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const SOCIAL_ICONS = {
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 6.8L14.2 2h-1.1L9 6.1 5.6 2H2l4.9 6.9L2 14.2h1.1l4.2-4.8L10.4 14.2H14L9.5 6.8zm-1.4 1.6l-.5-.7L3.6 2.9h1.7l3.2 4.5.5.7 4.2 5.9h-1.7L8.1 8.4z" fill="currentColor"/></svg>',
  github: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 0 0-2.06 12.67c.325.06.445-.14.445-.31v-1.1c-1.81.39-2.19-.78-2.19-.78-.3-.75-.72-.95-.72-.95-.59-.4.04-.39.04-.39.65.05 1 .67 1 .67.58.99 1.52.7 1.89.54.06-.42.23-.7.42-.86-1.44-.16-2.96-.72-2.96-3.22 0-.71.25-1.29.67-1.75-.07-.16-.29-.82.06-1.7 0 0 .55-.18 1.8.67a6.24 6.24 0 0 1 1.64-.22c.56 0 1.12.07 1.64.22 1.25-.85 1.8-.67 1.8-.67.35.88.13 1.54.06 1.7.42.46.67 1.04.67 1.75 0 2.51-1.53 3.06-2.98 3.22.23.2.44.58.44 1.17v1.73c0 .17.12.37.45.31A6.5 6.5 0 0 0 8 1.5z" fill="currentColor"/></svg>',
};

let profileMounted = false;

/* ---- State ---- */

const state = {
  mode: "empty", // empty | prompting | thinking | agentTyping | idle | building | done
  activeView: "workspace", // workspace | profile
  activeTab: "progress",
  rightPaneVisible: false,
  mobileView: "chat", // chat | plan | progress
  mobileLeftPaneOpen: false,
  referralDismissed: false,
  phases: createPhaseState(),
  currentPhaseIndex: -1,
  buildStartedAt: null,
  runtimeMs: 0,
  buildLines: [],
  nextLineId: 1,
  tickerId: null,
  lineTickerId: null,
  phaseTimerId: null,
  // Animated-flow specific
  promptIndex: 0,
  promptTimerId: null,
  thinkingTimerId: null,
  agentTypeIndex: 0,
  agentTypeTimerId: null,
  revealIndex: 0,
  revealTimerId: null,
  revealComplete: false,
  rightPaneTimerId: null,
};

/* ---- Helpers ---- */

function createPhaseState() {
  return phaseBlueprint.map((phase) => ({
    ...phase,
    status: "pending",
    startedAt: null,
    completedAt: null,
    elapsedMs: 0,
    lineIndex: 0,
  }));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function withInlineCodeChips(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<span class="inline-code-chip">$1</span>');
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 1200px)").matches;
}

function scrollThreadToBottom(behavior = "auto") {
  const stream = document.getElementById("thread-stream");
  if (!stream) return;
  stream.scrollTo({ top: stream.scrollHeight, behavior });
}

function getPhaseProgressRatio(phase) {
  if (phase.status === "done") return 1;
  if (phase.status !== "active") return 0;
  const byLogs = phase.logs.length > 0 ? phase.lineIndex / phase.logs.length : 0;
  const byTime = phase.durationMs > 0 ? phase.elapsedMs / phase.durationMs : 0;
  return Math.max(0, Math.min(1, Math.max(byLogs, byTime * 0.7)));
}

function getPhaseLiveChanges(phase) {
  const ratio = getPhaseProgressRatio(phase);
  return {
    plus: Math.round(phase.changes.plus * ratio),
    minus: Math.round(phase.changes.minus * ratio),
  };
}

function getTotalLiveChanges(phases) {
  return phases.reduce(
    (acc, phase) => {
      const c = getPhaseLiveChanges(phase);
      acc.plus += c.plus;
      acc.minus += c.minus;
      return acc;
    },
    { plus: 0, minus: 0 }
  );
}

/* ---- Static renders ---- */

function renderTaskList() {
  const useDefaultTask = state.mode === "empty" || state.mode === "prompting";
  const task = useDefaultTask ? DEFAULT_TASK : ACTIVE_TASK;
  const liveChanges = getTotalLiveChanges(state.phases);
  const plus = useDefaultTask ? "—" : `+${liveChanges.plus}`;
  const minus = useDefaultTask ? "—" : `-${liveChanges.minus}`;
  const root = document.getElementById("task-list");
  root.innerHTML = `
    <article class="task-card">
      <div class="task-card__title">${task.title}</div>
      <div class="task-card__meta">
        <span>${task.branch}</span>
        <span>${task.time}</span>
      </div>
      <div class="task-card__meta">
        <span class="${plus.startsWith("+") ? "text-positive" : ""}">${plus}</span>
        <span class="${minus.startsWith("-") ? "text-negative" : ""}">${minus}</span>
      </div>
    </article>
  `;
}

/* ---- Header + status ---- */

function renderHeaderStatus() {
  const status = document.getElementById("session-status-label");
  const headerTitle = document.getElementById("header-thread-title");
  const title = document.getElementById("thread-title");
  const subtitle = document.getElementById("thread-subtitle");

  const useDefaultThreadMeta = state.mode === "empty" || state.mode === "prompting";
  title.textContent = useDefaultThreadMeta ? DEFAULT_THREAD_TITLE : ACTIVE_THREAD_TITLE;
  subtitle.textContent = useDefaultThreadMeta ? DEFAULT_THREAD_SUBTITLE : ACTIVE_THREAD_SUBTITLE;
  if (headerTitle) {
    headerTitle.textContent = useDefaultThreadMeta ? DEFAULT_THREAD_TITLE : ACTIVE_THREAD_TITLE;
  }

  switch (state.mode) {
    case "empty":
      status.textContent = "";
      title.classList.remove("is-hidden");
      subtitle.classList.remove("is-hidden");
      break;
    case "prompting":
      status.textContent = "";
      title.classList.remove("is-hidden");
      subtitle.classList.remove("is-hidden");
      break;
    case "thinking":
    case "agentTyping":
      status.textContent = "Thinking";
      break;
    case "idle":
      status.textContent = "Plan";
      break;
    case "building":
      status.textContent = "Building";
      break;
    case "done":
      status.textContent = "Completed";
      break;
  }
}

/* ---- Center panel rendering ---- */

function renderCenterEmpty() {
  const root = document.getElementById("thread-stream");
  root.innerHTML = "";
  root.removeAttribute("data-center-mounted");
}

function renderCenterPrompting() {
  // Typing happens directly in the textarea — nothing in the stream yet.
  const root = document.getElementById("thread-stream");
  root.innerHTML = "";
  root.removeAttribute("data-center-mounted");
  const textarea = document.querySelector(".thread-composer textarea");
  if (textarea) {
    textarea.value = PROMPT_TEXT.slice(0, state.promptIndex);
  }
}

function renderCenterThinking() {
  // Show the sent message as a chat bubble + shimmer "Planning next moves" status.
  const root = document.getElementById("thread-stream");
  root.innerHTML = `
    <div class="stream-bubble stream-bubble--user">
      ${escapeHtml(PROMPT_TEXT)}
    </div>
    <div class="thinking-indicator">
      <span class="shimmer-text">Planning next moves</span>
    </div>
  `;
  // Clear the textarea (message was "sent").
  const textarea = document.querySelector(".thread-composer textarea");
  if (textarea) textarea.value = "";
}

function renderCenterAgentTyping() {
  const root = document.getElementById("thread-stream");
  const visibleText = escapeHtml(AGENT_RESPONSE_TEXT.slice(0, state.agentTypeIndex));
  root.innerHTML = `
    <div class="stream-bubble stream-bubble--user">
      ${escapeHtml(PROMPT_TEXT)}
    </div>
    <div class="stream-bubble stream-bubble--agent">
      <span>${visibleText}</span><span class="typewriter-caret"></span>
    </div>
  `;
}

function mountCenterPlan() {
  const root = document.getElementById("thread-stream");
  if (root.dataset.centerMounted === "true") return;

  const template = document.getElementById("center-plan-template");
  const fragment = template.content.cloneNode(true);

  // Keep the user prompt bubble and agent response above the plan card.
  const promptBubble = document.createElement("div");
  promptBubble.className = "stream-bubble stream-bubble--user";
  promptBubble.textContent = PROMPT_TEXT;

  const agentBubble = document.createElement("div");
  agentBubble.className = "stream-bubble stream-bubble--agent";
  agentBubble.textContent = AGENT_RESPONSE_TEXT;

  const summary = fragment.querySelector("#center-plan-summary");
  summary.textContent = planDocument.summary;

  const phaseList = fragment.querySelector("#center-phase-list");
  phaseList.innerHTML = state.phases
    .map(
      (phase, index) => `
      <li class="phase-item phase-item--clickable phase-item--reveal-hidden" data-center-phase="${index}" data-phase-index="${index}">
        <span class="phase-item__index" data-cnode>${index + 1}</span>
        <span>
          <div class="phase-item__title">${phase.title}</div>
          <div class="phase-item__desc">${phase.description}</div>
        </span>
        <span class="phase-item__meta-wrap">
          <span class="phase-item__changes progress-diff-badge is-hidden" data-cdiff>
            <span class="progress-diff-plus" data-cplus></span>
            <span class="progress-diff-minus" data-cminus></span>
          </span>
          <span class="phase-item__eta" data-ceta></span>
        </span>
      </li>
    `
    )
    .join("")
    .concat(
      `
      <li class="phase-item phase-item--summary-card phase-item--reveal-hidden" data-center-summary>
        <span class="phase-item__index" data-csnode>5</span>
        <span>
          <div class="phase-item__title">Implementation complete</div>
          <div class="phase-item__desc" data-csdesc>Pending</div>
        </span>
        <span class="phase-item__meta-wrap">
          <span class="phase-item__changes progress-diff-badge is-hidden" data-csdiff>
            <span class="progress-diff-plus" data-csplus></span>
            <span class="progress-diff-minus" data-csminus></span>
          </span>
          <span class="phase-item__eta" data-cseta></span>
        </span>
      </li>
    `
    );

  root.innerHTML = "";
  root.appendChild(promptBubble);
  root.appendChild(agentBubble);
  root.appendChild(fragment);
  root.dataset.centerMounted = "true";
}

function revealNextPhase() {
  const root = document.getElementById("thread-stream");
  const hiddenItems = root.querySelectorAll(".phase-item--reveal-hidden");
  if (hiddenItems.length === 0) {
    if (!state.revealComplete) {
      state.revealComplete = true;
      renderAll();
      if (isMobileViewport()) {
        requestAnimationFrame(() => scrollThreadToBottom("smooth"));
      }
    }
    return;
  }

  const item = hiddenItems[0];
  item.classList.remove("phase-item--reveal-hidden");
  item.classList.add("phase-item--reveal");
  state.revealIndex += 1;
  if (isMobileViewport()) {
    requestAnimationFrame(() => scrollThreadToBottom("smooth"));
  }

  if (hiddenItems.length > 1) {
    state.revealTimerId = setTimeout(revealNextPhase, PHASE_REVEAL_GAP_MS);
  } else {
    // All revealed — mark complete and show build button.
    state.revealComplete = true;
    renderAll();
  }
}

function updateCenterInPlace() {
  const root = document.getElementById("thread-stream");
  if (root.dataset.centerMounted !== "true") return;

  state.phases.forEach((phase, index) => {
    const row = root.querySelector(`[data-center-phase="${index}"]`);
    if (!row) return;
    const showMetrics = phase.status !== "pending";
    const changes = getPhaseLiveChanges(phase);

    // Ensure all phases are visible (remove leftover reveal-hidden).
    row.classList.remove("phase-item--reveal-hidden");
    if (!row.classList.contains("phase-item--reveal")) {
      row.classList.add("phase-item--reveal");
    }

    const classes = ["phase-item", "phase-item--clickable", "phase-item--reveal"];
    if (phase.status === "done") classes.push("phase-item--done");
    if (phase.status === "active") classes.push("phase-item--active");
    row.className = classes.join(" ");
    row.dataset.phaseIndex = `${index}`;

    row.querySelector("[data-cnode]").textContent = phase.status === "done" ? "✓" : `${index + 1}`;
    const diff = row.querySelector("[data-cdiff]");
    diff.classList.toggle("is-hidden", !showMetrics);
    row.querySelector("[data-cplus]").textContent = `+${changes.plus}`;
    row.querySelector("[data-cminus]").textContent = `-${changes.minus}`;
    row.querySelector("[data-ceta]").textContent = showMetrics ? formatDuration(phase.elapsedMs) : "";
  });

  // Summary card — ensure it's visible (remove reveal-hidden if leftover).
  const totalChanges = getTotalLiveChanges(state.phases);
  const totalRuntime = formatDuration(state.runtimeMs);
  const completionState =
    state.mode === "done" ? "Completed" : state.mode === "building" ? "In progress" : "Pending";

  const summaryRow = root.querySelector("[data-center-summary]");
  if (summaryRow) {
    summaryRow.classList.remove("phase-item--reveal-hidden");
    if (!summaryRow.classList.contains("phase-item--reveal")) {
      summaryRow.classList.add("phase-item--reveal");
    }
    const isComplete = state.mode === "done";
    summaryRow.classList.toggle("phase-item--done", isComplete);
    summaryRow.querySelector("[data-csnode]").textContent = isComplete ? "✓" : "5";
    summaryRow.querySelector("[data-csdesc]").textContent = completionState;
    const sDiff = summaryRow.querySelector("[data-csdiff]");
    sDiff.classList.toggle("is-hidden", state.mode === "idle");
    summaryRow.querySelector("[data-csplus]").textContent = `+${totalChanges.plus}`;
    summaryRow.querySelector("[data-csminus]").textContent = `-${totalChanges.minus}`;
    summaryRow.querySelector("[data-cseta]").textContent = state.mode !== "idle" ? totalRuntime : "";
  }

  // Build button and footer visibility.
  const footer = root.querySelector(".center-plan-card__footer");
  const btn = root.querySelector("#build-button-inline");
  if (btn && footer) {
    if (state.mode === "idle" && state.revealComplete) {
      footer.classList.remove("is-hidden");
      btn.disabled = false;
      btn.textContent = "Build";
    } else if (state.mode === "building") {
      footer.classList.add("is-hidden");
    } else if (state.mode === "done") {
      footer.classList.remove("is-hidden");
      btn.disabled = false;
      btn.textContent = "Build again";
    }
  }

  // Build stream
  const buildStreamCard = root.querySelector("#center-build-stream");
  const logRoot = root.querySelector("#build-log-lines");
  if (buildStreamCard && logRoot) {
    if (state.mode === "idle" || state.mode === "empty" || state.mode === "prompting" || state.mode === "thinking") {
      buildStreamCard.classList.add("is-hidden");
      logRoot.innerHTML = "";
    } else {
      buildStreamCard.classList.remove("is-hidden");
      const existingCount = logRoot.children.length;
      state.buildLines.slice(existingCount).forEach((line) => {
        const el = document.createElement("div");
        el.className = `build-log-line build-log-line--${line.kind} build-log-line--new`;
        el.textContent = line.text;
        logRoot.appendChild(el);
      });
      const allLogLines = logRoot.querySelectorAll(".build-log-line");
      allLogLines.forEach((el) => el.classList.remove("build-log-line--typing"));
      if (state.mode === "building" && allLogLines.length > 0) {
        allLogLines[allLogLines.length - 1].classList.add("build-log-line--typing");
      }
      logRoot.scrollTop = logRoot.scrollHeight;
      root.scrollTop = root.scrollHeight;
    }
  }
}

function renderCenter() {
  switch (state.mode) {
    case "empty":
      renderCenterEmpty();
      return;
    case "prompting":
      renderCenterPrompting();
      return;
    case "thinking":
      renderCenterThinking();
      return;
    case "agentTyping":
      renderCenterAgentTyping();
      return;
    default:
      // idle, building, done — use mounted in-place approach.
      mountCenterPlan();
      updateCenterInPlace();
  }
}

/* ---- Right plan panel ---- */

function renderRightPlan() {
  const panel = document.getElementById("right-plan-panel");
  // Don't populate until plan is ready.
  if (state.mode === "empty" || state.mode === "prompting" || state.mode === "thinking" || state.mode === "agentTyping") {
    panel.innerHTML = '<p class="doc-subtitle" style="padding-top: 0.4rem;">Waiting for plan...</p>';
    return;
  }

  // Only render once — plan content is static.
  if (panel.dataset.planRendered === "true") return;

  const template = document.getElementById("right-plan-template");
  const fragment = template.content.cloneNode(true);
  fragment.querySelector("#plan-doc-title").textContent = planDocument.title;
  fragment.querySelector("#plan-summary").textContent = planDocument.summary;
  fragment.querySelector("#plan-returning-users").textContent = planDocument.returningUsers;

  const journeyList = fragment.querySelector("#plan-journey-list");
  journeyList.innerHTML = planDocument.journey.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  const phaseSections = fragment.querySelector("#plan-phase-sections");
  phaseSections.innerHTML = planDocument.phases
    .map(
      (phase, index) => `
      <section class="plan-phase" data-plan-phase-index="${index}">
        <h2>${escapeHtml(phase.title)}</h2>
        <p class="plan-phase__tasks-title">Tasks</p>
        <ol class="plan-phase__tasks">
          ${phase.tasks
            .map(
              (task) => `
              <li>
                ${escapeHtml(task.label)}
                <ul class="plan-subtasks">
                  ${task.items.map((s) => `<li>${withInlineCodeChips(s)}</li>`).join("")}
                </ul>
              </li>
            `
            )
            .join("")}
        </ol>
      </section>
    `
    )
    .join("");

  panel.innerHTML = "";
  panel.appendChild(fragment);
  panel.dataset.planRendered = "true";
}

function highlightRightPlanPhase(phaseIndex) {
  state.activeTab = "plan";
  if (isMobileViewport() && state.rightPaneVisible) state.mobileView = "plan";
  renderTabsAndPanels();
  const panel = document.getElementById("right-plan-panel");
  const target = panel.querySelector(`[data-plan-phase-index="${phaseIndex}"]`);
  if (!target) return;
  target.classList.remove("plan-phase--flash");
  target.offsetWidth; // reflow
  target.classList.add("plan-phase--flash");
  target.scrollIntoView({ behavior: "smooth", block: "nearest" });
  setTimeout(() => target.classList.remove("plan-phase--flash"), PLAN_HIGHLIGHT_DURATION_MS);
}

/* ---- Right progress panel ---- */

function renderRightProgress() {
  const panel = document.getElementById("right-progress-panel");
  if (!panel.querySelector("[data-progress-mounted='true']")) {
    const template = document.getElementById("right-progress-template");
    const fragment = template.content.cloneNode(true);
    panel.innerHTML = "";
    panel.appendChild(fragment);

    const tl = panel.querySelector("#progress-phase-list");
    tl.innerHTML = state.phases
      .map(
        (phase, index) => `
        <li class="progress-item" data-phase-index="${index}">
          <span class="progress-item__node" data-node></span>
          <div>
            <div class="progress-item__header">
              <div class="progress-item__title">${phase.title}</div>
              <span class="progress-diff-badge" data-diff>
                <span class="progress-diff-plus" data-plus></span>
                <span class="progress-diff-minus" data-minus></span>
              </span>
            </div>
            <div class="progress-item__meta">
              <span data-status></span>
              <span data-time></span>
            </div>
            <ul class="progress-subtasks">
              ${phase.subtasks
                .map(
                  (s) => `
                  <li class="progress-subtask">
                    <span class="progress-check" aria-hidden="true" data-subcheck></span>
                    <span>${escapeHtml(s)}</span>
                  </li>
                `
                )
                .join("")}
            </ul>
          </div>
        </li>
      `
      )
      .join("");

    tl.insertAdjacentHTML(
      "beforeend",
      `
      <li class="progress-item progress-item--summary" data-summary-row>
        <span class="progress-item__node" data-summary-node>5</span>
        <div>
          <div class="progress-item__header">
            <div class="progress-item__title">Implementation complete</div>
            <span class="progress-diff-badge" data-summary-diff>
              <span class="progress-diff-plus" data-summary-plus>+0</span>
              <span class="progress-diff-minus" data-summary-minus>-0</span>
            </span>
          </div>
          <div class="progress-item__meta">
            <span data-summary-state>Pending</span>
            <span data-summary-time></span>
          </div>
          <div class="progress-item__meta progress-item__meta--secondary" data-summary-elapsed></div>
        </div>
      </li>
    `
    );

    panel.dataset.progressMounted = "true";
  }

  const runtimeLabel = panel.querySelector("#runtime-label");
  runtimeLabel.textContent =
    state.mode === "idle" ? "Not started yet" : `Running for ${formatDuration(state.runtimeMs)}`;

  const activePhase = state.phases.find((p) => p.status === "active");
  panel.querySelector("#active-phase-label").textContent =
    activePhase ? activePhase.title : state.mode === "done" ? "Completed" : "Pending";

  const latestLine = state.buildLines.length > 0 ? state.buildLines[state.buildLines.length - 1].text : "";
  panel.querySelector("#current-step-text").textContent = latestLine || "Waiting to start build...";

  state.phases.forEach((phase, index) => {
    const row = panel.querySelector(`li[data-phase-index="${index}"]`);
    if (!row) return;
    row.className =
      phase.status === "done"
        ? "progress-item progress-item--done"
        : phase.status === "active"
          ? "progress-item progress-item--active"
          : "progress-item";
    row.querySelector("[data-node]").textContent = phase.status === "done" ? "✓" : `${index + 1}`;
    const showMetrics = phase.status !== "pending";
    const changes = getPhaseLiveChanges(phase);
    row.querySelector("[data-status]").textContent =
      phase.status === "done" ? "Done" : phase.status === "active" ? "Running" : "Pending";
    row.querySelector("[data-time]").textContent = showMetrics ? formatDuration(phase.elapsedMs) : "";
    row.querySelector("[data-diff]").classList.toggle("is-hidden", !showMetrics);
    row.querySelector("[data-plus]").textContent = `+${changes.plus}`;
    row.querySelector("[data-minus]").textContent = `-${changes.minus}`;
    const total = phase.subtasks.length;
    let done = 0;
    if (phase.status === "done") done = total;
    else if (phase.status === "active") done = Math.min(total, Math.floor(Math.min(1, phase.lineIndex / Math.max(1, phase.logs.length)) * total));
    row.querySelectorAll("[data-subcheck]").forEach((c, i) => c.classList.toggle("is-checked", i < done));
  });

  const tc = getTotalLiveChanges(state.phases);
  const tr = formatDuration(state.runtimeMs);
  const cs = state.mode === "done" ? "Completed" : state.mode === "building" ? "In progress" : "Pending";
  const sr = panel.querySelector("[data-summary-row]");
  sr.className = state.mode === "done"
    ? "progress-item progress-item--done progress-item--summary"
    : "progress-item progress-item--summary";
  sr.querySelector("[data-summary-node]").textContent = state.mode === "done" ? "✓" : "5";
  sr.querySelector("[data-summary-diff]").classList.toggle("is-hidden", state.mode === "idle");
  sr.querySelector("[data-summary-plus]").textContent = `+${tc.plus}`;
  sr.querySelector("[data-summary-minus]").textContent = `-${tc.minus}`;
  sr.querySelector("[data-summary-state]").textContent = cs;
  sr.querySelector("[data-summary-time]").textContent = state.mode === "idle" ? "" : tr;
  const se = sr.querySelector("[data-summary-elapsed]");
  if (state.mode === "idle") { se.textContent = ""; se.classList.add("is-hidden"); }
  else { se.textContent = `Total time elapsed: ${tr}`; se.classList.remove("is-hidden"); }
}

/* ---- Tabs ---- */

function renderTabsAndPanels() {
  const studioBody = document.querySelector(".studio-body");
  const rightPane = document.querySelector(".pane--right");
  const leftPane = document.querySelector(".pane--left");
  const mobileSubbar = document.getElementById("mobile-subbar");
  const leftToggle = document.getElementById("mobile-left-toggle");
  const leftBackdrop = document.getElementById("mobile-left-backdrop");
  const isMobile = isMobileViewport();
  const showDesktopPane = state.rightPaneVisible && !isMobile;

  if (isMobile && !state.rightPaneVisible && state.mobileView !== "chat") {
    state.mobileView = "chat";
  }

  if (isMobile && state.mobileView !== "chat" && state.mobileView !== "plan" && state.mobileView !== "progress") {
    state.mobileView = "chat";
  }

  const showMobilePlanPanel = isMobile && state.rightPaneVisible && (state.mobileView === "plan" || state.mobileView === "progress");
  const showMobileChatPanel = !isMobile || state.mobileView === "chat";
  const mobilePanelTab = state.mobileView === "plan" || state.mobileView === "progress" ? state.mobileView : state.activeTab;
  const effectivePanelTab = isMobile ? mobilePanelTab : state.activeTab;

  if (studioBody) {
    studioBody.classList.toggle("has-right-pane", showDesktopPane);
    studioBody.classList.toggle("mobile-view-chat", isMobile && state.mobileView === "chat");
    studioBody.classList.toggle("mobile-view-plan", isMobile && state.mobileView === "plan");
    studioBody.classList.toggle("mobile-view-progress", isMobile && state.mobileView === "progress");
    studioBody.classList.toggle("mobile-left-open", isMobile && state.mobileLeftPaneOpen);
  }
  if (rightPane) rightPane.setAttribute("aria-hidden", showDesktopPane || showMobilePlanPanel ? "false" : "true");
  if (mobileSubbar) mobileSubbar.classList.toggle("is-hidden", !isMobile);
  if (leftToggle) leftToggle.setAttribute("aria-expanded", isMobile && state.mobileLeftPaneOpen ? "true" : "false");
  if (leftBackdrop) leftBackdrop.classList.toggle("is-active", isMobile && state.mobileLeftPaneOpen);
  if (leftPane) leftPane.setAttribute("aria-hidden", isMobile && !state.mobileLeftPaneOpen ? "true" : "false");

  document.querySelectorAll(".doc-tab").forEach((tab) => {
    const inMobileSubbar = tab.closest("#mobile-subbar") !== null;
    const selected = inMobileSubbar && isMobile ? tab.dataset.tab === state.mobileView : tab.dataset.tab === effectivePanelTab;
    if (inMobileSubbar) {
      const disabled = (tab.dataset.tab === "plan" || tab.dataset.tab === "progress") && !state.rightPaneVisible;
      tab.disabled = disabled;
    }
    tab.classList.toggle("doc-tab--active", selected);
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  });

  const centerPane = document.querySelector(".pane--center");
  if (centerPane) centerPane.classList.toggle("is-hidden", isMobile && !showMobileChatPanel);
  if (rightPane) rightPane.classList.toggle("is-hidden", isMobile && !showMobilePlanPanel);

  document.getElementById("right-plan-panel").classList.toggle("is-hidden", effectivePanelTab !== "plan");
  document.getElementById("right-progress-panel").classList.toggle("is-hidden", effectivePanelTab !== "progress");
}

/* ---- Profile rendering ---- */

function renderReferralBanner() {
  const banner = document.getElementById("referral-banner");
  if (banner) banner.classList.toggle("is-hidden", state.referralDismissed);
}

function renderHeatmap(container) {
  const monthLabels = HEATMAP_MONTHS.map(
    (label) => `<span>${escapeHtml(label)}</span>`
  ).join("");
  const dayLabels = HEATMAP_DAYS.map(
    (label) => `<span>${escapeHtml(label)}</span>`
  ).join("");

  const cells = profileHeatmapData
    .map((level) => {
      const levelClass = level > 0 ? ` heatmap-cell--level-${level}` : "";
      return `<span class="heatmap-cell${levelClass}" aria-hidden="true"></span>`;
    })
    .join("");

  container.innerHTML = `
    <div class="heatmap-layout">
      <div class="heatmap-days">${dayLabels}</div>
      <div class="heatmap-main">
        <div class="heatmap-months">${monthLabels}</div>
        <div class="heatmap-grid">${cells}</div>
      </div>
    </div>
  `;
}

function renderLineChart(container, series) {
  const width = 800;
  const height = 100;
  const padX = 4;
  const padY = 8;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const coords = series.map((value, index) => {
    const x = padX + (index / (series.length - 1)) * innerW;
    const y = padY + innerH - value * innerH;
    return [x, y];
  });

  const linePath = coords
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)} ${(padY + innerH).toFixed(1)} L${coords[0][0].toFixed(1)} ${(padY + innerH).toFixed(1)} Z`;

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Token usage over time">
      <defs>
        <linearGradient id="tokens-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(245, 78, 0, 0.35)"/>
          <stop offset="100%" stop-color="rgba(245, 78, 0, 0)"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#tokens-fill)"/>
      <path d="${linePath}" fill="none" stroke="#f54e00" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>
  `;
}

function renderStackedBarChart(container, series) {
  const width = 800;
  const height = 100;
  const padX = 2;
  const padY = 4;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const barGap = 2;
  const barWidth = (innerW - barGap * (series.length - 1)) / series.length;

  const bars = series
    .map((entry, index) => {
      const x = padX + index * (barWidth + barGap);
      const cloudH = entry.cloud * innerH;
      const localH = entry.local * innerH;
      const cloudY = padY + innerH - cloudH;
      const localY = cloudY - localH;
      return `
        <rect x="${x.toFixed(2)}" y="${cloudY.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${cloudH.toFixed(2)}" fill="#f54e00" rx="0.5"/>
        <rect x="${x.toFixed(2)}" y="${localY.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${localH.toFixed(2)}" fill="#6b4220" rx="0.5"/>
      `;
    })
    .join("");

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" role="img" aria-label="Agent usage over time">
      ${bars}
    </svg>
  `;
}

function mountProfile() {
  const profileView = document.getElementById("profile-view");
  const template = document.getElementById("profile-view-template");
  if (!profileView || !template || profileMounted) return;

  profileView.appendChild(template.content.cloneNode(true));
  profileMounted = true;

  const { user, stats, social, models, tokensTotal, agentsTotal, agentsLegend } = profileData;

  document.getElementById("profile-joined").textContent = `Joined ${user.joinedDaysAgo} days ago`;
  document.getElementById("profile-social").innerHTML = social
    .map(
      (item) => `
        <li>
          <a class="profile-social__link" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">
            ${SOCIAL_ICONS[item.id] || ""}
            ${escapeHtml(item.label)}
          </a>
        </li>
      `
    )
    .join("");

  document.getElementById("profile-avatar").textContent = user.initials;
  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-handle").textContent = `@${user.handle}`;

  document.getElementById("profile-stats").innerHTML = stats
    .map(
      (stat) => `
        <div class="profile-stat">
          <span class="profile-stat__label">${escapeHtml(stat.label)}</span>
          <span class="profile-stat__value">${escapeHtml(stat.value)}</span>
        </div>
      `
    )
    .join("");

  renderHeatmap(document.getElementById("profile-heatmap"));

  document.getElementById("profile-models").innerHTML = models
    .map(
      (model) => `
        <article class="profile-model-card">
          <span class="profile-model-card__rank">${model.rank}</span>
          <span class="profile-model-card__icon">${escapeHtml(model.icon)}</span>
          <span class="profile-model-card__name">${escapeHtml(model.name)}</span>
        </article>
      `
    )
    .join("");

  document.getElementById("profile-tokens-total").textContent = tokensTotal;
  renderLineChart(document.getElementById("profile-tokens-chart"), profileTokensSeries);

  document.getElementById("profile-agents-total").textContent = agentsTotal;
  document.getElementById("profile-agents-legend").innerHTML = `
    <span class="profile-legend__item">
      <span class="profile-legend__swatch profile-legend__swatch--local"></span>
      Local (${agentsLegend.local})
    </span>
    <span class="profile-legend__item">
      <span class="profile-legend__swatch profile-legend__swatch--cloud"></span>
      Cloud (${agentsLegend.cloud})
    </span>
  `;
  renderStackedBarChart(document.getElementById("profile-agents-chart"), profileAgentsSeries);
}

function mountAgentWindow() {
  const repoList = document.getElementById("agent-repo-list");
  if (!repoList || agentWindowMounted) return;

  repoList.innerHTML = agentWindowData
    .map(
      (repo) => `
        <section class="agent-repo-group">
          <h3 class="agent-repo-name">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4.5A1 1 0 0 1 3.5 3.5h3.2l1.3 1.3h5.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-7z" stroke="currentColor" stroke-width="1.1" fill="none" stroke-linejoin="round"/></svg>
            ${escapeHtml(repo.name)}
          </h3>
          <ul class="agent-recent-list">
            ${repo.items
              .map(
                (item) => `
                  <li class="agent-recent-item">
                    <span class="agent-recent-item__dot" aria-hidden="true"></span>
                    <span class="agent-recent-item__label">${escapeHtml(item)}</span>
                  </li>
                `
              )
              .join("")}
            ${
              repo.seeMore
                ? `<li><button type="button" class="agent-see-more">See more</button></li>`
                : ""
            }
          </ul>
        </section>
      `
    )
    .join("");

  agentWindowMounted = true;
}

function renderActiveView() {
  const isProfile = state.activeView === "profile";
  const isAgentWindow = state.activeView === "agentWindow";
  const studioBody = document.querySelector(".studio-body");
  const profileView = document.getElementById("profile-view");
  const agentWindowView = document.getElementById("agent-window-view");
  const mobileSubbar = document.getElementById("mobile-subbar");
  const studioHeader = document.querySelector(".studio-header");
  const headerTitle = document.getElementById("header-thread-title");

  if (!profileMounted) mountProfile();
  if (!agentWindowMounted) mountAgentWindow();

  if (studioBody) studioBody.classList.toggle("is-hidden", isProfile || isAgentWindow);
  if (profileView) profileView.classList.toggle("is-hidden", !isProfile);
  if (agentWindowView) agentWindowView.classList.toggle("is-hidden", !isAgentWindow);
  if (mobileSubbar) mobileSubbar.classList.toggle("is-hidden", isProfile || isAgentWindow);
  if (studioHeader) studioHeader.classList.toggle("is-hidden", isAgentWindow);

  if (headerTitle) {
    if (isProfile) {
      headerTitle.textContent = profileData.user.name;
    } else if (!isAgentWindow) {
      headerTitle.textContent = getHeaderTitle();
    }
  }

  if (isProfile || isAgentWindow) {
    state.mobileLeftPaneOpen = false;
    renderTabsAndPanels();
  }
}

function getHeaderTitle() {
  if (state.mode === "empty") return DEFAULT_THREAD_TITLE;
  return ACTIVE_THREAD_TITLE;
}

/* ---- Render all ---- */

function renderAll() {
  renderReferralBanner();
  renderActiveView();
  if (state.activeView === "profile" || state.activeView === "agentWindow") return;

  renderTaskList();
  renderCenter();
  renderRightPlan();
  renderRightProgress();
  renderTabsAndPanels();
  renderHeaderStatus();
}

/* ---- Build flow (existing) ---- */

function pushBuildLine(kind, text) {
  state.buildLines.push({ id: state.nextLineId, kind, text, fresh: true });
  state.nextLineId += 1;
}

function setActivePhase(index) {
  state.currentPhaseIndex = index;
  const phase = state.phases[index];
  phase.status = "active";
  phase.startedAt = Date.now();
  phase.elapsedMs = 0;
  pushBuildLine("phase", `→ ${phase.title}`);
  schedulePhaseAdvance(index);
}

function completePhase(index) {
  const phase = state.phases[index];
  if (!phase || phase.status !== "active") return;
  phase.status = "done";
  phase.completedAt = Date.now();
  phase.elapsedMs = phase.completedAt - phase.startedAt;
  pushBuildLine("phase", `✓ Completed ${phase.title} (${formatDuration(phase.elapsedMs)})`);
}

function schedulePhaseAdvance(index) {
  const phase = state.phases[index];
  clearTimeout(state.phaseTimerId);
  state.phaseTimerId = setTimeout(() => {
    completePhase(index);
    const next = index + 1;
    if (next < state.phases.length) setActivePhase(next);
    else finishBuild();
    renderAll();
  }, phase.durationMs);
}

function pumpBuildLine() {
  if (state.mode !== "building") return;
  const phase = state.phases[state.currentPhaseIndex];
  if (!phase) return;
  const line = phase.logs[phase.lineIndex];
  if (line) {
    pushBuildLine(line.kind, line.text);
    phase.lineIndex += 1;
    renderAll();
  }
}

function tickRuntime() {
  if (!state.buildStartedAt) return;
  state.runtimeMs = Date.now() - state.buildStartedAt;
  state.phases.forEach((p) => {
    if (p.status === "active") p.elapsedMs = Date.now() - p.startedAt;
  });
  renderAll();
}

function clearAllTimers() {
  clearInterval(state.tickerId);
  clearInterval(state.lineTickerId);
  clearTimeout(state.phaseTimerId);
  clearTimeout(state.promptTimerId);
  clearTimeout(state.thinkingTimerId);
  clearTimeout(state.agentTypeTimerId);
  clearTimeout(state.revealTimerId);
  clearTimeout(state.rightPaneTimerId);
  state.tickerId = null;
  state.lineTickerId = null;
  state.phaseTimerId = null;
  state.promptTimerId = null;
  state.thinkingTimerId = null;
  state.agentTypeTimerId = null;
  state.revealTimerId = null;
  state.rightPaneTimerId = null;
}

function finishBuild() {
  state.mode = "done";
  state.currentPhaseIndex = -1;
  clearAllTimers();
  pushBuildLine("git", "$ git status");
  pushBuildLine("git", "All phases finished. Build output ready for review.");
}

function resetBuildState() {
  clearAllTimers();
  state.mode = "idle";
  state.activeTab = "progress";
  state.rightPaneVisible = true;
  state.mobileView = "chat";
  state.mobileLeftPaneOpen = false;
  state.phases = createPhaseState();
  state.currentPhaseIndex = -1;
  state.buildStartedAt = null;
  state.runtimeMs = 0;
  state.buildLines = [];
  state.nextLineId = 1;
  state.promptIndex = 0;
  state.agentTypeIndex = 0;
  state.revealIndex = 0;
  state.revealComplete = false;

  const threadStream = document.getElementById("thread-stream");
  if (threadStream) threadStream.removeAttribute("data-center-mounted");
  const progressPanel = document.getElementById("right-progress-panel");
  if (progressPanel) progressPanel.removeAttribute("data-progress-mounted");
  const planPanel = document.getElementById("right-plan-panel");
  if (planPanel) planPanel.removeAttribute("data-plan-rendered");
}

function startBuild() {
  resetBuildState();
  state.revealComplete = true;
  state.mode = "building";
  state.activeTab = "progress";
  if (isMobileViewport()) state.mobileView = "progress";
  state.buildStartedAt = Date.now();
  pushBuildLine("git", '$ agent -p "Implement login flow in four phases"');
  setActivePhase(0);
  state.tickerId = setInterval(tickRuntime, 1000);
  state.lineTickerId = setInterval(pumpBuildLine, 650);
  renderAll();
}

/* ---- Animated intro flow ---- */

function startPrompting() {
  state.mode = "prompting";
  state.promptIndex = 0;
  renderAll();

  function typeNextChar() {
    if (state.mode !== "prompting") return;
    state.promptIndex += 1;
    // Update textarea directly (no full re-render to avoid flicker).
    const textarea = document.querySelector(".thread-composer textarea");
    if (textarea) textarea.value = PROMPT_TEXT.slice(0, state.promptIndex);
    if (state.promptIndex < PROMPT_TEXT.length) {
      state.promptTimerId = setTimeout(typeNextChar, TYPEWRITER_SPEED_MS);
    } else {
      // Prompt fully typed → auto-send after a brief pause.
      state.promptTimerId = setTimeout(sendPrompt, 600);
    }
  }
  state.promptTimerId = setTimeout(typeNextChar, TYPEWRITER_SPEED_MS);
}

function sendPrompt() {
  // Transition: move prompt from textarea into the chat stream as a user bubble.
  state.mode = "thinking";
  renderAll();
  state.thinkingTimerId = setTimeout(startAgentTyping, THINKING_DURATION_MS);
}

function startAgentTyping() {
  state.mode = "agentTyping";
  state.agentTypeIndex = 0;
  renderAll();

  function typeNextChar() {
    if (state.mode !== "agentTyping") return;
    state.agentTypeIndex += 1;
    renderCenterAgentTyping();
    if (state.agentTypeIndex < AGENT_RESPONSE_TEXT.length) {
      state.agentTypeTimerId = setTimeout(typeNextChar, AGENT_TYPE_SPEED_MS);
    } else {
      // Agent response done → reveal the plan after a brief pause.
      state.agentTypeTimerId = setTimeout(startPlanReveal, 600);
    }
  }
  state.agentTypeTimerId = setTimeout(typeNextChar, AGENT_TYPE_SPEED_MS);
}

function startPlanReveal() {
  state.mode = "idle";
  state.revealIndex = 0;
  state.revealComplete = false;
  renderAll();

  // Hide footer initially, reveal phases one by one.
  const root = document.getElementById("thread-stream");
  const footer = root.querySelector(".center-plan-card__footer");
  if (footer) footer.classList.add("is-hidden");
  const phaseItems = root.querySelectorAll("[data-center-phase], [data-center-summary]");
  phaseItems.forEach((item) => {
    item.classList.remove("phase-item--reveal");
    item.classList.add("phase-item--reveal-hidden");
  });

  state.rightPaneTimerId = setTimeout(() => {
    state.rightPaneVisible = true;
    state.activeTab = "plan";
    renderAll();
  }, RIGHT_PANE_REVEAL_DELAY_MS);

  setTimeout(revealNextPhase, PHASE_REVEAL_GAP_MS);
}

function startAnimatedFlow() {
  clearAllTimers();
  state.mode = "empty";
  state.activeTab = "progress";
  state.rightPaneVisible = false;
  state.mobileView = "chat";
  state.mobileLeftPaneOpen = false;
  state.revealComplete = false;
  renderAll();
  setTimeout(startPrompting, 800);
}

/* ---- Events ---- */

function bindEvents() {
  const threadStream = document.getElementById("thread-stream");
  const mobileLeftToggle = document.getElementById("mobile-left-toggle");
  const mobileLeftBackdrop = document.getElementById("mobile-left-backdrop");

  function closeMobileLeftPane() {
    if (!state.mobileLeftPaneOpen) return;
    state.mobileLeftPaneOpen = false;
    renderTabsAndPanels();
  }

  threadStream.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLElement)) return;
    if (event.target.id === "build-button-inline") {
      startBuild();
      return;
    }
    const phaseCard = event.target.closest(".phase-item--clickable");
    if (phaseCard instanceof HTMLElement && phaseCard.dataset.phaseIndex) {
      highlightRightPlanPhase(Number(phaseCard.dataset.phaseIndex));
    }
  });

  document.querySelectorAll(".doc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.disabled) return;
      if (isMobileViewport()) {
        state.mobileView = tab.dataset.tab;
        if (tab.dataset.tab === "plan" || tab.dataset.tab === "progress") {
          state.activeTab = tab.dataset.tab;
        }
      } else {
        state.activeTab = tab.dataset.tab;
      }
      renderTabsAndPanels();
    });
  });

  if (mobileLeftToggle) {
    mobileLeftToggle.addEventListener("click", () => {
      state.mobileLeftPaneOpen = !state.mobileLeftPaneOpen;
      renderTabsAndPanels();
    });
  }

  if (mobileLeftBackdrop) {
    mobileLeftBackdrop.addEventListener("click", closeMobileLeftPane);
  }

  window.addEventListener("resize", () => {
    if (!isMobileViewport()) {
      if (state.mobileLeftPaneOpen) state.mobileLeftPaneOpen = false;
      if (state.activeTab === "chat") state.activeTab = "progress";
    }
    renderTabsAndPanels();
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (state.activeView === "profile" || state.activeView === "agentWindow") {
        state.activeView = "workspace";
        renderAll();
        return;
      }
      closeMobileLeftPane();
    }
  });

  document.querySelector(".thread-composer").addEventListener("submit", (e) => e.preventDefault());

  const sidebarUserBtn = document.getElementById("sidebar-user-btn");
  if (sidebarUserBtn) {
    sidebarUserBtn.addEventListener("click", () => {
      state.activeView = "profile";
      state.mobileLeftPaneOpen = false;
      renderAll();
    });
  }

  const newAgentBtn = document.querySelector(".new-agent-btn");
  if (newAgentBtn) {
    newAgentBtn.addEventListener("click", () => {
      state.activeView = "agentWindow";
      state.mobileLeftPaneOpen = false;
      renderAll();
    });
  }

  const agentEditorLink = document.getElementById("agent-editor-link");
  if (agentEditorLink) {
    agentEditorLink.addEventListener("click", () => {
      state.activeView = "workspace";
      renderAll();
    });
  }

  const referralClose = document.getElementById("referral-banner-close");
  if (referralClose) {
    referralClose.addEventListener("click", (event) => {
      event.stopPropagation();
      state.referralDismissed = true;
      renderReferralBanner();
    });
  }

  document.getElementById("profile-view")?.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLElement)) return;

    if (event.target.closest("#profile-back-btn")) {
      state.activeView = "workspace";
      renderAll();
      return;
    }

    if (event.target.closest("#profile-share-btn") || event.target.closest("#profile-edit-btn")) {
      event.preventDefault();
    }
  });
}

/* ---- Init ---- */

mountProfile();
mountAgentWindow();
bindEvents();
startAnimatedFlow();
