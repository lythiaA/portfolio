// app.js
// Core Interactive Engine for D426 Portfolio Demo: Understanding & Answering Joins Questions

(function () {
  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  const state = {
    studentName: "Learner",
    accessMode: "video",
    currentStage: "gate", // 'gate' | 'definitions' | 'roadmap-intro' | 'guided' | 'practice' | 'mastery' | 'completion'

    // Stage 01: Definitions State
    defPool: [],
    defCorrect: 0,
    defStrikes: 0,
    inCapstone: false,
    penaltyRemaining: 0,

    // Stages 03, 04, 05: Walkthrough State
    phaseIndex: 0,
    masteryQuestions: [],
    masteryScore: 0,
    masteryMisses: 0,
    masteryLog: [],
    activeQuestion: null,
    hintUsedOnCurrent: false
  };

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const dom = {
    greeting: document.getElementById("student-greeting"),
    statusPill: document.getElementById("phase-status-pill"),
    toggleRoadmapBtn: document.getElementById("toggle-roadmap-btn"),
    toggleRationaleBtn: document.getElementById("toggle-rationale-btn"),
    toggleA11yBtn: document.getElementById("toggle-a11y-btn"),

    views: {
      gate: document.getElementById("view-gate"),
      definitions: document.getElementById("view-definitions"),
      "roadmap-intro": document.getElementById("view-roadmap-intro"),
      walkthrough: document.getElementById("view-walkthrough"),
      completion: document.getElementById("view-completion")
    },

    // Gate
    nameInput: document.getElementById("input-student-name"),
    accessChoiceBtns: document.querySelectorAll(".access-choice-btn"),
    codeLabel: document.getElementById("code-input-label"),
    codeInput: document.getElementById("input-access-code"),
    verifyBtn: document.getElementById("btn-verify-access"),
    noCodeBtn: document.getElementById("btn-no-code"),
    gateError: document.getElementById("gate-error-msg"),

    // Definitions
    defTitle: document.getElementById("def-header-title"),
    defProgressBadge: document.getElementById("def-progress-badge"),
    defStrikeBadge: document.getElementById("def-strike-badge"),
    defContainer: document.getElementById("definition-question-container"),

    // Roadmap Intro
    startGuidedFromIntroBtn: document.getElementById("btn-start-guided-from-intro"),

    // Walkthrough
    wtPhaseLabel: document.getElementById("wt-phase-label"),
    wtCounterLabel: document.getElementById("wt-counter-label"),
    wtProgressFill: document.getElementById("wt-inner-progress-fill"),
    hintBtn: document.getElementById("btn-trigger-hint"),
    stream: document.getElementById("walkthrough-stream"),
    nextBar: document.getElementById("walkthrough-next-bar"),
    nextBtn: document.getElementById("btn-next-question"),

    // Completion
    completionContent: document.getElementById("completion-content"),

    // Drawers & Modal
    roadmapDrawer: document.getElementById("roadmap-drawer"),
    rationaleDrawer: document.getElementById("rationale-drawer"),
    a11yDrawer: document.getElementById("a11y-drawer"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalFooter: document.getElementById("modal-footer")
  };

  // =========================================================================
  // UTILITY HELPERS
  // =========================================================================
  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderTablesHtml(tables) {
    if (!tables || !tables.length) return "";
    let html = `<div class="mini-tables-grid">`;
    tables.forEach((tbl) => {
      html += `<table class="schema-table"><caption>${escapeHtml(tbl.name)}</caption><thead><tr>`;
      tbl.columns.forEach((col) => {
        html += `<th>${escapeHtml(col)}</th>`;
      });
      html += `</tr></thead><tbody>`;
      tbl.rows.forEach((row) => {
        html += `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`;
      });
      html += `</tbody></table>`;
    });
    html += `</div>`;
    return html;
  }

  function closeAllDrawers() {
    dom.roadmapDrawer.classList.add("hidden");
    dom.rationaleDrawer.classList.add("hidden");
    dom.a11yDrawer.classList.add("hidden");
  }

  function toggleDrawer(drawerEl) {
    const isHidden = drawerEl.classList.contains("hidden");
    closeAllDrawers();
    if (isHidden) drawerEl.classList.remove("hidden");
  }

  function setStageView(stageName) {
    state.currentStage = stageName;
    closeAllDrawers();

    Object.values(dom.views).forEach((el) => el.classList.add("hidden"));
    if (stageName === "gate") dom.views.gate.classList.remove("hidden");
    else if (stageName === "definitions") dom.views.definitions.classList.remove("hidden");
    else if (stageName === "roadmap-intro") dom.views["roadmap-intro"].classList.remove("hidden");
    else if (["guided", "practice", "mastery"].includes(stageName)) dom.views.walkthrough.classList.remove("hidden");
    else if (stageName === "completion") dom.views.completion.classList.remove("hidden");

    const order = ["gate", "definitions", "roadmap-intro", "guided", "practice", "mastery"];
    const currentIdx = stageName === "completion" ? order.length : order.indexOf(stageName);

    document.querySelectorAll(".stage-step").forEach((stepEl) => {
      const stepStage = stepEl.dataset.stage;
      const idx = order.indexOf(stepStage);
      stepEl.classList.remove("active", "completed");
      if (idx < currentIdx) stepEl.classList.add("completed");
      else if (idx === currentIdx) stepEl.classList.add("active");
    });

    window.scrollTo({ top: 0, behavior: document.body.classList.contains("a11y-reduced-motion") ? "auto" : "smooth" });
  }

  function openModal(title, bodyHtml, buttons) {
    dom.modalTitle.textContent = title;
    dom.modalBody.innerHTML = bodyHtml;
    dom.modalFooter.innerHTML = "";

    buttons.forEach((btnCfg) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = btnCfg.className || "btn-primary";
      btn.textContent = btnCfg.label;
      btn.addEventListener("click", () => {
        if (btnCfg.close !== false) closeModal();
        if (btnCfg.onClick) btnCfg.onClick();
      });
      dom.modalFooter.appendChild(btn);
    });

    dom.modalBackdrop.classList.remove("hidden");
  }

  function closeModal() {
    dom.modalBackdrop.classList.add("hidden");
  }

  // =========================================================================
  // INITIALIZATION & EVENT LISTENERS
  // =========================================================================
  function init() {
    // Free Demo Navigation via Stage Tracker
    document.querySelectorAll(".stage-step").forEach((stepBtn) => {
      stepBtn.addEventListener("click", () => {
        const target = stepBtn.dataset.stage;
        if (target === "gate") {
          dom.toggleRoadmapBtn.classList.add("hidden");
          dom.statusPill.textContent = "Phase 0: Access Gate";
          setStageView("gate");
        } else if (target === "definitions") {
          startDefinitionsStage();
        } else if (target === "roadmap-intro") {
          startRoadmapIntroStage();
        } else if (target === "guided") {
          startGuidedStage();
        } else if (target === "practice") {
          startPracticeStage();
        } else if (target === "mastery") {
          startMasteryStage();
        }
      });
    });

    // Access Mode Toggle
    dom.accessChoiceBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.accessChoiceBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.accessMode = btn.dataset.mode;
        dom.gateError.classList.add("hidden");

        if (state.accessMode === "video") {
          dom.codeLabel.textContent = "Enter the green code shown at the end of the Joins Mini-Cohort:";
          dom.codeInput.placeholder = "Enter video code...";
        } else {
          dom.codeLabel.textContent = "Enter the access code provided by your Course Instructor:";
          dom.codeInput.placeholder = "Enter instructor code...";
        }
      });
    });

    dom.verifyBtn.addEventListener("click", handleVerifyAccess);
    dom.codeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleVerifyAccess();
    });
    dom.noCodeBtn.addEventListener("click", showVideoRequiredModal);

    // Roadmap Intro CTA
    dom.startGuidedFromIntroBtn.addEventListener("click", startGuidedStage);

    // Drawers
    dom.toggleRoadmapBtn.addEventListener("click", () => toggleDrawer(dom.roadmapDrawer));
    dom.toggleRationaleBtn.addEventListener("click", () => toggleDrawer(dom.rationaleDrawer));
    dom.toggleA11yBtn.addEventListener("click", () => toggleDrawer(dom.a11yDrawer));

    document.querySelectorAll("[data-close-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-drawer");
        document.getElementById(id).classList.add("hidden");
      });
    });

    // Accessibility Controls
    initAccessibilityControls();

    // Walkthrough Controls
    dom.nextBtn.addEventListener("click", handleNextWalkthroughQuestion);
    dom.hintBtn.addEventListener("click", handleTriggerPracticeHint);
  }

  function initAccessibilityControls() {
    const sizeBtns = document.querySelectorAll(".a11y-size-btn");
    const contrastCheck = document.getElementById("a11y-high-contrast");
    const spacingCheck = document.getElementById("a11y-wide-spacing");
    const motionCheck = document.getElementById("a11y-reduced-motion");
    const resetBtn = document.getElementById("btn-reset-a11y");

    sizeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.documentElement.classList.remove("a11y-text-lg", "a11y-text-xl");
        if (btn.dataset.size === "large") document.documentElement.classList.add("a11y-text-lg");
        if (btn.dataset.size === "xlarge") document.documentElement.classList.add("a11y-text-xl");
      });
    });

    contrastCheck.addEventListener("change", () => {
      document.body.classList.toggle("a11y-high-contrast", contrastCheck.checked);
    });

    spacingCheck.addEventListener("change", () => {
      document.body.classList.toggle("a11y-wide-spacing", spacingCheck.checked);
    });

    motionCheck.addEventListener("change", () => {
      document.body.classList.toggle("a11y-reduced-motion", motionCheck.checked);
    });

    resetBtn.addEventListener("click", () => {
      document.documentElement.classList.remove("a11y-text-lg", "a11y-text-xl");
      document.body.classList.remove("a11y-high-contrast", "a11y-wide-spacing", "a11y-reduced-motion");
      sizeBtns.forEach((b) => b.classList.toggle("active", b.dataset.size === "normal"));
      contrastCheck.checked = false;
      spacingCheck.checked = false;
      motionCheck.checked = false;
    });
  }

  // =========================================================================
  // STAGE 00: ACCESS GATE
  // =========================================================================
  function handleVerifyAccess() {
    const name = dom.nameInput.value.trim();
    const enteredCode = dom.codeInput.value.trim().toUpperCase();

    if (!name) {
      dom.gateError.textContent = "Please enter your first name before continuing.";
      dom.gateError.classList.remove("hidden");
      dom.nameInput.focus();
      return;
    }

    let isValid = false;
    if (state.accessMode === "video") {
      isValid = enteredCode === APP_CONFIG.videoCode.toUpperCase();
    } else {
      isValid = APP_CONFIG.instructorCodes.map((c) => c.toUpperCase()).includes(enteredCode);
    }

    if (!isValid) {
      dom.gateError.textContent = "That code does not match. Please double-check your code or review the prerequisite notice.";
      dom.gateError.classList.remove("hidden");
      showVideoRequiredModal();
      return;
    }

    state.studentName = name;
    dom.greeting.textContent = `Hi, ${state.studentName}`;
    dom.gateError.classList.add("hidden");
    startDefinitionsStage();
  }

  function showVideoRequiredModal() {
    openModal(
      "Prerequisite Required: Joins Mini-Cohort",
      `
        <p style="margin-bottom: 1rem;">
          This walkthrough builds directly on the definitions covered in the <strong>D426 Joins Mini-Cohort</strong>.
          In the live course, learners watch the recorded cohort first and enter the <strong>green code</strong> displayed at the end.
        </p>
        <p style="margin-bottom: 1rem;">
          <a href="#" class="demo-placeholder-link" onclick="return false;" data-tooltip="Portfolio Demo Placeholder: External course video links are disabled in this demo. Use code ALIASES to proceed.">
            Watch Joins Mini-Cohort (Demo Placeholder)
          </a>
        </p>
        <p style="font-size:0.86rem; color:#5A5563;">
          Hover over the placeholder button above to view the demo note. Use code <strong>ALIASES</strong> to unlock Stage 01.
        </p>
      `,
      [
        {
          label: "Return & Enter Code",
          className: "btn-secondary",
          onClick: () => {
            dom.codeInput.focus();
          }
        }
      ]
    );
  }

  // =========================================================================
  // STAGE 01: DEFINITIONS CHECK + VISUAL TABLE CAPSTONE
  // =========================================================================
  function startDefinitionsStage() {
    state.defPool = shuffle(DEFINITION_QUESTIONS);
    state.defCorrect = 0;
    state.defStrikes = 0;
    state.inCapstone = false;
    state.penaltyRemaining = 0;

    dom.toggleRoadmapBtn.classList.add("hidden");
    setStageView("definitions");
    updateDefinitionMeters();
    renderNextDefinitionQuestion();
  }

  function updateDefinitionMeters() {
    const maxAllowedMisses = APP_CONFIG.definitionMaxStrikes - 1;
    dom.defProgressBadge.textContent = `Correct: ${state.defCorrect} / ${APP_CONFIG.definitionPassTarget}`;
    dom.defStrikeBadge.textContent = `Misses: ${state.defStrikes} / ${maxAllowedMisses} Allowed`;
    dom.statusPill.textContent = state.inCapstone
      ? "Phase 1: Visual Table Check"
      : `Phase 1: Definitions (${state.defCorrect}/${APP_CONFIG.definitionPassTarget})`;
  }

  function renderNextDefinitionQuestion() {
    if (state.defPool.length === 0) {
      state.defPool = shuffle(DEFINITION_QUESTIONS);
    }

    const q = state.defPool.shift();
    const shuffledOptions = shuffle(q.options);

    dom.defTitle.textContent =
      state.penaltyRemaining > 0
        ? `Stage 01: Refresher Check (${state.penaltyRemaining} left before retry)`
        : "Stage 01: Foundational Join Definitions";

    let html = `<p style="font-weight:600; font-size:1.05rem; margin-bottom:0.75rem;">${escapeHtml(q.prompt)}</p>`;
    if (q.sqlSnippet) {
      html += `<pre class="sql-block">${escapeHtml(q.sqlSnippet)}</pre>`;
    }

    html += `<div class="mcq-options-list">`;
    shuffledOptions.forEach((opt, idx) => {
      const letter = String.fromCharCode(65 + idx);
      html += `
        <button type="button" class="mcq-option-btn" data-opt-index="${idx}">
          <strong>${letter})</strong>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    });
    html += `</div>`;

    dom.defContainer.innerHTML = html;

    dom.defContainer.querySelectorAll(".mcq-option-btn").forEach((btn, idx) => {
      btn.addEventListener("click", () => handleDefinitionAnswer(shuffledOptions[idx] === q.correctAnswer));
    });
  }

  function handleDefinitionAnswer(isCorrect) {
    if (isCorrect) {
      if (state.penaltyRemaining > 0) state.penaltyRemaining--;
      else state.defCorrect++;
    } else {
      state.defStrikes++;
    }

    updateDefinitionMeters();

    if (state.defStrikes >= APP_CONFIG.definitionMaxStrikes) {
      openModal(
        "Foundation Check Paused",
        `
          <p style="margin-bottom:0.85rem;">
            Hold on, <strong>${escapeHtml(state.studentName)}</strong>! You have missed too many foundational definition questions.
          </p>
          <p>
            Please review <strong>ZyBooks Chapter 3</strong> and your <strong>Joins Mini-Cohort notes</strong>, then restart the check.
          </p>
        `,
        [
          {
            label: "Restart Definition Check",
            className: "btn-primary",
            onClick: () => startDefinitionsStage()
          }
        ]
      );
      return;
    }

    if (state.defCorrect >= APP_CONFIG.definitionPassTarget && state.penaltyRemaining === 0) {
      state.inCapstone = true;
      updateDefinitionMeters();
      openModal(
        "Definitions Passed: One Final Check",
        `
          <p>
            Great job, <strong>${escapeHtml(state.studentName)}</strong>! You understand the foundational join definitions well enough to move forward.
          </p>
          <p style="margin-top:0.75rem;">
            Before moving to the Decision Roadmap, complete one quick <strong>visual table application</strong> question.
          </p>
        `,
        [
          {
            label: "Start Visual Table Check",
            className: "btn-primary",
            onClick: () => renderCapstoneQuestion()
          }
        ]
      );
      return;
    }

    renderNextDefinitionQuestion();
  }

  function renderCapstoneQuestion() {
    const cap = CAPSTONE_QUESTION;
    dom.defTitle.textContent = cap.title;

    const joinSelectHtml = `
      <select id="cap-join-select" style="width:auto; display:inline-block; padding:0.35rem 0.6rem; font-family:monospace;">
        <option value="">-- Select Join --</option>
        ${cap.joinOptions.map((j) => `<option value="${j}">${j}</option>`).join("")}
      </select>
    `;

    dom.defContainer.innerHTML = `
      <p style="font-weight:600; margin-bottom:0.75rem;">${escapeHtml(cap.prompt)}</p>
      ${renderTablesHtml(cap.tables)}
      <div class="sql-block" style="line-height:2.2;">
        SELECT Customers.CustomerName, Orders.OrderID<br/>
        FROM Customers<br/>
        ${joinSelectHtml} Orders<br/>
        ON <input type="text" id="cap-col-left" placeholder="Table.Column" style="width:190px; display:inline-block; padding:0.3rem 0.5rem; font-family:monospace;" />
        = <input type="text" id="cap-col-right" placeholder="Table.Column" style="width:190px; display:inline-block; padding:0.3rem 0.5rem; font-family:monospace;" />;
      </div>
      <div id="cap-nudge" class="nudge-callout hidden"></div>
      <div style="margin-top:1.25rem;">
        <button type="button" id="btn-submit-capstone" class="btn-primary">Submit Visual Table Check</button>
      </div>
    `;

    document.getElementById("btn-submit-capstone").addEventListener("click", handleCapstoneSubmit);
  }

  function handleCapstoneSubmit() {
    const cap = CAPSTONE_QUESTION;
    const joinVal = document.getElementById("cap-join-select").value.trim().toUpperCase();
    const leftVal = document.getElementById("cap-col-left").value.trim().toLowerCase();
    const rightVal = document.getElementById("cap-col-right").value.trim().toLowerCase();
    const nudgeEl = document.getElementById("cap-nudge");

    if (!joinVal || !leftVal || !rightVal) {
      nudgeEl.textContent = "Please complete all three blanks before submitting.";
      nudgeEl.classList.remove("hidden");
      return;
    }

    if (leftVal === "customerid" || rightVal === "customerid") {
      nudgeEl.innerHTML =
        "<strong>Quick Tip:</strong> Don't forget the <code>TableName.ColumnName</code> prefix (for example, <code>Customers.CustomerID</code>) since <code>CustomerID</code> exists in both tables!";
      nudgeEl.classList.remove("hidden");
      return;
    }

    const joinCorrect = joinVal === cap.expectedJoin;
    const enteredCols = [leftVal, rightVal].sort();
    const expectedCols = [...cap.expectedColumns].sort();
    const colsCorrect = enteredCols[0] === expectedCols[0] && enteredCols[1] === expectedCols[1];

    if (joinCorrect && colsCorrect) {
      openModal(
        "Stage 01 Complete!",
        `
          <p>
            Excellent work, <strong>${escapeHtml(state.studentName)}</strong>! You matched the join type (<code>LEFT JOIN</code>) and connected the Primary Key to the Foreign Key (<code>Customers.CustomerID = Orders.CustomerID</code>).
          </p>
          <p style="margin-top:0.75rem;">
            Next, let's review the <strong>MySQL Join Decision Roadmap</strong> we will use throughout the Guided Walkthrough.
          </p>
        `,
        [
          {
            label: "View Decision Roadmap",
            className: "btn-primary",
            onClick: () => startRoadmapIntroStage()
          }
        ]
      );
    } else {
      state.inCapstone = false;
      state.penaltyRemaining = APP_CONFIG.capstonePenaltyCount;
      updateDefinitionMeters();
      openModal(
        "Not Quite: Quick Refresher",
        `
          <p>
            One or more blanks in your query did not match the goal (returning <strong>all Customers</strong> with their matching Orders).
          </p>
          <p style="margin-top:0.75rem;">
            Let's sharpen your foundation with <strong>${APP_CONFIG.capstonePenaltyCount} quick refresher questions</strong>, and then you will get another shot at this visual table check.
          </p>
        `,
        [
          {
            label: "Take 2 Refresher Questions",
            className: "btn-primary",
            onClick: () => renderNextDefinitionQuestion()
          }
        ]
      );
    }
  }

  // =========================================================================
  // STAGE 02: DECISION ROADMAP INTRO
  // =========================================================================
  function startRoadmapIntroStage() {
    dom.toggleRoadmapBtn.classList.add("hidden");
    dom.statusPill.textContent = "Phase 2: Decision Roadmap";
    setStageView("roadmap-intro");
  }

  // =========================================================================
  // STAGE 03: GUIDED WALKTHROUGH (3 QUESTIONS WITH VISUAL TABLES)
  // =========================================================================
  function updateInnerProgressBar(currentIndex, totalCount) {
    const pct = Math.round(((currentIndex + 1) / totalCount) * 100);
    dom.wtProgressFill.style.width = `${pct}%`;
  }

  function startGuidedStage() {
    state.phaseIndex = 0;
    dom.toggleRoadmapBtn.classList.remove("hidden");
    setStageView("guided");
    loadGuidedQuestion();
  }

  function loadGuidedQuestion() {
    const list = WALKTHROUGH_DATA.guided;
    const q = list[state.phaseIndex];
    state.activeQuestion = q;

    dom.wtPhaseLabel.textContent = "STAGE 03 • GUIDED WALKTHROUGH";
    dom.wtCounterLabel.textContent = `Question ${state.phaseIndex + 1} of ${list.length}`;
    dom.statusPill.textContent = `Phase 3: Guided (${state.phaseIndex + 1}/${list.length})`;
    updateInnerProgressBar(state.phaseIndex, list.length);

    dom.hintBtn.classList.add("hidden");
    dom.nextBar.classList.add("hidden");
    dom.stream.innerHTML = "";

    const stemCard = document.createElement("div");
    stemCard.className = "stream-card stem-card";
    stemCard.innerHTML = `
      <span class="phase-kicker">READ CAREFULLY BEFORE LOOKING AT ANY SQL</span>
      <p style="font-size:1.12rem; font-weight:700; margin:0.5rem 0 1rem;">${escapeHtml(q.stem)}</p>
      ${renderTablesHtml(q.tables)}
      <button type="button" id="btn-read-confirm" class="btn-primary">I've Read the Question</button>
    `;
    dom.stream.appendChild(stemCard);

    document.getElementById("btn-read-confirm").addEventListener("click", (e) => {
      e.target.disabled = true;
      e.target.textContent = "Question Read ✓";
      e.target.className = "btn-outline-sm";
      runGuidedFlow(q);
    });
  }

  function runGuidedFlow(q) {
    if (q.type === "inner") appendInnerStep1(q);
    else if (q.type === "outer") appendOuterStep1(q);
    else if (q.type === "outer_self") appendOuterSelfStep1(q);
  }

  function appendStreamCard(title, innerHtml, extraClass = "step-active") {
    const card = document.createElement("div");
    card.className = `stream-card ${extraClass}`;
    card.innerHTML = `
      <span class="phase-kicker">${title}</span>
      <div class="step-content" style="margin-top:0.5rem;">${innerHtml}</div>
    `;
    dom.stream.appendChild(card);
    card.scrollIntoView({
      behavior: document.body.classList.contains("a11y-reduced-motion") ? "auto" : "smooth",
      block: "nearest"
    });
    return card;
  }

  function lockCard(card, feedbackHtml) {
    card.classList.remove("step-active");
    card.classList.add("step-locked");
    card.querySelectorAll("button").forEach((b) => (b.disabled = true));
    const fb = document.createElement("div");
    fb.className = "coach-callout";
    fb.innerHTML = feedbackHtml;
    card.querySelector(".step-content").appendChild(fb);
  }

  // --- GUIDED TYPE A: INNER JOIN ---
  function appendInnerStep1(q) {
    const card = appendStreamCard(
      "STEP 1 • ROADMAP CHECK: MATCHING VS. ALL",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          Based on what you just read, is this question asking for <strong>matching records only</strong> in both tables, or <strong>ALL records from one specific table</strong>?
        </p>
        <div class="mcq-options-list">
          <button type="button" class="mcq-option-btn" data-val="match">Matching records only in both tables</button>
          <button type="button" class="mcq-option-btn" data-val="all">ALL records from one specific table</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.val === "all") {
          btn.classList.add("selected-wrong");
          nudge.textContent = q.matchNudge;
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, q.matchConfirm || "Spot on! We only want records that match in both tables.");
          appendInnerStep2JoinType(q);
        }
      });
    });
  }

  function appendInnerStep2JoinType(q) {
    const card = appendStreamCard(
      "STEP 2 • CHOOSE THE JOIN TYPE",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          According to your Decision Roadmap, which join type returns <strong>matching records only</strong>?
        </p>
        <div class="mcq-options-list">
          <button type="button" class="mcq-option-btn" data-join="INNER">INNER JOIN</button>
          <button type="button" class="mcq-option-btn" data-join="LEFT">LEFT JOIN</button>
          <button type="button" class="mcq-option-btn" data-join="RIGHT">RIGHT JOIN</button>
          <button type="button" class="mcq-option-btn" data-join="FULL">FULL JOIN</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.join !== "INNER") {
          btn.classList.add("selected-wrong");
          nudge.textContent = `Remember your definitions: ${btn.dataset.join} JOIN is an outer join that includes unmatched rows. Which join returns matching rows only?`;
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, q.joinTypeConfirm || "Correct! Matching records only maps directly to an <strong>INNER JOIN</strong>.");
          appendFinalEliminationStep(
            q,
            "STEP 3 • REVEAL & SELECT THE SQL STATEMENT",
            "Now that we know this requires an <code>INNER JOIN</code>, we can cross out the other join types. Select the remaining correct SQL statement:"
          );
        }
      });
    });
  }

  // --- GUIDED TYPE B: OUTER (LEFT / RIGHT) JOIN ---
  function appendOuterStep1(q) {
    const card = appendStreamCard(
      "STEP 1 • ROADMAP CHECK: MATCHING VS. ALL",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          Do we need <strong>matching information in both tables only</strong>, or do we need to see <strong>ALL records from one specific table</strong>?
        </p>
        <div class="mcq-options-list">
          <button type="button" class="mcq-option-btn" data-val="match">Matching information in both tables only</button>
          <button type="button" class="mcq-option-btn" data-val="all">ALL records from one specific table</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.val === "match") {
          btn.classList.add("selected-wrong");
          nudge.textContent = q.matchNudge;
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, q.matchConfirm || "Correct! We need unmatched rows from one specific table.");
          appendOuterStep2(q);
        }
      });
    });
  }

  function appendOuterStep2(q) {
    const card = appendStreamCard(
      "STEP 2 • IDENTIFY THE TARGET TABLE",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          Which table do we want to see <strong>ALL</strong> of, regardless of a match in the other table?
        </p>
        <div class="mcq-options-list">
          ${q.tableChoices
            .map((t) => `<button type="button" class="mcq-option-btn" data-tbl="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
            .join("")}
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tbl !== q.targetTable) {
          btn.classList.add("selected-wrong");
          nudge.textContent = q.targetNudge;
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(
            card,
            q.targetConfirm ||
              `Exactly! Since we want ALL <strong>${escapeHtml(q.targetTable)}</strong> rows, this must be a <code>LEFT JOIN</code> or <code>RIGHT JOIN</code> depending on where <strong>${escapeHtml(q.targetTable)}</strong> is positioned.`
          );
          appendOuterStep3PositionOnly(q);
        }
      });
    });
  }

  function appendOuterStep3PositionOnly(q) {
    const previewOptionsHtml = q.options
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        const isElim = q.eliminatedIndices.includes(idx);
        const isCand = q.candidateIndices && q.candidateIndices.includes(idx);
        const cls = isElim ? "eliminated" : isCand ? "highlighted-candidate" : "";
        return `
          <div class="mcq-option-btn ${cls}" style="cursor:default;">
            <strong>${letter})</strong>
            <code>${escapeHtml(opt)}</code>
          </div>
        `;
      })
      .join("");

    const card = appendStreamCard(
      "STEP 3 • CHECK TABLE POSITION",
      `
        <p style="margin-bottom:0.75rem;">We crossed out the options that cannot work. Inspect the remaining highlighted options below:</p>
        <div class="mcq-options-list" style="margin-bottom:1.15rem;">${previewOptionsHtml}</div>
        <p style="font-weight:600; margin-bottom:0.65rem;">${escapeHtml(q.positionPrompt)}</p>
        <div class="inline-input-row">
          <button type="button" class="mcq-option-btn" data-pos="left" style="flex:1; justify-content:center;">Left Side of JOIN</button>
          <button type="button" class="mcq-option-btn" data-pos="right" style="flex:1; justify-content:center;">Right Side of JOIN</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll("button[data-pos]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.pos !== q.targetPosition) {
          btn.classList.add("selected-wrong");
          nudge.innerHTML = `Look closely at the <code>FROM TableA JOIN TableB</code> clause in the highlighted SQL above. The table before <code>JOIN</code> is the Left table; the table after <code>JOIN</code> is the Right table.`;
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, q.positionConfirm || `Correct! <strong>${escapeHtml(q.targetTable)}</strong> is on the <strong>${q.targetPosition.toUpperCase()}</strong> side.`);
          appendOuterStep4FinalSelect(q);
        }
      });
    });
  }

  function appendOuterStep4FinalSelect(q) {
    const optionsHtml = q.options
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        const isElim = q.eliminatedIndices.includes(idx);
        const isCand = q.candidateIndices && q.candidateIndices.includes(idx);
        const cls = isElim ? "eliminated" : isCand ? "highlighted-candidate" : "";
        return `
          <button type="button" class="mcq-option-btn ${cls}" data-idx="${idx}" ${isElim ? "disabled" : ""}>
            <strong>${letter})</strong>
            <code>${escapeHtml(opt)}</code>
          </button>
        `;
      })
      .join("");

    const expectedJoinLabel = q.targetPosition === "left" ? "LEFT JOIN" : "RIGHT JOIN";
    const card = appendStreamCard(
      "STEP 4 • SELECT THE FINAL SQL STATEMENT",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          Since <strong>${escapeHtml(q.targetTable)}</strong> is on the <strong>${q.targetPosition.toUpperCase()}</strong> side, select the SQL statement that uses <code>${expectedJoinLabel}</code> to preserve all <strong>${escapeHtml(q.targetTable)}</strong> rows:
        </p>
        <div class="mcq-options-list">${optionsHtml}</div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn:not(.eliminated)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = parseInt(btn.dataset.idx, 10);
        if (picked === q.correctIndex) {
          btn.classList.remove("highlighted-candidate");
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, `<strong>Correct!</strong> ${escapeHtml(q.finalExplanation || q.explanation)}`);
          showNextBar();
        } else {
          btn.classList.add("selected-wrong");
          if (q.wrongJoinRemediation) {
            card.querySelectorAll("button").forEach((b) => (b.disabled = true));
            appendSocraticRemediationCard(q, card);
          } else {
            nudge.innerHTML = `Check the join direction again! Which option pairs <strong>${escapeHtml(q.targetTable)}</strong> on the ${q.targetPosition} side with <code>${expectedJoinLabel}</code>?`;
            nudge.classList.remove("hidden");
          }
        }
      });
    });
  }

  function appendSocraticRemediationCard(q, parentCard) {
    const rem = q.wrongJoinRemediation;
    const remCard = appendStreamCard(
      "COACH CHECK • LET'S TEST THAT DEFINITION",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">${escapeHtml(rem.definitionQuestion)}</p>
        <div class="mcq-options-list">
          ${rem.definitionOptions
            .map((opt, idx) => `<button type="button" class="mcq-option-btn" data-didx="${idx}">${escapeHtml(opt)}</button>`)
            .join("")}
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = remCard.querySelector(".nudge-callout");
    remCard.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const didx = parseInt(btn.dataset.didx, 10);
        if (didx !== rem.correctDefinitionIndex) {
          btn.classList.add("selected-wrong");
          nudge.textContent = "Not quite. Remember, a RIGHT JOIN always keeps ALL rows from the RIGHT table.";
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(remCard, rem.followUpText);
          parentCard.querySelectorAll(".mcq-option-btn:not(.eliminated)").forEach((b) => {
            if (!b.classList.contains("selected-wrong")) b.disabled = false;
          });
          parentCard.scrollIntoView({
            behavior: document.body.classList.contains("a11y-reduced-motion") ? "auto" : "smooth",
            block: "nearest"
          });
        }
      });
    });
  }

  // --- GUIDED TYPE C: OUTER SELF JOIN ---
  function appendOuterSelfStep1(q) {
    const card = appendStreamCard(
      "STEP 1 • DECONSTRUCTING 'OUTER JOIN' IN MYSQL",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          This prompt explicitly asks for an <strong>outer self-join</strong>. Which MySQL join keywords are valid Outer Joins?
        </p>
        <div class="mcq-options-list">
          <button type="button" class="mcq-option-btn" data-val="lr">LEFT JOIN and RIGHT JOIN</button>
          <button type="button" class="mcq-option-btn" data-val="full">FULL JOIN</button>
          <button type="button" class="mcq-option-btn" data-val="inner">INNER JOIN and CROSS JOIN</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.val === "full") {
          btn.classList.add("selected-wrong");
          nudge.innerHTML =
            "You're right that <code>FULL JOIN</code> is an outer join conceptually! However, remember that <strong>MySQL does NOT directly support the <code>FULL JOIN</code> keyword</strong>, so look for <code>LEFT JOIN</code> or <code>RIGHT JOIN</code>.";
          nudge.classList.remove("hidden");
        } else if (btn.dataset.val === "inner") {
          btn.classList.add("selected-wrong");
          nudge.textContent = "INNER JOIN returns only matching rows, and CROSS JOIN creates a Cartesian product. Neither is an outer join.";
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, "Correct! We can immediately eliminate any option using <code>INNER JOIN</code> or <code>CROSS JOIN</code>.");
          appendOuterSelfStep2(q);
        }
      });
    });
  }

  function appendOuterSelfStep2(q) {
    const card = appendStreamCard(
      "STEP 2 • DECONSTRUCTING 'SELF-JOIN'",
      `
        <p style="font-weight:600; margin-bottom:0.75rem;">
          Now that we are down to two Outer Joins, what must happen in a <strong>SELF JOIN</strong>?
        </p>
        <div class="mcq-options-list">
          <button type="button" class="mcq-option-btn" data-val="diff">Two different tables are joined on a foreign key</button>
          <button type="button" class="mcq-option-btn" data-val="same">The exact same table appears on both sides of the JOIN keyword (using aliases)</button>
        </div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.val === "diff") {
          btn.classList.add("selected-wrong");
          nudge.textContent = "Not quite. Joining two different tables is a standard join. A SELF join joins a table to itself!";
          nudge.classList.remove("hidden");
        } else {
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, "Spot on! Now look at the two remaining Outer Join options and pick the one that has the <strong>same table on both sides</strong>.");
          appendFinalEliminationStep(q, "STEP 3 • SELECT THE OUTER SELF-JOIN", "Compare the remaining candidates below:");
        }
      });
    });
  }

  function appendFinalEliminationStep(q, stepTitle, introHtml) {
    const optionsHtml = q.options
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        const isElim = q.eliminatedIndices.includes(idx);
        const cls = isElim ? "eliminated" : "highlighted-candidate";
        return `
          <button type="button" class="mcq-option-btn ${cls}" data-idx="${idx}" ${isElim ? "disabled" : ""}>
            <strong>${letter})</strong>
            <code>${escapeHtml(opt)}</code>
          </button>
        `;
      })
      .join("");

    const card = appendStreamCard(
      stepTitle,
      `
        <p style="margin-bottom:0.75rem;">${introHtml}</p>
        <div class="mcq-options-list">${optionsHtml}</div>
        <div class="nudge-callout hidden"></div>
      `
    );

    const nudge = card.querySelector(".nudge-callout");
    card.querySelectorAll(".mcq-option-btn:not(.eliminated)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = parseInt(btn.dataset.idx, 10);
        if (picked === q.correctIndex) {
          btn.classList.remove("highlighted-candidate");
          btn.classList.add("selected-correct");
          nudge.classList.add("hidden");
          lockCard(card, `<strong>Correct!</strong> ${escapeHtml(q.finalExplanation || q.explanation)}`);
          showNextBar();
        } else {
          btn.classList.add("selected-wrong");
          nudge.textContent = q.wrongOptionNudge || "Look closely at the remaining options and try again.";
          nudge.classList.remove("hidden");
        }
      });
    });
  }

  // =========================================================================
  // STAGE 04: SCAFFOLDED PRACTICE (With Socratic Wrong-Answer Breakdown)
  // =========================================================================
  function startPracticeStage() {
    state.phaseIndex = 0;
    setStageView("practice");
    loadPracticeQuestion();
  }

  function loadPracticeQuestion() {
    const list = WALKTHROUGH_DATA.practice;
    const q = list[state.phaseIndex];
    state.activeQuestion = q;
    state.hintUsedOnCurrent = false;

    dom.wtPhaseLabel.textContent = "STAGE 04 • SCAFFOLDED PRACTICE";
    dom.wtCounterLabel.textContent = `Question ${state.phaseIndex + 1} of ${list.length}`;
    dom.statusPill.textContent = `Phase 4: Practice (${state.phaseIndex + 1}/${list.length})`;
    updateInnerProgressBar(state.phaseIndex, list.length);

    dom.toggleRoadmapBtn.classList.toggle("hidden", !q.showRoadmap);
    if (!q.showRoadmap) dom.roadmapDrawer.classList.add("hidden");
    dom.hintBtn.classList.remove("hidden");
    dom.nextBar.classList.add("hidden");
    dom.stream.innerHTML = "";

    renderPracticeMcqCard(q);
  }

  function renderPracticeMcqCard(q) {
    const optionsHtml = q.options
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        return `
          <button type="button" class="mcq-option-btn" data-idx="${idx}">
            <strong>${letter})</strong>
            <code>${escapeHtml(opt)}</code>
          </button>
        `;
      })
      .join("");

    const card = appendStreamCard(
      "PRACTICE QUESTION",
      `
        <p style="font-size:1.1rem; font-weight:700; margin-bottom:1rem;">${escapeHtml(q.stem)}</p>
        <div class="mcq-options-list">${optionsHtml}</div>
        <div id="practice-socratic-box" class="nudge-callout hidden"></div>
      `,
      "stem-card"
    );

    const socraticBox = card.querySelector("#practice-socratic-box");

    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = parseInt(btn.dataset.idx, 10);
        const isCorrect = picked === q.correctIndex;

        if (isCorrect) {
          dom.hintBtn.classList.add("hidden");
          card.querySelectorAll(".mcq-option-btn").forEach((b) => (b.disabled = true));
          btn.classList.add("selected-correct");
          socraticBox.classList.add("hidden");

          const fb = document.createElement("div");
          fb.className = "coach-callout";
          fb.innerHTML = `<strong>Correct!</strong> ${escapeHtml(q.explanation)}`;
          card.querySelector(".step-content").appendChild(fb);
          showNextBar();
        } else {
          btn.classList.add("selected-wrong");
          btn.disabled = true;
          const specificHint =
            (q.socraticWrongHints && q.socraticWrongHints[picked]) ||
            "Not quite. Check your Decision Roadmap and think about which table's rows must be preserved.";

          socraticBox.innerHTML = `
            <strong>Let's think through that choice:</strong> ${escapeHtml(specificHint)}
            <div style="margin-top:0.65rem;">
              <button type="button" class="btn-custard" id="btn-inline-guided">Walk Me Through This Step-by-Step</button>
            </div>
          `;
          socraticBox.classList.remove("hidden");

          const inlineGuidedBtn = socraticBox.querySelector("#btn-inline-guided");
          if (inlineGuidedBtn) {
            inlineGuidedBtn.addEventListener("click", handleTriggerPracticeHint);
          }
        }
      });
    });
  }

  function handleTriggerPracticeHint() {
    if (state.currentStage !== "practice" || state.hintUsedOnCurrent) return;
    state.hintUsedOnCurrent = true;
    dom.hintBtn.classList.add("hidden");
    dom.stream.innerHTML = "";

    const q = state.activeQuestion;
    const stemCard = document.createElement("div");
    stemCard.className = "stream-card stem-card";
    stemCard.innerHTML = `
      <span class="phase-kicker">GUIDED HINT MODE ACTIVATED</span>
      <p style="font-size:1.1rem; font-weight:700; margin-top:0.4rem;">${escapeHtml(q.stem)}</p>
    `;
    dom.stream.appendChild(stemCard);

    runGuidedFlow(q);
  }

  // =========================================================================
  // STAGE 05: SOLO MASTERY (10-QUESTION BANK, RANDOMIZED OPTIONS, 3-MISS STOP)
  // =========================================================================
  function startMasteryStage() {
    state.phaseIndex = 0;
    state.masteryScore = 0;
    state.masteryMisses = 0;
    state.masteryLog = [];
    state.masteryQuestions = shuffle(WALKTHROUGH_DATA.mastery);
    dom.hintBtn.classList.add("hidden");
    setStageView("mastery");
    loadMasteryQuestion();
  }

  function loadMasteryQuestion() {
    const list = state.masteryQuestions;
    const q = list[state.phaseIndex];
    state.activeQuestion = q;

    const maxAllowedMisses = APP_CONFIG.masteryMaxStrikes - 1;
    dom.wtPhaseLabel.textContent = "STAGE 05 • SOLO MASTERY CHECK";
    dom.wtCounterLabel.textContent = `Question ${state.phaseIndex + 1} of ${list.length} (Score: ${state.masteryScore}/${state.phaseIndex} | Misses: ${state.masteryMisses}/${maxAllowedMisses} Allowed)`;
    dom.statusPill.textContent = `Phase 5: Mastery (${state.phaseIndex + 1}/${list.length})`;
    updateInnerProgressBar(state.phaseIndex, list.length);

    dom.toggleRoadmapBtn.classList.toggle("hidden", !q.showRoadmap);
    if (!q.showRoadmap) dom.roadmapDrawer.classList.add("hidden");

    dom.hintBtn.classList.add("hidden");
    dom.nextBar.classList.add("hidden");
    dom.stream.innerHTML = "";

    renderMasteryMcqCard(q);
  }

  function renderMasteryMcqCard(q) {
    const correctSql = q.options[q.correctIndex];
    const shuffledOptions = shuffle(q.options);

    const optionsHtml = shuffledOptions
      .map((opt, idx) => {
        const letter = String.fromCharCode(65 + idx);
        return `
          <button type="button" class="mcq-option-btn" data-idx="${idx}">
            <strong>${letter})</strong>
            <code>${escapeHtml(opt)}</code>
          </button>
        `;
      })
      .join("");

    const card = appendStreamCard(
      "SOLO MASTERY QUESTION",
      `
        <p style="font-size:1.1rem; font-weight:700; margin-bottom:1rem;">${escapeHtml(q.stem)}</p>
        <div class="mcq-options-list">${optionsHtml}</div>
      `,
      "stem-card"
    );

    card.querySelectorAll(".mcq-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pickedIdx = parseInt(btn.dataset.idx, 10);
        const pickedSql = shuffledOptions[pickedIdx];
        const isCorrect = pickedSql === correctSql;

        card.querySelectorAll(".mcq-option-btn").forEach((b) => (b.disabled = true));

        if (isCorrect) {
          btn.classList.add("selected-correct");
          state.masteryScore++;
        } else {
          btn.classList.add("selected-wrong");
          state.masteryMisses++;
          const correctBtnIdx = shuffledOptions.indexOf(correctSql);
          const correctBtn = card.querySelector(`.mcq-option-btn[data-idx="${correctBtnIdx}"]`);
          if (correctBtn) correctBtn.classList.add("selected-correct");
        }

        state.masteryLog.push({
          stem: q.stem,
          isCorrect: isCorrect,
          userAnswer: pickedSql,
          correctAnswer: correctSql,
          explanation: q.explanation
        });

        const fb = document.createElement("div");
        fb.className = isCorrect ? "coach-callout" : "nudge-callout";
        fb.innerHTML = `<strong>${isCorrect ? "Correct!" : "Not quite."}</strong> ${escapeHtml(q.explanation)}`;
        card.querySelector(".step-content").appendChild(fb);

        const maxAllowedMisses = APP_CONFIG.masteryMaxStrikes - 1;
        dom.wtCounterLabel.textContent = `Question ${state.phaseIndex + 1} of ${state.masteryQuestions.length} (Score: ${state.masteryScore}/${state.phaseIndex + 1} | Misses: ${state.masteryMisses}/${maxAllowedMisses} Allowed)`;

        if (state.masteryMisses >= APP_CONFIG.masteryMaxStrikes) {
          showMasteryStrikeoutModal();
          return;
        }

        showNextBar();
      });
    });
  }

  function buildMissedQuestionsHtml() {
    const missed = state.masteryLog.filter((item) => !item.isCorrect);
    if (missed.length === 0) {
      return `<div class="coach-callout"><strong>Perfect Accuracy!</strong> You did not miss any questions in the Mastery check.</div>`;
    }

    return missed
      .map(
        (item, i) => `
          <div class="rationale-card" style="margin-top:0.75rem;">
            <h4>Missed Question ${i + 1}</h4>
            <p style="color:var(--midnight-violet); font-weight:600; margin-bottom:0.4rem;">${escapeHtml(item.stem)}</p>
            <p style="margin-bottom:0.35rem;"><strong>Correct Answer:</strong> <code>${escapeHtml(item.correctAnswer)}</code></p>
            <p><strong>Why:</strong> ${escapeHtml(item.explanation)}</p>
          </div>
        `
      )
      .join("");
  }

  function showMasteryStrikeoutModal() {
    const answeredCount = state.masteryLog.length;
    const accuracy = Math.round((state.masteryScore / answeredCount) * 100);

    openModal(
      "Mastery Check Paused (3 Misses)",
      `
        <p style="margin-bottom:0.75rem;">
          You have missed <strong>${APP_CONFIG.masteryMaxStrikes} questions</strong> (Current Accuracy: <strong>${accuracy}%</strong>). Please review the questions you missed below, go back over your Decision Roadmap, and restart the Mastery check.
        </p>
        <div style="max-height:280px; overflow-y:auto; padding-right:0.25rem;">
          ${buildMissedQuestionsHtml()}
        </div>
      `,
      [
        {
          label: "Review Decision Roadmap",
          className: "btn-secondary",
          onClick: () => startRoadmapIntroStage()
        },
        {
          label: "Restart Mastery Check",
          className: "btn-primary",
          onClick: () => startMasteryStage()
        }
      ]
    );
  }

  function showNextBar() {
    dom.nextBar.classList.remove("hidden");
    dom.nextBar.scrollIntoView({
      behavior: document.body.classList.contains("a11y-reduced-motion") ? "auto" : "smooth",
      block: "nearest"
    });
  }

  function handleNextWalkthroughQuestion() {
    if (state.currentStage === "guided") {
      state.phaseIndex++;
      if (state.phaseIndex < WALKTHROUGH_DATA.guided.length) {
        loadGuidedQuestion();
      } else {
        openModal(
          "Guided Walkthrough Complete!",
          `<p>Nice work, <strong>${escapeHtml(state.studentName)}</strong>! Next up is <strong>Stage 04: Practice (7 Questions)</strong>. You can open the <strong>Decision Roadmap</strong> in the top bar anytime, or click <strong>Walk Me Through This (Hint)</strong> if you want step-by-step coaching.</p>`,
          [{ label: "Start Practice Phase", className: "btn-primary", onClick: () => startPracticeStage() }]
        );
      }
    } else if (state.currentStage === "practice") {
      state.phaseIndex++;
      if (state.phaseIndex < WALKTHROUGH_DATA.practice.length) {
        loadPracticeQuestion();
      } else {
        openModal(
          "Practice Complete: Ready for Mastery!",
          `<p>You are ready for <strong>Stage 05: Solo Mastery (10 Questions)</strong>. Complete the set without missing <strong>${APP_CONFIG.masteryMaxStrikes} questions</strong> to finish the walkthrough.</p>`,
          [{ label: "Start Mastery Check", className: "btn-primary", onClick: () => startMasteryStage() }]
        );
      }
    } else if (state.currentStage === "mastery") {
      state.phaseIndex++;
      if (state.phaseIndex < state.masteryQuestions.length) {
        loadMasteryQuestion();
      } else {
        renderCompletionStage();
      }
    }
  }

  // =========================================================================
  // COMPLETION: ACCURACY REPORT, RESTART BUTTON & BUILT-IN PORTFOLIO SURVEY
  // =========================================================================
  function renderCompletionStage() {
    const total = state.masteryQuestions.length;
    const accuracy = Math.round((state.masteryScore / total) * 100);

    dom.toggleRoadmapBtn.classList.remove("hidden");
    dom.statusPill.textContent = `Completed • Mastery ${accuracy}%`;
    setStageView("completion");

    dom.completionContent.innerHTML = `
      <p class="lead-text" style="color:var(--midnight-violet); font-weight:600;">
        Congratulations, ${escapeHtml(state.studentName)}! You completed <em>${escapeHtml(APP_CONFIG.cohortTitle)}</em>.
      </p>

      <div style="border:1px solid var(--border-hairline); padding:1.25rem; background-color:var(--bg-porcelain); margin-bottom:1.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
          <h3 style="font-size:1.05rem;">Mastery Accuracy Report</h3>
          <span class="badge-olive">Accuracy: ${accuracy}% (${state.masteryScore} / ${total} Correct)</span>
        </div>
        ${buildMissedQuestionsHtml()}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding-bottom:1.5rem; border-bottom:1px solid var(--border-hairline);">
        <span style="font-size:0.9rem; color:var(--text-muted);">Want another round of practice from the beginning?</span>
        <button type="button" id="btn-restart-walkthrough" class="btn-secondary">Restart Walkthrough</button>
      </div>

      <form id="portfolio-survey-form" style="margin-top:1.5rem;">
        <h3 style="font-size:1.05rem; margin-bottom:0.5rem;">Optional Completion &amp; Recap Request (Demo Survey)</h3>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1.25rem;">
          In the live deployment, submitting this optional form sends completion proof to your Course Instructor (if needed for a study plan), emails you a copy of the 3-Step Join Decision Roadmap, and provides a permanent bookmark link.
        </p>
        <div class="form-group">
          <label for="survey-email">Email (Optional, for Recap &amp; Roadmap)</label>
          <input type="text" id="survey-email" placeholder="learner@example.edu" />
        </div>
        <div class="form-group">
          <label for="survey-confidence">How confident do you feel answering MySQL Join syntax MCQs now?</label>
          <select id="survey-confidence">
            <option value="very">Very confident: I can apply the 3-Step Roadmap on my own</option>
            <option value="somewhat">Somewhat confident: I want a little more practice</option>
            <option value="review">Still need review: I would like a 1-on-1 with my instructor</option>
          </select>
        </div>
        <div class="form-group">
          <label style="display:flex; align-items:center; gap:0.5rem; font-weight:500;">
            <input type="checkbox" id="survey-studyplan" style="width:auto;" />
            Notify my Course Instructor that I completed this walkthrough for my Study Plan
          </label>
        </div>
        <button type="submit" class="btn-primary">Submit Optional Recap Form</button>
      </form>
      <div id="survey-confirmation" class="coach-callout hidden" style="margin-top:1.25rem;"></div>
    `;

    document.getElementById("btn-restart-walkthrough").addEventListener("click", () => {
      startDefinitionsStage();
    });

    const form = document.getElementById("portfolio-survey-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.classList.add("hidden");
      const conf = document.getElementById("survey-confirmation");
      conf.innerHTML = `
        <strong>Recap Request Recorded (Portfolio Demo)!</strong><br/>
        Thank you, ${escapeHtml(state.studentName)}. In the live course environment, this triggers an automated email containing your completion confirmation, the 3-Step Join Decision Roadmap, and your permanent practice link.
      `;
      conf.classList.remove("hidden");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();