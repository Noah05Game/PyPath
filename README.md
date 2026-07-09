# 🐍 PyPath — Zero to Pro Python

A self-contained, installable **Progressive Web App** that teaches Python from complete beginner to
professional software engineer — Duolingo-style. Built by **The05Company**.

No build step, no backend, no database. It's plain HTML/CSS/JS that runs entirely in the browser,
including a real Python interpreter (via [Pyodide](https://pyodide.org), CPython compiled to WebAssembly).

---

## ✨ Features

- **4 courses / 12 units / 60 bite-sized lessons** — a full beginner → professional curriculum
  (variables, control flow, functions, data structures, error handling, OOP, functional Python,
  testing, algorithms, tooling, and a capstone project).
- **In-browser Python code executor** — every lesson has a live, runnable editor (CodeMirror +
  Pyodide). Nothing to install; real Python runs client-side in a WebAssembly sandbox.
- **Duolingo-style skill path** — a visual unit map with locked/unlocked/completed nodes, streaks,
  hearts, and XP.
- **Inline auto-checked exercises** — instant ✅/❌ feedback inside lessons, graded locally (no
  network needed) so practice reps stay fast.
- **Unit Quizzes** — multiple-choice, graded by AI with per-question feedback.
- **Unit Tests** — open-ended coding challenges. You write and run real code; it's graded by AI
  against a rubric, with strengths/improvements feedback, resubmit as many times as you like.
- **AI grading via [pollinations.ai](https://pollinations.ai)** — no API key required to start;
  configurable model name (defaults to `gemini-fast`), with automatic fallback to a known-working
  model and a conservative local grader if the API is ever unreachable, so you're never blocked.
- **Installable PWA** — an in-app "Install" page with platform-specific instructions (iOS, Android,
  desktop Chrome/Edge), a real one-tap install button where supported, and a dismissible reminder
  banner.
- **Offline-friendly** — a service worker precaches the app shell and runtime-caches the Pyodide/
  CodeMirror CDN assets, so once loaded, the app (including code execution) works without a
  connection. AI grading still requires internet.
- **Local progress tracking** — XP, streaks, hearts, and completion state persist in
  `localStorage` on your device. No account, no server, no data leaves your browser except the
  grading requests you trigger.
- **Clean, data-driven curriculum** — all course content lives in one file
  (`data/courses.js`), so adding new courses/units/lessons is just editing data, not code.

---

## 🚀 Quick Start

Because this app uses a Service Worker and `fetch()`, it must be served over **http(s)**, not
opened directly as a `file://` URL (browsers block service worker registration on `file://`).
Any static file server works. Pick one:

### Option A — Python (already have it? this is the fastest)
```bash
cd 05-PY
python -m http.server 8080
```
Then open **http://localhost:8080** in your browser.

### Option B — Node.js
```bash
cd 05-PY
npx serve -l 8080
```
Then open **http://localhost:8080**.

### Option C — VS Code
Install the "Live Server" extension, right-click `index.html` → **Open with Live Server**.

That's it — no `npm install`, no build step, no configuration required to start learning.

---

## 📲 Installing as an App

The first time you open PyPath, it takes you straight to the **Install** page with instructions
tailored to your device. You can revisit it anytime from the nav (📲 Install).

- **Android / Desktop Chrome & Edge** — a real "Install Now" button appears automatically
  (via the browser's `beforeinstallprompt` event). One tap/click and you're done.
- **iPhone / iPad** — must use Safari: Share icon → **Add to Home Screen** → Add.
- **Firefox desktop** — doesn't support PWA installs; bookmark the page or use Chrome/Edge instead.

Once installed, PyPath opens full-screen with its own icon, exactly like a native app.

---

## 🤖 AI Grading Setup (pollinations.ai)

Quizzes and Unit Tests are graded by sending your answers/code to
[pollinations.ai](https://pollinations.ai)'s OpenAI-compatible text API
(`https://text.pollinations.ai/openai`).

> **Important — a free API key is required.** pollinations.ai now runs Cloudflare bot-protection
> (Turnstile) on that endpoint for **any request sent with a browser `Origin` header** — which is
> every request a static web app like this one makes, for every visitor, not just this app. There
> is currently no way for a pure client-side app to pass anonymously. **Without a key, AI grading
> will always fall back to PyPath's local grader** (still functional — pass/fail with basic
> feedback — just not AI-quality).

**To enable real AI grading (2 minutes, free):**

1. Go to [enter.pollinations.ai](https://enter.pollinations.ai) and sign up.
2. Create/copy your **publishable key** — it starts with `pk_` and is explicitly designed to be
   safe to embed in browser/frontend apps like this one.
3. In PyPath, go to **Profile → AI Grading Settings**, paste it into the **API key** field, and
   click **Save Settings**.

| Setting | Default | Notes |
|---|---|---|
| Primary model | `gemini-fast` | The model requested first for every grading call. |
| Fallback model | `openai-fast` | Used automatically if the primary model errors, 404s, or is renamed. |
| API key | *(empty)* | A `pk_…` publishable key from enter.pollinations.ai. Required in practice for AI grading to run (see above). |

> ⚠️ **Never paste a secret key (`sk_…`) into this field.** Secret keys have no rate limit and are
> meant for trusted server-side code only. This app is 100% client-side — anything typed into
> Settings is stored in your own browser's `localStorage` on your own device and is never sent
> anywhere except directly to pollinations.ai's API alongside your grading request, but a page's
> JavaScript (and therefore a key it holds) is still visible to anyone with access to that browser.
> Publishable (`pk_`) keys exist precisely so apps like this one can call the API safely; secret
> keys do not belong in any browser-based app, ever.

**How the fallback chain works, every single grading call:**
1. Try your **primary model** (with your key, if set).
2. If that fails → try the **fallback model**.
3. If that also fails (e.g. no key configured, or you're offline) → grade **locally** with a
   conservative rule-based check, so you're never blocked from progressing.

A small badge on every results screen (🤖 *Graded by …* or ⚠️ *Graded locally*) tells you which one
actually ran. pollinations' free model roster changes over time — check current names anytime at
`https://text.pollinations.ai/models`, and update the model fields in Profile if needed.

---

## 🗂 Project Structure

```
05-PY/
├── index.html              # App shell / entry point
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker (offline caching)
├── css/
│   └── styles.css          # Entire design system (Duolingo-inspired)
├── js/
│   ├── app.js               # Page renderers, routing wiring, install flow, boot
│   ├── router.js             # Minimal hash-based router
│   ├── components.js         # Reusable UI: code editor, exercises, toasts, stat bar
│   ├── storage.js             # localStorage-backed progress/settings (XP, streak, hearts)
│   ├── pyodide-runner.js      # In-browser Python execution (Pyodide) + exercise checkers
│   ├── grader.js               # pollinations.ai AI grading (quizzes + tests) with fallback
│   └── markdown.js             # Tiny safe inline-markdown renderer for lesson text
├── data/
│   └── courses.js           # ★ ALL curriculum content lives here ★
└── icons/                   # PWA icons (generated PNGs)
```

### Adding more courses/units/lessons

Everything is data-driven in **`data/courses.js`**. To extend the curriculum, push a new object
into the `PY_COURSES` array following the existing shape — see the comment block at the top of
that file for the exact schema (content block types, exercise check types, etc.). No other code
needs to change; the path map, lesson viewer, quizzes, and tests all render from this data.

---

## 🌐 Deploying

PyPath is 100% static — deploy the whole folder to any static host:

- **GitHub Pages** — push this folder to a repo and enable Pages on the `main` branch.
- **Netlify / Vercel** — drag-and-drop the folder, or connect the repo. No build command needed
  (leave the build command empty, publish directory = `/`).
- **Any web server** (nginx, Apache, S3 + CloudFront, etc.) — just serve the static files over
  HTTPS (required for service workers and installability outside `localhost`).

---

## 🛠 Tech Notes

- **No framework** — plain HTML/CSS/vanilla JS. No build step, no `node_modules`.
- **Pyodide** (CPython → WebAssembly) is loaded lazily from a CDN on first code run (~10–20s the
  very first time; instant afterward, and cached offline by the service worker).
- **CodeMirror 5** powers the code editor (Python syntax highlighting, bracket matching).
- All progress is stored in your browser's `localStorage` — clearing site data resets progress.
  There's also an in-app "Reset All Progress" button under Profile.

---

Built with ❤️ by **The05Company**.
