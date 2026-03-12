/**
 * Persistent progress store — backed by localStorage.
 *
 * Keys:
 *   nl-quiz-progress        – vocabulary quiz results per category
 *   nl-conjugation-progress – conjugation quiz results per verb
 */

const QUIZ_KEY = 'nl-quiz-progress'
const CONJ_KEY = 'nl-conjugation-progress'

// ─── Vocabulary quiz ──────────────────────────────────────────────────────────

export function getQuizProgress() {
  try { return JSON.parse(localStorage.getItem(QUIZ_KEY)) || {} } catch { return {} }
}

/**
 * Save the result of a completed vocabulary quiz round.
 * @param {string} categoryKey  e.g. 'basics'
 * @param {number} score        number of correct answers
 * @param {number} total        total questions
 */
export function saveQuizResult(categoryKey, score, total) {
  const progress = getQuizProgress()
  const prev = progress[categoryKey] || { attempts: 0, bestScore: 0 }
  const pct = Math.round((score / total) * 100)
  progress[categoryKey] = {
    attempts: prev.attempts + 1,
    bestScore: Math.max(prev.bestScore, pct),
    lastScore: pct,
  }
  try { localStorage.setItem(QUIZ_KEY, JSON.stringify(progress)) } catch { /* storage full */ }
}

// ─── Conjugation quiz ─────────────────────────────────────────────────────────

export function getConjProgress() {
  try { return JSON.parse(localStorage.getItem(CONJ_KEY)) || {} } catch { return {} }
}

/**
 * Save the result of a completed conjugation quiz round.
 * @param {string} verbKey      e.g. 'zijn'
 * @param {number} score        number of correct answers
 * @param {number} total        total questions
 * @param {number} bestStreak   longest streak achieved in this round
 */
export function saveConjResult(verbKey, score, total, bestStreak) {
  const progress = getConjProgress()
  const prev = progress[verbKey] || { attempts: 0, bestScore: 0, bestStreak: 0 }
  const pct = Math.round((score / total) * 100)
  progress[verbKey] = {
    attempts: prev.attempts + 1,
    bestScore: Math.max(prev.bestScore, pct),
    lastScore: pct,
    bestStreak: Math.max(prev.bestStreak, bestStreak),
  }
  try { localStorage.setItem(CONJ_KEY, JSON.stringify(progress)) } catch { /* storage full */ }
}
