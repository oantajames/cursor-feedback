/* ===================================================================
   Codex Feedback — Animated Plan-to-Build Demo
   States: empty → prompting → thinking → idle → building → done
   =================================================================== */

const PROMPT_TEXT =
  "Rebuild this workspace as the Codex app launch experience. Remove all legacy branding, apply Codex visual styling, and keep the same plan cards plus live progress stepper behavior.";

const AGENT_RESPONSE_TEXT =
  "I reviewed the prototype and prepared a full Codex adaptation plan. I will retheme the interface to a Codex-style visual system, rewrite the scenario copy, preserve the phased execution lifecycle, and keep the card and progress stepper interactions fully truthful.";

const DEFAULT_THREAD_TITLE = "New implementation request";
const DEFAULT_THREAD_SUBTITLE = "Waiting for your prompt";
const ACTIVE_THREAD_TITLE = "Codex launch workspace polish";
const ACTIVE_THREAD_SUBTITLE = "GPT-5.3-Codex · High";

const TYPEWRITER_SPEED_MS = 28;
const AGENT_TYPE_SPEED_MS = 12;
const THINKING_DURATION_MS = 2200;
const PHASE_REVEAL_GAP_MS = 400;
const PLAN_HIGHLIGHT_DURATION_MS = 2200;
const RIGHT_PANE_REVEAL_DELAY_MS = 220;

const DEFAULT_TASK = {
  title: "New implementation request",
  branch: "codex/new-request",
  delta: "— —",
  time: "draft",
};

const ACTIVE_TASK = {
  title: "Codex launch workspace polish",
  branch: "codex/launch-ui-refresh",
  delta: "+148 -19",
  time: "now",
};

const phaseBlueprint = [
  {
    id: "phase-foundation",
    title: "Phase 1: Codex visual foundation",
    description: "Retheme shell colors, typography, and atmospheric surfaces.",
    eta: "2m",
    changes: { plus: 30, minus: 12 },
    subtasks: [
      "Define Codex token palette",
      "Refine shell chrome and panes",
      "Stabilize responsive spacing",
    ],
    durationMs: 7000,
    logs: [
      { kind: "phase", text: "Bootstrapping Codex visual foundation..." },
      { kind: "code", text: "update root color tokens for Codex surfaces" },
      { kind: "code", text: "tune pane elevations and border rhythm" },
      { kind: "code", text: "refine shell spacing and typography scale" },
      { kind: "git", text: "$ npm run lint -- styles.css" },
    ],
  },
  {
    id: "phase-content",
    title: "Phase 2: Scenario and flow rewrite",
    description: "Replace auth-specific story with Codex launch workflow copy.",
    eta: "3m",
    changes: { plus: 26, minus: 8 },
    subtasks: [
      "Rewrite prompt and planning narrative",
      "Align phase labels and execution logs",
    ],
    durationMs: 8000,
    logs: [
      { kind: "phase", text: "Rewriting thread narrative for Codex..." },
      { kind: "code", text: "update prompt and agent response constants" },
      { kind: "code", text: "rewrite planDocument for Codex launch workflow" },
      { kind: "code", text: "sync phase subtitles and task card labels" },
      { kind: "git", text: "$ npm run lint -- app.js" },
    ],
  },
  {
    id: "phase-cards",
    title: "Phase 3: Card system and stepper polish",
    description: "Apply Codex card language while preserving truthful progress.",
    eta: "3m",
    changes: { plus: 38, minus: 10 },
    subtasks: [
      "Refine plan cards and metric chips",
      "Polish active/done stepper states",
    ],
    durationMs: 8000,
    logs: [
      { kind: "phase", text: "Polishing Codex plan and progress cards..." },
      { kind: "code", text: "upgrade card shadows and rounded geometry" },
      { kind: "code", text: "retune stepper nodes, rails, and status badges" },
      { kind: "code", text: "improve build stream card readability" },
      { kind: "git", text: "$ npm run test -- progress-stepper" },
    ],
  },
  {
    id: "phase-handoff",
    title: "Phase 4: Verification and handoff",
    description: "Run checks, remove legacy naming, and finalize review output.",
    eta: "2m",
    changes: { plus: 18, minus: 5 },
    subtasks: [
      "Validate mobile tabs and fixed composer",
      "Confirm naming cleanup across docs",
      "Prepare final build summary",
    ],
    durationMs: 6000,
    logs: [
      { kind: "phase", text: "Running final Codex verification..." },
      { kind: "git", text: "$ node --check app.js" },
      { kind: "code", text: "update README with Codex Feedback positioning" },
      { kind: "git", text: "$ git status --short" },
      { kind: "phase", text: "Preparing Codex handoff summary." },
    ],
  },
];

