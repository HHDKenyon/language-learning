/**
 * Verb conjugation component
 *
 * Three modes: reference table, quiz, and grammar rules.
 * Reads from src/data/verbs.js
 */

import { VERBS, VERB_GROUPS } from '../data/verbs.js'
import { shuffle, checkAnswer } from '../utils.js'
import { saveConjResult, getConjProgress } from '../store.js'

// ─── State ────────────────────────────────────────────────────────────────────

const state = {
  mode: 'reference',   // 'reference' | 'quiz' | 'rules'
  verb: 'zijn',
  quiz: {
    questions: [],
    index: 0,
    score: 0,
    streak: 0,
    answered: false,
  },
}

// ─── Init ─────────────────────────────────────────────────────────────────────

export function initConjugation(containerId = 'app') {
  const container = document.getElementById(containerId)
  if (!container) throw new Error(`#${containerId} not found`)
  container.innerHTML = buildShell()
  bindSidebar()
  bindModePills()
  renderSidebarBadges()
  renderReference()
}

// ─── Reference view ───────────────────────────────────────────────────────────

function renderReference() {
  const v = VERBS[state.verb]
  const typeClass = v.type === 'regular' ? 'tag--regular'
    : v.type === 'strong' ? 'tag--strong'
    : 'tag--irregular'

  getEl('reference-view').innerHTML = `
    <div class="verb-title">${v.infinitive}</div>
    <div class="verb-english">${v.english}</div>
    <div class="verb-ipa ipa">${v.ipa}</div>
    <div class="verb-meta">
      <span class="meta-tag ${typeClass}">${v.type}</span>
      <span class="meta-tag tag--aux">aux: ${v.aux}</span>
    </div>
    ${v.note ? `<div class="note-box"><strong>Note</strong>${v.note}</div>` : ''}
    <div class="tense-grid">
      ${renderTenseBlock('Present Tense', 'tegenwoordige tijd', v.present)}
      ${renderTenseBlock('Simple Past', 'verleden tijd', v.past)}
    </div>
    <div class="tense-block tense-block--narrow">
      <div class="tense-header">
        <span class="tense-name">Perfect Tense</span>
        <span class="tense-note">voltooid tegenwoordige tijd</span>
      </div>
      <div class="conj-row">
        <span class="conj-pronoun">ik ${v.aux}</span>
        <span class="conj-form">${v.participle}</span>
        <span class="conj-ipa ipa">${v.participle_ipa}</span>
      </div>
      <div class="conj-row conj-row--tip">
        <span class="conj-pronoun tip-label">tip</span>
        <span class="conj-tip">Uses ${v.aux === 'zijn' ? '🚶 zijn (motion/state)' : '📦 hebben (most verbs)'}</span>
        <span></span>
      </div>
    </div>
  `
}

function renderTenseBlock(name, dutch, rows) {
  return `
    <div class="tense-block">
      <div class="tense-header">
        <span class="tense-name">${name}</span>
        <span class="tense-note">${dutch}</span>
      </div>
      ${rows.map(r => `
        <div class="conj-row">
          <span class="conj-pronoun">${r.pronoun}</span>
          <span class="conj-form">${r.form}</span>
          <span class="conj-ipa ipa">${r.ipa}</span>
        </div>
      `).join('')}
    </div>
  `
}

// ─── Quiz view ────────────────────────────────────────────────────────────────

function startQuiz() {
  const v = VERBS[state.verb]
  const qs = []

  v.present.forEach(r => qs.push({ tense: 'present', ...r, infinitive: v.infinitive, english: v.english }))
  v.past.forEach(r    => qs.push({ tense: 'past',    ...r, infinitive: v.infinitive, english: v.english }))
  qs.push({ tense: 'participle', pronoun: `${v.aux} + ?`, form: v.participle, ipa: v.participle_ipa, infinitive: v.infinitive, english: v.english })

  state.quiz = { questions: shuffle(qs), index: 0, score: 0, streak: 0, bestStreak: 0, answered: false }
  renderQuizQuestion()
}

