/**
 * Vocabulary quiz component
 *
 * Reads from src/data/vocabulary.js
 * Manages its own state; renders into #app.
 */

import { VOCAB, VOCAB_CATEGORY_ORDER, CHEAT_SHEET } from '../data/vocabulary.js'
import { shuffle } from '../utils.js'
import { saveQuizResult, getQuizProgress } from '../store.js'

// ─── State ───────────────────────────────────────────────────────────────────

const state = {
  category: 'basics',
  questions: [],
  currentIndex: 0,
  score: 0,
  totalAnswered: 0,
  answered: false,
}

// ─── Init ─────────────────────────────────────────────────────────────────────

export function initQuiz(containerId = 'app') {
  const container = document.getElementById(containerId)
  if (!container) throw new Error(`#${containerId} not found`)
  container.innerHTML = buildShell()
  bindModeButtons()
  renderModeBadges()
  startQuiz('basics')
}

// ─── Quiz flow ────────────────────────────────────────────────────────────────

function startQuiz(categoryKey) {
  state.category = categoryKey
  state.questions = shuffle([...VOCAB[categoryKey].items])
  state.currentIndex = 0
  state.score = 0
  state.totalAnswered = 0
  state.answered = false

  getEl('results').classList.remove('show')
  getEl('quiz-card').style.display = ''
  updateScore()
  renderQuestion()
}

