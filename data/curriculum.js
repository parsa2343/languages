// Guided Curriculum Builder for Verba
// Automatically builds a research-backed, unit-by-unit curriculum for any registered language
// combining Nation's Four Strands (SRS, HVPT, Long-Form Read & Speak, Shadowing, 4/3/2 Fluency)
// with randomized Checkpoint Quizzes woven in between!

export function buildCurriculumForLanguage(data) {
  if (data.id === 'spanish') {
    return [
      {
        unit: 1,
        title: 'Morning Rhythms & French Bridges',
        subtitle: 'Build core café vocabulary, hear Spanish r/rr contrasts, and read your first story aloud.',
        steps: [
          { id: 'es-u1-srs', type: 'srs', title: 'Core Phrases Flashcards', meta: '6 cards · Spaced Recall', cardRange: [0, 6] },
          { id: 'es-u1-hvpt', type: 'hvpt', title: 'Ear Training: r vs. rr & Stress', meta: '3 contrasts · HVPT', pairIndices: [0, 1, 2] },
          { id: 'es-u1-read', type: 'read', title: 'Read & Speak: Un café en Malasaña', meta: 'Long-form · Voice feedback', passageIdx: 0 },
          { id: 'es-u1-shadow', type: 'shadow', title: 'Shadowing: Ordering at a Café', meta: 'Prosody & Rhythm', clipIdx: 0 },
          { id: 'es-u1-quiz', type: 'quiz', title: 'Checkpoint Quiz 1', meta: '4 random questions · Mixed', count: 4, isCheckpoint: true }
        ]
      },
      {
        unit: 2,
        title: 'Markets, Flavors & Street Life',
        subtitle: 'Expand everyday narrative vocabulary and start speaking fluently under a timer.',
        steps: [
          { id: 'es-u2-srs', type: 'srs', title: 'Everyday Action Flashcards', meta: '6 cards · Spaced Recall', cardRange: [6, 12] },
          { id: 'es-u2-read', type: 'read', title: 'Read & Speak: El mercado de Coyoacán', meta: 'Long-form · Voice feedback', passageIdx: 1 },
          { id: 'es-u2-shadow', type: 'shadow', title: 'Shadowing: Asking to Slow Down', meta: 'Natural Intonation', clipIdx: 1 },
          { id: 'es-u2-432', type: 'fluency', title: '4/3/2 Speaking: Tu mañana ideal', meta: 'Fluency Sprint', promptIdx: 0 },
          { id: 'es-u2-quiz', type: 'quiz', title: 'Checkpoint Quiz 2', meta: '4 random questions · Mixed', count: 4, isCheckpoint: true }
        ]
      },
      {
        unit: 3,
        title: 'Stories & Narrative Past',
        subtitle: 'Master stress-driven tense shifts and read a short mystery aloud.',
        steps: [
          { id: 'es-u3-hvpt', type: 'hvpt', title: 'Ear Training: Stress & ñ Contrasts', meta: '3 contrasts · HVPT', pairIndices: [3, 4, 5] },
          { id: 'es-u3-read', type: 'read', title: 'Read & Speak: La postal en la biblioteca', meta: 'Long-form · Voice feedback', passageIdx: 2 },
          { id: 'es-u3-shadow', type: 'shadow', title: 'Shadowing: Talking About Languages', meta: 'Connected Speech', clipIdx: 2 },
          { id: 'es-u3-432', type: 'fluency', title: '4/3/2 Speaking: Un viaje inolvidable', meta: 'Fluency Sprint', promptIdx: 1 },
          { id: 'es-u3-quiz', type: 'quiz', title: 'Checkpoint Quiz 3', meta: '5 random questions · Mixed', count: 5, isCheckpoint: true }
        ]
      },
      {
        unit: 4,
        title: 'False Friends & Real Conversation',
        subtitle: 'Conquer classic French–Spanish traps and finish with a full mixed test.',
        steps: [
          { id: 'es-u4-srs', type: 'srs', title: 'False Friends & Connectors', meta: '6 cards · FR Bridge', cardRange: [12, 18] },
          { id: 'es-u4-read', type: 'read', title: 'Read & Speak: Falsos amigos y sorpresas', meta: 'Long-form · Voice feedback', passageIdx: 3 },
          { id: 'es-u4-shadow', type: 'shadow', title: 'Shadowing: Weekend Plans', meta: 'Soft b/v & Flow', clipIdx: 3 },
          { id: 'es-u4-432', type: 'fluency', title: '4/3/2 Speaking: ¿Por qué aprendo español?', meta: 'Fluency Sprint', promptIdx: 2 },
          { id: 'es-u4-boss', type: 'quiz', title: 'Unit Mastery Quiz', meta: '6 random questions · Boss Test', count: 6, isCheckpoint: true }
        ]
      }
    ];
  }

  if (data.id === 'farsi') {
    return [
      {
        unit: 1,
        title: 'Bridging Spoken & Written Farsi',
        subtitle: 'Connect everyday spoken Farsi to fluent Persian script reading and formal phrasing.',
        steps: [
          { id: 'fa-u1-srs', type: 'srs', title: 'Written Connectors & Upgrades', meta: '6 cards · Formal Register', cardRange: [0, 6] },
          { id: 'fa-u1-hvpt', type: 'hvpt', title: 'Script Drill: Silent و & Homographs', meta: '2 contrasts · Reading Eye', pairIndices: [0, 1] },
          { id: 'fa-u1-read', type: 'read', title: 'Read & Speak: صبح در قهوه‌خانه‌ی قدیمی', meta: 'Long-form · RTL Voice Coach', passageIdx: 0 },
          { id: 'fa-u1-shadow', type: 'shadow', title: 'Shadowing: Articulate Formal Phrasing', meta: 'Ezafe & Rhythm', clipIdx: 0 },
          { id: 'fa-u1-quiz', type: 'quiz', title: 'Checkpoint Quiz 1', meta: '4 random questions · Mixed', count: 4, isCheckpoint: true }
        ]
      },
      {
        unit: 2,
        title: 'Persian Proverbs & Imagery',
        subtitle: 'Unlock literary expressions and elevate your active vocabulary range.',
        steps: [
          { id: 'fa-u2-srs', type: 'srs', title: 'Elevated Literary Vocabulary', meta: '6 cards · Spaced Recall', cardRange: [6, 12] },
          { id: 'fa-u2-read', type: 'read', title: 'Read & Speak: راز ضرب‌المثل‌های فارسی', meta: 'Long-form · Proverbs', passageIdx: 1 },
          { id: 'fa-u2-shadow', type: 'shadow', title: 'Shadowing: Classic Proverb Flow', meta: 'Natural Cadence', clipIdx: 1 },
          { id: 'fa-u2-432', type: 'fluency', title: '4/3/2 Speaking: خاطره‌ی نوروز و خانواده', meta: 'Articulate Fluency', promptIdx: 0 },
          { id: 'fa-u2-quiz', type: 'quiz', title: 'Checkpoint Quiz 2', meta: '4 random questions · Mixed', count: 4, isCheckpoint: true }
        ]
      },
      {
        unit: 3,
        title: 'Culture, Traditions & Script Precision',
        subtitle: 'Sharpen visual recognition of س/ص and ت/ط pairs while reading cultural essays.',
        steps: [
          { id: 'fa-u3-hvpt', type: 'hvpt', title: 'Script Precision: س/ص, ت/ط & Stress', meta: '3 contrasts · Visual & Audio', pairIndices: [2, 3, 4] },
          { id: 'fa-u3-read', type: 'read', title: 'Read & Speak: نوروز و سفره‌ی هفت‌سین', meta: 'Long-form · Cultural Essay', passageIdx: 2 },
          { id: 'fa-u3-432', type: 'fluency', title: '4/3/2 Speaking: کتاب یا فیلم تأثیرگذار', meta: 'Articulate Fluency', promptIdx: 2 },
          { id: 'fa-u3-quiz', type: 'quiz', title: 'Checkpoint Quiz 3', meta: '5 random questions · Mixed', count: 5, isCheckpoint: true }
        ]
      },
      {
        unit: 4,
        title: 'Modern Persian News & Tech Prose',
        subtitle: 'Read contemporary Persian journalism fluently and complete the mastery test.',
        steps: [
          { id: 'fa-u4-srs', type: 'srs', title: 'Modern News & Essay Vocab', meta: '6 cards · Spaced Recall', cardRange: [12, 18] },
          { id: 'fa-u4-read', type: 'read', title: 'Read & Speak: هوش مصنوعی و آینده‌ی زبان فارسی', meta: 'Long-form · News Register', passageIdx: 3 },
          { id: 'fa-u4-shadow', type: 'shadow', title: 'Shadowing: Modern Formal Register', meta: 'Prosody & Clarity', clipIdx: 2 },
          { id: 'fa-u4-432', type: 'fluency', title: '4/3/2 Speaking: نقش فناوری در زندگی', meta: 'Articulate Fluency', promptIdx: 1 },
          { id: 'fa-u4-boss', type: 'quiz', title: 'Unit Mastery Quiz', meta: '6 random questions · Boss Test', count: 6, isCheckpoint: true }
        ]
      },
      {
        unit: 5,
        title: 'Classical Persian Poetry · شعرخوانی',
        subtitle: 'Recite iconic couplets from Hafez, Rumi, and Ferdowsi aloud with pronunciation feedback and live English translations.',
        steps: [
          { id: 'fa-u5-hafez', type: 'poetry', title: 'Hafez: یوسف گمگشته بازآید به کنعان', meta: 'Poetry Recitation · Live Translation', poemIdx: 0 },
          { id: 'fa-u5-rumi', type: 'poetry', title: 'Rumi: بشنو از نی چون حکایت می‌کند', meta: 'Poetry Recitation · Masnavi', poemIdx: 2 },
          { id: 'fa-u5-ferdowsi', type: 'poetry', title: 'Ferdowsi: به نام خداوند جان و خرد', meta: 'Poetry Recitation · Shahnameh', poemIdx: 4 }
        ]
      }
    ];
  }

  // Generic automatic curriculum fallback for any future language added to data/languages.js!
  const steps = [];
  if (data.flashcards?.length) {
    steps.push({ id: `${data.id}-auto-srs`, type: 'srs', title: 'Core Vocabulary Deck', meta: 'Spaced Recall', cardRange: [0, Math.min(8, data.flashcards.length)] });
  }
  (data.passages || []).forEach((p, idx) => {
    steps.push({ id: `${data.id}-auto-read-${idx}`, type: 'read', title: `Read & Speak: ${p.title}`, meta: p.level || 'Long-form', passageIdx: idx });
    if (data.shadowing?.[idx]) {
      steps.push({ id: `${data.id}-auto-sh-${idx}`, type: 'shadow', title: `Shadowing: ${data.shadowing[idx].title}`, meta: 'Prosody', clipIdx: idx });
    }
    if ((idx + 1) % 2 === 0) {
      steps.push({ id: `${data.id}-auto-quiz-${idx}`, type: 'quiz', title: `Checkpoint Quiz`, meta: 'Random Mixed', count: 4, isCheckpoint: true });
    }
  });
  return [{ unit: 1, title: `${data.name} Guided Path`, subtitle: data.profileNote || '', steps }];
}
