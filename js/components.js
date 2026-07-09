/* PyPath — reusable UI components: code editor, exercises, toasts, stat bar */

function toast(msg, ms = 2600) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), ms);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "class") node.className = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c == null) return;
    node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
  });
  return node;
}

async function ensurePyodideReady(outputEl) {
  if (PyRunner.isReady()) return;
  outputEl.innerHTML = `<div class="grading-spinner"><div class="spinner"></div><span>Starting Python engine (first run only, ~10-20s)…</span></div>`;
  await PyRunner.init((status) => {
    outputEl.innerHTML = `<div class="grading-spinner"><div class="spinner"></div><span>${escapeHtml(status)}</span></div>`;
  });
  outputEl.innerHTML = "";
}

/**
 * Mounts a runnable Python code box.
 * opts: { starter, showStdin, height, onResult(res) }
 * returns { cm, getCode, setCode, run }
 */
function mountCodeBox(container, opts = {}) {
  const box = el("div", { class: "code-box" });
  const toolbar = el("div", { class: "code-toolbar" }, [
    el("div", { class: "dots" }, [el("span"), el("span"), el("span")]),
    el("div", { class: "code-toolbar-actions" }, [
      opts.showStdin ? el("button", { class: "btn btn-sm btn-outline", type: "button", "data-stdin-toggle": "1" }, "⌨ Stdin") : null,
      el("button", { class: "btn btn-sm btn-outline", type: "button", "data-reset": "1" }, "↺ Reset"),
      el("button", { class: "btn btn-sm btn-green", type: "button", "data-run": "1" }, "▶ Run")
    ])
  ]);
  const textarea = el("textarea");
  const stdinBox = el("div", { class: "code-stdin hidden" }, [
    el("label", {}, "Stdin — one value per line, consumed in order by input()"),
    el("textarea", { rows: "2", placeholder: "e.g.\nAlice\n21" })
  ]);
  const output = el("div", { class: "code-output" });

  box.appendChild(toolbar);
  box.appendChild(textarea);
  if (opts.showStdin) box.appendChild(stdinBox);
  box.appendChild(output);
  container.appendChild(box);

  const cm = CodeMirror.fromTextArea(textarea, {
    mode: "python",
    theme: "dracula",
    lineNumbers: true,
    indentUnit: 4,
    tabSize: 4,
    matchBrackets: true,
    autoCloseBrackets: true,
    viewportMargin: Infinity,
    extraKeys: { Tab: (cm) => cm.replaceSelection("    ") }
  });
  cm.setValue(opts.starter || "");
  if (opts.height) cm.setSize(null, opts.height);

  toolbar.querySelector("[data-reset]").addEventListener("click", () => {
    cm.setValue(opts.starter || "");
    output.innerHTML = "";
  });
  const stdinToggleBtn = toolbar.querySelector("[data-stdin-toggle]");
  if (stdinToggleBtn) {
    stdinToggleBtn.addEventListener("click", () => stdinBox.classList.toggle("hidden"));
  }

  async function run() {
    const runBtn = toolbar.querySelector("[data-run]");
    runBtn.disabled = true;
    await ensurePyodideReady(output);
    const stdinLines = opts.showStdin
      ? (stdinBox.querySelector("textarea").value || "").split("\n")
      : [];
    const code = cm.getValue();
    const res = await PyRunner.run(code, stdinLines);
    renderOutput(output, res);
    runBtn.disabled = false;
    if (opts.onResult) opts.onResult(res, code);
    return res;
  }

  toolbar.querySelector("[data-run]").addEventListener("click", run);

  return { cm, box, getCode: () => cm.getValue(), setCode: (v) => cm.setValue(v), run, output };
}