function renderQuestion() {
  const cat = VOCAB[state.category]
  const q = state.questions[state.currentIndex]
  const total = state.questions.length

  getEl('question-label').textContent =
    `${cat.label} — Question ${state.currentIndex + 1} of ${total}`
  getEl('question-text').textContent = q.dutch
  getEl('question-hint').textContent = cat.hint
  getEl('question-ipa').textContent = q.ipa || ''

  // Progress bar
  const pct = (state.currentIndex / total) * 100
  getEl('progress-fill').style.width = `${pct}%`

  // Options
  const opts = shuffle([...q.options])
  const grid = getEl('options-grid')
  grid.innerHTML = ''
  const letters = ['A', 'B', 'C', 'D']

  opts.forEach((opt, i) => {
    const btn = document.createElement('button')
    btn.className = 'option-btn'
    btn.dataset.value = opt
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`
    btn.addEventListener('click', () => selectAnswer(btn, opt, q.english))
    grid.appendChild(btn)
  })

  // Reset feedback
  getEl('feedback').className = 'feedback'
  getEl('next-btn').className = 'next-btn'
  state.answered = false
}

function selectAnswer(btn, chosen, correct) {
  if (state.answered) return
  state.answered = true

  const allBtns = getEl('options-grid').querySelectorAll('.option-btn')
  allBtns.forEach(b => {
    b.disabled = true
    if (b.dataset.value === correct) b.classList.add('correct')
  })

  const isCorrect = chosen === correct
  if (isCorrect) {
    btn.classList.add('correct')
    state.score++
  } else {
    btn.classList.add('wrong')
  }

  state.totalAnswered++
  updateScore()

  const q = state.questions[state.currentIndex]
  const fb = getEl('feedback')
  const fbTitle = fb.querySelector('.feedback-title')
  const fbDetail = fb.querySelector('.feedback-detail')

  if (isCorrect) {
    fb.className = 'feedback correct-fb show'
    fbTitle.textContent = '✓ Correct!'
  } else {
    fb.className = 'feedback wrong-fb show'
    fbTitle.textContent = `✗ The answer is "${correct}"`
  }
  fbDetail.textContent = q.note

  getEl('next-btn').className = 'next-btn show'
}

function nextQuestion() {
  state.currentIndex++
  if (state.currentIndex >= state.questions.length) {
    showResults()
    return
  }
  renderQuestion()
}

function showResults() {
  getEl('quiz-card').style.display = 'none'
  getEl('progress-fill').style.width = '100%'

  const pct = Math.round((state.score / state.questions.length) * 100)
  const results = getEl('results')

  const grades = [
    { min: 90, emoji: '🏆', title: 'Uitstekend!',    msg: "Excellent! You have a clear knack for this. Keep going." },
    { min: 70, emoji: '⭐', title: 'Goed gedaan!',   msg: "Good work! A few slipped through but your foundation is solid." },
    { min: 50, emoji: '📚', title: 'Niet slecht!',   msg: "Not bad! Check the cheat sheet and try again." },
    { min: 0,  emoji: '🌱', title: 'Blijf oefenen!', msg: "Keep practising — every Dutch speaker started here." },
  ]
  const grade = grades.find(g => pct >= g.min)

  results.innerHTML = `
    <div class="results-emoji">${grade.emoji}</div>
    <div class="results-title">${grade.title}</div>
    <div class="results-score">${state.score} / ${state.questions.length} correct (${pct}%)</div>
    <div class="results-message">${grade.msg}</div>
    <div class="results-actions">
      <button class="results-btn primary" id="retry-btn">Try again</button>
      <button class="results-btn secondary" id="next-topic-btn">Next topic →</button>
    </div>
  `
  results.classList.add('show')

  saveQuizResult(state.category, state.score, state.questions.length)
  renderModeBadges()

  document.getElementById('retry-btn').addEventListener('click', () => startQuiz(state.category))
  document.getElementById('next-topic-btn').addEventListener('click', () => {
    const idx = VOCAB_CATEGORY_ORDER.indexOf(state.category)
    const next = VOCAB_CATEGORY_ORDER[(idx + 1) % VOCAB_CATEGORY_ORDER.length]
    setActiveMode(next)
    startQuiz(next)
  })
}

// ─── Cheat sheet ──────────────────────────────────────────────────────────────

function renderCheatSheet() {
  getEl('quiz-card').style.display = 'none'
  getEl('results').classList.remove('show')

  const cs = getEl('cheatsheet')
  cs.style.display = ''
  cs.innerHTML = `
    <h3 class="cheatsheet-title">Essential Dutch — Quick Reference</h3>
    <div class="cheatsheet-grid">
      ${CHEAT_SHEET.map(item => `
        <div class="cheat-item">
          <span class="cheat-dutch">${item.dutch}</span>
          <span class="cheat-english">${item.english}</span>
        </div>
      `).join('')}
    </div>
  `
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function updateScore() {
  getEl('score-display').textContent =
    `Score: ${state.score} / ${state.totalAnswered}`
}

function renderModeBadges() {
  const progress = getQuizProgress()
  document.querySelectorAll('.mode-btn[data-mode]').forEach(btn => {
    const key = btn.dataset.mode
    const prev = progress[key]
    btn.querySelector('.mode-btn-badge')?.remove()
    if (prev) {
      const badge = document.createElement('span')
      badge.className = 'mode-btn-badge'
      badge.textContent = `${prev.bestScore}%`
      btn.appendChild(badge)
    }
  })
}

function getEl(id) {
  return document.getElementById(id)
}

function setActiveMode(key) {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === key)
  })
}

function bindModeButtons() {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode
      setActiveMode(mode)
      getEl('cheatsheet').style.display = 'none'
      getEl('quiz-card').style.display = ''
      getEl('results').classList.remove('show')

      if (mode === 'cheatsheet') {
        renderCheatSheet()
      } else {
        startQuiz(mode)
      }
    })
  })
}

// ─── HTML shell ───────────────────────────────────────────────────────────────

function buildShell() {
  const modeButtons = [
    { key: 'basics',      label: '🏠 Basics'    },
    { key: 'numbers',     label: '🔢 Numbers'   },
    { key: 'phrases',     label: '💬 Phrases'   },
    { key: 'grammar',     label: '📐 Grammar'   },
    { key: 'colours',     label: '🎨 Colours'   },
    { key: 'cheatsheet',  label: '📋 Cheat Sheet'},
  ].map(({ key, label }) =>
    `<button class="mode-btn${key === 'basics' ? ' active' : ''}" data-mode="${key}">${label}</button>`
  ).join('')

  return `
    <div class="quiz-header">
      <div class="quiz-header__title">
        <div class="logo">Neder<span>lands</span></div>
        <div class="logo-sub">Vocabulary Quiz</div>
      </div>
      <div id="score-display" class="score-display">Score: 0 / 0</div>
    </div>

    <div class="mode-bar">${modeButtons}</div>

    <div class="quiz-main">
      <div class="progress-bar">
        <div id="progress-fill" class="progress-fill"></div>
      </div>

      <div id="quiz-card" class="question-card">
        <div id="question-label" class="question-label"></div>
        <div id="question-text" class="question-text"></div>
        <div id="question-hint" class="question-hint"></div>
        <div id="question-ipa" class="question-ipa ipa"></div>
        <div id="options-grid" class="options-grid"></div>
        <div id="feedback" class="feedback">
          <div class="feedback-title"></div>
          <div class="feedback-detail"></div>
        </div>
        <button id="next-btn" class="next-btn" onclick="">Next question →</button>
      </div>

      <div id="results" class="results-screen"></div>
      <div id="cheatsheet" class="cheatsheet" style="display:none"></div>
    </div>
  `
}

// Wire up next button via event delegation (avoids inline onclick in generated HTML)
document.addEventListener('click', e => {
  if (e.target.id === 'next-btn' || e.target.closest('#next-btn')) {
    nextQuestion()
  }
})