function renderQuizQuestion() {
  const { questions, index, score, streak } = state.quiz

  if (index >= questions.length) {
    showQuizResults()
    return
  }

  const q = questions[index]
  const tenseLabel = { present: 'present tense', past: 'simple past', participle: 'past participle' }[q.tense]

  getEl('quiz-view').innerHTML = `
    <div class="quiz-area">
      <div class="quiz-score-bar">
        <span>Score: <strong class="accent">${score}</strong></span>
        <span>Streak: <strong class="accent">${streak}</strong> 🔥</span>
        <span>Question ${index + 1} of ${questions.length}</span>
      </div>
      <div class="quiz-prompt">${q.infinitive}</div>
      <div class="quiz-context">${q.pronoun} — ${tenseLabel} ("${q.english}")</div>
      <input
        id="quiz-input"
        class="quiz-input"
        placeholder="type conjugation..."
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
      >
      <div class="quiz-ipa-hint ipa">${q.ipa}</div>
      <button id="quiz-submit" class="quiz-submit">Check →</button>
      <div id="quiz-feedback" class="quiz-feedback"></div>
      <button id="quiz-next" class="quiz-next-btn" style="display:none">Next question →</button>
    </div>
  `

  const input = getEl('quiz-input')
  const submit = getEl('quiz-submit')
  const next = getEl('quiz-next')

  input.focus()
  input.addEventListener('keydown', e => { if (e.key === 'Enter') doCheck() })
  submit.addEventListener('click', doCheck)
  next.addEventListener('click', () => {
    state.quiz.index++
    renderQuizQuestion()
  })

  function doCheck() {
    if (state.quiz.answered) return
    state.quiz.answered = true
    input.disabled = true

    const correct = checkAnswer(input.value, q.form)
    const fb = getEl('quiz-feedback')

    if (correct) {
      state.quiz.score++
      state.quiz.streak++
      state.quiz.bestStreak = Math.max(state.quiz.bestStreak, state.quiz.streak)
      input.classList.add('correct')
      fb.className = 'quiz-feedback correct-fb show'
      fb.textContent = `✓ Correct! ${q.ipa}`
    } else {
      state.quiz.streak = 0
      input.classList.add('wrong')
      fb.className = 'quiz-feedback wrong-fb show'
      fb.textContent = `✗ The answer is "${q.form}" ${q.ipa}`
    }

    next.style.display = 'inline-block'
  }
}

function showQuizResults() {
  const { score, questions, bestStreak } = state.quiz
  const pct = Math.round((score / questions.length) * 100)
  saveConjResult(state.verb, score, questions.length, bestStreak)
  renderSidebarBadges()
  getEl('quiz-view').innerHTML = `
    <div class="quiz-area">
      <div class="results-emoji">${pct >= 80 ? '🏆' : pct >= 60 ? '⭐' : '📚'}</div>
      <div class="results-title">${pct >= 80 ? 'Geweldig!' : pct >= 60 ? 'Goed gedaan!' : 'Blijf oefenen!'}</div>
      <div class="results-score">${score} / ${questions.length} (${pct}%)</div>
      <div style="margin-top:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap">
        <button class="quiz-submit" id="quiz-retry">Try again</button>
      </div>
    </div>
  `
  getEl('quiz-retry').addEventListener('click', startQuiz)
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function bindSidebar() {
  document.querySelectorAll('.verb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.verb-btn').forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      state.verb = btn.dataset.verb

      if (state.mode === 'reference') renderReference()
      if (state.mode === 'quiz') startQuiz()
    })
  })
}

// ─── Mode pills ───────────────────────────────────────────────────────────────

function bindModePills() {
  document.querySelectorAll('.mode-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach(p => p.classList.remove('active'))
      pill.classList.add('active')
      state.mode = pill.dataset.mode

      getEl('reference-view').style.display = state.mode === 'reference' ? '' : 'none'
      getEl('quiz-view').style.display      = state.mode === 'quiz'      ? '' : 'none'
      getEl('rules-view').style.display     = state.mode === 'rules'     ? '' : 'none'

      if (state.mode === 'reference') renderReference()
      if (state.mode === 'quiz') startQuiz()
    })
  })
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getEl(id) { return document.getElementById(id) }

function renderSidebarBadges() {
  const progress = getConjProgress()
  document.querySelectorAll('.verb-btn[data-verb]').forEach(btn => {
    const key = btn.dataset.verb
    const prev = progress[key]
    btn.querySelector('.verb-progress-badge')?.remove()
    if (prev) {
      const badge = document.createElement('span')
      badge.className = 'verb-progress-badge'
      badge.textContent = `${prev.bestScore}%`
      btn.appendChild(badge)
    }
  })
}

// ─── HTML shell ───────────────────────────────────────────────────────────────

