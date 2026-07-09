/* PyPath — app bootstrap, page renderers, install flow */

const NAV_ITEMS = [
  { path: "/path", icon: "🏠", label: "Learn" },
  { path: "/playground", icon: "💻", label: "Code" },
  { path: "/profile", icon: "👤", label: "Profile" },
  { path: "/install", icon: "📲", label: "Install" }
];

let deferredInstallPrompt = null;

function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

function detectPlatform() {
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isAndroid = /Android/.test(ua);
  const isEdge = /Edg\//.test(ua);
  const isChrome = /Chrome\//.test(ua) && !isEdge;
  if (isIOS) return "ios";
  if (isAndroid) return "android";
  if (isChrome || isEdge) return "desktop-chromium";
  return "desktop-other";
}

/* ---------------- Shell ---------------- */

function buildShell(activePath) {
  const app = document.getElementById("app");
  app.innerHTML = "";

  const sidebar = el("div", { class: "sidebar" });
  sidebar.appendChild(el("div", { class: "sidebar-brand" }, [el("span", { class: "brand-emoji" }, "🐍"), "PyPath"]));
  NAV_ITEMS.forEach((item) => {
    const active = activePath.startsWith(item.path);
    const navEl = el("div", { class: "nav-item" + (active ? " active" : ""), onclick: () => Router.navigate(item.path) }, [
      el("span", { class: "icon" }, item.icon), item.label
    ]);
    sidebar.appendChild(navEl);
  });
  sidebar.appendChild(el("div", { class: "sidebar-spacer" }));
  sidebar.appendChild(el("div", { class: "nav-item", onclick: () => window.open("https://the05company.example", "_blank") }, [el("span", { class: "icon" }, "🏢"), "The05Company"]));

  const main = el("div", { class: "main", id: "main-content" });

  const bottomNav = el("div", { class: "bottom-nav" }, [
    el("div", { class: "bottom-nav-inner" }, NAV_ITEMS.map((item) => {
      const active = activePath.startsWith(item.path);
      return el("div", { class: "bottom-nav-item" + (active ? " active" : ""), onclick: () => Router.navigate(item.path) }, [
        el("span", { class: "icon" }, item.icon), item.label
      ]);
    }))
  ]);

  app.appendChild(sidebar);
  app.appendChild(main);
  app.appendChild(bottomNav);
  return main;
}

/* ---------------- Path / Learn page ---------------- */

const NODE_META = {
  lesson: { emoji: "📘", cls: "lesson" },
  quiz: { emoji: "📝", cls: "quiz" },
  test: { emoji: "🏆", cls: "test" }
};

function renderPathPage(main) {
  main.appendChild(statBar());

  PY_COURSES.forEach((course) => {
    main.appendChild(el("div", { class: "course-header" }, [
      el("span", { class: "emoji" }, course.emoji),
      el("div", {}, [el("h1", {}, course.title), el("p", {}, course.tagline)])
    ]));

    course.units.forEach((unit) => {
      const firstNode = { type: "lesson", id: unit.lessons[0].id };
      const unitLocked = !isNodeUnlocked(firstNode);
      const block = el("div", { class: "unit-block" });
      block.appendChild(el("div", { class: "unit-banner" + (unitLocked ? " locked" : "") }, [
        el("div", {}, [el("h2", {}, unit.title), el("p", {}, unit.description)]),
        el("span", { style: "font-size:22px" }, unitLocked ? "🔒" : "🔓")
      ]));

      const path = el("div", { class: "path" });
      const nodes = [
        ...unit.lessons.map((l) => ({ type: "lesson", id: l.id, title: l.title })),
        { type: "quiz", id: unit.quiz.id, title: unit.quiz.title },
        { type: "test", id: unit.test.id, title: unit.test.title }
      ];
      nodes.forEach((node, i) => {
        const complete = isNodeComplete(node);
        const unlocked = isNodeUnlocked(node);
        const meta = NODE_META[node.type];
        const stateCls = complete ? " done" : (!unlocked ? " locked" : "");
        const circle = el("button", { class: `path-node ${meta.cls}${stateCls}`, type: "button" }, meta.emoji);
        circle.addEventListener("click", () => {
          if (!unlocked) { toast("Complete the previous step to unlock this."); return; }
          if (node.type === "lesson") Router.navigate(`/lesson/${node.id}`);
          else if (node.type === "quiz") Router.navigate(`/quiz/${node.id}`);
          else Router.navigate(`/test/${node.id}`);
        });
        const wrap = el("div", { class: "path-node-wrap" }, [circle, el("div", { class: "path-node-label" }, node.title)]);
        path.appendChild(wrap);
        if (i < nodes.length - 1) path.appendChild(el("div", { class: "path-connector" }));
      });
      block.appendChild(path);
      main.appendChild(block);
    });
  });
}

