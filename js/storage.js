/* PyPath — local progress & settings storage (localStorage-backed) */

const STORAGE_KEY = "pypath_progress_v1";
const SETTINGS_KEY = "pypath_settings_v1";

const DEFAULT_PROGRESS = {
  xp: 0,
  gems: 20,
  hearts: 5,
  maxHearts: 5,
  streak: 0,
  lastActiveDate: null,
  completedLessons: {},   // id -> { xp, at }
  completedQuizzes: {},   // id -> { score, at }
  completedTests: {},     // id -> { score, at, feedback }
  lessonExercisePass: {}, // exerciseId -> true
  achievements: [],       // list of achievement ids earned
  seenInstallPrompt: false,
  createdAt: null
};

const DEFAULT_SETTINGS = {
  aiModel: "gemini-fast",
  aiFallbackModel: "openai-fast",
  aiToken: "",
  theme: "auto",
  editorFontSize: 14
};

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

const Store = {
  _progress: null,
  _settings: null,

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this._progress = raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : { ...DEFAULT_PROGRESS, createdAt: todayStr() };
    } catch (e) {
      this._progress = { ...DEFAULT_PROGRESS, createdAt: todayStr() };
    }
    try {
      const raws = localStorage.getItem(SETTINGS_KEY);
      this._settings = raws ? { ...DEFAULT_SETTINGS, ...JSON.parse(raws) } : { ...DEFAULT_SETTINGS };
    } catch (e) {
      this._settings = { ...DEFAULT_SETTINGS };
    }
    this._applyStreak();
    return this._progress;
  },

  get progress() { return this._progress; },
  get settings() { return this._settings; },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this._progress));
  },

  saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(this._settings));
  },

  updateSettings(patch) {
    this._settings = { ...this._settings, ...patch };
    this.saveSettings();
  },

  _applyStreak() {
    const p = this._progress;
    const today = todayStr();
    if (p.lastActiveDate === today) return;
    if (!p.lastActiveDate) {
      // first ever visit — streak starts once they complete something
    } else {
      const last = new Date(p.lastActiveDate);
      const now = new Date(today);
      const diffDays = Math.round((now - last) / 86400000);
      if (diffDays === 1) {
        // continued streak — increments on next completion via touchActivity
      } else if (diffDays > 1) {
        p.streak = 0; // streak broken
      }
    }
    // refill a heart per day missed, up to max
    if (p.hearts < p.maxHearts) p.hearts = p.maxHearts;
    this.save();
  },

  touchActivity() {
    const p = this._progress;
    const today = todayStr();
    if (p.lastActiveDate !== today) {
      const last = p.lastActiveDate ? new Date(p.lastActiveDate) : null;
      const diffDays = last ? Math.round((new Date(today) - last) / 86400000) : null;
      if (diffDays === 1) p.streak += 1;
      else p.streak = 1;
      p.lastActiveDate = today;
      this.save();
    }
  },

  addXp(amount) {
    this._progress.xp += amount;
    this.touchActivity();
    this.save();
  },

  loseHeart() {
    const p = this._progress;
    if (p.hearts > 0) p.hearts -= 1;
    this.save();
    return p.hearts;
  },

  refillHearts() {
    this._progress.hearts = this._progress.maxHearts;
    this.save();
  },

  completeLesson(lessonId, xp) {
    const p = this._progress;
    const already = !!p.completedLessons[lessonId];
    p.completedLessons[lessonId] = { xp, at: Date.now() };
    if (!already) this.addXp(xp);
    else this.save();
    this.touchActivity();
  },

  isLessonComplete(lessonId) {
    return !!this._progress.completedLessons[lessonId];
  },

  markExercisePass(exerciseId) {
    this._progress.lessonExercisePass[exerciseId] = true;
    this.save();
  },
  isExercisePass(exerciseId) {
    return !!this._progress.lessonExercisePass[exerciseId];
  },

  completeQuiz(quizId, score, xp) {
    const p = this._progress;
    const already = !!p.completedQuizzes[quizId];
    p.completedQuizzes[quizId] = { score, at: Date.now() };
    if (!already) this.addXp(xp);
    else this.save();
    this.touchActivity();
  },
  isQuizComplete(quizId) {
    const q = this._progress.completedQuizzes[quizId];
    return !!q && q.score >= 60;
  },
  quizResult(quizId) {
    return this._progress.completedQuizzes[quizId] || null;
  },

  completeTest(testId, score, xp, feedback) {
    const p = this._progress;
    const already = !!p.completedTests[testId] && p.completedTests[testId].score >= 60;
    p.completedTests[testId] = { score, at: Date.now(), feedback };
    if (!already && score >= 60) this.addXp(xp);
    this.save();
    this.touchActivity();
  },
  isTestComplete(testId) {
    const t = this._progress.completedTests[testId];
    return !!t && t.score >= 60;
  },
  testResult(testId) {
    return this._progress.completedTests[testId] || null;
  },

  grantAchievement(id) {
    if (!this._progress.achievements.includes(id)) {
      this._progress.achievements.push(id);
      this.save();
      return true;
    }
    return false;
  },

  reset() {
    this._progress = { ...DEFAULT_PROGRESS, createdAt: todayStr() };
    this.save();
  }
};
