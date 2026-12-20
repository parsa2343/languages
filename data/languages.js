// Central Language Registry for Verba
// To add a new language later:
// 1. Create a new file in ./data/<language>.js following the same schema as spanish.js / farsi.js
// 2. Import it here and append it to the LANGUAGES array.
// Everything (switcher UI, storage, RTL/LTR layout, speech, SRS, quizzes) adapts automatically.

import { SPANISH_DATA } from './spanish.js';
import { FARSI_DATA } from './farsi.js';

export const LANGUAGES = [
  {
    code: 'ES',
    shortLevel: 'A1–A2 · FR Bridge',
    ...SPANISH_DATA
  },
  {
    code: 'فا',
    shortLevel: 'Heritage · Reading & Vocab',
    ...FARSI_DATA
  }
];

export const LANGUAGE_MAP = Object.fromEntries(LANGUAGES.map((l) => [l.id, l]));
export const DEFAULT_LANG_ID = LANGUAGES[0].id;