/* ---------------- Lesson page ---------------- */

function renderLessonBlock(container, block, lessonId) {
  if (block.type === "p") container.appendChild(el("p", { html: mdInline(block.text) }));
  else if (block.type === "h") container.appendChild(el("h3", { html: mdInline(block.text) }));
  else if (block.type === "list") container.appendChild(el("ul", {}, block.items.map((i) => el("li", { html: mdInline(i) }))));
  else if (block.type === "callout") {
    const icons = { tip: "💡", warn: "⚠️", info: "ℹ️" };
    container.appendChild(el("div", { class: `callout ${block.style}` }, [el("span", { class: "icon" }, icons[block.style] || "💡"), el("span", { html: mdInline(block.text) })]));
  } else if (block.type === "code") {
    const host = el("div");
    container.appendChild(host);
    mountCodeBox(host, { starter: block.code });
  } else if (block.type === "exercise") {
    mountExercise(container, block.exercise);
  }
}

function renderLessonPage(main, lessonId) {
  const found = findLesson(lessonId);
  if (!found) { main.appendChild(el("div", { class: "empty-state" }, "Lesson not found.")); return; }
  const { unit, lesson } = found;
  const idxInUnit = unit.lessons.findIndex((l) => l.id === lessonId);
  const pct = Math.round(((idxInUnit + 1) / unit.lessons.length) * 100);

  main.appendChild(el("div", { class: "lesson-progress" }, [
    el("span", { class: "lesson-close", onclick: () => Router.navigate("/path") }, "✕"),
    el("div", { class: "lesson-progress-bar" }, [el("div", { class: "lesson-progress-fill", style: `width:${pct}%` })]),
    el("span", { class: "muted", style: "font-size:12px;font-weight:700;white-space:nowrap" }, `${idxInUnit + 1}/${unit.lessons.length}`)
  ]));

  main.appendChild(el("h1", { style: "font-size:24px;font-weight:800;margin-bottom:18px" }, lesson.title));

  const contentWrap = el("div", { class: "lesson-block" });
  lesson.content.forEach((b) => renderLessonBlock(contentWrap, b, lessonId));
  main.appendChild(contentWrap);

  const footer = el("div", { class: "lesson-footer" });
  const already = Store.isLessonComplete(lessonId);
  const btn = el("button", { class: "btn btn-green btn-block" }, already ? "Continue ✓" : `Complete Lesson  +${lesson.xp} XP`);
  btn.addEventListener("click", () => {
    Store.completeLesson(lessonId, lesson.xp);
    if (!already) { toast(`+${lesson.xp} XP earned!`); confettiBurst(); }
    const nextIdx = idxInUnit + 1;
    if (nextIdx < unit.lessons.length) Router.navigate(`/lesson/${unit.lessons[nextIdx].id}`);
    else Router.navigate("/path");
  });
  footer.appendChild(btn);
  main.appendChild(footer);
}

/* ---------------- Quiz page ---------------- */

