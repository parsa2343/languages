// LocalStorage persistence for Safar & Viaje
// Tracks Nation's Four Strands, SM-2 Spaced Repetition, XP, streak, reading WPM/accuracy, and quizzes.

const STORAGE_KEY = 'safar_viaje_progress_v1';

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function defaultLangState() {
  return {
    strands: {
      input: 0,     // Meaning-focused reading & listening minutes
      output: 0,    // Meaning-focused speaking minutes
      language: 0,  // SRS, glossing, HVPT, quizzes
      fluency: 0    // Shadowing, 4/3/2, read-aloud speed
    },
    srs: {},         // { [cardId]: { interval, ease, reps, dueAt } }
    customCards: [], // Cards saved by clicking words in the Reading Studio
    readingHistory: [],
    quizHistory: [],
    completedPassages: []
  };
}

function defaultState() {
  return {
    activeLang: 'spanish',
    xp: 0,
    streak: 1,
    lastActiveDate: todayKey(),
    languages: {
      spanish: defaultLangState(),
      farsi: defaultLangState()
    }
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    const merged = {
      ...base,
      ...parsed,
      languages: {
        spanish: { ...defaultLangState(), ...(parsed.languages?.spanish || {}) },
        farsi: { ...defaultLangState(), ...(parsed.languages?.farsi || {}) }
      }
    };
    updateStreak(merged);
    return merged;
  } catch {
    return defaultState();
  }
}

function updateStreak(state) {
  const today = todayKey();
  if (state.lastActiveDate === today) return;
  const last = new Date(state.lastActiveDate + 'T00:00:00Z');
  const now = new Date(today + 'T00:00:00Z');
  const diffDays = Math.round((now - last) / 86400000);
  if (diffDays === 1) {
    state.streak = (state.streak || 0) + 1;
  } else if (diffDays > 1) {
    state.streak = 1;
  }
  state.lastActiveDate = today;
}

export function saveProgress(state) {
  updateStreak(state);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function awardXP(state, amount, lang, strand, minutes = 1) {
  state.xp = (state.xp || 0) + amount;
  if (lang && strand && state.languages[lang]) {
    state.languages[lang].strands[strand] =
      Math.round(((state.languages[lang].strands[strand] || 0) + minutes) * 10) / 10;
  }
  saveProgress(state);
}

// SM-2 Spaced Repetition scheduling (Kim & Webb 2022: spaced retrieval drives durable retention)
// quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
export function reviewSrsCard(state, lang, cardId, quality) {
  const srsMap = state.languages[lang].srs;
  const prev = srsMap[cardId] || { interval: 0, ease: 2.5, reps: 0, dueAt: 0 };

  let { interval, ease, reps } = prev;
  const now = Date.now();
  const DAY = 86400000;

  if (quality === 1) {
    reps = 0;
    interval = 0.01; // ~15 minutes
    ease = Math.max(1.3, ease - 0.2);
  } else {
    reps += 1;
    if (reps === 1) {
      interval = quality === 2 ? 0.5 : quality === 3 ? 1 : 3;
    } else if (reps === 2) {
      interval = quality === 2 ? 2 : quality === 3 ? 4 : 7;
    } else {
      const mult = quality === 2 ? 1.2 : quality === 3 ? ease : ease * 1.3;
      interval = Math.round(interval * mult * 10) / 10;
    }
    ease = Math.max(1.3, ease + (quality === 4 ? 0.15 : quality === 2 ? -0.15 : 0));
  }

  srsMap[cardId] = {
    interval,
    ease: Math.round(ease * 100) / 100,
    reps,
    dueAt: now + interval * DAY
  };

  awardXP(state, quality === 1 ? 4 : 10, lang, 'language', 0.5);
  return srsMap[cardId];
}

export function getDueCards(state, lang, builtInCards) {
  const all = [...builtInCards, ...(state.languages[lang].customCards || [])];
  const srsMap = state.languages[lang].srs || {};
  const now = Date.now();
  return all.filter((card) => {
    const rec = srsMap[card.id];
    return !rec || rec.dueAt <= now;
  });
}

export function getMasteredCount(state, lang) {
  const srsMap = state.languages[lang].srs || {};
  return Object.values(srsMap).filter((rec) => rec.reps >= 2 && rec.interval >= 3).length;
}

export function addCustomCard(state, lang, card) {
  const list = state.languages[lang].customCards;
  if (list.some((c) => c.term === card.term)) {
    return false;
  }
  list.push({
    id: `${lang}-custom-${Date.now()}`,
    ...card
  });
  saveProgress(state);
  return true;
}

export function logReadingAttempt(state, lang, { passageId, accuracy, wpm }) {
  const langState = state.languages[lang];
  langState.readingHistory.unshift({
    passageId,
    accuracy,
    wpm,
    timestamp: Date.now()
  });
  langState.readingHistory = langState.readingHistory.slice(0, 30);
  if (accuracy >= 70 && !langState.completedPassages.includes(passageId)) {
    langState.completedPassages.push(passageId);
  }
  awardXP(state, Math.max(12, Math.round(accuracy * 0.3)), lang, 'fluency', 2);
  awardXP(state, 5, lang, 'input', 2);
}

export function logQuizResult(state, lang, { score, total }) {
  const langState = state.languages[lang];
  langState.quizHistory.unshift({
    score,
    total,
    timestamp: Date.now()
  });
  langState.quizHistory = langState.quizHistory.slice(0, 20);
  awardXP(state, score * 12 + 10, lang, 'language', 3);
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return defaultState();
}

export function exportProgressJson(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `safar-viaje-progress-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
