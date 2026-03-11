import { initNav } from '../components/nav.js'
// TODO: extract pronunciation guide into a component (src/components/pronunciation.js)
// For now, the page renders directly from the data.
import { CONSONANTS, VOWELS, STRESS_RULES, IPA_REFERENCE } from '../data/pronunciation.js'

initNav('pronunciation')

const app = document.getElementById('app')

// Tab state
let activeTab = 'consonants'

app.innerHTML = buildShell()
bindTabs()
renderTab('consonants')

function buildShell() {
  return `
    <div class="pron-header">
      <div>
        <div class="logo">Dutch <em>Pronunciation</em></div>
        <div class="logo-sub">with IPA — International Phonetic Alphabet</div>
      </div>
      <div class="logo-sub" style="text-align:right">click any card to expand</div>
    </div>

    <nav class="tab-nav" aria-label="Pronunciation sections">
      <button class="tab active" data-tab="consonants">Consonants</button>
      <button class="tab" data-tab="vowels">Vowels</button>
      <button class="tab" data-tab="stress">Stress & Rhythm</button>
      <button class="tab" data-tab="iparef">IPA Reference</button>
    </nav>

    <div class="pron-main">
      <div id="tab-content"></div>
    </div>
  `
}

function bindTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'))
      tab.classList.add('active')
      renderTab(tab.dataset.tab)
    })
  })
}

function renderTab(tabKey) {
  activeTab = tabKey
  const content = document.getElementById('tab-content')

  switch (tabKey) {
    case 'consonants': content.innerHTML = renderConsonants(); break
    case 'vowels':     content.innerHTML = renderVowels();     break
    case 'stress':     content.innerHTML = renderStress();     break
    case 'iparef':     content.innerHTML = renderIpaRef();     break
  }

  // Bind expand/collapse on sound cards
  content.querySelectorAll('.sound-card').forEach(card => {
    card.addEventListener('click', () => {
      const wasExpanded = card.classList.contains('expanded')
      content.querySelectorAll('.sound-card').forEach(c => c.classList.remove('expanded'))
      if (!wasExpanded) card.classList.add('expanded')
    })
  })
}

function soundCard(s) {
  const diffClass = { easy: 'tag--easy', medium: 'tag--medium', hard: 'tag--hard' }[s.difficulty]
  const diffLabel = { easy: 'easy', medium: 'manageable', hard: 'challenging' }[s.difficulty]

  return `
    <div class="sound-card" tabindex="0" role="button" aria-expanded="false">
      <div class="sound-header">
        <div class="sound-letter">${s.letter}</div>
        <div class="ipa-symbol ipa">${s.ipa}</div>
        <div class="sound-label">${s.label}</div>
      </div>
      <div class="sound-desc">${s.description}</div>
      <div class="sound-examples">
        ${s.examples.map(e => `
          <div class="example-row">
            <span class="ex-dutch">${e.dutch}</span>
            <span class="ex-ipa ipa">${e.ipa}</span>
            <span class="ex-english">${e.english}</span>
          </div>
        `).join('')}
        ${s.tip ? `<p class="sound-tip">💡 ${s.tip}</p>` : ''}
      </div>
      <span class="tip-tag ${diffClass}">${diffLabel}</span>
    </div>
  `
}

function renderConsonants() {
  return `
    <div class="ipa-intro">
      <div class="ipa-intro-icon">🔤</div>
      <div>
        <h3>What is IPA?</h3>
        <p>The International Phonetic Alphabet gives every sound in every language a unique symbol. Once you learn it, you can read pronunciation for any word in any language's dictionary.</p>
        <div class="ipa-key">
          <span><strong>/slashes/</strong> = phoneme (broad)</span>
          <span><strong>[brackets]</strong> = precise phonetic detail</span>
          <span><strong>ˈ</strong> = stress on next syllable</span>
          <span><strong>ː</strong> = long vowel</span>
        </div>
      </div>
    </div>
    <section>
      <h2 class="section-heading">The Hard Ones First</h2>
      <p class="section-note">These sounds don't exist in English — worth mastering early</p>
      <div class="sound-grid">${CONSONANTS.hard.map(soundCard).join('')}</div>
    </section>
    <section>
      <h2 class="section-heading">Familiar but Shifted</h2>
      <p class="section-note">These look like English consonants but behave slightly differently</p>
      <div class="sound-grid">${CONSONANTS.familiar.map(soundCard).join('')}</div>
    </section>
  `
}

function renderVowels() {
  return `
    <div class="callout">
      <span class="callout-icon">💡</span>
      <span>Dutch vowels are <strong>pure and steady</strong> — unlike English vowels which often drift (e.g. "say" starts /e/ but glides to /ɪ/). Keep your lips and tongue still throughout the vowel sound.</span>
    </div>
    <section>
      <h2 class="section-heading">Long Vowels</h2>
      <p class="section-note">Dutch marks long vowels by doubling letters (aa, ee, oo) or in open syllables</p>
      <div class="sound-grid">${VOWELS.long.map(soundCard).join('')}</div>
    </section>
    <section>
      <h2 class="section-heading">Short Vowels</h2>
      <p class="section-note">Shorter, more clipped — often in closed syllables</p>
      <div class="sound-grid">${VOWELS.short.map(soundCard).join('')}</div>
    </section>
  `
}

function renderStress() {
  return `
    <section class="stress-section">
      <h2 class="section-heading">Stress & Rhythm</h2>
      <p class="section-note">Where you put the emphasis — getting this right makes you sound much more natural</p>
      ${STRESS_RULES.map(r => `
        <div class="stress-box">
          <h4>${r.title}</h4>
          <p>${r.explanation}</p>
          <div class="stress-examples">
            ${r.examples.map(e => `<span class="stress-ex ipa">${e}</span>`).join('')}
          </div>
        </div>
      `).join('')}
      <div class="callout" style="margin-top:1.5rem">
        <span class="callout-icon">🎵</span>
        <span><strong>Rhythm tip:</strong> Dutch has stress-timed rhythm like English — stressed syllables fall at roughly equal intervals. The <em>-en</em> endings you see everywhere? Nearly silent. <em>lopen</em> ≈ "LOH-puh", not "LOH-pen".</span>
      </div>
    </section>
  `
}

function renderIpaRef() {
  const tableRows = (rows) => rows.map(r => `
    <tr>
      <td class="sym ipa">${r.symbol}</td>
      <td>${r.example}</td>
      <td class="approx">${r.approx}</td>
      <td class="note-col">${r.note}</td>
    </tr>
  `).join('')

  return `
    <section>
      <h2 class="section-heading">IPA Quick Reference</h2>
      <p class="section-note">All IPA symbols used in Dutch, with English approximations</p>

      <h3 class="ref-subhead">Consonants</h3>
      <table class="ipa-table">
        <thead><tr><th>Symbol</th><th>Example</th><th>Approximate</th><th>Notes</th></tr></thead>
        <tbody>${tableRows(IPA_REFERENCE.consonants)}</tbody>
      </table>

      <h3 class="ref-subhead" style="margin-top:2rem">Vowels</h3>
      <table class="ipa-table">
        <thead><tr><th>Symbol</th><th>Example</th><th>Approximate</th><th>Notes</th></tr></thead>
        <tbody>${tableRows(IPA_REFERENCE.vowels)}</tbody>
      </table>
    </section>
  `
}