function renderQuizPage(main, quizId) {
  const found = findQuiz(quizId);
  if (!found) { main.appendChild(el("div", { class: "empty-state" }, "Quiz not found.")); return; }
  const { unit, quiz } = found;
  const answers = new Array(quiz.questions.length).fill(null);
  let qIndex = 0;

  const container = el("div");
  main.appendChild(container);

  function renderQuestion() {
    container.innerHTML = "";
    const q = quiz.questions[qIndex];
    const pct = Math.round((qIndex / quiz.questions.length) * 100);

    container.appendChild(el("div", { class: "lesson-progress" }, [
      el("span", { class: "lesson-close", onclick: () => Router.navigate("/path") }, "✕"),
      el("div", { class: "lesson-progress-bar" }, [el("div", { class: "lesson-progress-fill", style: `width:${pct}%` })])
    ]));
    container.appendChild(el("div", { class: "quiz-meta" }, [el("span", {}, quiz.title), el("span", {}, `Question ${qIndex + 1}/${quiz.questions.length}`)]));
    container.appendChild(el("div", { class: "quiz-question" }, q.question));

    const optionsWrap = el("div", { class: "quiz-options" });
    let answered = answers[qIndex] != null;

    q.options.forEach((opt, oi) => {
      const optEl = el("div", { class: "quiz-option" }, [el("span", { class: "letter" }, String.fromCharCode(65 + oi)), el("span", { html: mdInline(opt) })]);
      if (answered && oi === answers[qIndex]) optEl.classList.add("selected");
      if (answered) {
        if (oi === q.correctIndex) optEl.classList.add("correct");
        else if (oi === answers[qIndex]) optEl.classList.add("incorrect");
      }
      optEl.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        answers[qIndex] = oi;
        if (oi !== q.correctIndex) Store.loseHeart();
        renderQuestion();
      });
      optionsWrap.appendChild(optEl);
    });
    container.appendChild(optionsWrap);

    const footer = el("div", { class: "lesson-footer" });
    const isLast = qIndex === quiz.questions.length - 1;
    const nextBtn = el("button", { class: "btn btn-blue btn-block" }, isLast ? "Finish Quiz" : "Next", );
    nextBtn.disabled = !answered;
    nextBtn.addEventListener("click", () => {
      if (isLast) submitQuiz();
      else { qIndex += 1; renderQuestion(); }
    });
    footer.appendChild(nextBtn);
    container.appendChild(footer);
  }

  async function submitQuiz() {
    container.innerHTML = "";
    container.appendChild(el("div", { class: "grading-spinner" }, [el("div", { class: "spinner" }), el("span", {}, "Grading your quiz with AI…")]));
    const result = await Grader.gradeQuiz(quiz, answers);
    renderResult(result);
  }

  function renderResult(result) {
    container.innerHTML = "";
    const passed = result.score >= 60;
    const already = Store.isQuizComplete(quizId);
    Store.completeQuiz(quizId, result.score, 20);
    if (passed && !already) confettiBurst();

    const hero = el("div", { class: "result-hero" }, [
      el("div", { class: "emoji" }, passed ? "🎉" : "📚"),
      el("h2", {}, passed ? "Nice work!" : "Keep practicing"),
      el("div", { class: "result-score", style: `color:${passed ? "var(--green)" : "var(--red)"}` }, `${result.score}%`),
      el("p", {}, `${result.correctCount}/${result.total} correct`)
    ]);
    container.appendChild(hero);

    const card = el("div", { class: "card" });
    card.appendChild(el("div", { class: "ai-badge" }, result.aiGraded ? `🤖 Graded by ${result.modelUsed}` : "⚠ Graded locally (AI unreachable)"));
    card.appendChild(el("div", { html: mdInline(result.summary) }));
    container.appendChild(card);

    result.perQuestion.forEach((pq) => {
      if (pq.correct) return;
      const q = quiz.questions[pq.index];
      container.appendChild(el("div", { class: "card" }, [
        el("div", { style: "font-weight:800;margin-bottom:6px" }, `❌ Q${pq.index + 1}: ${q.question}`),
        el("div", { class: "muted", style: "font-size:14px" }, `Correct answer: ${q.options[q.correctIndex]}`),
        pq.note ? el("div", { style: "font-size:14px;margin-top:4px" }, pq.note) : null
      ]));
    });

    const footer = el("div", { class: "lesson-footer" });
    footer.appendChild(el("button", { class: "btn btn-green btn-block", onclick: () => Router.navigate("/path") }, "Continue"));
    container.appendChild(footer);
  }

  renderQuestion();
}

/* ---------------- Test page ---------------- */