const planDocument = {
  title: "Implementation Plan - Codex App Launch UI and Progress Experience",
  summary:
    "We will transform this prototype into a Codex-focused experience inspired by the OpenAI Codex product design language. The implementation preserves the existing plan-to-build lifecycle while updating copy, visual tokens, and card-based progress storytelling.",
  journey: [
    "Compose a Codex-focused implementation request",
    "Watch the assistant reason and reveal the implementation plan",
    "Review phase cards and launch the build",
    "Track truthful active and done transitions in the stepper",
    "Inspect runtime and file change signals",
    "Finish with a complete handoff summary",
  ],
  returningUsers:
    "Returning users should immediately see the same Codex workspace context with synchronized Chat, Plan, and Progress tabs across desktop and mobile.",
  phases: [
    {
      title: "Phase 1 - Codex Visual Foundation",
      tasks: [
        {
          label: "Establish Codex-inspired design tokens",
          items: [
            "Define a neutral-dark palette with high-contrast text layers.",
            "Add subtle ambient gradients that mirror Codex page mood.",
            "Normalize card borders, corner radii, and surface elevations.",
          ],
        },
        {
          label: "Refine application shell structure",
          items: [
            "Preserve left task rail, center stream, and right document pane.",
            "Keep desktop and mobile layout rules unchanged.",
            "Ensure fixed header/subbar/composer behavior on mobile.",
          ],
        },
      ],
    },
    {
      title: "Phase 2 - Codex Narrative Rewrite",
      tasks: [
        {
          label: "Replace legacy implementation story",
          items: [
            "Update prompt, assistant response, and task metadata text.",
            "Rewrite phase labels, logs, and summary content for Codex.",
            "Remove all legacy user-facing branding references.",
          ],
        },
        {
          label: "Align plan and progress language",
          items: [
            "Keep pending/active/done semantics truthful.",
            "Keep runtime and change counters visible and consistent.",
          ],
        },
      ],
    },
    {
      title: "Phase 3 - Card and Stepper Enhancements",
      tasks: [
        {
          label: "Upgrade card system in Codex style",
          items: [
            "Polish plan cards, build stream, and chip hierarchy.",
            "Use consistent spacing and reusable component classes.",
          ],
        },
        {
          label: "Refine progress stepper presentation",
          items: [
            "Improve active rings, completed marks, and connector rails.",
            "Retain the same state transitions and ordering logic.",
          ],
        },
      ],
    },
    {
      title: "Phase 4 - QA and Handoff",
      tasks: [
        {
          label: "Validate implementation integrity",
          items: [
            "Run static checks and naming audits.",
            "Confirm tab behavior across desktop and mobile.",
            "Prepare final commit-ready handoff summary.",
          ],
        },
      ],
    },
  ],
};

/* ---- State ---- */

const state = {
  mode: "empty", // empty | prompting | thinking | agentTyping | idle | building | done
  activeTab: "progress",
  rightPaneVisible: false,
  mobileView: "chat", // chat | plan | progress
  mobileLeftPaneOpen: false,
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

/* ---- Render all ---- */

function renderAll() {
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
  pushBuildLine("git", '$ codex -p "Implement Codex UI launch refresh in four phases"');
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
    if (event.key === "Escape") closeMobileLeftPane();
  });

  document.querySelector(".thread-composer").addEventListener("submit", (e) => e.preventDefault());
}

/* ---- Init ---- */

bindEvents();
startAnimatedFlow();
