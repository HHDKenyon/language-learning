import { initNav } from '../components/nav.js'

initNav(null)  // no active link on the homepage

const app = document.getElementById('app')
app.innerHTML = `
  <div class="home-hero">
    <div class="flag-stripe"></div>
    <div class="hero-content">
      <h1 class="hero-title">Neder<span>lands</span></h1>
      <p class="hero-sub">Dutch language learning tools — vocabulary, pronunciation, and grammar</p>
      <nav class="hero-cards" aria-label="Tools">
        <a class="hero-card" href="/quiz.html">
          <div class="hero-card__icon">🃏</div>
          <div class="hero-card__title">Vocabulary Quiz</div>
          <div class="hero-card__desc">Five categories — basics, numbers, phrases, grammar, and colours. Multiple choice with IPA and explanatory notes.</div>
        </a>
        <a class="hero-card" href="/pronunciation.html">
          <div class="hero-card__icon">🔤</div>
          <div class="hero-card__title">Pronunciation Guide</div>
          <div class="hero-card__desc">Every Dutch sound with full IPA transcription. Consonants, vowels, diphthongs, stress and rhythm.</div>
        </a>
        <a class="hero-card" href="/conjugation.html">
          <div class="hero-card__icon">📐</div>
          <div class="hero-card__title">Verb Conjugation</div>
          <div class="hero-card__desc">Reference tables and a type-in quiz for 16 verbs. Present, past, and perfect tense with IPA for every form.</div>
        </a>
      </nav>
    </div>
  </div>
`