function renderTestPage(main, testId) {
  const found = findTest(testId);
  if (!found) { main.appendChild(el("div", { class: "empty-state" }, "Test not found.")); return; }
  const { unit, test } = found;

  main.appendChild(el("div", { class: "lesson-progress" }, [
    el("span", { class: "lesson-close", onclick: () => Router.navigate("/path") }, "✕"),
    el("div", { style: "font-weight:800" }, test.title)
  ]));

  main.appendChild(el("div", { class: "card" }, [
    el("div", { class: "badge badge-gold", style: "margin-bottom:10px" }, "🏆 Unit Test — AI Graded"),
    el("p", { html: mdInline(test.instructions) }),
    el("div", { style: "margin-top:14px" }, [
      el("div", { style: "font-weight:800;font-size:13px;margin-bottom:6px" }, "What's checked:"),
      el("ul", {}, test.rubric.map((r) => el("li", { html: mdInline(r) })))
    ])
  ]));

  const prev = Store.testResult(testId);
  if (prev) {
    main.appendChild(el("div", { class: "card" }, [
      el("div", { class: "badge " + (prev.score >= 60 ? "badge-green" : "badge-purple") }, `Last attempt: ${prev.score}%`)
    ]));
  }

  const editorHost = el("div", { class: "card" });
  main.appendChild(editorHost);
  const { getCode, run } = mountCodeBox(editorHost, { starter: test.starter, showStdin: true });

  const resultHost = el("div");
  main.appendChild(resultHost);

  const footer = el("div", { class: "lesson-footer" });
  const submitBtn = el("button", { class: "btn btn-gold btn-block" }, "Submit for AI Grading");
  submitBtn.addEventListener("click", async () => {
    submitBtn.disabled = true;
    const code = getCode();
    const runResult = await run();
    resultHost.innerHTML = "";
    resultHost.appendChild(el("div", { class: "grading-spinner" }, [el("div", { class: "spinner" }), el("span", {}, "AI is reviewing your code…")]));
    const result = await Grader.gradeTest(test, code, runResult);
    resultHost.innerHTML = "";
    resultHost.appendChild(buildTestResult(result, testId));
    submitBtn.disabled = false;
  });
  footer.appendChild(submitBtn);
  main.appendChild(footer);
}

function buildTestResult(result, testId) {
  const passed = !!result.passed;
  const already = Store.isTestComplete(testId);
  Store.completeTest(testId, result.score, 40, result.feedback);
  if (passed && !already) confettiBurst();

  const wrap = el("div", {});
  wrap.appendChild(el("div", { class: "result-hero" }, [
    el("div", { class: "emoji" }, passed ? "🏆" : "🔧"),
    el("h2", {}, passed ? "Test passed!" : "Not quite there yet"),
    el("div", { class: "result-score", style: `color:${passed ? "var(--green)" : "var(--red)"}` }, `${result.score}%`)
  ]));

  const card = el("div", { class: "card" });
  card.appendChild(el("div", { class: "ai-badge" }, result.aiGraded ? `🤖 Graded by ${result.modelUsed}` : "⚠ Graded locally (AI unreachable)"));
  card.appendChild(el("div", { class: "ai-feedback" }, result.feedback || ""));
  if (result.strengths && result.strengths.length) {
    card.appendChild(el("div", { style: "margin-top:12px;font-weight:800;font-size:13px" }, "✅ Strengths"));
    card.appendChild(el("ul", {}, result.strengths.map((s) => el("li", {}, s))));
  }
  if (result.improvements && result.improvements.length) {
    card.appendChild(el("div", { style: "margin-top:12px;font-weight:800;font-size:13px" }, "🔧 Could improve"));
    card.appendChild(el("ul", {}, result.improvements.map((s) => el("li", {}, s))));
  }
  wrap.appendChild(card);

  if (passed) {
    wrap.appendChild(el("button", { class: "btn btn-green btn-block", onclick: () => Router.navigate("/path") }, "Continue"));
  } else {
    wrap.appendChild(el("p", { class: "muted center", style: "margin-top:10px" }, "Edit your code above and submit again — no limit on attempts."));
  }
  return wrap;
}

/* ---------------- Playground ---------------- */

const SNIPPETS = {
  "Hello World": 'print("Hello, world!")',
  "Loop Demo": 'for i in range(5):\n    print(f"Line {i}")',
  "Class Demo": 'class Robot:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        return f"Beep boop, I am {self.name}"\n\nr = Robot("Zeta")\nprint(r.greet())',
  "List Comprehension": 'nums = range(1, 11)\nsquares = [n**2 for n in nums if n % 2 == 0]\nprint(squares)'
};

