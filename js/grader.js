/* PyPath — AI grading via pollinations.ai (text.pollinations.ai OpenAI-compatible endpoint) */

const Grader = (() => {
  const ENDPOINT = "https://text.pollinations.ai/openai";

  function extractJson(text) {
    if (!text) return null;
    const fenced = text.match(/```json\s*([\s\S]*?)```/i) || text.match(/```\s*([\s\S]*?)```/);
    const candidate = fenced ? fenced[1] : text;
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start === -1 || end === -1) return null;
    try {
      return JSON.parse(candidate.slice(start, end + 1));
    } catch (e) {
      return null;
    }
  }

  async function callModel(model, messages, timeoutMs = 30000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const settings = Store.settings;
      const body = { model, messages, temperature: 0.2 };
      const headers = { "Content-Type": "application/json" };
      if (settings.aiToken) headers["Authorization"] = `Bearer ${settings.aiToken}`;
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const content = data?.choices?.[0]?.message?.content;
      if (!content) throw new Error("Empty response from model");
      return content;
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Try the configured model, then the fallback model, then give up.
   * Returns { content, modelUsed, usedFallback } or throws.
   */
  async function callWithFallback(messages) {
    const settings = Store.settings;
    const primary = settings.aiModel || "gemini-fast";
    const fallback = settings.aiFallbackModel || "openai-fast";
    try {
      const content = await callModel(primary, messages);
      return { content, modelUsed: primary, usedFallback: false };
    } catch (e1) {
      if (fallback && fallback !== primary) {
        try {
          const content = await callModel(fallback, messages);
          return { content, modelUsed: fallback, usedFallback: true };
        } catch (e2) {
          throw new Error(`AI grading unavailable (${primary}: ${e1.message}; ${fallback}: ${e2.message})`);
        }
      }
      throw e1;
    }
  }

  const QUIZ_SYSTEM = `You are a strict but encouraging Python instructor grading a multiple-choice quiz for a student learning Python.
You will receive the quiz questions, the official correct answers, and the student's chosen answers.
Grade it (this should match the official correct answers exactly), then respond with ONLY a single minified JSON object, no markdown, no commentary outside the JSON, in this exact shape:
{"score": <0-100 integer>, "correctCount": <int>, "total": <int>, "perQuestion": [{"index": <int>, "correct": <bool>, "note": "<short one-sentence note, only if incorrect, else empty string>"}], "summary": "<2-3 encouraging sentences summarizing performance and what to review>"}`;

  async function gradeQuiz(quiz, answers) {
    const questionBlock = quiz.questions.map((q, i) => {
      const opts = q.options.map((o, oi) => `${String.fromCharCode(65 + oi)}) ${o}`).join("  ");
      return `Q${i + 1}: ${q.question}\nOptions: ${opts}\nCorrect answer: ${String.fromCharCode(65 + q.correctIndex)}\nStudent answer: ${answers[i] != null ? String.fromCharCode(65 + answers[i]) : "(no answer)"}`;
    }).join("\n\n");

    const messages = [
      { role: "system", content: QUIZ_SYSTEM },
      { role: "user", content: `Quiz: "${quiz.title}"\n\n${questionBlock}` }
    ];

    try {
      const { content, modelUsed, usedFallback } = await callWithFallback(messages);
      const parsed = extractJson(content);
      if (!parsed) throw new Error("Could not parse AI response");
      return { ...normalizeQuizResult(parsed, quiz, answers), modelUsed, usedFallback, aiGraded: true };
    } catch (e) {
      // Offline / API failure fallback: grade locally so the student is never blocked.
      return { ...localGradeQuiz(quiz, answers), modelUsed: "local-fallback", usedFallback: true, aiGraded: false, aiError: e.message };
    }
  }

  function normalizeQuizResult(parsed, quiz, answers) {
    const total = quiz.questions.length;
    const correctCount = typeof parsed.correctCount === "number" ? parsed.correctCount : quiz.questions.filter((q, i) => answers[i] === q.correctIndex).length;
    const score = typeof parsed.score === "number" ? Math.round(parsed.score) : Math.round((correctCount / total) * 100);
    return {
      score, correctCount, total,
      perQuestion: parsed.perQuestion || quiz.questions.map((q, i) => ({ index: i, correct: answers[i] === q.correctIndex, note: "" })),
      summary: parsed.summary || (score >= 80 ? "Great work!" : "Keep practicing — review the explanations below.")
    };
  }

  function localGradeQuiz(quiz, answers) {
    const total = quiz.questions.length;
    const perQuestion = quiz.questions.map((q, i) => ({ index: i, correct: answers[i] === q.correctIndex, note: answers[i] === q.correctIndex ? "" : (q.explanation || "Review this concept.") }));
    const correctCount = perQuestion.filter((p) => p.correct).length;
    const score = Math.round((correctCount / total) * 100);
    return { score, correctCount, total, perQuestion, summary: score >= 80 ? "Great work! (graded locally — AI grader was unreachable)" : "Keep practicing! (graded locally — AI grader was unreachable)" };
  }

  const TEST_SYSTEM = `You are a rigorous, encouraging senior Python engineer grading a hands-on coding test in a Python learning app.
You will receive: the task instructions, a grading rubric with things the solution must demonstrate, and the student's actual submitted code plus the captured output from running it.
Evaluate correctness, whether it follows the instructions, and code quality appropriate for the student's level. Be lenient about style as long as the rubric requirements are functionally met.
Respond with ONLY a single minified JSON object, no markdown fences, no commentary outside the JSON, in this exact shape:
{"score": <0-100 integer>, "passed": <bool, true if score >= 60>, "strengths": ["short bullet", ...], "improvements": ["short bullet", ...], "feedback": "<3-5 sentence direct, encouraging feedback as if talking to the student>"}`;

  async function gradeTest(test, code, runResult) {
    const runBlock = `Program stdout:\n${runResult.stdout || "(none)"}\n\nProgram stderr/errors:\n${runResult.error || runResult.stderr || "(none)"}`;
    const messages = [
      { role: "system", content: TEST_SYSTEM },
      { role: "user", content: `Task: "${test.title}"\nInstructions:\n${test.instructions}\n\nGrading rubric:\n- ${test.rubric.join("\n- ")}\n\nStudent code:\n\`\`\`python\n${code}\n\`\`\`\n\n${runBlock}` }
    ];

    try {
      const { content, modelUsed, usedFallback } = await callWithFallback(messages);
      const parsed = extractJson(content);
      if (!parsed) throw new Error("Could not parse AI response");
      const score = typeof parsed.score === "number" ? Math.round(parsed.score) : (runResult.ok ? 60 : 0);
      return {
        score,
        passed: parsed.passed != null ? !!parsed.passed : score >= 60,
        strengths: parsed.strengths || [],
        improvements: parsed.improvements || [],
        feedback: parsed.feedback || "",
        modelUsed, usedFallback, aiGraded: true
      };
    } catch (e) {
      return localGradeTest(test, code, runResult, e.message);
    }
  }

  function localGradeTest(test, code, runResult, errMsg) {
    // Conservative offline fallback: pass only if the program ran without error and produced output.
    const ran = runResult.ok && runResult.stdout && runResult.stdout.trim().length > 0;
    return {
      score: ran ? 65 : 20,
      passed: ran,
      strengths: ran ? ["Your code ran successfully and produced output."] : [],
      improvements: ran ? ["AI grader was unreachable, so this is a basic pass — re-run grading later for detailed feedback."] : ["Your code did not run successfully. Check the error output above."],
      feedback: `AI grading was unavailable (${errMsg}), so this result is a conservative local check only. Try "Submit for Grading" again when you have a connection for full feedback.`,
      modelUsed: "local-fallback", usedFallback: true, aiGraded: false, aiError: errMsg
    };
  }

  return { gradeQuiz, gradeTest };
})();
