import { LANGUAGES, LANGUAGE_MAP, DEFAULT_LANG_ID } from '../data/languages.js';
import {
  loadProgress,
  saveProgress,
  ensureLangState,
  getLevelInfo,
  awardXP,
  reviewSrsCard,
  getDueCards,
  getMasteredCount,
  addCustomCard,
  logReadingAttempt,
  logQuizResult,
  resetProgress,
  exportProgressJson
} from './storage.js';
import {
  isSpeechRecognitionSupported,
  speakText,
  stopSpeaking,
  startListening,
  evaluateSpeech
} from './speech.js';

// ---------- Application State ----------

let progress = loadProgress();

const ui = {
  view: 'home', // 'home' | 'read' | 'vocal' | 'srs' | 'quiz'
  // Reader state
  passageIdx: 0,
  selectedParaIdx: 0,
  showTranslations: false,
  showTranslit: false,
  showNotes: true,
  speechRate: 1.0,
  isRecording: false,
  recognizer: null,
  recordStartedAt: 0,
  liveTranscript: '',
  lastEval: null,
  // Vocal Lab state
  vocalTab: 'hvpt', // 'hvpt' | 'shadow' | '432'
  hvptIdx: 0,
  hvptTargetSide: 'a', // 'a' | 'b'
  hvptAnswered: null,
  hvptShowPhonetics: false,
  shadowIdx: 0,
  shadowEval: null,
  shadowShowPhonetics: false,
  shadowShowDef: false,
  fluencyPromptIdx: 0,
  fluencyMode: 'sprint', // 'sprint' (60/45/30) | 'classic' (240/180/120)
  fluencyRound: 0, // 0, 1, 2
  fluencyRemaining: 60,
  fluencyTimerId: null,
  fluencyTranscript: '',
  // SRS state
  srsRevealed: false,
  srsShowPhonetics: false,
  srsQueue: [],
  srsVoiceFeedback: null,
  // Quiz state
  quizItems: [],
  quizIndex: 0,
  quizScore: 0,
  quizCombo: 0,
  quizMaxCombo: 0,
  quizEarnedXp: 0,
  quizFinalXp: 0,
  quizShowHint: false,
  quizAnswered: false,
  quizSelected: null,
  quizFinished: false,
  quizSpeakEval: null
};

// ---------- Helpers ----------

function activeData() {
  return LANGUAGE_MAP[progress.activeLang] || LANGUAGE_MAP[DEFAULT_LANG_ID];
}

function playAudio(text, langCode, rate = 1.0) {
  speakText(text, langCode, rate, {
    onError: () => {
      showToast('Audio unavailable offline — tap "Show Phonetics" for pronunciation.');
    }
  });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

function stopActiveMedia() {
  stopSpeaking();
  if (ui.recognizer) {
    try {
      ui.recognizer.stop();
    } catch {
      // ignore
    }
    ui.recognizer = null;
  }
  ui.isRecording = false;
  if (ui.fluencyTimerId) {
    clearInterval(ui.fluencyTimerId);
    ui.fluencyTimerId = null;
  }
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const LEVEL_RING_CIRCUMFERENCE = 2 * Math.PI * 19; // 119.381

function getPassageDifficultyMult(passage) {
  const lvl = (passage?.level || '').toLowerCase();
  if (lvl.includes('news') || lvl.includes('essay')) return 1.35;
  if (lvl.includes('heritage') || lvl.includes('a2')) return 1.2;
  return 1.0;
}

function notifyXp(xpResult, prefix = '') {
  updateChrome();
  if (!xpResult) return;
  if (xpResult.leveledUp) {
    const ring = document.getElementById('header-level-ring');
    if (ring) {
      ring.classList.remove('is-leveling-up');
      void ring.offsetWidth;
      ring.classList.add('is-leveling-up');
    }
    showToast(`Level Up! Reached Level ${xpResult.newLevel} (+${xpResult.gained} XP)`);
  } else if (prefix) {
    showToast(`${prefix} (+${xpResult.gained} XP)`);
  }
}

function updateChrome() {
  const lang = progress.activeLang;
  document.body.dataset.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.view === ui.view);
  });

  const streakEl = document.getElementById('header-streak');
  if (streakEl) streakEl.textContent = String(progress.streak || 1);
  const streakPill = document.getElementById('header-streak-pill');
  if (streakPill) {
    streakPill.title = `${progress.streak || 1}-day practice streak`;
  }

  const info = getLevelInfo(progress.xp || 0);
  const lvlNum = document.getElementById('header-level-num');
  if (lvlNum) lvlNum.textContent = String(info.level);
  const lvlArc = document.getElementById('header-level-arc');
  if (lvlArc) {
    const offset = LEVEL_RING_CIRCUMFERENCE * (1 - info.progress);
    lvlArc.style.strokeDashoffset = offset.toFixed(2);
  }
  const lvlRing = document.getElementById('header-level-ring');
  if (lvlRing) {
    lvlRing.title = `Level ${info.level} · ${info.currentXp} / ${info.neededXp} XP to Level ${info.level + 1}`;
  }

  const due = getDueCards(progress, lang, activeData().flashcards).length;
  const dueBadge = document.getElementById('nav-srs-due');
  dueBadge.textContent = String(due);
  dueBadge.hidden = due === 0;
}

// ---------- Gloss Popover ----------

let currentGlossPayload = null;

function openGlossDrawer(word, info) {
  const data = activeData();
  currentGlossPayload = { word, ...info };
  const drawer = document.getElementById('gloss-drawer');
  const wordEl = document.getElementById('gloss-word');
  wordEl.textContent = word;
  wordEl.className = `gloss-word ${data.dir === 'rtl' ? 'farsi-text' : ''}`;

  document.getElementById('gloss-pron').textContent = info.pron ? `/${info.pron}/` : '';
  document.getElementById('gloss-meaning').textContent = info.meaning || 'Click Listen to hear pronunciation.';

  const bridgeEl = document.getElementById('gloss-bridge');
  if (info.bridge) {
    bridgeEl.textContent = info.bridge;
    bridgeEl.hidden = false;
  } else {
    bridgeEl.hidden = true;
  }

  const exEl = document.getElementById('gloss-example');
  if (info.example) {
    exEl.textContent = info.example;
    exEl.className = `gloss-example ${data.dir === 'rtl' ? 'farsi-text' : ''}`;
    exEl.hidden = false;
  } else {
    exEl.hidden = true;
  }

  drawer.hidden = false;
}

function closeGlossDrawer() {
  document.getElementById('gloss-drawer').hidden = true;
  currentGlossPayload = null;
}

// ---------- View 1: Progress & Plan (Home) ----------