function renderPlaygroundPage(main) {
  main.appendChild(el("div", { class: "section-title" }, "Code Playground"));
  main.appendChild(el("div", { class: "section-sub" }, "A free-form Python environment. Nothing here is graded — just experiment."));

  const chipsWrap = el("div", { style: "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px" });
  main.appendChild(chipsWrap);

  const editorHost = el("div");
  main.appendChild(editorHost);
  const { setCode } = mountCodeBox(editorHost, { starter: SNIPPETS["Hello World"], showStdin: true, height: 260 });

  Object.entries(SNIPPETS).forEach(([label, code]) => {
    chipsWrap.appendChild(el("button", { class: "platform-tab", type: "button", onclick: () => setCode(code) }, label));
  });
}

/* ---------------- Profile ---------------- */

function renderProfilePage(main) {
  const p = Store.progress;
  const s = Store.settings;

  main.appendChild(el("div", { class: "profile-header" }, [
    el("div", { class: "profile-avatar" }, "🐍"),
    el("div", {}, [el("h1", { style: "font-size:20px;font-weight:800" }, "Your Progress"), el("p", { class: "muted" }, "PyPath learner")])
  ]));

  const totalNodes = flattenNodes().length;
  const doneNodes = flattenNodes().filter(isNodeComplete).length;

  main.appendChild(el("div", { class: "stat-grid" }, [
    el("div", { class: "stat-box" }, [el("div", { class: "val" }, String(p.xp)), el("div", { class: "lbl" }, "Total XP")]),
    el("div", { class: "stat-box" }, [el("div", { class: "val" }, String(p.streak)), el("div", { class: "lbl" }, "Day streak")]),
    el("div", { class: "stat-box" }, [el("div", { class: "val" }, `${doneNodes}/${totalNodes}`), el("div", { class: "lbl" }, "Steps done")])
  ]));

  const overallPct = Math.round((doneNodes / totalNodes) * 100);
  main.appendChild(el("div", { class: "card" }, [
    el("div", { class: "flex-between", style: "margin-bottom:8px" }, [el("strong", {}, "Overall course progress"), el("span", {}, `${overallPct}%`)]),
    el("div", { class: "lesson-progress-bar" }, [el("div", { class: "lesson-progress-fill", style: `width:${overallPct}%` })])
  ]));

  const settingsCard = el("div", { class: "card" });
  settingsCard.appendChild(el("div", { class: "section-title", style: "font-size:16px" }, "AI Grading Settings"));
  settingsCard.appendChild(el("p", { class: "help-text", style: "margin-bottom:10px" }, "PyPath grades quizzes and tests using pollinations.ai. Model rosters there change over time — if the primary model fails, PyPath automatically retries the fallback model, then falls back to a conservative local grader so you're never stuck."));

  if (!s.aiToken) {
    settingsCard.appendChild(el("div", { class: "callout warn", style: "margin-bottom: 14px" }, [
      el("span", { class: "icon" }, "⚠️"),
      el("span", {}, [
        "No API key set — pollinations.ai currently blocks anonymous requests coming from a browser (bot protection), so grading will likely fall back to the local grader. Get a free client-side key at ",
        el("a", { href: "https://enter.pollinations.ai", target: "_blank", rel: "noopener" }, "enter.pollinations.ai"),
        " and paste it below to enable real AI grading."
      ])
    ]));
  } else {
    settingsCard.appendChild(el("div", { class: "callout tip", style: "margin-bottom: 14px" }, [el("span", { class: "icon" }, "✅"), "API key configured — AI grading will use it."]));
  }

  const modelRow = el("div", { class: "form-row" }, [
    el("label", {}, "Primary model"),
    el("input", { type: "text", id: "settings-model", value: s.aiModel })
  ]);
  const fallbackRow = el("div", { class: "form-row" }, [
    el("label", {}, "Fallback model"),
    el("input", { type: "text", id: "settings-fallback", value: s.aiFallbackModel }),
    el("div", { class: "help-text" }, "Used automatically if the primary model is unavailable.")
  ]);
  const tokenRow = el("div", { class: "form-row" }, [
    el("label", {}, "API key — use a pk_ publishable key only"),
    el("input", { type: "password", id: "settings-token", value: s.aiToken, placeholder: "pk_..." }),
    el("div", { class: "help-text" }, [
      "Sign up free at ", el("a", { href: "https://enter.pollinations.ai", target: "_blank", rel: "noopener" }, "enter.pollinations.ai"),
      " and copy your ", el("strong", {}, "publishable key"), " (starts with ", el("code", { class: "inline" }, "pk_"), " — safe to use in a browser). ",
      el("strong", {}, "Never enter a secret key (sk_) here"), " — this app runs entirely client-side, so anything typed here is visible in your own browser's storage on your own device only, but a secret key is meant for server-side use and should never be placed in any frontend app."
    ])
  ]);
  settingsCard.appendChild(modelRow);
  settingsCard.appendChild(fallbackRow);
  settingsCard.appendChild(tokenRow);
  settingsCard.appendChild(el("button", {
    class: "btn btn-blue", onclick: () => {
      Store.updateSettings({
        aiModel: document.getElementById("settings-model").value.trim() || "gemini-fast",
        aiFallbackModel: document.getElementById("settings-fallback").value.trim() || "openai-fast",
        aiToken: document.getElementById("settings-token").value.trim()
      });
      toast("Settings saved");
    }
  }, "Save Settings"));
  main.appendChild(settingsCard);

  const dangerCard = el("div", { class: "card" });
  dangerCard.appendChild(el("div", { class: "section-title", style: "font-size:16px" }, "Reset"));
  dangerCard.appendChild(el("p", { class: "help-text", style: "margin-bottom:12px" }, "Clears all XP, streaks, and completed lessons on this device. This cannot be undone."));
  dangerCard.appendChild(el("button", {
    class: "btn btn-red", onclick: () => {
      if (confirm("Reset all progress? This cannot be undone.")) { Store.reset(); toast("Progress reset"); Router.navigate("/path"); }
    }
  }, "Reset All Progress"));
  main.appendChild(dangerCard);
}

