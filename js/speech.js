// Reliable Audio & Speech Engine for Verba
// - Text-to-Speech: Uses native Web Speech voice when available for the target language,
//   and automatically falls back to chunked online TTS audio when the OS lacks a voice
//   (very common for Farsi fa-IR on macOS/Windows/Android/iOS!).
// - Speech-to-Text: Live Web Speech Recognition with fuzzy Spanish/Farsi word alignment.

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported() {
  return 'speechSynthesis' in window;
}

let cachedVoices = [];
let activeAudio = null;
let audioQueueToken = 0;

if (isSpeechSynthesisSupported()) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  };
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function stopSpeaking() {
  audioQueueToken += 1;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function findMatchingVoice(langCode) {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;
  const target = langCode.toLowerCase();
  const prefix = target.split('-')[0];
  return (
    voices.find((v) => v.lang.toLowerCase() === target) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix + '-')) ||
    voices.find((v) => v.lang.toLowerCase() === prefix) ||
    null
  );
}

function splitIntoAudioChunks(text, maxLen = 175) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  // Split on sentence boundaries (Latin and Persian punctuation)
  const parts = clean.split(/(?<=[.!?؟،؛])\s+/);
  const chunks = [];
  let current = '';

  for (const part of parts) {
    if ((current + ' ' + part).trim().length <= maxLen) {
      current = (current + ' ' + part).trim();
    } else {
      if (current) chunks.push(current);
      if (part.length <= maxLen) {
        current = part;
      } else {
        // Hard split long clauses by words
        const words = part.split(' ');
        let buf = '';
        for (const w of words) {
          if ((buf + ' ' + w).trim().length <= maxLen) {
            buf = (buf + ' ' + w).trim();
          } else {
            if (buf) chunks.push(buf);
            buf = w;
          }
        }
        current = buf;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function playOnlineTts(text, langCode, rate = 1.0, onEnd = null, onError = null) {
  const tl = langCode.split('-')[0].toLowerCase();
  const chunks = splitIntoAudioChunks(text, 175);
  if (!chunks.length) {
    if (onEnd) onEnd();
    return false;
  }

  const myToken = ++audioQueueToken;
  let idx = 0;

  const playNext = () => {
    if (myToken !== audioQueueToken) return;
    if (idx >= chunks.length) {
      activeAudio = null;
      if (onEnd) onEnd();
      return;
    }

    const q = encodeURIComponent(chunks[idx]);
    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${tl}&q=${q}`;
    const audio = new Audio(url);
    audio.playbackRate = Math.max(0.6, Math.min(1.5, rate));
    activeAudio = audio;

    audio.onended = () => {
      idx += 1;
      playNext();
    };
    audio.onerror = () => {
      // Try alternate client endpoint once if gtx fails
      if (!audio._retried) {
        audio._retried = true;
        audio.src = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${q}`;
        audio.play().catch(() => {
          activeAudio = null;
          if (onError) onError('audio-unavailable');
          if (onEnd) onEnd();
        });
      } else {
        activeAudio = null;
        if (onError) onError('audio-unavailable');
        if (onEnd) onEnd();
      }
    };

    audio.play().catch(() => {
      activeAudio = null;
      if (onError) onError('autoplay-or-network');
      if (onEnd) onEnd();
    });
  };

  playNext();
  return true;
}

/**
 * Speaks text reliably in the target language.
 * Prefers a real matching native voice via Web Speech API; if none is installed on the device
 * (common for Farsi fa-IR or minimal browsers), seamlessly streams chunked online TTS audio.
 */
export function speakText(text, langCode = 'es-ES', rate = 1.0, { onEnd, onError } = {}) {
  if (!text || !text.trim()) return false;
  stopSpeaking();

  const matchingVoice = findMatchingVoice(langCode);

  if (matchingVoice && isSpeechSynthesisSupported()) {
    const myToken = ++audioQueueToken;
    // Small timeout after cancel() works around Chrome/Safari bug that swallows immediate speak()
    setTimeout(() => {
      if (myToken !== audioQueueToken) return;
      try {
        window.speechSynthesis.resume();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = langCode;
        utter.voice = matchingVoice;
        utter.rate = rate;
        utter.onend = () => {
          if (onEnd) onEnd();
        };
        utter.onerror = () => {
          // Fallback to online TTS if native synthesis fails
          playOnlineTts(text, langCode, rate, onEnd, onError);
        };
        window.speechSynthesis.speak(utter);
      } catch {
        playOnlineTts(text, langCode, rate, onEnd, onError);
      }
    }, 55);
    return true;
  }

  // No matching local OS voice (e.g., Farsi on most systems) -> use online TTS audio directly
  return playOnlineTts(text, langCode, rate, onEnd, onError);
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
  s = s.replace(/[.,!?;:«»"“”'’()¿¡—–\-،؛؟…]/g, '');

  if (lang === 'farsi') {
    s = s
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ۀ/g, 'ه')
      .replace(/ة/g, 'ه')
      .replace(/أ|إ|آ/g, 'ا')
      .replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, '');
  } else {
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
    feedback = 'Good start — listen once at 0.8x speed, then read the highlighted words aloud again.';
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