function renderHome(container) {
  const data = activeData();
  const lang = data.id;
  const langState = ensureLangState(progress, lang);
  const strands = langState.strands;
  const totalMins = Math.max(1, strands.input + strands.output + strands.language + strands.fluency);

  const mastered = getMasteredCount(progress, lang);
  const totalDeck = data.flashcards.length + (langState.customCards?.length || 0);
  const dueCount = getDueCards(progress, lang, data.flashcards).length;

  const avgAcc = langState.readingHistory.length
    ? Math.round(
        langState.readingHistory.reduce((s, r) => s + r.accuracy, 0) / langState.readingHistory.length
      )
    : null;

  const avgWpm = langState.readingHistory.filter((r) => r.wpm > 0).length
    ? Math.round(
        langState.readingHistory.filter((r) => r.wpm > 0).reduce((s, r) => s + r.wpm, 0) /
          langState.readingHistory.filter((r) => r.wpm > 0).length
      )
    : null;

  const strandDefs = [
    { key: 'input', name: 'Meaning-Focused Input', desc: 'Extensive glossed reading & bimodal listening', targetView: 'read' },
    { key: 'output', name: 'Meaning-Focused Output', desc: '4/3/2 speaking & communicative production', targetView: 'vocal' },
    { key: 'language', name: 'Language-Focused Learning', desc: 'SRS flashcards, HVPT sounds & quizzes', targetView: 'srs' },
    { key: 'fluency', name: 'Fluency Development', desc: 'Read-aloud speed & shadowing automaticity', targetView: 'read' }
  ];

  // Find the lowest strand to recommend next
  const lowestStrand = [...strandDefs].sort((a, b) => (strands[a.key] || 0) - (strands[b.key] || 0))[0];

  container.innerHTML = `
    <div class="stack-lg">
      <header class="page-header">
        <div>
          <h1>${escapeHtml(data.name)} Studio</h1>
          <p class="page-lead">${escapeHtml(data.profileNote)}</p>
        </div>
        <button id="home-quick-start" class="btn btn-primary">
          Recommended: ${escapeHtml(lowestStrand.name)}
        </button>
      </header>

      <section class="grid-4" aria-label="Key learning metrics">
        <div class="metric-card">
          <div class="metric-label">Words Mastered</div>
          <div class="metric-value">${mastered} <span style="font-size:1rem;color:var(--ink-muted)">/ ${totalDeck}</span></div>
          <div class="metric-sub">${dueCount} cards due for spaced review</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Passages Completed</div>
          <div class="metric-value">${langState.completedPassages.length} <span style="font-size:1rem;color:var(--ink-muted)">/ ${data.passages.length}</span></div>
          <div class="metric-sub">Extensive &amp; glossed reading</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Read-Aloud Accuracy</div>
          <div class="metric-value">${avgAcc !== null ? `${avgAcc}%` : '—'}</div>
          <div class="metric-sub">${avgWpm ? `Avg pace: ${avgWpm} WPM` : 'Try Read & Speak to benchmark'}</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">Quizzes Finished</div>
          <div class="metric-value">${langState.quizHistory.length}</div>
          <div class="metric-sub">${
            langState.quizHistory[0]
              ? `Last score: ${langState.quizHistory[0].score}/${langState.quizHistory[0].total}`
              : 'Mixed-format active retrieval'
          }</div>
        </div>
      </section>

      <section class="surface">
        <div class="row-between">
          <div>
            <h2>Nation's Four Strands Balance</h2>
            <p class="page-lead" style="font-size:0.88rem">Research shows optimal language growth balances all four strands evenly (25% each).</p>
          </div>
          <span class="badge badge-accent">${(() => {
            const m = Math.round(strands.input + strands.output + strands.language + strands.fluency);
            return `${m} practice ${m === 1 ? 'min' : 'mins'} logged`;
          })()}</span>
        </div>
        <div class="strand-list">
          ${strandDefs
            .map((s) => {
              const val = Math.round(strands[s.key] || 0);
              const pct = Math.min(100, Math.round((val / 15) * 100));
              const share = Math.round(((strands[s.key] || 0) / totalMins) * 100);
              return `
                <div class="strand-item">
                  <div class="row-between">
                    <strong>${s.name}</strong>
                    <span class="badge">${val} min · ${strands[s.key] ? `${share}%` : '0%'}</span>
                  </div>
                  <div class="strand-bar-track">
                    <div class="strand-bar-fill" style="width:${pct}%"></div>
                  </div>
                  <div class="strand-meta">${s.desc}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <section>
        <h2 style="margin-bottom:0.85rem">Choose a Practice Format</h2>
        <div class="grid-2">
          <button class="action-card" data-jump="read">
            <div>
              <span class="action-kicker">Extensive Reading + Voice-to-Text</span>
              <h3>Long-Form Read &amp; Speak Studio</h3>
              <p>Read engaging stories with click-to-gloss vocabulary, bimodal audio playback, and live voice-to-text pronunciation scoring.</p>
            </div>
            <span class="badge badge-accent">${data.passages.length} curated stories →</span>
          </button>

          <button class="action-card" data-jump="vocal">
            <div>
              <span class="action-kicker">HVPT · Shadowing · 4/3/2 Timer</span>
              <h3>Vocal &amp; Pronunciation Lab</h3>
              <p>Train tricky sound/script contrasts, shadow natural rhythm &amp; stress, and build spontaneous fluency with 4/3/2 speaking sprints.</p>
            </div>
            <span class="badge badge-accent">3 vocal drills →</span>
          </button>

          <button class="action-card" data-jump="srs">
            <div>
              <span class="action-kicker">Spaced Retrieval (SM-2)</span>
              <h3>Smart Flashcards</h3>
              <p>${
                lang === 'spanish'
                  ? 'Master high-frequency Spanish phrases, French cognates, and false friends with spaced active recall.'
                  : 'Level up from colloquial spoken Farsi to rich literary &amp; news vocabulary in Persian script.'
              }</p>
            </div>
            <span class="badge badge-accent">${dueCount} due now →</span>
          </button>

          <button class="action-card" data-jump="quiz">
            <div>
              <span class="action-kicker">Mixed-Format Retrieval</span>
              <h3>Random Quiz Generator</h3>
              <p>Test yourself with randomized context cloze, audio comprehension, cognate/register bridges, and speak-aloud challenges.</p>
            </div>
            <span class="badge badge-accent">Start 6-question quiz →</span>
          </button>
        </div>
      </section>
    </div>
  `;

  document.getElementById('home-quick-start')?.addEventListener('click', () => {
    navigate(lowestStrand.targetView);
  });

  container.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.jump));
  });
}

// ---------- View 2: Long-Form Read & Speak Studio ----------

function renderTokenizedParagraph(para, pIdx, data, passage) {
  const tokens = para.text.split(/(\s+)/);
  const evalResults =
    ui.selectedParaIdx === pIdx && ui.lastEval ? ui.lastEval.tokenResults : null;
  let wordCounter = 0;

  return tokens
    .map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const cleanKey = tok.replace(/[.,!?;:«»"“”'’()¿¡—–\-،؛؟…]/g, '');
      const hasGloss = Boolean(
        passage.glosses[cleanKey] || passage.glosses[cleanKey.toLowerCase()]
      );
      let statusClass = '';
      if (evalResults && evalResults[wordCounter]) {
        const st = evalResults[wordCounter].status;
        statusClass = st === 'matched' ? 'is-matched' : st === 'close' ? 'is-close' : 'is-missed';
      }
      wordCounter += 1;
      return `<span class="gloss-token ${hasGloss ? 'has-note' : ''} ${statusClass}" data-word="${escapeHtml(cleanKey)}">${escapeHtml(tok)}</span>`;
    })
    .join('');
}

function renderReader(container) {
  const data = activeData();
  const lang = progress.activeLang;
  if (ui.passageIdx >= data.passages.length) ui.passageIdx = 0;
  const passage = data.passages[ui.passageIdx];
  if (ui.selectedParaIdx >= passage.paragraphs.length) ui.selectedParaIdx = 0;
  const selectedPara = passage.paragraphs[ui.selectedParaIdx];
  const sttSupported = isSpeechRecognitionSupported();

  container.innerHTML = `
    <div class="stack-lg">
      <header class="page-header">
        <div>
          <h1>Long-Form Read &amp; Speak</h1>
          <p class="page-lead">Tap any dotted word for instant glosses &amp; flashcards. Listen for bimodal input, then read aloud with voice-to-text for word-level pronunciation feedback.</p>
        </div>
      </header>

      <div class="passage-picker" role="tablist" aria-label="Select reading passage">
        ${data.passages
          .map(
            (p, idx) => `
          <button class="passage-tab ${idx === ui.passageIdx ? 'is-active' : ''}" data-passage="${idx}">
            <span class="passage-tab-title ${data.dir === 'rtl' ? 'farsi-text' : ''}">${escapeHtml(p.title)}</span>
            <span class="passage-tab-meta">${escapeHtml(p.level)} · ${p.minutes} min</span>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="reader-layout">
        <article class="surface">
          <div class="reader-toolbar">
            <div>
              <h2 class="${data.dir === 'rtl' ? 'farsi-text' : ''}" style="margin:0">${escapeHtml(passage.title)}</h2>
              <div style="font-size:0.84rem;color:var(--ink-muted)">${escapeHtml(passage.subtitle)}</div>
            </div>
            <div class="row-wrap">
              ${
                lang === 'farsi'
                  ? `<button id="toggle-translit" class="toggle-chip ${ui.showTranslit ? 'is-on' : ''}">${ui.showTranslit ? 'Hide Phonetics' : 'Show Phonetics'}</button>`
                  : ''
              }
              <button id="toggle-trans" class="toggle-chip ${ui.showTranslations ? 'is-on' : ''}">${ui.showTranslations ? 'Hide Definitions' : 'Show Definitions'}</button>
              <button id="toggle-notes" class="toggle-chip ${ui.showNotes ? 'is-on' : ''}">${
                lang === 'farsi' ? 'Spoken ↔ Formal' : 'French Bridge'
              }</button>
              <button id="cycle-speed" class="toggle-chip is-on">${ui.speechRate}x Audio</button>
              <button id="listen-full" class="btn btn-secondary btn-sm">Listen Full Story</button>
            </div>
          </div>

          <div id="passage-body">
            ${passage.paragraphs
              .map(
                (para, idx) => `
              <section class="passage-paragraph ${idx === ui.selectedParaIdx ? 'is-selected' : ''}" data-para-idx="${idx}">
                <div class="para-header">
                  <span class="para-index">Paragraph ${idx + 1} ${idx === ui.selectedParaIdx ? '· Active for Read-Aloud' : ''}</span>
                  <div class="row-wrap">
                    <button class="btn btn-secondary btn-sm" data-listen-para="${idx}">Listen</button>
                    <button class="btn ${idx === ui.selectedParaIdx ? 'btn-soft' : 'btn-secondary'} btn-sm" data-select-para="${idx}">
                      ${idx === ui.selectedParaIdx ? 'Selected' : 'Practice Aloud'}
                    </button>
                  </div>
                </div>
                <p class="para-text ${data.dir === 'rtl' ? 'farsi-block' : ''}">
                  ${renderTokenizedParagraph(para, idx, data, passage)}
                </p>
                ${
                  lang === 'farsi' && ui.showTranslit && para.translit
                    ? `<p class="para-translit">${escapeHtml(para.translit)}</p>`
                    : ''
                }
                ${
                  ui.showTranslations
                    ? `<p class="para-translation">${escapeHtml(para.translation)}</p>`
                    : ''
                }
                ${
                  ui.showNotes && para.registerNote
                    ? `<div class="para-register">${escapeHtml(para.registerNote)}</div>`
                    : ''
                }
              </section>
            `
              )
              .join('')}
          </div>
        </article>

        <aside class="surface voice-panel stack-md" aria-label="Voice-to-text read aloud feedback">
          <div>
            <span class="badge badge-accent">Voice-to-Text Coach</span>
            <h2 style="margin-top:0.4rem">Read Paragraph ${ui.selectedParaIdx + 1} Aloud</h2>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary)">
              Speak naturally in ${data.name}. Words turn <strong style="color:var(--success)">green</strong> when matched, <strong style="color:var(--warn)">amber</strong> when close, and <strong style="color:var(--danger)">red</strong> if missed.
            </p>
          </div>

          <div class="row-wrap">
            <button id="btn-read-record" class="btn btn-record ${ui.isRecording ? 'is-recording' : ''}" style="flex:1" ${
              !sttSupported ? 'disabled' : ''
            }>
              ${ui.isRecording ? 'Stop & Score Pronunciation' : 'Start Read-Aloud Mic'}
            </button>
            <button id="btn-read-listen-active" class="btn btn-secondary">Hear Model</button>
          </div>

          ${
            !sttSupported
              ? `<div class="feedback-banner is-hint">Your browser does not support Web Speech microphone recognition (Chrome, Edge, or Safari recommended). You can still type or paste what you read below to test alignment!</div>`
              : ''
          }

          <div>
            <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);margin-bottom:0.35rem">LIVE TRANSCRIPT</div>
            <div id="live-transcript-box" class="transcript-box ${data.dir === 'rtl' && ui.liveTranscript ? 'farsi-text' : ''}">
              ${
                ui.liveTranscript
                  ? escapeHtml(ui.liveTranscript)
                  : '<span dir="ltr" style="color:var(--ink-muted)">Press Start Read-Aloud Mic and read the highlighted paragraph...</span>'
              }
            </div>
          </div>

          ${
            ui.lastEval
              ? `
            <div class="score-row">
              <div class="score-pill">
                <span>Word Accuracy</span>
                <strong style="color:${ui.lastEval.accuracy >= 75 ? 'var(--success)' : 'var(--accent-ink)'}">${ui.lastEval.accuracy}%</strong>
              </div>
              <div class="score-pill">
                <span>Reading Speed</span>
                <strong>${ui.lastEval.wpm ? `${ui.lastEval.wpm} WPM` : '—'}</strong>
              </div>
            </div>
            <div class="feedback-banner ${ui.lastEval.accuracy >= 75 ? 'is-correct' : 'is-hint'}">
              ${escapeHtml(ui.lastEval.feedback)}
            </div>
            ${
              ui.lastEval.missedWords.length
                ? `
              <div>
                <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted)">TAP MISSED WORDS TO HEAR PRONUNCIATION</div>
                <div class="missed-list">
                  ${ui.lastEval.missedWords
                    .map(
                      (w) =>
                        `<button class="missed-chip ${data.dir === 'rtl' ? 'farsi-inline' : ''}" data-pronounce-missed="${escapeHtml(w)}">${escapeHtml(w)}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
                : ''
            }
          `
              : ''
          }

          <details style="font-size:0.82rem;color:var(--ink-muted)">
            <summary style="cursor:pointer;font-weight:600">No mic right now? Check via typed recall</summary>
            <div class="stack-md" style="margin-top:0.6rem">
              <textarea id="manual-transcript-input" class="input-field ${data.dir === 'rtl' ? 'farsi-text' : ''}" rows="2" placeholder="Type what you remember or practiced..."></textarea>
              <button id="btn-score-manual" class="btn btn-secondary btn-sm">Score Typed Text</button>
            </div>
          </details>
        </aside>
      </div>
    </div>
  `;

  // Event bindings
  container.querySelectorAll('[data-passage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActiveMedia();
      ui.passageIdx = Number(btn.dataset.passage);
      ui.selectedParaIdx = 0;
      ui.liveTranscript = '';
      ui.lastEval = null;
      render();
    });
  });

  document.getElementById('toggle-translit')?.addEventListener('click', () => {
    ui.showTranslit = !ui.showTranslit;
    render();
  });
  document.getElementById('toggle-trans')?.addEventListener('click', () => {
    ui.showTranslations = !ui.showTranslations;
    render();
  });
  document.getElementById('toggle-notes')?.addEventListener('click', () => {
    ui.showNotes = !ui.showNotes;
    render();
  });
  document.getElementById('cycle-speed')?.addEventListener('click', () => {
    const rates = [0.8, 1.0, 1.15];
    ui.speechRate = rates[(rates.indexOf(ui.speechRate) + 1) % rates.length];
    render();
  });

  const diffMult = getPassageDifficultyMult(passage);
  const paraWordCount = selectedPara.text.trim().split(/\s+/).filter(Boolean).length;

  document.getElementById('listen-full')?.addEventListener('click', () => {
    const full = passage.paragraphs.map((p) => p.text).join(' ');
    const fullWords = full.trim().split(/\s+/).filter(Boolean).length;
    playAudio(full, data.speechLang, ui.speechRate);
    const res = awardXP(progress, Math.round((8 + fullWords * 0.12) * diffMult), lang, 'input', Math.max(1.5, passage.minutes * 0.4));
    notifyXp(res, `Playing full story at ${ui.speechRate}x`);
  });

  container.querySelectorAll('[data-listen-para]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.listenPara);
      const pText = passage.paragraphs[idx].text;
      const wCount = pText.trim().split(/\s+/).filter(Boolean).length;
      playAudio(pText, data.speechLang, ui.speechRate);
      const res = awardXP(progress, Math.max(4, Math.round(wCount * 0.22 * diffMult)), lang, 'input', 0.5);
      notifyXp(res);
    });
  });

  container.querySelectorAll('[data-select-para]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActiveMedia();
      ui.selectedParaIdx = Number(btn.dataset.selectPara);
      ui.liveTranscript = '';
      ui.lastEval = null;
      render();
    });
  });

  container.querySelectorAll('.gloss-token').forEach((tok) => {
    tok.addEventListener('click', () => {
      const word = tok.dataset.word;
      if (!word) return;
      const gloss = passage.glosses[word] || passage.glosses[word.toLowerCase()];
      openGlossDrawer(
        word,
        gloss || {
          pron: '',
          meaning: 'No custom gloss yet — listen to hear native pronunciation or add to your deck.',
          bridge: '',
          example: ''
        }
      );
      playAudio(word, data.speechLang, 0.9);
    });
  });

  document.getElementById('btn-read-listen-active')?.addEventListener('click', () => {
    playAudio(selectedPara.text, data.speechLang, ui.speechRate);
  });

  document.getElementById('btn-read-record')?.addEventListener('click', () => {
    if (ui.isRecording) {
      const elapsed = (Date.now() - ui.recordStartedAt) / 1000;
      stopActiveMedia();
      if (ui.liveTranscript.trim()) {
        ui.lastEval = evaluateSpeech(selectedPara.text, ui.liveTranscript, lang, elapsed);
        const xpRes = logReadingAttempt(progress, lang, {
          passageId: passage.id,
          accuracy: ui.lastEval.accuracy,
          wpm: ui.lastEval.wpm,
          wordCount: paraWordCount,
          difficultyMult: diffMult
        });
        notifyXp(xpRes, `Scored ${ui.lastEval.accuracy}% accuracy!`);
      }
      render();
      return;
    }

    stopSpeaking();
    ui.liveTranscript = '';
    ui.lastEval = null;
    ui.isRecording = true;
    ui.recordStartedAt = Date.now();
    render();

    ui.recognizer = startListening(data.speechLang, {
      onInterim: (text) => {
        ui.liveTranscript = text;
        const box = document.getElementById('live-transcript-box');
        if (box) box.textContent = text;
      },
      onError: (err) => {
        ui.isRecording = false;
        ui.recognizer = null;
        showToast(
          err === 'not-allowed'
            ? 'Microphone permission denied — allow mic access in browser settings.'
            : `Speech recognition error: ${err}`
        );
        render();
      },
      onEnd: () => {
        if (ui.isRecording) {
          const elapsed = (Date.now() - ui.recordStartedAt) / 1000;
          ui.isRecording = false;
          ui.recognizer = null;
          if (ui.liveTranscript.trim()) {
            ui.lastEval = evaluateSpeech(selectedPara.text, ui.liveTranscript, lang, elapsed);
            const xpRes = logReadingAttempt(progress, lang, {
              passageId: passage.id,
              accuracy: ui.lastEval.accuracy,
              wpm: ui.lastEval.wpm,
              wordCount: paraWordCount,
              difficultyMult: diffMult
            });
            notifyXp(xpRes, `Scored ${ui.lastEval.accuracy}% accuracy!`);
          }
          render();
        }
      }
    });
  });

  document.getElementById('btn-score-manual')?.addEventListener('click', () => {
    const val = document.getElementById('manual-transcript-input')?.value?.trim();
    if (!val) return;
    ui.liveTranscript = val;
    ui.lastEval = evaluateSpeech(selectedPara.text, val, lang, 15);
    const xpRes = logReadingAttempt(progress, lang, {
      passageId: passage.id,
      accuracy: ui.lastEval.accuracy,
      wpm: 0,
      wordCount: paraWordCount,
      difficultyMult: diffMult
    });
    notifyXp(xpRes, `Scored ${ui.lastEval.accuracy}% accuracy!`);
    render();
  });

  container.querySelectorAll('[data-pronounce-missed]').forEach((chip) => {
    chip.addEventListener('click', () => {
      playAudio(chip.dataset.pronounceMissed, data.speechLang, 0.8);
    });
  });
}