/* ---------------- Install page ---------------- */

const INSTALL_STEPS = {
  ios: {
    label: "iPhone / iPad",
    note: "Must use Safari — Chrome and Firefox on iOS can't install web apps.",
    steps: [
      ["Tap the Share icon", "It's the square with an arrow, in Safari's toolbar."],
      ["Tap \"Add to Home Screen\"", "You may need to scroll down the share sheet to find it."],
      ["Tap \"Add\" (top right)", "PyPath will appear as an app icon on your Home Screen."],
      ["Open it from your Home Screen", "It launches full-screen, just like a native app — no browser bars."]
    ]
  },
  android: {
    label: "Android",
    note: "Works in Chrome, Edge, and most Chromium-based browsers.",
    steps: [
      ["Tap the ⋮ menu (top right)", "Or use the Install button below if it already popped up."],
      ["Tap \"Install app\" or \"Add to Home screen\"", "Wording varies slightly by browser version."],
      ["Confirm by tapping \"Install\"", "PyPath is added to your app drawer and Home Screen."],
      ["Launch it like any other app", "It runs full-screen with its own icon."]
    ]
  },
  "desktop-chromium": {
    label: "Windows / Mac / Linux (Chrome, Edge)",
    note: "Works great on desktop Chromium browsers.",
    steps: [
      ["Look for the install icon ⊕ in the address bar", "On the right side of the URL bar."],
      ["Or open the ⋮ menu → \"Install PyPath…\"", "Same result either way."],
      ["Click \"Install\" in the popup", "PyPath opens in its own window."],
      ["Find it in your Start Menu / Dock / Applications", "Pin it for one-click access anytime."]
    ]
  },
  "desktop-other": {
    label: "Other browsers",
    note: "Firefox desktop doesn't support installing PWAs yet. You can still bookmark PyPath for quick access, or use Chrome/Edge to install it as an app.",
    steps: [
      ["Bookmark this page", "Ctrl+D (Windows/Linux) or Cmd+D (Mac)."],
      ["Or switch to Chrome/Edge", "Then return to this Install page for one-click installation."]
    ]
  }
};

