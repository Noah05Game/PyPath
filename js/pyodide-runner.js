/* PyPath — in-browser Python execution via Pyodide (WebAssembly CPython) */

const PyRunner = (() => {
  const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  let pyodideReadyPromise = null;
  let pyodide = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function init(onStatus) {
    if (pyodideReadyPromise) return pyodideReadyPromise;
    pyodideReadyPromise = (async () => {
      onStatus && onStatus("Downloading Python runtime…");
      if (typeof loadPyodide === "undefined") {
        await loadScript(PYODIDE_CDN + "pyodide.js");
      }
      pyodide = await loadPyodide({ indexURL: PYODIDE_CDN });
      onStatus && onStatus("Warming up interpreter…");
      // Pre-seed a stdin queue mechanism used by input()
      await pyodide.runPythonAsync(`
import builtins, js as _js

class _PyPathStdinQueue:
    def __init__(self):
        self.lines = []
        self.idx = 0
    def set_lines(self, lines):
        self.lines = list(lines)
        self.idx = 0
    def readline(self, prompt=""):
        if self.idx < len(self.lines):
            val = self.lines[self.idx]
            self.idx += 1
            return val
        return None

_pypath_stdin = _PyPathStdinQueue()

def _pypath_input(prompt=""):
    if prompt:
        print(prompt, end="")
    val = _pypath_stdin.readline(prompt)
    if val is None:
        raise EOFError("PyPath: no more stdin input available. Add input lines in the 'Stdin' box below the editor.")
    print(val)
    return val

builtins.input = _pypath_input
`);
      onStatus && onStatus("Ready");
      return pyodide;
    })();
    return pyodideReadyPromise;
  }

  function isReady() {
    return !!pyodide;
  }

  /**
   * Run arbitrary python source, capturing stdout/stderr.
   * @param {string} code
   * @param {string[]} stdinLines - pre-supplied lines for input()
   * @returns {Promise<{ok:boolean, stdout:string, stderr:string, error:string|null}>}
   */
  async function run(code, stdinLines = []) {
    if (!pyodide) throw new Error("Pyodide not initialized yet");
    let stdout = "";
    let stderr = "";

    pyodide.setStdout({ batched: (s) => { stdout += s + "\n"; } });
    pyodide.setStderr({ batched: (s) => { stderr += s + "\n"; } });

    try {
      pyodide.globals.get("_pypath_stdin").set_lines(pyodide.toPy(stdinLines));
    } catch (e) { /* ignore if not yet defined */ }

    let error = null;
    try {
      await pyodide.runPythonAsync(code);
    } catch (e) {
      error = formatPyError(e);
    } finally {
      pyodide.setStdout({});
      pyodide.setStderr({});
    }

    return { ok: !error, stdout: stdout.trimEnd(), stderr: stderr.trimEnd(), error };
  }

  function formatPyError(e) {
    if (!e) return "Unknown error";
    let msg = e.message || String(e);
    // Pyodide prefixes with python traceback; trim to the useful part
    const lines = msg.split("\n").filter(Boolean);
    return lines.slice(-3).join("\n");
  }

  /**
   * Run code then check a "function returns" style exercise.
   */
  async function runAndCheckFunction(code, funcName, cases) {
    const res = await run(code);
    if (!res.ok) return { ...res, passed: false, checkDetail: "Your code raised an error before it could be checked." };
    let allPass = true;
    const details = [];
    for (const [args, expected] of cases) {
      try {
        const fn = pyodide.globals.get(funcName);
        if (!fn) { allPass = false; details.push(`Function '${funcName}' is not defined.`); break; }
        const pyArgs = args.map((a) => pyodide.toPy(a));
        const result = fn(...pyArgs);
        const jsResult = (result && result.toJs) ? result.toJs({ dict_converter: Object.fromEntries }) : result;
        const pass = JSON.stringify(jsResult) === JSON.stringify(expected);
        if (!pass) allPass = false;
        details.push(`${funcName}(${args.map((a) => JSON.stringify(a)).join(", ")}) → got ${JSON.stringify(jsResult)}, expected ${JSON.stringify(expected)} ${pass ? "✅" : "❌"}`);
      } catch (e) {
        allPass = false;
        details.push(`${funcName}(${args.map((a) => JSON.stringify(a)).join(", ")}) → raised ${e.message ? e.message.split("\n").pop() : e}`);
      }
    }
    return { ...res, passed: allPass, checkDetail: details.join("\n") };
  }

  function checkStdout(res, mode, expected) {
    if (!res.ok) return { passed: false, checkDetail: "Your code raised an error before it could be checked." };
    const actual = res.stdout.trim();
    const want = String(expected).trim();
    let passed = false;
    if (mode === "stdout_equals") passed = actual === want;
    else if (mode === "stdout_contains") passed = actual.includes(want);
    return { passed, checkDetail: passed ? "Output matched." : `Expected output ${mode === "stdout_contains" ? "to contain" : "to equal"}:\n${want}\n\nYour output:\n${actual || "(nothing printed)"}` };
  }

  return { init, isReady, run, runAndCheckFunction, checkStdout };
})();