// ---------- View 3: Vocal Lab (HVPT, Shadowing, 4/3/2) ----------

function renderVocalLab(container) {
  const data = activeData();
  const lang = progress.activeLang;

  container.innerHTML = `
    <div class="stack-lg">
      <header class="page-header">
        <div>
          <h1>Vocal &amp; Pronunciation Lab</h1>
          <p class="page-lead">Three research-backed vocal pillars: perceptual ear training (HVPT), prosodic shadowing, and 4/3/2 speaking fluency.</p>
        </div>
        <div class="subtabs" role="tablist">
          <button class="subtab ${ui.vocalTab === 'hvpt' ? 'is-active' : ''}" data-vtab="hvpt">Sound &amp; Script Contrasts</button>
          <button class="subtab ${ui.vocalTab === 'shadow' ? 'is-active' : ''}" data-vtab="shadow">Shadowing Studio</button>
          <button class="subtab ${ui.vocalTab === '432' ? 'is-active' : ''}" data-vtab="432">4/3/2 Fluency Timer</button>
        </div>
      </header>
      <div id="vocal-stage"></div>
    </div>
  `;

  container.querySelectorAll('[data-vtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActiveMedia();
      ui.vocalTab = btn.dataset.vtab;
      ui.shadowEval = null;
      render();
    });
  });

  const stage = document.getElementById('vocal-stage');
  if (ui.vocalTab === 'hvpt') renderHvpt(stage, data, lang);
  else if (ui.vocalTab === 'shadow') renderShadowing(stage, data, lang);
  else renderFluency432(stage, data, lang);
}

