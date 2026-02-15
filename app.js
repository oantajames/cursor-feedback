const tasks = [
  {
    title: "Login registration onboarding",
    branch: "cursor/login-flow-demo",
    delta: "+148 -19",
    time: "now",
  },
];

const phaseBlueprint = [
  {
    id: "phase-auth",
    title: "Phase 1: Auth skeleton",
    description: "Create routes, auth layout, and form containers.",
    eta: "2m",
    changes: { plus: 34, minus: 8 },
    subtasks: ["Scaffold auth routes", "Create login/register pages", "Verify lint baseline"],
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
    subtasks: ["Add form schema", "Wire field validation", "Handle loading + errors"],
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
    subtasks: ["Create register form", "Connect submit handler", "Link success to login"],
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
    subtasks: ["Run lint/tests", "Update docs", "Prepare final summary"],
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

const state = {
  mode: "idle",
  activeTab: "plan",
  phases: createPhaseState(),
  currentPhaseIndex: -1,
  buildStartedAt: null,
  runtimeMs: 0,
  buildLines: [],
  nextLineId: 1,
  tickerId: null,
  lineTickerId: null,
  phaseTimerId: null,
};

const PLAN_HIGHLIGHT_DURATION_MS = 2200;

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

function getPhaseProgressRatio(phase) {
  if (phase.status === "done") {
    return 1;
  }
  if (phase.status !== "active") {
    return 0;
  }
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
      const changes = getPhaseLiveChanges(phase);
      acc.plus += changes.plus;
      acc.minus += changes.minus;
      return acc;
    },
    { plus: 0, minus: 0 }
  );
}