function buildShell() {
  const sidebarGroups = Object.entries(VERB_GROUPS).map(([groupKey, verbKeys]) => {
    const groupLabel = { core: 'Core / Auxiliary', modals: 'Modal Verbs', regular: 'Regular Verbs', strong: 'Strong / Irregular' }[groupKey]
    const buttons = verbKeys.map(key => {
      const v = VERBS[key]
      const tagClass = v.type === 'regular' ? '' : ' verb-tag--irreg'
      const tagLabel = v.type === 'regular' ? 'reg' : 'irreg'
      const isFirst = key === 'zijn'
      return `<button class="verb-btn${isFirst ? ' active' : ''}" data-verb="${key}">
        ${key} <span class="verb-tag${tagClass}">${tagLabel}</span>
      </button>`
    }).join('')
    return `<div class="sidebar-section"><div class="sidebar-label">${groupLabel}</div>${buttons}</div>`
  }).join('')

  return `
    <div class="conj-header">
      <div class="conj-header__left">
        <div class="logo">Verb <span>Conjugator</span></div>
        <div class="logo-sub">Dutch Grammar Trainer — with IPA</div>
      </div>
    </div>

    <div class="mode-strip">
      <button class="mode-pill active" data-mode="reference">📖 Reference</button>
      <button class="mode-pill" data-mode="quiz">✏️ Quiz Me</button>
      <button class="mode-pill" data-mode="rules">📐 Rules</button>
    </div>

    <div class="conj-layout">
      <aside class="sidebar">
        ${sidebarGroups}
      </aside>

      <main class="conj-main">
        <div id="reference-view"></div>
        <div id="quiz-view" style="display:none"></div>
        <div id="rules-view" style="display:none">
          ${buildRulesHTML()}
        </div>
      </main>
    </div>
  `
}

function buildRulesHTML() {
  const rules = [
    {
      title: 'The Infinitive → Stem',
      body: "Every Dutch verb conjugation starts from the <strong>stem</strong>. Find it by removing <em>-en</em> from the infinitive. Then apply spelling rules.",
      examples: ['werken → <em>werk</em>', 'lopen → <em>loop</em>', 'leven → <em>leef</em> (v→f)'],
    },
    {
      title: 'Present Tense (Tegenwoordige Tijd)',
      body: "Add endings to the stem. The <em>jij/je</em> form drops the -t when it precedes the verb (inversion). Memorise this — it causes endless confusion.",
      examples: ['ik → <em>stem</em>', 'jij → <em>stem+t</em>', 'hij/zij → <em>stem+t</em>', 'wij/jullie/zij → <em>infinitive</em>'],
      extra: "⚠️ Inversion rule: <em>Werk jij hier?</em> (not <em>werkt</em>) — the -t drops when jij/je follows the verb."
    },
    {
      title: 'Spelling Rules',
      body: "Dutch maintains long/short vowel sounds through spelling changes when adding endings:",
      examples: ['lopen → <em>loop</em> (not lop)', 'leven → <em>leef</em> (v→f at end)', 'reizen → <em>reis</em> (z→s at end)', 'zitten → <em>zit</em> (drop double consonant)'],
    },
    {
      title: 'Simple Past (Verleden Tijd)',
      body: "Regular verbs add <em>-te/-ten</em> or <em>-de/-den</em> to the stem. Use the <strong>'t kofschip</strong> rule — if the stem ends in t, k, f, s, ch, p → use -te. Otherwise -de.",
      examples: ['werk → <em>werkte</em> (k in kofschip)', 'leven → leef → <em>leefde</em>'],
    },
    {
      title: "Perfect Tense (Voltooid Tegenwoordige Tijd)",
      body: "Formed with <em>hebben</em> or <em>zijn</em> + past participle. The participle is usually <em>ge- + stem + -d/t</em>. Motion/state-change verbs use <em>zijn</em>.",
      examples: ['ik heb <em>gewerkt</em>', 'ik ben <em>gelopen</em>', 'ik heb <em>gezien</em>'],
    },
    {
      title: "'t Kofschip Mnemonic",
      body: "To remember which consonants take <em>-te</em> (not <em>-de</em>), use the word <strong>'t kofschip</strong> (the cargo ship): <strong>t, k, f, s, ch, p</strong>.",
      examples: ['stem ends in <em>t/k/f/s/ch/p</em> → -te', 'stem ends in other → <em>-de</em>'],
    },
  ]

  return `<div class="rule-section">
    <h2 class="rules-heading">Conjugation Rules</h2>
    ${rules.map((r, i) => `
      <div class="rule-card">
        <h3 class="rule-title">
          <span class="rule-num">${i + 1}</span>
          ${r.title}
        </h3>
        <p class="rule-body">${r.body}</p>
        <div class="rule-examples">
          ${r.examples.map(e => `<span class="rex">${e}</span>`).join('')}
        </div>
        ${r.extra ? `<p class="rule-extra">${r.extra}</p>` : ''}
      </div>
    `).join('')}
  </div>`
}