function renderHvpt(stage, data, lang) {
  const pairs = data.hvptPairs;
  if (ui.hvptIdx >= pairs.length) ui.hvptIdx = 0;
  const pair = pairs[ui.hvptIdx];
  const target = pair[ui.hvptTargetSide];

  stage.innerHTML = `
    <div class="surface stack-md" style="max-width:720px;margin:0 auto">
      <div class="row-between">
        <span class="badge badge-accent">${escapeHtml(pair.focus)}</span>
        <span style="font-size:0.82rem;color:var(--ink-muted)">Contrast ${ui.hvptIdx + 1} of ${pairs.length}</span>
      </div>
      <h2>Listen &amp; Identify the Contrast</h2>
      <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem">${escapeHtml(pair.tip)}</p>

      <div class="row-wrap">
        <button id="hvpt-play" class="btn btn-primary">Play Mystery Word</button>
        <button id="hvpt-play-slow" class="btn btn-secondary">Play Slowly (0.75x)</button>
        <button id="hvpt-phonetics-toggle" class="toggle-chip ${ui.hvptShowPhonetics ? 'is-on' : ''}">
          ${ui.hvptShowPhonetics ? 'Hide Phonetics' : 'Show Phonetics'}
        </button>
        <button id="hvpt-next" class="btn btn-soft">Next Contrast →</button>
      </div>

      <div class="choice-grid">
        ${['a', 'b']
          .map((side) => {
            const item = pair[side];
            let cls = '';
            if (ui.hvptAnswered) {
              if (side === ui.hvptTargetSide) cls = 'is-correct';
              else if (side === ui.hvptAnswered) cls = 'is-wrong';
            }
            const showPron = ui.hvptShowPhonetics || Boolean(ui.hvptAnswered);
            const showDef = Boolean(ui.hvptAnswered);
            return `
              <button class="choice-btn ${cls}" data-hvpt-pick="${side}" ${ui.hvptAnswered ? 'disabled' : ''}>
                <div class="${data.dir === 'rtl' ? 'farsi-text' : ''}" style="font-size:1.45rem;font-weight:700">${escapeHtml(item.word)}</div>
                ${showPron ? `<div style="font-size:0.86rem;color:var(--accent-ink);margin-top:0.2rem">Sounds like: <strong>${escapeHtml(item.pron)}</strong></div>` : ''}
                ${showDef ? `<div style="font-size:0.9rem;margin-top:0.25rem;color:var(--ink-secondary)">Definition: ${escapeHtml(item.meaning)}</div>` : ''}
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        ui.hvptAnswered
          ? `
        <div class="feedback-banner ${ui.hvptAnswered === ui.hvptTargetSide ? 'is-correct' : 'is-wrong'}">
          ${
            ui.hvptAnswered === ui.hvptTargetSide
              ? `Spot on! You heard "${target.word}" (${target.pron}) — ${target.meaning}.`
              : `Close! The audio was "${target.word}" (${target.pron}) — ${target.meaning}. Listen to both side by side.`
          }
        </div>
        <div class="row-wrap">
          <button id="hvpt-hear-a" class="btn btn-secondary btn-sm">Hear "${escapeHtml(pair.a.word)}"</button>
          <button id="hvpt-hear-b" class="btn btn-secondary btn-sm">Hear "${escapeHtml(pair.b.word)}"</button>
        </div>
      `
          : ''
      }
    </div>
  `;

  document.getElementById('hvpt-play')?.addEventListener('click', () => {
    playAudio(target.word, data.speechLang, 1.0);
  });
  document.getElementById('hvpt-play-slow')?.addEventListener('click', () => {
    playAudio(target.word, data.speechLang, 0.75);
  });
  document.getElementById('hvpt-phonetics-toggle')?.addEventListener('click', () => {
    ui.hvptShowPhonetics = !ui.hvptShowPhonetics;
    render();
  });
  document.getElementById('hvpt-next')?.addEventListener('click', () => {
    ui.hvptIdx = (ui.hvptIdx + 1) % pairs.length;
    ui.hvptTargetSide = Math.random() < 0.5 ? 'a' : 'b';
    ui.hvptAnswered = null;
    ui.hvptShowPhonetics = false;
    render();
  });
  stage.querySelectorAll('[data-hvpt-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.hvptAnswered = btn.dataset.hvptPick;
      const correct = ui.hvptAnswered === ui.hvptTargetSide;
      const xpRes = awardXP(progress, correct ? 14 : 4, lang, 'language', 0.5);
      notifyXp(xpRes, correct ? 'Ear training nailed!' : 'Good practice');
      render();
    });
  });
  document.getElementById('hvpt-hear-a')?.addEventListener('click', () => playAudio(pair.a.word, data.speechLang, 0.9));
  document.getElementById('hvpt-hear-b')?.addEventListener('click', () => playAudio(pair.b.word, data.speechLang, 0.9));
}

function renderShadowing(stage, data, lang) {
  const clips = data.shadowing;
  if (ui.shadowIdx >= clips.length) ui.shadowIdx = 0;
  const clip = clips[ui.shadowIdx];
  const sttSupported = isSpeechRecognitionSupported();
  const clipWords = clip.text.trim().split(/\s+/).filter(Boolean).length;

  stage.innerHTML = `
    <div class="surface stack-md" style="max-width:760px;margin:0 auto">
      <div class="row-between">
        <span class="badge badge-accent">Suprasegmental Shadowing</span>
        <span style="font-size:0.82rem;color:var(--ink-muted)">Clip ${ui.shadowIdx + 1} of ${clips.length} · ${clipWords} words</span>
      </div>
      <h2>${escapeHtml(clip.title)}</h2>
      <div class="surface-subtle stack-md">
        <div class="${data.dir === 'rtl' ? 'farsi-block' : ''}" style="font-size:1.35rem;font-weight:600">${escapeHtml(clip.text)}</div>
        ${
          ui.shadowShowPhonetics
            ? `<div style="font-size:0.88rem;color:var(--accent-ink);font-weight:600">Phonetic Guide: ${escapeHtml(clip.stressGuide)}</div>`
            : ''
        }
        ${
          ui.shadowShowDef
            ? `<div style="font-size:0.9rem;color:var(--ink-secondary)"><strong>Definition:</strong> ${escapeHtml(clip.translation)}</div>`
            : ''
        }
      </div>
      <div class="row-wrap">
        <button id="sh-toggle-phon" class="toggle-chip ${ui.shadowShowPhonetics ? 'is-on' : ''}">
          ${ui.shadowShowPhonetics ? 'Hide Phonetics' : 'Show Phonetic Sounds'}
        </button>
        <button id="sh-toggle-def" class="toggle-chip ${ui.shadowShowDef ? 'is-on' : ''}">
          ${ui.shadowShowDef ? 'Hide Definition' : 'See Definition'}
        </button>
      </div>
      <div style="font-size:0.86rem;color:var(--ink-secondary)"><strong>Coach Tip:</strong> ${escapeHtml(clip.rhythmTip)}</div>

      <div class="row-wrap">
        <button id="sh-slow" class="btn btn-secondary">Listen 0.8x</button>
        <button id="sh-norm" class="btn btn-primary">Listen 1.0x</button>
        <button id="sh-mic" class="btn btn-record ${ui.isRecording ? 'is-recording' : ''}" ${!sttSupported ? 'disabled' : ''}>
          ${ui.isRecording ? 'Stop & Score Shadowing' : 'Shadow Aloud with Mic'}
        </button>
        <button id="sh-next" class="btn btn-soft">Next Clip →</button>
      </div>

      ${
        ui.shadowEval
          ? `
        <div class="feedback-banner ${ui.shadowEval.accuracy >= 75 ? 'is-correct' : 'is-hint'}">
          <strong>${ui.shadowEval.accuracy}% match</strong> — ${escapeHtml(ui.shadowEval.feedback)}
        </div>
      `
          : ''
      }
    </div>
  `;

  document.getElementById('sh-toggle-phon')?.addEventListener('click', () => {
    ui.shadowShowPhonetics = !ui.shadowShowPhonetics;
    render();
  });
  document.getElementById('sh-toggle-def')?.addEventListener('click', () => {
    ui.shadowShowDef = !ui.shadowShowDef;
    render();
  });
  document.getElementById('sh-slow')?.addEventListener('click', () => playAudio(clip.text, data.speechLang, 0.8));
  document.getElementById('sh-norm')?.addEventListener('click', () => playAudio(clip.text, data.speechLang, 1.0));
  document.getElementById('sh-next')?.addEventListener('click', () => {
    stopActiveMedia();
    ui.shadowIdx = (ui.shadowIdx + 1) % clips.length;
    ui.shadowEval = null;
    ui.shadowShowPhonetics = false;
    ui.shadowShowDef = false;
    render();
  });

  const scoreShadowing = (elapsed) => {
    ui.shadowEval = evaluateSpeech(clip.text, ui.liveTranscript, lang, elapsed);
    const lenMult = Math.max(0.85, Math.min(1.6, clipWords / 12));
    const accMult = 0.4 + (ui.shadowEval.accuracy / 100) * 0.9;
    const bonus = ui.shadowEval.accuracy >= 85 ? 6 : 0;
    const xp = Math.round(18 * lenMult * accMult) + bonus;
    const xpRes = awardXP(progress, xp, lang, 'fluency', 1.5);
    notifyXp(xpRes, `Shadowing ${ui.shadowEval.accuracy}% match`);
  };

  document.getElementById('sh-mic')?.addEventListener('click', () => {
    if (ui.isRecording) {
      const elapsed = (Date.now() - ui.recordStartedAt) / 1000;
      stopActiveMedia();
      if (ui.liveTranscript.trim()) {
        scoreShadowing(elapsed);
      }
      render();
      return;
    }

    ui.liveTranscript = '';
    ui.shadowEval = null;
    ui.isRecording = true;
    ui.recordStartedAt = Date.now();
    render();

    ui.recognizer = startListening(data.speechLang, {
      onInterim: (t) => {
        ui.liveTranscript = t;
      },
      onError: () => {
        ui.isRecording = false;
        ui.recognizer = null;
        render();
      },
      onEnd: () => {
        if (ui.isRecording) {
          const elapsed = (Date.now() - ui.recordStartedAt) / 1000;
          ui.isRecording = false;
          ui.recognizer = null;
          if (ui.liveTranscript.trim()) {
            scoreShadowing(elapsed);
          }
          render();
        }
      }
    });
  });
}

function getFluencyDurations() {
  return ui.fluencyMode === 'classic' ? [240, 180, 120] : [60, 45, 30];
}

function formatSec(s) {
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function renderFluency432(stage, data, lang) {
  const prompts = data.speakingPrompts;
  if (ui.fluencyPromptIdx >= prompts.length) ui.fluencyPromptIdx = 0;
  const item = prompts[ui.fluencyPromptIdx];
  const durations = getFluencyDurations();
  const sttSupported = isSpeechRecognitionSupported();

  stage.innerHTML = `
    <div class="surface stack-md" style="max-width:760px;margin:0 auto">
      <div class="row-between">
        <div class="round-pills">
          ${durations
            .map(
              (d, i) =>
                `<span class="round-pill ${i === ui.fluencyRound ? 'is-current' : i < ui.fluencyRound ? 'is-done' : ''}">Round ${i + 1}: ${formatSec(d)}</span>`
            )
            .join('')}
        </div>
        <div class="row-wrap">
          <button id="f-mode-toggle" class="toggle-chip is-on">${
            ui.fluencyMode === 'classic' ? 'Classic 4/3/2 min' : 'Quick Sprint 60/45/30s'
          }</button>
          <button id="f-next-prompt" class="btn btn-soft btn-sm">New Topic</button>
        </div>
      </div>

      <div>
        <h2 class="${data.dir === 'rtl' ? 'farsi-text' : ''}">${escapeHtml(item.topic)}</h2>
        <p style="margin:0.25rem 0 0;color:var(--ink-secondary)">${escapeHtml(item.prompt)}</p>
      </div>

      <div class="surface-subtle">
        <div style="font-size:0.75rem;font-weight:700;color:var(--ink-muted);margin-bottom:0.4rem">STARTER PHRASES</div>
        <div class="row-wrap">
          ${item.starters
            .map((s) => `<span class="badge ${data.dir === 'rtl' ? 'farsi-inline' : ''}">${escapeHtml(s)}</span>`)
            .join('')}
        </div>
      </div>

      <div class="row-between" style="padding:0.5rem 0">
        <div id="fluency-clock" class="timer-display">${formatSec(ui.fluencyRemaining)}</div>
        <div class="row-wrap">
          <button id="f-start" class="btn btn-primary">${ui.fluencyTimerId ? 'Pause Timer' : 'Start Round ' + (ui.fluencyRound + 1)}</button>
          <button id="f-advance" class="btn btn-secondary">Next Round →</button>
        </div>
      </div>

      <div>
        <div class="row-between" style="margin-bottom:0.35rem">
          <span style="font-size:0.78rem;font-weight:700;color:var(--ink-muted)">SELF-TRANSCRIPT (SPOT 2–3 PHRASES TO IMPROVE BEFORE NEXT ROUND)</span>
          ${
            sttSupported
              ? `<button id="f-mic-toggle" class="btn btn-sm ${ui.isRecording ? 'btn-record is-recording' : 'btn-secondary'}">${
                  ui.isRecording ? 'Stop Mic' : 'Capture Speech'
                }</button>`
              : ''
          }
        </div>
        <div id="fluency-transcript" class="transcript-box ${data.dir === 'rtl' && ui.fluencyTranscript ? 'farsi-text' : ''}">
          ${
            ui.fluencyTranscript
              ? escapeHtml(ui.fluencyTranscript)
              : '<span dir="ltr" style="color:var(--ink-muted)">Speak freely for the full round. Longer rounds and captured speech earn higher XP!</span>'
          }
        </div>
      </div>
    </div>
  `;

  document.getElementById('f-mode-toggle')?.addEventListener('click', () => {
    stopActiveMedia();
    ui.fluencyMode = ui.fluencyMode === 'classic' ? 'sprint' : 'classic';
    ui.fluencyRound = 0;
    ui.fluencyRemaining = getFluencyDurations()[0];
    render();
  });

  document.getElementById('f-next-prompt')?.addEventListener('click', () => {
    stopActiveMedia();
    ui.fluencyPromptIdx = (ui.fluencyPromptIdx + 1) % prompts.length;
    ui.fluencyRound = 0;
    ui.fluencyRemaining = getFluencyDurations()[0];
    ui.fluencyTranscript = '';
    render();
  });

  document.getElementById('f-start')?.addEventListener('click', () => {
    if (ui.fluencyTimerId) {
      clearInterval(ui.fluencyTimerId);
      ui.fluencyTimerId = null;
      render();
      return;
    }
    const roundSec = getFluencyDurations()[ui.fluencyRound];
    ui.fluencyTimerId = setInterval(() => {
      ui.fluencyRemaining -= 1;
      const clock = document.getElementById('fluency-clock');
      if (clock) clock.textContent = formatSec(Math.max(0, ui.fluencyRemaining));
      if (ui.fluencyRemaining <= 0) {
        clearInterval(ui.fluencyTimerId);
        ui.fluencyTimerId = null;
        // Scale XP by speaking duration (classic 4m = 44 XP, 3m = 36 XP, 2m = 28 XP; sprint 60s = 18 XP, 45s = 15 XP, 30s = 12 XP)
        const baseXp = Math.round(10 + roundSec * 0.14);
        const transcriptBonus = ui.fluencyTranscript.trim().split(/\s+/).filter(Boolean).length >= 10 ? 10 : 0;
        const minsLogged = Math.max(0.5, Math.round((roundSec / 60) * 10) / 10);
        const xpRes = awardXP(progress, baseXp + transcriptBonus, lang, 'output', minsLogged);
        awardXP(progress, 4, lang, 'fluency', Math.max(0.5, minsLogged * 0.5));
        notifyXp(xpRes, `Round ${ui.fluencyRound + 1} complete!`);
        render();
      }
    }, 1000);
    render();
  });

  document.getElementById('f-advance')?.addEventListener('click', () => {
    stopActiveMedia();
    const durs = getFluencyDurations();
    ui.fluencyRound = (ui.fluencyRound + 1) % durs.length;
    ui.fluencyRemaining = durs[ui.fluencyRound];
    render();
  });

  document.getElementById('f-mic-toggle')?.addEventListener('click', () => {
    if (ui.isRecording) {
      if (ui.recognizer) ui.recognizer.stop();
      ui.recognizer = null;
      ui.isRecording = false;
      render();
      return;
    }
    ui.isRecording = true;
    ui.fluencyTranscript = '';
    render();
    ui.recognizer = startListening(data.speechLang, {
      onInterim: (t) => {
        ui.fluencyTranscript = t;
        const box = document.getElementById('fluency-transcript');
        if (box) box.textContent = t;
      },
      onEnd: () => {
        ui.isRecording = false;
        ui.recognizer = null;
        render();
      }
    });
  });
}

// ---------- View 4: Spaced Repetition Flashcards ----------

function renderSrs(container) {
  const data = activeData();
  const lang = progress.activeLang;
  const due = getDueCards(progress, lang, data.flashcards);
  const langState = ensureLangState(progress, lang);
  const allCount = data.flashcards.length + (langState.customCards?.length || 0);
  const mastered = getMasteredCount(progress, lang);
  const sttSupported = isSpeechRecognitionSupported();

  if (!due.length) {
    container.innerHTML = `
      <div class="flashcard-stage stack-lg">
        <header class="page-header">
          <div>
            <h1>Spaced Repetition Deck</h1>
            <p class="page-lead">All due cards reviewed! Spaced intervals let your brain consolidate memory before the next session.</p>
          </div>
        </header>
        <div class="flashcard">
          <span class="badge badge-accent">Deck Caught Up</span>
          <h2>${mastered} / ${allCount} cards mastered</h2>
          <p style="color:var(--ink-secondary);max-width:44ch">Head to the Reading Studio to add new words from stories, or launch a Random Quiz to test retrieval in context.</p>
          <div class="row-wrap">
            <button id="srs-go-read" class="btn btn-primary">Read &amp; Discover Words</button>
            <button id="srs-practice-all" class="btn btn-secondary">Review Random Card Anyway</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('srs-go-read')?.addEventListener('click', () => navigate('read'));
    document.getElementById('srs-practice-all')?.addEventListener('click', () => {
      // Reset dueAt on one card for bonus practice
      const randomCard = data.flashcards[Math.floor(Math.random() * data.flashcards.length)];
      if (langState.srs[randomCard.id]) {
        langState.srs[randomCard.id].dueAt = 0;
        saveProgress(progress);
      }
      render();
    });
    return;
  }

  const card = due[0];

  container.innerHTML = `
    <div class="flashcard-stage stack-lg">
      <header class="page-header">
        <div>
          <h1>Spaced Repetition Flashcards</h1>
          <p class="page-lead">Say the meaning and pronounce the word aloud before flipping — active vocal retrieval beats passive review.</p>
        </div>
        <span class="badge badge-accent">${due.length} due · ${mastered} mastered</span>
      </header>

      <div class="flashcard">
        <span class="badge">${card.id.includes('custom') ? 'Saved from Reading' : data.name + ' Core Deck'}</span>
        <div class="card-term ${data.dir === 'rtl' ? 'farsi-text' : ''}">${escapeHtml(card.term)}</div>
        ${
          card.pron && (ui.srsShowPhonetics || ui.srsRevealed)
            ? `<div class="card-pron">Sounds like: <strong>${escapeHtml(card.pron)}</strong></div>`
            : ''
        }

        <div class="row-wrap" style="margin-top:0.25rem">
          <button id="srs-listen" class="btn btn-secondary btn-sm">Listen</button>
          ${
            card.pron && !ui.srsRevealed
              ? `<button id="srs-phonetics-btn" class="toggle-chip ${ui.srsShowPhonetics ? 'is-on' : ''}">${
                  ui.srsShowPhonetics ? 'Hide Phonetics' : 'Show Phonetics'
                }</button>`
              : ''
          }
          ${
            sttSupported
              ? `<button id="srs-speak-check" class="btn btn-sm ${ui.isRecording ? 'btn-record is-recording' : 'btn-soft'}">${
                  ui.isRecording ? 'Listening...' : 'Pronounce Aloud'
                }</button>`
              : ''
          }
        </div>

        ${
          ui.srsVoiceFeedback
            ? `<div class="feedback-banner ${ui.srsVoiceFeedback.ok ? 'is-correct' : 'is-hint'}" style="margin-top:0.5rem">${escapeHtml(ui.srsVoiceFeedback.msg)}</div>`
            : ''
        }

        ${
          !ui.srsRevealed
            ? `<button id="srs-reveal" class="btn btn-primary" style="margin-top:1.1rem">See Answer &amp; Definition</button>`
            : `
          <div class="card-answer-block">
            <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted)">Definition</div>
            <div style="font-size:1.18rem;font-weight:700">${escapeHtml(card.meaning)}</div>
            ${card.bridge ? `<div class="gloss-bridge" style="margin:0">${escapeHtml(card.bridge)}</div>` : ''}
            ${
              card.example
                ? `<div class="${data.dir === 'rtl' ? 'farsi-text' : ''}" style="font-size:0.95rem;color:var(--ink-secondary);margin-top:0.25rem">${escapeHtml(card.example)}</div>`
                : ''
            }
          </div>
          <div class="srs-rating-row" style="width:100%">
            <button class="rate-btn" data-rate="1"><strong>Again</strong><span>~15 min</span></button>
            <button class="rate-btn" data-rate="2"><strong>Hard</strong><span>Soon</span></button>
            <button class="rate-btn" data-rate="3"><strong>Good</strong><span>1–4 days</span></button>
            <button class="rate-btn" data-rate="4"><strong>Easy</strong><span>3–7+ days</span></button>
          </div>
        `
        }
      </div>
    </div>
  `;

  document.getElementById('srs-listen')?.addEventListener('click', () => {
    playAudio(card.term, data.speechLang, 0.9);
  });

  document.getElementById('srs-phonetics-btn')?.addEventListener('click', () => {
    ui.srsShowPhonetics = !ui.srsShowPhonetics;
    render();
  });

  document.getElementById('srs-reveal')?.addEventListener('click', () => {
    ui.srsRevealed = true;
    render();
  });

  container.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopActiveMedia();
      const termWords = card.term.trim().split(/\s+/).filter(Boolean).length;
      const diffMult = (termWords >= 2 ? 1.2 : 1.0) * (card.id.includes('custom') ? 1.15 : 1.0);
      const { xpResult } = reviewSrsCard(progress, lang, card.id, Number(btn.dataset.rate), diffMult);
      ui.srsRevealed = false;
      ui.srsShowPhonetics = false;
      ui.srsVoiceFeedback = null;
      notifyXp(xpResult);
      render();
    });
  });

  document.getElementById('srs-speak-check')?.addEventListener('click', () => {
    if (ui.isRecording) {
      stopActiveMedia();
      render();
      return;
    }
    ui.isRecording = true;
    ui.srsVoiceFeedback = null;
    render();
    ui.recognizer = startListening(data.speechLang, {
      onInterim: (spoken) => {
        const res = evaluateSpeech(card.term, spoken, lang, 2);
        if (res.accuracy >= 70) {
          stopActiveMedia();
          const xpRes = awardXP(progress, 8, lang, 'fluency', 0.3);
          ui.srsVoiceFeedback = { ok: true, msg: `Great pronunciation! Heard "${spoken}" (${res.accuracy}% match, +${xpRes.gained} XP).` };
          notifyXp(xpRes);
          render();
        }
      },
      onEnd: (finalText) => {
        if (ui.isRecording) {
          ui.isRecording = false;
          ui.recognizer = null;
          if (finalText) {
            const res = evaluateSpeech(card.term, finalText, lang, 2);
            ui.srsVoiceFeedback = {
              ok: res.accuracy >= 70,
              msg: `Heard "${finalText}" (${res.accuracy}% match).`
            };
          }
          render();
        }
      }
    });
  });
}

