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
    "We will transform the starter counter app into a production-style auth and onboarding experience that matches the provided dark designs and uses the existing design system. The solution introduces Firebase email/password authentication, a first-time intro flow, a multi-step onboarding pipeline, Firestore-driven dynamic quiz rendering, and persistent user profile storage.",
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

function renderCenter() {
  const root = document.getElementById("thread-stream");
  const template = document.getElementById("center-plan-template");
  const fragment = template.content.cloneNode(true);

  const centerPhaseList = fragment.querySelector("#center-phase-list");
  const centerSummary = fragment.querySelector("#center-plan-summary");
  centerSummary.textContent = planDocument.summary;
  centerPhaseList.innerHTML = state.phases
    .map((phase, index) => phaseItemMarkup(phase, index, state.mode !== "idle", true))
    .join("");

  const inlineBuildButton = fragment.querySelector("#build-button-inline");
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

  const buildStreamCard = fragment.querySelector("#center-build-stream");
  const logRoot = fragment.querySelector("#build-log-lines");
  if (state.mode === "idle") {
    buildStreamCard.classList.add("is-hidden");
  }

  if (state.buildLines.length === 0 && state.mode !== "idle") {
    logRoot.innerHTML = `<div class="build-log-line build-log-line--phase">Initializing execution...</div>`;
  } else {
    const newestLineId = state.buildLines.length > 0 ? state.buildLines[state.buildLines.length - 1].id : null;
    logRoot.innerHTML = state.buildLines
      .map((line) => {
        const classes = ["build-log-line", `build-log-line--${line.kind}`];
        if (line.fresh) {
          classes.push("build-log-line--new");
        }
        if (state.mode === "building" && newestLineId === line.id) {
          classes.push("build-log-line--typing");
        }
        return `<div class="${classes.join(" ")}">${escapeHtml(line.text)}</div>`;
      })
      .join("");
  }

  root.innerHTML = "";
  root.appendChild(fragment);

  if (state.mode !== "idle") {
    const latestLogRoot = root.querySelector("#build-log-lines");
    if (latestLogRoot) {
      latestLogRoot.scrollTop = latestLogRoot.scrollHeight;
    }
    root.scrollTop = root.scrollHeight;
  }

  if (state.buildLines.some((line) => line.fresh)) {
    setTimeout(() => {
      state.buildLines.forEach((line) => {
        line.fresh = false;
      });
    }, 220);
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
  }, 1100);
}

function renderRightProgress() {
  const panel = document.getElementById("right-progress-panel");
  const progressTemplate = document.getElementById("right-progress-template");
  const fragment = progressTemplate.content.cloneNode(true);

  const runtimeLabel = fragment.querySelector("#runtime-label");
  runtimeLabel.textContent =
    state.mode === "idle" ? "Not started yet" : `Running for ${formatDuration(state.runtimeMs)}`;

  const activePhase = state.phases.find((phase) => phase.status === "active");
  const activePhaseLabel = fragment.querySelector("#active-phase-label");
  activePhaseLabel.textContent = activePhase ? activePhase.title : state.mode === "done" ? "Completed" : "Pending";

  const currentStepText = fragment.querySelector("#current-step-text");
  const latestLine = state.buildLines.length > 0 ? state.buildLines[state.buildLines.length - 1].text : "";
  currentStepText.textContent = latestLine || "Waiting to start build...";

  const timeline = fragment.querySelector("#progress-phase-list");
  timeline.innerHTML = state.phases
    .map((phase, index) => {
      const className =
        phase.status === "done"
          ? "progress-item progress-item--done"
          : phase.status === "active"
            ? "progress-item progress-item--active"
            : "progress-item";
      const phaseStateLabel =
        phase.status === "done" ? "Done" : phase.status === "active" ? "Running" : "Pending";
      const showMetrics = phase.status !== "pending";
      const changes = getPhaseLiveChanges(phase);
      const totalSubtasks = phase.subtasks.length;
      let completedSubtasks = 0;
      if (phase.status === "done") {
        completedSubtasks = totalSubtasks;
      } else if (phase.status === "active") {
        const ratio = Math.min(1, phase.lineIndex / Math.max(1, phase.logs.length));
        completedSubtasks = Math.min(totalSubtasks, Math.floor(ratio * totalSubtasks));
      }
      return `
        <li class="${className}">
          <span class="progress-item__node">${phase.status === "done" ? "✓" : index + 1}</span>
          <div>
            <div class="progress-item__header">
              <div class="progress-item__title">${phase.title}</div>
              ${
                showMetrics
                  ? `<span class="progress-diff-badge"><span class="progress-diff-plus">+${changes.plus}</span><span class="progress-diff-minus">-${changes.minus}</span></span>`
                  : ""
              }
            </div>
            <div class="progress-item__meta">
              <span>${phaseStateLabel}</span>
              ${showMetrics ? `<span>${formatDuration(phase.elapsedMs)}</span>` : ""}
            </div>
            <ul class="progress-subtasks">
              ${phase.subtasks
                .map(
                  (subtask, subtaskIndex) => `
                    <li class="progress-subtask">
                      <span class="progress-check ${subtaskIndex < completedSubtasks ? "is-checked" : ""}" aria-hidden="true"></span>
                      <span>${escapeHtml(subtask)}</span>
                    </li>
                  `
                )
                .join("")}
            </ul>
          </div>
        </li>
      `;
    })
    .join("");

  const totalChanges = state.phases.reduce(
    (acc, phase) => {
      const changes = getPhaseLiveChanges(phase);
      acc.plus += changes.plus;
      acc.minus += changes.minus;
      return acc;
    },
    { plus: 0, minus: 0 }
  );

  const totalRuntime = formatDuration(state.runtimeMs);
  const completionState =
    state.mode === "done" ? "Completed" : state.mode === "building" ? "In progress" : "Pending";
  const summaryClass =
    state.mode === "done"
      ? "progress-item progress-item--done progress-item--summary"
      : "progress-item progress-item--summary";

  const summaryNode = state.mode === "done" ? "✓" : "5";
  const completionMarkup = `
    <li class="${summaryClass}">
      <span class="progress-item__node">${summaryNode}</span>
      <div>
        <div class="progress-item__header">
          <div class="progress-item__title">Plan implemented</div>
          ${
            state.mode !== "idle"
              ? `<span class="progress-diff-badge"><span class="progress-diff-plus">+${totalChanges.plus}</span><span class="progress-diff-minus">-${totalChanges.minus}</span></span>`
              : ""
          }
        </div>
        <div class="progress-item__meta">
          <span>${completionState}</span>
          ${state.mode !== "idle" ? `<span>${totalRuntime}</span>` : ""}
        </div>
        ${
          state.mode !== "idle"
            ? `<div class="progress-item__meta progress-item__meta--secondary"><span>Total time elapsed: ${totalRuntime}</span></div>`
            : ""
        }
      </div>
    </li>
  `;

  timeline.insertAdjacentHTML("beforeend", completionMarkup);

  panel.innerHTML = "";
  panel.appendChild(fragment);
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