function renderInstallPage(main, opts = {}) {
  const detected = detectPlatform();
  let active = detected;

  main.appendChild(el("div", { class: "install-hero" }, [
    el("div", { class: "emoji" }, "📲"),
    el("h1", { style: "font-size:22px;font-weight:800;margin:10px 0 6px" }, "Install PyPath as an app"),
    el("p", { class: "muted" }, "Get a full-screen, offline-friendly app icon on your phone, tablet, or computer — no app store required.")
  ]));

  if (isStandalone()) {
    main.appendChild(el("div", { class: "callout tip" }, [el("span", { class: "icon" }, "✅"), "You're already using the installed app. Nice!"]));
  }

  const quickInstallHost = el("div");
  main.appendChild(quickInstallHost);
  function renderQuickInstall() {
    quickInstallHost.innerHTML = "";
    if (deferredInstallPrompt) {
      quickInstallHost.appendChild(el("button", {
        class: "btn btn-green btn-block", style: "margin-bottom:20px", onclick: async () => {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice.outcome === "accepted") toast("Installing PyPath…");
          deferredInstallPrompt = null;
          renderQuickInstall();
        }
      }, "⬇ Install Now"));
    }
  }
  renderQuickInstall();
  window.addEventListener("pypath-install-available", renderQuickInstall);

  const tabs = el("div", { class: "platform-tabs" });
  Object.entries(INSTALL_STEPS).forEach(([key, info]) => {
    const tab = el("button", { class: "platform-tab" + (key === active ? " active" : ""), type: "button" }, info.label);
    tab.addEventListener("click", () => { active = key; renderSteps(); [...tabs.children].forEach((c) => c.classList.remove("active")); tab.classList.add("active"); });
    tabs.appendChild(tab);
  });
  main.appendChild(tabs);

  const stepsHost = el("div", { class: "card" });
  main.appendChild(stepsHost);
  function renderSteps() {
    stepsHost.innerHTML = "";
    const info = INSTALL_STEPS[active];
    stepsHost.appendChild(el("p", { class: "help-text", style: "margin-bottom:10px" }, info.note));
    const list = el("div", { class: "install-steps" });
    info.steps.forEach(([title, body]) => {
      list.appendChild(el("div", { class: "install-step" }, [
        el("div", { class: "num" }),
        el("div", { class: "body" }, [el("strong", {}, title), el("span", { class: "muted", style: "font-size:13px" }, body)])
      ]));
    });
    stepsHost.appendChild(list);
  }
  renderSteps();

  if (opts.firstVisit) {
    const footer = el("div", { class: "lesson-footer" });
    footer.appendChild(el("button", {
      class: "btn btn-green btn-block", onclick: () => {
        localStorage.setItem("pypath_visited_v1", "1");
        Router.navigate("/path");
      }
    }, "Continue to Course →"));
    main.appendChild(footer);
  }
}

/* ---------------- Install banner ---------------- */

function maybeShowInstallBanner() {
  if (isStandalone()) return;
  if (localStorage.getItem("pypath_banner_dismissed")) return;
  if (document.querySelector(".install-banner")) return;
  if (Router.currentPath().startsWith("/install")) return;
  const banner = el("div", { class: "install-banner" }, [
    el("span", { class: "emoji" }, "🐍"),
    el("div", { class: "txt" }, [el("strong", {}, "Install PyPath"), "Add it to your Home Screen for the full app experience."]),
    el("button", { class: "btn btn-sm btn-green", onclick: () => Router.navigate("/install") }, "How"),
    el("span", { class: "close", onclick: (e) => { banner.remove(); localStorage.setItem("pypath_banner_dismissed", "1"); } }, "✕")
  ]);
  document.body.appendChild(banner);
}

/* ---------------- Boot ---------------- */

function setBootStatus(text) {
  const s = document.getElementById("boot-status");
  if (s) s.textContent = text;
}

async function boot() {
  Store.load();

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.dispatchEvent(new Event("pypath-install-available"));
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    toast("PyPath installed! 🎉");
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  Router.on("/path", () => { const m = buildShell("/path"); renderPathPage(m); maybeShowInstallBanner(); });
  Router.on("/lesson/:id", (params) => { const m = buildShell("/path"); renderLessonPage(m, params.id); });
  Router.on("/quiz/:id", (params) => { const m = buildShell("/path"); renderQuizPage(m, params.id); });
  Router.on("/test/:id", (params) => { const m = buildShell("/path"); renderTestPage(m, params.id); });
  Router.on("/playground", () => { const m = buildShell("/playground"); renderPlaygroundPage(m); });
  Router.on("/profile", () => { const m = buildShell("/profile"); renderProfilePage(m); });
  Router.on("/install", () => { const m = buildShell("/install"); renderInstallPage(m, { firstVisit: !localStorage.getItem("pypath_visited_v1") }); });
  Router.notFound(() => Router.navigate("/path"));

  const firstVisit = !localStorage.getItem("pypath_visited_v1");
  if (firstVisit && !location.hash) location.hash = "/install";

  document.getElementById("app-loading").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");

  Router.start();
}

document.addEventListener("DOMContentLoaded", boot);