// ---------- View 5: Random Mixed-Format Quiz ----------

const QUIZ_TYPE_BASE_XP = {
  cloze: 10,
  bridge: 12,
  audio: 14,
  speak: 18
};

function startNewQuiz() {
  const data = activeData();
  ui.quizItems = shuffle(data.quizBank).slice(0, 6);
  ui.quizIndex = 0;
  ui.quizScore = 0;
  ui.quizCombo = 0;
  ui.quizMaxCombo = 0;
  ui.quizEarnedXp = 0;
  ui.quizFinalXp = 0;
  ui.quizShowHint = false;
  ui.quizAnswered = false;
  ui.quizSelected = null;
  ui.quizFinished = false;
  ui.quizSpeakEval = null;
}

function recordQuizQuestionXp(q, isCorrect, speakAcc = 100) {
  const base = QUIZ_TYPE_BASE_XP[q.type] || 10;
  if (!isCorrect) {
    ui.quizEarnedXp += 2; // small effort XP
    return;
  }
  const noHintBonus = ui.quizShowHint ? 0 : 3;
  const comboBonus = Math.min(8, Math.max(0, (ui.quizCombo - 1) * 2));
  const accMult = q.type === 'speak' ? Math.max(0.7, speakAcc / 100) : 1;
  ui.quizEarnedXp += Math.round(base * accMult) + noHintBonus + comboBonus;
}