function renderTaskList() {
  const root = document.getElementById("task-list");
  root.innerHTML = tasks
    .map(
      (task) => `
      <article class="task-card">
        <div class="task-card__title">${task.title}</div>
        <div class="task-card__meta">
          <span>${task.branch}</span>
          <span>${task.time}</span>
        </div>
        <div class="task-card__meta">
          <span class="text-positive">${task.delta.split(" ")[0]}</span>
          <span class="text-negative">${task.delta.split(" ")[1]}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function phaseItemMarkup(phase, index, showElapsed, interactive = false) {
  const statusClass =
    phase.status === "done"
      ? "phase-item phase-item--done"
      : phase.status === "active"
        ? "phase-item phase-item--active"
        : "phase-item";

  const showMetrics = phase.status !== "pending";
  const changes = getPhaseLiveChanges(phase);
  const interactiveClass = interactive ? " phase-item--clickable" : "";
  const phaseIndexAttr = interactive ? ` data-phase-index="${index}"` : "";

  return `
    <li class="${statusClass}${interactiveClass}"${phaseIndexAttr}>
      <span class="phase-item__index">${phase.status === "done" ? "✓" : index + 1}</span>
      <span>
        <div class="phase-item__title">${phase.title}</div>
        <div class="phase-item__desc">${phase.description}</div>
      </span>
      <span class="phase-item__meta-wrap">
        ${
          showMetrics
            ? `<span class="phase-item__changes progress-diff-badge"><span class="progress-diff-plus">+${changes.plus}</span><span class="progress-diff-minus">-${changes.minus}</span></span>`
            : ""
        }
        ${showMetrics ? `<span class="phase-item__eta">${formatDuration(phase.elapsedMs)}</span>` : ""}
      </span>
    </li>
  `;
}

function mountCenterOnce() {
  const root = document.getElementById("thread-stream");
  if (root.dataset.centerMounted === "true") {
    return;
  }
  const template = document.getElementById("center-plan-template");
  const fragment = template.content.cloneNode(true);

  const centerSummary = fragment.querySelector("#center-plan-summary");
  centerSummary.textContent = planDocument.summary;

  const centerPhaseList = fragment.querySelector("#center-phase-list");
  centerPhaseList.innerHTML = state.phases
    .map(
      (phase, index) => `
        <li class="phase-item phase-item--clickable" data-center-phase="${index}">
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
      <li class="phase-item phase-item--summary-card" data-center-summary>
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
  root.appendChild(fragment);
  root.dataset.centerMounted = "true";
}

function renderCenter() {
  const root = document.getElementById("thread-stream");
  mountCenterOnce();

  // Update each phase row in place.
  state.phases.forEach((phase, index) => {
    const row = root.querySelector(`[data-center-phase="${index}"]`);
    if (!row) {
      return;
    }
    const showMetrics = phase.status !== "pending";
    const changes = getPhaseLiveChanges(phase);

    row.className =
      phase.status === "done"
        ? "phase-item phase-item--done phase-item--clickable"
        : phase.status === "active"
          ? "phase-item phase-item--active phase-item--clickable"
          : "phase-item phase-item--clickable";
    row.dataset.phaseIndex = `${index}`;
    row.dataset.centerPhase = `${index}`;

    row.querySelector("[data-cnode]").textContent = phase.status === "done" ? "✓" : `${index + 1}`;
    const diff = row.querySelector("[data-cdiff]");
    diff.classList.toggle("is-hidden", !showMetrics);
    row.querySelector("[data-cplus]").textContent = `+${changes.plus}`;
    row.querySelector("[data-cminus]").textContent = `-${changes.minus}`;
    row.querySelector("[data-ceta]").textContent = showMetrics ? formatDuration(phase.elapsedMs) : "";
  });

  // Update summary card.
  const totalChanges = getTotalLiveChanges(state.phases);
  const totalRuntime = formatDuration(state.runtimeMs);
  const completionState =
    state.mode === "done" ? "Completed" : state.mode === "building" ? "In progress" : "Pending";

  const summaryRow = root.querySelector("[data-center-summary]");
  summaryRow.className =
    state.mode === "done"
      ? "phase-item phase-item--done phase-item--summary-card"
      : "phase-item phase-item--summary-card";
  summaryRow.querySelector("[data-csnode]").textContent = state.mode === "done" ? "✓" : "5";
  summaryRow.querySelector("[data-csdesc]").textContent = completionState;
  const summaryDiff = summaryRow.querySelector("[data-csdiff]");
  summaryDiff.classList.toggle("is-hidden", state.mode === "idle");
  summaryRow.querySelector("[data-csplus]").textContent = `+${totalChanges.plus}`;
  summaryRow.querySelector("[data-csminus]").textContent = `-${totalChanges.minus}`;
  summaryRow.querySelector("[data-cseta]").textContent = state.mode !== "idle" ? totalRuntime : "";

  // Update build button.
  const inlineBuildButton = root.querySelector("#build-button-inline");
  if (inlineBuildButton) {
    if (state.mode === "idle") {
      inlineBuildButton.disabled = false;
      inlineBuildButton.textContent = "Build";
    } else if (state.mode === "building") {
      inlineBuildButton.disabled = true;
      inlineBuildButton.textContent = "Building...";
    } else {
      inlineBuildButton.disabled = false;
      inlineBuildButton.textContent = "Build again";
    }
  }

  // Update build stream (only append new lines).
  const buildStreamCard = root.querySelector("#center-build-stream");
  const logRoot = root.querySelector("#build-log-lines");
  if (state.mode === "idle") {
    buildStreamCard.classList.add("is-hidden");
    logRoot.innerHTML = "";
  } else {
    buildStreamCard.classList.remove("is-hidden");
    const existingCount = logRoot.children.length;
    const newLines = state.buildLines.slice(existingCount);
    newLines.forEach((line) => {
      const el = document.createElement("div");
      el.className = `build-log-line build-log-line--${line.kind} build-log-line--new`;
      el.textContent = line.text;
      logRoot.appendChild(el);
    });

    // Remove typing class from previous last line, add to newest.
    const allLogLines = logRoot.querySelectorAll(".build-log-line");
    allLogLines.forEach((el) => el.classList.remove("build-log-line--typing"));
    if (state.mode === "building" && allLogLines.length > 0) {
      allLogLines[allLogLines.length - 1].classList.add("build-log-line--typing");
    }

    logRoot.scrollTop = logRoot.scrollHeight;
    root.scrollTop = root.scrollHeight;
  }
}

function renderRightPlan() {
  const rightPlanPanel = document.getElementById("right-plan-panel");
  const planTemplate = document.getElementById("right-plan-template");
  const fragment = planTemplate.content.cloneNode(true);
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
                  ${task.items.map((subTask) => `<li>${withInlineCodeChips(subTask)}</li>`).join("")}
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

  rightPlanPanel.innerHTML = "";
  rightPlanPanel.appendChild(fragment);
}

function highlightRightPlanPhase(phaseIndex) {
  state.activeTab = "plan";
  renderTabsAndPanels();

  const rightPlanPanel = document.getElementById("right-plan-panel");
  const target = rightPlanPanel.querySelector(`[data-plan-phase-index="${phaseIndex}"]`);
  if (!target) {
    return;
  }

  target.classList.remove("plan-phase--flash");
  // Reflow so repeated clicks retrigger the animation.
  // eslint-disable-next-line no-unused-expressions
  target.offsetWidth;
  target.classList.add("plan-phase--flash");
  target.scrollIntoView({ behavior: "smooth", block: "nearest" });

  window.setTimeout(() => {
    target.classList.remove("plan-phase--flash");
  }, PLAN_HIGHLIGHT_DURATION_MS);
}

function renderRightProgress() {
  const panel = document.getElementById("right-progress-panel");
  if (!panel.querySelector("[data-progress-mounted='true']")) {
    const progressTemplate = document.getElementById("right-progress-template");
    const fragment = progressTemplate.content.cloneNode(true);
    panel.innerHTML = "";
    panel.appendChild(fragment);

    const timelineInit = panel.querySelector("#progress-phase-list");
    timelineInit.innerHTML = state.phases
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
              <ul class="progress-subtasks" data-subtasks>
                ${phase.subtasks
                  .map(
                    (subtask) => `
                      <li class="progress-subtask">
                        <span class="progress-check" aria-hidden="true" data-subcheck></span>
                        <span>${escapeHtml(subtask)}</span>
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

    timelineInit.insertAdjacentHTML(
      "beforeend",
      `
        <li class="progress-item progress-item--summary" data-summary-row>
          <span class="progress-item__node" data-summary-node>5</span>
          <div>
            <div class="progress-item__header">
              <div class="progress-item__title">Plan implemented</div>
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

  const activePhase = state.phases.find((phase) => phase.status === "active");
  const activePhaseLabel = panel.querySelector("#active-phase-label");
  activePhaseLabel.textContent = activePhase ? activePhase.title : state.mode === "done" ? "Completed" : "Pending";

  const currentStepText = panel.querySelector("#current-step-text");
  const latestLine = state.buildLines.length > 0 ? state.buildLines[state.buildLines.length - 1].text : "";
  currentStepText.textContent = latestLine || "Waiting to start build...";

  state.phases.forEach((phase, index) => {
    const row = panel.querySelector(`[data-phase-index="${index}"]`);
    if (!row) {
      return;
    }
    row.className =
      phase.status === "done"
        ? "progress-item progress-item--done"
        : phase.status === "active"
          ? "progress-item progress-item--active"
          : "progress-item";

    const node = row.querySelector("[data-node]");
    node.textContent = phase.status === "done" ? "✓" : `${index + 1}`;

    const phaseStateLabel =
      phase.status === "done" ? "Done" : phase.status === "active" ? "Running" : "Pending";
    const showMetrics = phase.status !== "pending";
    const changes = getPhaseLiveChanges(phase);

    row.querySelector("[data-status]").textContent = phaseStateLabel;
    row.querySelector("[data-time]").textContent = showMetrics ? formatDuration(phase.elapsedMs) : "";

    const diff = row.querySelector("[data-diff]");
    diff.classList.toggle("is-hidden", !showMetrics);
    row.querySelector("[data-plus]").textContent = `+${changes.plus}`;
    row.querySelector("[data-minus]").textContent = `-${changes.minus}`;

    const totalSubtasks = phase.subtasks.length;
    let completedSubtasks = 0;
    if (phase.status === "done") {
      completedSubtasks = totalSubtasks;
    } else if (phase.status === "active") {
      const ratio = Math.min(1, phase.lineIndex / Math.max(1, phase.logs.length));
      completedSubtasks = Math.min(totalSubtasks, Math.floor(ratio * totalSubtasks));
    }
    row.querySelectorAll("[data-subcheck]").forEach((check, checkIndex) => {
      check.classList.toggle("is-checked", checkIndex < completedSubtasks);
    });
  });

  const totalChanges = getTotalLiveChanges(state.phases);

  const totalRuntime = formatDuration(state.runtimeMs);
  const completionState =
    state.mode === "done" ? "Completed" : state.mode === "building" ? "In progress" : "Pending";
  const summaryRow = panel.querySelector("[data-summary-row]");
  summaryRow.className =
    state.mode === "done"
      ? "progress-item progress-item--done progress-item--summary"
      : "progress-item progress-item--summary";
  summaryRow.querySelector("[data-summary-node]").textContent = state.mode === "done" ? "✓" : "5";
  const summaryDiff = summaryRow.querySelector("[data-summary-diff]");
  summaryDiff.classList.toggle("is-hidden", state.mode === "idle");
  summaryRow.querySelector("[data-summary-plus]").textContent = `+${totalChanges.plus}`;
  summaryRow.querySelector("[data-summary-minus]").textContent = `-${totalChanges.minus}`;
  summaryRow.querySelector("[data-summary-state]").textContent = completionState;
  summaryRow.querySelector("[data-summary-time]").textContent = state.mode === "idle" ? "" : totalRuntime;
  const summaryElapsed = summaryRow.querySelector("[data-summary-elapsed]");
  if (state.mode === "idle") {
    summaryElapsed.textContent = "";
    summaryElapsed.classList.add("is-hidden");
  } else {
    summaryElapsed.textContent = `Total time elapsed: ${totalRuntime}`;
    summaryElapsed.classList.remove("is-hidden");
  }
}

function renderTabsAndPanels() {
  const tabs = document.querySelectorAll(".doc-tab");
  const planPanel = document.getElementById("right-plan-panel");
  const progressPanel = document.getElementById("right-progress-panel");

  tabs.forEach((tab) => {
    const selected = tab.dataset.tab === state.activeTab;
    tab.classList.toggle("doc-tab--active", selected);
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  });

  planPanel.classList.toggle("is-hidden", state.activeTab !== "plan");
  progressPanel.classList.toggle("is-hidden", state.activeTab !== "progress");
}

function renderHeaderStatus() {
  const status = document.getElementById("session-status-label");
  if (state.mode === "idle") {
    status.textContent = "Plan";
    return;
  }
  if (state.mode === "building") {
    status.textContent = "Building";
    return;
  }
  status.textContent = "Completed";
}

function renderBuildButton() {
  const button = document.getElementById("build-button-inline");
  if (!button) {
    return;
  }
  if (state.mode === "idle") {
    button.disabled = false;
    button.textContent = "Build";
    return;
  }
  if (state.mode === "building") {
    button.disabled = true;
    button.textContent = "Building...";
    return;
  }
  button.disabled = false;
  button.textContent = "Build again";
}

function renderAll() {
  renderCenter();
  renderRightPlan();
  renderRightProgress();
  renderTabsAndPanels();
  renderHeaderStatus();
  renderBuildButton();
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
  if (!phase || phase.status !== "active") {
    return;
  }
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
    const nextIndex = index + 1;
    if (nextIndex < state.phases.length) {
      setActivePhase(nextIndex);
    } else {
      finishBuild();
    }
    renderAll();
  }, phase.durationMs);
}

function pushBuildLine(kind, text) {
  state.buildLines.push({
    id: state.nextLineId,
    kind,
    text,
    fresh: true,
  });
  state.nextLineId += 1;
}

function pumpBuildLine() {
  if (state.mode !== "building") {
    return;
  }
  const phase = state.phases[state.currentPhaseIndex];
  if (!phase) {
    return;
  }
  const line = phase.logs[phase.lineIndex];
  if (line) {
    pushBuildLine(line.kind, line.text);
    phase.lineIndex += 1;
    renderAll();
  }
}

function tickRuntime() {
  if (!state.buildStartedAt) {
    return;
  }
  state.runtimeMs = Date.now() - state.buildStartedAt;
  state.phases.forEach((phase) => {
    if (phase.status === "active") {
      phase.elapsedMs = Date.now() - phase.startedAt;
    }
  });
  renderAll();
}

function clearTimers() {
  clearInterval(state.tickerId);
  clearInterval(state.lineTickerId);
  clearTimeout(state.phaseTimerId);
  state.tickerId = null;
  state.lineTickerId = null;
  state.phaseTimerId = null;
}

function finishBuild() {
  state.mode = "done";
  state.currentPhaseIndex = -1;
  clearTimers();
  pushBuildLine("git", "$ git status");
  pushBuildLine("git", "All phases finished. Build output ready for review.");
}

function resetBuildState() {
  clearTimers();
  state.mode = "idle";
  state.activeTab = "plan";
  state.phases = createPhaseState();
  state.currentPhaseIndex = -1;
  state.buildStartedAt = null;
  state.runtimeMs = 0;
  state.buildLines = [];
  state.nextLineId = 1;

  // Reset mounted flags so UI rebuilds fresh.
  const threadStream = document.getElementById("thread-stream");
  if (threadStream) {
    threadStream.removeAttribute("data-center-mounted");
  }
  const progressPanel = document.getElementById("right-progress-panel");
  if (progressPanel) {
    progressPanel.removeAttribute("data-progress-mounted");
  }
}

function startBuild() {
  resetBuildState();
  state.mode = "building";
  state.activeTab = "progress";
  state.buildStartedAt = Date.now();
  pushBuildLine("git", '$ agent -p "Implement login flow in four phases"');
  setActivePhase(0);
  state.tickerId = setInterval(tickRuntime, 1000);
  state.lineTickerId = setInterval(pumpBuildLine, 650);
  renderAll();
}

function bindEvents() {
  const threadStream = document.getElementById("thread-stream");
  threadStream.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.id === "build-button-inline") {
      startBuild();
      return;
    }

    if (!(event.target instanceof HTMLElement)) {
      return;
    }
    const phaseCard = event.target.closest(".phase-item--clickable");
    if (phaseCard instanceof HTMLElement && phaseCard.dataset.phaseIndex) {
      highlightRightPlanPhase(Number(phaseCard.dataset.phaseIndex));
    }
  });

  document.querySelectorAll(".doc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeTab = tab.dataset.tab;
      renderTabsAndPanels();
    });
  });

  const composer = document.querySelector(".thread-composer");
  composer.addEventListener("submit", (event) => {
    event.preventDefault();
  });
}

renderTaskList();
bindEvents();
renderAll();
