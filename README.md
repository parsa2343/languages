# Verba — Evidence-Based Language Learning Studio

An extensible, research-backed static web app for building **reading** and **vocal** fluency across multiple languages — currently configured with **Spanish** (A1–A2 with French & English cognate bridges) and **Farsi** (heritage-speaker reading fluency & formal/literary vocabulary).

**Live App:** https://parsa2343.github.io/languages/

## Features Grounded in SLA Research
- **Nation's Four Strands Balance Tracker**: Tracks Meaning-Focused Input, Meaning-Focused Output, Language-Focused Learning, and Fluency Development in `localStorage`.
- **Long-Form Read & Speak Studio**: Curated stories with click-to-gloss vocabulary, bimodal audio playback (`speechSynthesis`), and live voice-to-text pronunciation alignment (`SpeechRecognition`) with word-level feedback, accuracy %, WPM, and clickable missed words.
- **Vocal & Pronunciation Lab**: HVPT sound/script contrasts, suprasegmental shadowing, and a 4/3/2 speaking fluency timer with live self-transcript capture.
- **Spaced Repetition Flashcards (SM-2)** & **Random Mixed-Format Quizzes**: Active retrieval with optional vocal checks and self-repair hints.

## Adding a New Language
1. Create a new curriculum file in `data/<language>.js` matching the structure of `data/spanish.js` or `data/farsi.js` (with `id`, `name`, `speechLang`, `dir: 'ltr' | 'rtl'`, `passages`, `flashcards`, `hvptPairs`, `shadowing`, `speakingPrompts`, and `quizBank`).
2. Import and append it to `LANGUAGES` in `data/languages.js`.

The language switcher, `localStorage` tracking, RTL/LTR layout, speech recognition, SRS deck, and quizzes automatically adapt.

See [RESEARCH.md](./RESEARCH.md) for the peer-reviewed SLA meta-analyses behind every module.