function renderOutput(outputEl, res) {
  let html = "";
  if (res.stdout) html += escapeHtml(res.stdout);
  if (res.error) {
    html += `${html ? "\n" : ""}<span class="err">${escapeHtml(res.error)}</span>`;
  } else if (res.stderr) {
    html += `${html ? "\n" : ""}<span class="err">${escapeHtml(res.stderr)}</span>`;
  }
  if (!html) html = `<span class="ok-badge">✓ Ran with no output</span>`;
  outputEl.innerHTML = html;
}

/**
 * Mounts an inline practice exercise: code box + check button + pass/fail readout.
 */
function mountExercise(container, exercise, onPass) {
  const wrap = el("div", { class: "exercise-box" });
  wrap.appendChild(el("div", { class: "exercise-label" }, "💪 Try it yourself"));
  wrap.appendChild(el("div", { html: mdInline(exercise.instructions) }));
  const editorHost = el("div");
  wrap.appendChild(editorHost);
  const resultBox = el("div", { class: "exercise-result" });
  wrap.appendChild(resultBox);
  container.appendChild(wrap);

  const alreadyPassed = Store.isExercisePass(exercise.id);
  if (alreadyPassed) {
    resultBox.classList.add("show", "pass");
    resultBox.textContent = "✅ Solved previously — nice work! Feel free to tweak and re-run.";
  }

  const { run, getCode } = mountCodeBox(editorHost, {
    starter: exercise.starter || "",
    showStdin: !!exercise.needsStdin,
    onResult: async (res, code) => {
      const check = exercise.check;
      let outcome;
      if (check.type === "function_returns") {
        outcome = await PyRunner.runAndCheckFunction(code, check.func, check.cases);
      } else {
        outcome = PyRunner.checkStdout(res, check.type, check.value);
      }
      resultBox.classList.add("show");
      if (outcome.passed) {
        resultBox.classList.remove("fail");
        resultBox.classList.add("pass");
        resultBox.textContent = "✅ Correct! " + (exercise.successMsg || "Great job.");
        if (!Store.isExercisePass(exercise.id)) {
          Store.markExercisePass(exercise.id);
          if (onPass) onPass();
        }
      } else {
        resultBox.classList.remove("pass");
        resultBox.classList.add("fail");
        resultBox.innerHTML = `❌ Not quite yet.<br><span style="font-weight:400;font-size:13px;white-space:pre-wrap;">${escapeHtml(outcome.checkDetail || "")}</span>` + (exercise.hint ? `<br><span style="font-weight:400;font-size:13px;">💡 Hint: ${escapeHtml(exercise.hint)}</span>` : "");
      }
    }
  });

  return { run, getCode };
}

function statBar() {
  const p = Store.progress;
  return el("div", { class: "stat-bar" }, [
    el("div", { class: "stat-pill streak" }, [el("span", { class: "icon" }, "🔥"), String(p.streak)]),
    el("div", { class: "stat-pill xp" }, [el("span", { class: "icon" }, "⭐"), String(p.xp)]),
    el("div", { class: "stat-pill hearts" }, [el("span", { class: "icon" }, "❤️"), String(p.hearts)])
  ]);
}

function confettiBurst(container) {
  const colors = ["#58cc02", "#1cb0f6", "#ffc800", "#ce82ff", "#ff4b4b"];
  for (let i = 0; i < 40; i++) {
    const piece = el("div");
    piece.style.position = "fixed";
    piece.style.left = 50 + (Math.random() * 40 - 20) + "vw";
    piece.style.top = "-10px";
    piece.style.width = "8px";
    piece.style.height = "8px";
    piece.style.background = colors[i % colors.length];
    piece.style.zIndex = 200;
    piece.style.borderRadius = "2px";
    piece.style.pointerEvents = "none";
    piece.style.transition = "transform 1.4s ease-in, opacity 1.4s ease-in";
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translateY(${60 + Math.random() * 30}vh) rotate(${Math.random() * 720}deg)`;
      piece.style.opacity = "0";
    });
    setTimeout(() => piece.remove(), 1500);
  }
}
