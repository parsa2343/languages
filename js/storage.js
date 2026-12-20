// LocalStorage persistence for Verba
// Dynamically supports any language registered in data/languages.js.

import { DEFAULT_LANG_ID } from '../data/languages.js';

const STORAGE_KEY = 'verba_studio_progress_v1';
const LEGACY_STORAGE_KEY = 'safar_viaje_progress_v1';

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function defaultLangState() {
  return {
    strands: {
      input: 0,
      output: 0,
      language: 0,
      fluency: 0
    },
    srs: {},
    customCards: [],
    readingHistory: [],
    quizHistory: [],
    completedPassages: [],
    completedSteps: []
  };
}

function defaultState() {
  return {
    activeLang: DEFAULT_LANG_ID,
    xp: 0,
    streak: 1,
    lastActiveDate: todayKey(),
    languages: {}
  };
}

export function ensureLangState(state, langId) {
  if (!state.languages) state.languages = {};
  if (!state.languages[langId]) {
    state.languages[langId] = defaultLangState();
  } else {
    state.languages[langId] = {
      ...defaultLangState(),
      ...state.languages[langId],
      strands: {
        ...defaultLangState().strands,
        ...(state.languages[langId].strands || {})
      }
    };
  }
  return state.languages[langId];
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      const fresh = defaultState();
      ensureLangState(fresh, DEFAULT_LANG_ID);
      return fresh;
    }
    const parsed = JSON.parse(raw);
    const merged = {
      ...defaultState(),
      ...parsed,
      languages: parsed.languages || {}
    };
    ensureLangState(merged, merged.activeLang || DEFAULT_LANG_ID);
    updateStreak(merged);
    return merged;
  } catch {
    const fresh = defaultState();
    ensureLangState(fresh, DEFAULT_LANG_ID);
    return fresh;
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

// Progressive Level Curve: each level requires more XP than the previous
// L1->2: 100 XP, L2->3: 165 XP, L3->4: 260 XP, L4->5: 385 XP, L5->6: 540 XP...
export function xpRequiredForLevel(level) {
  const n = Math.max(1, level) - 1;
  return 100 + n * 50 + Math.floor(n * n * 15);
}

export function getLevelInfo(totalXp = 0) {
  let level = 1;
  let remaining = Math.max(0, Math.floor(totalXp));
  let needed = xpRequiredForLevel(level);

  while (remaining >= needed) {
    remaining -= needed;
    level += 1;
    needed = xpRequiredForLevel(level);
  }

  return {
    level,
    currentXp: remaining,
    neededXp: needed,
    totalXp: Math.max(0, Math.floor(totalXp)),
    progress: Math.min(1, remaining / Math.max(1, needed))
  };
}

export function awardXP(state, amount, lang, strand, minutes = 1) {
  const gained = Math.max(1, Math.round(amount));
  const before = getLevelInfo(state.xp || 0);
  state.xp = (state.xp || 0) + gained;
  const after = getLevelInfo(state.xp);

  if (lang && strand) {
    const ls = ensureLangState(state, lang);
    ls.strands[strand] = Math.round(((ls.strands[strand] || 0) + minutes) * 10) / 10;
  }
  saveProgress(state);

  return {
    gained,
    leveledUp: after.level > before.level,
    oldLevel: before.level,
    newLevel: after.level,
    levelInfo: after
  };
}

export function reviewSrsCard(state, lang, cardId, quality, difficultyMult = 1) {
  const ls = ensureLangState(state, lang);
  const srsMap = ls.srs;
  const prev = srsMap[cardId] || { interval: 0, ease: 2.5, reps: 0, dueAt: 0 };

  let { interval, ease, reps } = prev;
  const now = Date.now();
  const DAY = 86400000;

  if (quality === 1) {
    reps = 0;
    interval = 0.01;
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

  const baseXp = quality === 1 ? 4 : quality === 2 ? 10 : quality === 3 ? 14 : 16;
  const xpResult = awardXP(state, Math.round(baseXp * difficultyMult), lang, 'language', 0.5);
  return { record: srsMap[cardId], xpResult };
}

export function getDueCards(state, lang, builtInCards) {
  const ls = ensureLangState(state, lang);
  const all = [...builtInCards, ...(ls.customCards || [])];
  const srsMap = ls.srs || {};
  const now = Date.now();
  return all.filter((card) => {
    const rec = srsMap[card.id];
    return !rec || rec.dueAt <= now;
  });
}

export function getMasteredCount(state, lang) {
  const ls = ensureLangState(state, lang);
  return Object.values(ls.srs || {}).filter((rec) => rec.reps >= 2 && rec.interval >= 3).length;
}

export function addCustomCard(state, lang, card) {
  const ls = ensureLangState(state, lang);
  if (ls.customCards.some((c) => c.term === card.term)) {
    return false;
  }
  ls.customCards.push({
    id: `${lang}-custom-${Date.now()}`,
    ...card
  });
  saveProgress(state);
  return true;
}

export function logReadingAttempt(state, lang, { passageId, accuracy, wpm, wordCount = 20, difficultyMult = 1 }) {
  const ls = ensureLangState(state, lang);
  ls.readingHistory.unshift({
    passageId,
    accuracy,
    wpm,
    timestamp: Date.now()
  });
  ls.readingHistory = ls.readingHistory.slice(0, 30);
  if (accuracy >= 70 && !ls.completedPassages.includes(passageId)) {
    ls.completedPassages.push(passageId);
  }
  // Dynamic XP: scales by passage length (wordCount), difficulty, accuracy %, and speed bonus
  const lengthFactor = Math.max(0.7, Math.min(2.2, wordCount / 22));
  const accuracyFactor = 0.35 + (accuracy / 100) * 0.95;
  const excellenceBonus = accuracy >= 90 ? 10 : accuracy >= 80 ? 5 : 0;
  const fluencyBonus = wpm >= 70 ? 6 : wpm >= 45 ? 3 : 0;
  const totalReadingXp = Math.round(22 * lengthFactor * difficultyMult * accuracyFactor) + excellenceBonus + fluencyBonus;

  const xpResult = awardXP(state, totalReadingXp, lang, 'fluency', Math.max(1, Math.round(wordCount / 18)));
  awardXP(state, Math.max(4, Math.round(wordCount * 0.15)), lang, 'input', 1);
  return xpResult;
}

export function logQuizResult(state, lang, { score, total, earnedXp }) {
  const ls = ensureLangState(state, lang);
  ls.quizHistory.unshift({
    score,
    total,
    timestamp: Date.now()
  });
  ls.quizHistory = ls.quizHistory.slice(0, 20);
  const xpAmount = typeof earnedXp === 'number' ? earnedXp : score * 14 + 10;
  return awardXP(state, xpAmount, lang, 'language', 3);
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  const fresh = defaultState();
  ensureLangState(fresh, DEFAULT_LANG_ID);
  return fresh;
}

export function exportProgressJson(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `verba-progress-${todayKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