function renderQuiz(container) {
  const data = activeData();
  const lang = progress.activeLang;
  if (!ui.quizItems.length) startNewQuiz();

  if (ui.quizFinished) {
    const pct = Math.round((ui.quizScore / ui.quizItems.length) * 100);
    const levelInfo = getLevelInfo(progress.xp || 0);
    container.innerHTML = `
      <div class="quiz-shell stack-lg">
        <div class="flashcard">
          <span class="badge badge-accent">Quiz Complete · +${ui.quizFinalXp} XP Earned</span>
          <h1 style="font-family:var(--font-display);margin:0">${ui.quizScore} / ${ui.quizItems.length} (${pct}%)</h1>
          <div class="row-wrap">
            <span class="badge">Best Combo: ${ui.quizMaxCombo}</span>
            <span class="badge">Level ${levelInfo.level} · ${levelInfo.currentXp}/${levelInfo.neededXp} XP</span>
          </div>
          <p style="color:var(--ink-secondary);max-width:44ch">
            ${
              pct === 100
                ? 'Flawless run! Perfect-score bonus awarded.'
                : pct >= 80
                  ? 'Sharp retrieval! High-accuracy bonus awarded.'
                  : 'Every retrieval attempt strengthens memory — spin up another randomized mix whenever you are ready.'
            }
          </p>
          <div class="row-wrap">
            <button id="quiz-again" class="btn btn-primary">Generate New Random Quiz</button>
            <button id="quiz-home" class="btn btn-secondary">Back to Progress</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('quiz-again')?.addEventListener('click', () => {
      startNewQuiz();
      render();
    });
    document.getElementById('quiz-home')?.addEventListener('click', () => navigate('home'));
    return;
  }

  const q = ui.quizItems[ui.quizIndex];
  const pct = Math.round(((ui.quizIndex + (ui.quizAnswered ? 1 : 0)) / ui.quizItems.length) * 100);
  const typeLabels = {
    cloze: 'Context Cloze',
    bridge: lang === 'farsi' ? 'Register & Script Bridge' : 'French–Spanish Bridge',
    audio: 'Listening Comprehension',
    speak: 'Speak-Aloud Challenge'
  };
  const sttSupported = isSpeechRecognitionSupported();

  container.innerHTML = `
    <div class="quiz-shell stack-lg">
      <header class="page-header" style="margin-bottom:0">
        <div>
          <h1>Random Mixed Quiz</h1>
          <p class="page-lead">Question ${ui.quizIndex + 1} of ${ui.quizItems.length} · Combo streak: <strong>${ui.quizCombo}</strong></p>
        </div>
        <button id="quiz-shuffle" class="btn btn-secondary btn-sm">New Random Set</button>
      </header>

      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

      <section class="surface stack-md">
        <div class="row-between">
          <span class="badge badge-accent">${typeLabels[q.type] || 'Challenge'}</span>
          ${!ui.quizAnswered ? `<button id="quiz-hint-btn" class="text-btn">Need a Self-Repair Hint?</button>` : ''}
        </div>

        <h2>${escapeHtml(q.prompt)}</h2>

        ${
          q.sentence
            ? `<div class="surface-subtle ${data.dir === 'rtl' ? 'farsi-block' : ''}" style="font-size:1.18rem;font-weight:600">${escapeHtml(q.sentence)}</div>`
            : ''
        }

        ${
          q.type === 'audio'
            ? `
          <div class="row-wrap">
            <button id="quiz-play-audio" class="btn btn-primary">Play Audio Clip</button>
            <button id="quiz-play-slow" class="btn btn-secondary">Play Slowly (0.8x)</button>
          </div>
        `
            : ''
        }

        ${
          q.type === 'speak'
            ? `
          <div class="surface-subtle stack-md">
            <div class="${data.dir === 'rtl' ? 'farsi-block' : ''}" style="font-size:1.3rem;font-weight:700">${escapeHtml(q.targetText)}</div>
            <div style="font-size:0.9rem;color:var(--ink-secondary)">${escapeHtml(q.translation)}</div>
          </div>
          <div class="row-wrap">
            <button id="quiz-speak-model" class="btn btn-secondary">Hear Model</button>
            <button id="quiz-speak-mic" class="btn btn-record ${ui.isRecording ? 'is-recording' : ''}" ${!sttSupported || ui.quizAnswered ? 'disabled' : ''}>
              ${ui.isRecording ? 'Stop & Check' : 'Speak Answer Aloud'}
            </button>
            ${!ui.quizAnswered ? `<button id="quiz-speak-selfpass" class="btn btn-soft btn-sm">I Said It Aloud ✓</button>` : ''}
          </div>
        `
            : `
          <div class="choice-grid">
            ${q.options
              .map((opt) => {
                let cls = '';
                if (ui.quizAnswered) {
                  if (opt === q.answer) cls = 'is-correct';
                  else if (opt === ui.quizSelected) cls = 'is-wrong';
                }
                const isFarsiOpt = /[\u0600-\u06FF]/.test(opt);
                return `
                  <button class="choice-btn ${cls} ${isFarsiOpt ? 'farsi-text' : ''}" data-quiz-opt="${escapeHtml(opt)}" ${ui.quizAnswered ? 'disabled' : ''}>
                    <strong>${escapeHtml(opt)}</strong>
                  </button>
                `;
              })
              .join('')}
          </div>
        `
        }

        ${ui.quizShowHint && !ui.quizAnswered ? `<div class="feedback-banner is-hint">Hint: ${escapeHtml(q.hint)}</div>` : ''}

        ${
          ui.quizAnswered
            ? `
          <div class="feedback-banner ${
            q.type === 'speak'
              ? !ui.quizSpeakEval || ui.quizSpeakEval.accuracy >= 65
                ? 'is-correct'
                : 'is-hint'
              : ui.quizSelected === q.answer
                ? 'is-correct'
                : 'is-wrong'
          }">
            ${
              q.type === 'speak' && ui.quizSpeakEval
                ? `<strong>${ui.quizSpeakEval.accuracy}% vocal match!</strong> `
                : ''
            }
            ${escapeHtml(q.explanation)}
          </div>
          <div class="row-between">
            <span></span>
            <button id="quiz-next" class="btn btn-primary">
              ${ui.quizIndex + 1 === ui.quizItems.length ? 'Finish Quiz' : 'Next Question →'}
            </button>
          </div>
        `
            : ''
        }
      </section>
    </div>
  `;

  document.getElementById('quiz-shuffle')?.addEventListener('click', () => {
    stopActiveMedia();
    startNewQuiz();
    render();
  });

  document.getElementById('quiz-hint-btn')?.addEventListener('click', () => {
    ui.quizShowHint = true;
    render();
  });

  document.getElementById('quiz-play-audio')?.addEventListener('click', () => {
    playAudio(q.audioText, data.speechLang, 1.0);
  });
  document.getElementById('quiz-play-slow')?.addEventListener('click', () => {
    playAudio(q.audioText, data.speechLang, 0.8);
  });

  document.getElementById('quiz-speak-model')?.addEventListener('click', () => {
    playAudio(q.targetText, data.speechLang, 0.9);
  });

  document.getElementById('quiz-speak-selfpass')?.addEventListener('click', () => {
    ui.quizAnswered = true;
    ui.quizScore += 1;
    ui.quizCombo += 1;
    ui.quizMaxCombo = Math.max(ui.quizMaxCombo, ui.quizCombo);
    recordQuizQuestionXp(q, true, 85);
    render();
  });

  document.getElementById('quiz-speak-mic')?.addEventListener('click', () => {
    if (ui.isRecording) {
      stopActiveMedia();
      if (ui.liveTranscript.trim()) {
        const res = evaluateSpeech(q.targetText, ui.liveTranscript, lang, 4);
        ui.quizSpeakEval = res;
        ui.quizAnswered = true;
        if (res.accuracy >= 65) {
          ui.quizScore += 1;
          ui.quizCombo += 1;
          ui.quizMaxCombo = Math.max(ui.quizMaxCombo, ui.quizCombo);
          recordQuizQuestionXp(q, true, res.accuracy);
        } else {
          ui.quizCombo = 0;
          recordQuizQuestionXp(q, false, res.accuracy);
        }
      }
      render();
      return;
    }
    ui.isRecording = true;
    ui.liveTranscript = '';
    render();
    ui.recognizer = startListening(data.speechLang, {
      onInterim: (t) => {
        ui.liveTranscript = t;
      },
      onEnd: () => {
        if (ui.isRecording) {
          ui.isRecording = false;
          ui.recognizer = null;
          if (ui.liveTranscript.trim()) {
            const res = evaluateSpeech(q.targetText, ui.liveTranscript, lang, 4);
            ui.quizSpeakEval = res;
            ui.quizAnswered = true;
            if (res.accuracy >= 65) {
              ui.quizScore += 1;
              ui.quizCombo += 1;
              ui.quizMaxCombo = Math.max(ui.quizMaxCombo, ui.quizCombo);
              recordQuizQuestionXp(q, true, res.accuracy);
            } else {
              ui.quizCombo = 0;
              recordQuizQuestionXp(q, false, res.accuracy);
            }
          }
          render();
        }
      }
    });
  });

  container.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.quizSelected = btn.dataset.quizOpt;
      ui.quizAnswered = true;
      if (ui.quizSelected === q.answer) {
        ui.quizScore += 1;
        ui.quizCombo += 1;
        ui.quizMaxCombo = Math.max(ui.quizMaxCombo, ui.quizCombo);
        recordQuizQuestionXp(q, true);
      } else {
        ui.quizCombo = 0;
        recordQuizQuestionXp(q, false);
      }
      render();
    });
  });

  document.getElementById('quiz-next')?.addEventListener('click', () => {
    stopActiveMedia();
    if (ui.quizIndex + 1 >= ui.quizItems.length) {
      ui.quizFinished = true;
      const pct = Math.round((ui.quizScore / ui.quizItems.length) * 100);
      const scoreBonus = pct === 100 ? 25 : pct >= 80 ? 15 : pct >= 60 ? 6 : 0;
      const totalEarned = ui.quizEarnedXp + scoreBonus;
      ui.quizFinalXp = totalEarned;
      const xpRes = logQuizResult(progress, lang, {
        score: ui.quizScore,
        total: ui.quizItems.length,
        earnedXp: totalEarned
      });
      notifyXp(xpRes, `Quiz complete! ${ui.quizScore}/${ui.quizItems.length}`);
    } else {
      ui.quizIndex += 1;
      ui.quizAnswered = false;
      ui.quizSelected = null;
      ui.quizShowHint = false;
      ui.quizSpeakEval = null;
    }
    render();
  });
}

// ---------- Navigation & Main Render ----------

function navigate(view) {
  stopActiveMedia();
  closeGlossDrawer();
  ui.view = view;
  if (view === 'quiz' && (!ui.quizItems.length || ui.quizFinished)) {
    startNewQuiz();
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  updateChrome();
  const main = document.getElementById('app-main');
  if (ui.view === 'home') renderHome(main);
  else if (ui.view === 'read') renderReader(main);
  else if (ui.view === 'vocal') renderVocalLab(main);
  else if (ui.view === 'srs') renderSrs(main);
  else if (ui.view === 'quiz') renderQuiz(main);
}

// ---------- Global Listeners ----------

function renderLangSwitcher() {
  const switcher = document.getElementById('lang-switcher');
  if (!switcher) return;
  switcher.innerHTML = LANGUAGES.map(
    (l) => `
    <button id="switch-${escapeHtml(l.id)}" class="lang-btn" role="tab" aria-selected="false" data-lang="${escapeHtml(l.id)}">
      <span class="lang-code ${l.dir === 'rtl' ? 'farsi-inline' : ''}">${escapeHtml(l.code)}</span>
      <span class="lang-label">${escapeHtml(l.name)}</span>
      <span class="lang-level">${escapeHtml(l.shortLevel || '')}</span>
    </button>
  `
  ).join('');

  switcher.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang === progress.activeLang) return;
      stopActiveMedia();
      closeGlossDrawer();
      progress.activeLang = nextLang;
      ensureLangState(progress, nextLang);
      saveProgress(progress);
      ui.passageIdx = 0;
      ui.selectedParaIdx = 0;
      ui.liveTranscript = '';
      ui.lastEval = null;
      ui.hvptIdx = 0;
      ui.hvptAnswered = null;
      ui.shadowIdx = 0;
      ui.shadowEval = null;
      ui.srsRevealed = false;
      ui.srsVoiceFeedback = null;
      ui.quizItems = [];
      render();
    });
  });
}

function init() {
  if (!LANGUAGE_MAP[progress.activeLang]) {
    progress.activeLang = DEFAULT_LANG_ID;
  }
  renderLangSwitcher();

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.addEventListener('click', () => navigate(tab.dataset.view));
  });

  document.getElementById('gloss-close')?.addEventListener('click', closeGlossDrawer);
  document.getElementById('gloss-speak')?.addEventListener('click', () => {
    if (currentGlossPayload) {
      playAudio(currentGlossPayload.word, activeData().speechLang, 0.85);
    }
  });
  document.getElementById('gloss-save')?.addEventListener('click', () => {
    if (!currentGlossPayload) return;
    const added = addCustomCard(progress, progress.activeLang, {
      term: currentGlossPayload.word,
      pron: currentGlossPayload.pron || '',
      meaning: currentGlossPayload.meaning || 'Saved from reading',
      bridge: currentGlossPayload.bridge || '',
      example: currentGlossPayload.example || ''
    });
    updateChrome();
    showToast(added ? `Added "${currentGlossPayload.word}" to Flashcards!` : 'Already in your Flashcards deck');
  });

  document.getElementById('btn-export-progress')?.addEventListener('click', () => {
    exportProgressJson(progress);
    showToast('Progress exported as JSON');
  });

  document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
    if (window.confirm('Reset all learning progress across all languages?')) {
      stopActiveMedia();
      progress = resetProgress();
      ui.quizItems = [];
      ui.lastEval = null;
      render();
      showToast('Progress reset');
    }
  });

  document.getElementById('header-level-ring')?.addEventListener('click', () => {
    const info = getLevelInfo(progress.xp || 0);
    showToast(`Level ${info.level} · ${info.currentXp} / ${info.neededXp} XP to Level ${info.level + 1}`);
    if (ui.view !== 'home') navigate('home');
  });

  render();
}

// ---------- PWA Service Worker ----------

function setupPwa() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // Ignore registration errors in restricted contexts
      });
    });
  }
}

init();
setupPwa();
