// Web Speech API wrapper for Text-to-Speech (Bimodal Reading / HVPT / Shadowing)
// and Speech-to-Text (Read-Aloud Pronunciation Alignment & Voice Quiz)

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported() {
  return 'speechSynthesis' in window;
}

let cachedVoices = [];
if (isSpeechSynthesisSupported()) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function stopSpeaking() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(text, langCode = 'es-ES', rate = 1.0, onEnd = null) {
  if (!isSpeechSynthesisSupported()) {
    if (onEnd) onEnd();
    return false;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = langCode;
  utter.rate = rate;

  const prefix = langCode.split('-')[0].toLowerCase();
  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
  const exact = voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase());
  const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  if (exact || partial) {
    utter.voice = exact || partial;
  }

  if (onEnd) {
    utter.onend = onEnd;
    utter.onerror = onEnd;
  }
  window.speechSynthesis.speak(utter);
  return true;
}

export function startListening(langCode, { onInterim, onFinal, onError, onEnd }) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    if (onError) onError('not-supported');
    return null;
  }

  const recognition = new SpeechRec();
  recognition.lang = langCode;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let finalTranscript = '';

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const chunk = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += chunk + ' ';
      } else {
        interim += chunk;
      }
    }
    const combined = (finalTranscript + interim).trim();
    if (onInterim) onInterim(combined);
    if (onFinal && finalTranscript.trim()) onFinal(finalTranscript.trim());
  };

  recognition.onerror = (event) => {
    if (onError) onError(event.error || 'unknown');
  };

  recognition.onend = () => {
    if (onEnd) onEnd(finalTranscript.trim());
  };

  try {
    recognition.start();
  } catch (err) {
    if (onError) onError(err.message || 'start-failed');
    return null;
  }

  return recognition;
}

// ---------- Text Normalization & Pronunciation Alignment ----------

export function normalizeWord(raw, lang = 'spanish') {
  if (!raw) return '';
  let s = raw.trim().toLowerCase();
  // Strip punctuation (Latin + Persian)
  s = s.replace(/[.,!?;:«»"“”'’()¿¡—–\-،؛؟…]/g, '');

  if (lang === 'farsi') {
    // Normalize Arabic vs Persian characters & remove short vowel diacritics / ZWNJ
    s = s
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ۀ/g, 'ه')
      .replace(/ة/g, 'ه')
      .replace(/أ|إ|آ/g, 'ا')
      .replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '');
  } else {
    // Strip Spanish diacritics for fuzzy comparison
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  return s;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

function wordSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const maxLen = Math.max(a.length, b.length);
  return 1 - levenshtein(a, b) / maxLen;
}

/**
 * Aligns spoken voice-to-text transcript against target passage words.
 * Uses a forward lookahead window so one skipped/misheard word doesn't break alignment.
 */
export function evaluateSpeech(targetText, spokenText, lang = 'spanish', elapsedSeconds = 0) {
  const targetTokens = targetText.trim().split(/\s+/).filter(Boolean);
  const spokenNorm = spokenText
    .trim()
    .split(/\s+/)
    .map((w) => normalizeWord(w, lang))
    .filter(Boolean);

  let cursor = 0;
  let matchedCount = 0;
  let closeCount = 0;
  const missedWords = [];

  const tokenResults = targetTokens.map((rawWord) => {
    const normTarget = normalizeWord(rawWord, lang);
    if (!normTarget) {
      return { word: rawWord, status: 'matched' };
    }

    // Search within a 5-word lookahead window in spoken transcript
    let bestIdx = -1;
    let bestSim = 0;
    const windowEnd = Math.min(spokenNorm.length, cursor + 6);
    for (let j = cursor; j < windowEnd; j++) {
      const sim = wordSimilarity(normTarget, spokenNorm[j]);
      if (sim > bestSim) {
        bestSim = sim;
        bestIdx = j;
      }
      if (sim === 1) break;
    }

    if (bestSim >= 0.85) {
      matchedCount += 1;
      cursor = bestIdx + 1;
      return { word: rawWord, status: 'matched' };
    }
    if (bestSim >= 0.58) {
      closeCount += 1;
      cursor = bestIdx + 1;
      return { word: rawWord, status: 'close' };
    }

    // Also check slightly behind cursor in case of minor reordering
    const backStart = Math.max(0, cursor - 2);
    for (let j = backStart; j < cursor; j++) {
      if (wordSimilarity(normTarget, spokenNorm[j]) >= 0.85) {
        matchedCount += 1;
        return { word: rawWord, status: 'matched' };
      }
    }

    missedWords.push(rawWord.replace(/[.,!?;:«»"“”'’()¿¡—–\-،؛؟…]/g, ''));
    return { word: rawWord, status: 'missed' };
  });

  const total = Math.max(1, targetTokens.length);
  const accuracy = Math.round(((matchedCount + closeCount * 0.65) / total) * 100);
  const wpm =
    elapsedSeconds > 1.5 && spokenNorm.length > 0
      ? Math.round((spokenNorm.length / elapsedSeconds) * 60)
      : 0;

  let feedback = '';
  if (accuracy >= 90) {
    feedback = 'Excellent clarity and pacing! Your pronunciation tracked nearly every word.';
  } else if (accuracy >= 75) {
    feedback = 'Strong reading flow! Tap any amber or red words below to hear their pronunciation and retry.';
  } else if (accuracy >= 50) {
    feedback = 'Good start — listen once at 0.85x speed, then read the highlighted words aloud again.';
  } else {
    feedback = 'Try listening to the paragraph first (bimodal reading-while-listening), then read aloud sentence by sentence.';
  }

  return {
    tokenResults,
    accuracy,
    wpm,
    missedWords: [...new Set(missedWords)].slice(0, 12),
    feedback
  };
}
