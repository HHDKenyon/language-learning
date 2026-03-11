# Nederlands Leren

Interactive Dutch language learning tools — vocabulary quiz, IPA pronunciation guide, and verb conjugation trainer. Built with vanilla JS and Vite (no framework dependencies).

## Tools

| Tool | Path | Description |
|---|---|---|
| **Vocabulary Quiz** | `/quiz.html` | Five categories (basics, numbers, phrases, grammar, colours). Multiple choice with IPA transcriptions and explanatory notes after each answer. |
| **Pronunciation Guide** | `/pronunciation.html` | Every Dutch sound with full IPA. Consonants, vowels, diphthongs, stress and rhythm rules. Expandable cards with examples. |
| **Verb Conjugation** | `/conjugation.html` | Reference tables (present, simple past, perfect) and type-in quiz for 16 verbs. IPA for every conjugated form. |

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build    # Production build → dist/
npm run preview  # Preview the production build locally
```

## Project structure

```
dutch-learning/
├── index.html              # Homepage / landing
├── quiz.html
├── pronunciation.html
├── conjugation.html
├── vite.config.js
│
└── src/
    ├── pages/              # Entry point scripts (one per HTML file)
    │   ├── index.js
    │   ├── quiz.js
    │   ├── pronunciation.js
    │   └── conjugation.js
    │
    ├── components/         # UI components
    │   ├── nav.js          # Shared navigation bar
    │   ├── quiz.js         # Vocabulary quiz logic + rendering
    │   └── conjugation.js  # Conjugation tables, quiz, rules
    │
    ├── data/               # All language content (edit here to extend)
    │   ├── verbs.js        # 16 verbs with full conjugation tables + IPA
    │   ├── vocabulary.js   # Vocab categories, quiz items, cheat sheet
    │   └── pronunciation.js # Sounds, IPA reference, stress rules
    │
    ├── styles/             # One CSS file per page + shared tokens
    │   ├── tokens.css      # Design tokens: colours, spacing, shared nav
    │   ├── index.css
    │   ├── quiz.css
    │   ├── pronunciation.css
    │   └── conjugation.css
    │
    └── utils.js            # shuffle(), checkAnswer(), normaliseAnswer(), el()
```

## Adding content

### New vocabulary items

Edit `src/data/vocabulary.js`. Each item follows this schema:

```js
{
  dutch: 'het huis',
  english: 'the house',
  ipa: '/hɛt hœys/',
  options: ['the house', 'the car', 'the street', 'the shop'],  // must include english
  note: 'Huis is neuter → het.',
}
```

Add the item to the appropriate category's `items` array.

### New verbs

Edit `src/data/verbs.js`. Full schema is documented at the top of that file. Each verb needs:
- `infinitive`, `ipa`, `english`, `type`, `aux`, `note`
- `present[]` and `past[]` — arrays of `{ pronoun, form, ipa }`
  - `form` can contain ` / ` to indicate accepted variants (e.g. `'wilt / wil'`)
- `participle` and `participle_ipa`

Then add the verb key to the appropriate group in `VERB_GROUPS`.

### New pronunciation sounds

Edit `src/data/pronunciation.js`. Add to `CONSONANTS.hard`, `CONSONANTS.familiar`, `VOWELS.long`, or `VOWELS.short` as appropriate.

## IPA conventions

All IPA transcriptions use broad phonemic notation in `/slashes/`:

| Symbol | Meaning |
|---|---|
| `ˈ` | Primary stress (precedes stressed syllable) |
| `ː` | Long vowel |
| `ə` | Schwa (very common in Dutch `-en` endings) |
| `/x/` | Voiceless velar fricative (the "guttural g") |
| `/ʋ/` | Dutch w sound (labiodental approximant) |
| `/œy/` | The ui diphthong (unique to Dutch) |
| `/ɛi/` | The ij/ei diphthong |

## Known limitations / TODO

- [ ] Extract pronunciation guide into a proper component (`src/components/pronunciation.js`) — currently rendered inline in `src/pages/pronunciation.js`
- [ ] Add audio playback (Web Speech API or pre-recorded clips)
- [ ] Persist quiz scores across sessions (localStorage)
- [ ] Add more verbs — especially common separable verbs (opbellen, uitgaan, etc.)
- [ ] Add a spaced repetition mode to the vocabulary quiz
- [ ] Mobile: show sidebar as a bottom sheet on conjugation page
- [ ] Add de/het article drill to vocabulary quiz

## Design

Three distinct visual themes, one per tool:

- **Quiz** — dark navy, Dutch flag orange accents, Playfair Display
- **Pronunciation** — light cream editorial, Fraunces display, Source Serif 4 body
- **Conjugation** — dark industrial, Syne display, Courier Prime mono

Shared tokens in `src/styles/tokens.css`.
