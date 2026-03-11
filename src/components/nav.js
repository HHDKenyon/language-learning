/**
 * Renders the shared site navigation bar and injects it into the page.
 *
 * Call `initNav(currentPage)` from each page's entry script, passing
 * one of: 'quiz' | 'pronunciation' | 'conjugation'
 *
 * The nav is inserted as the first child of <body>.
 */

const LINKS = [
  { key: 'quiz',          href: '/quiz.html',          label: 'Vocabulary Quiz' },
  { key: 'pronunciation', href: '/pronunciation.html',  label: 'Pronunciation'   },
  { key: 'conjugation',   href: '/conjugation.html',   label: 'Conjugation'     },
]

export function initNav(currentPage) {
  const nav = document.createElement('nav')
  nav.className = 'site-nav'
  nav.setAttribute('aria-label', 'Site navigation')

  const logo = document.createElement('a')
  logo.className = 'site-nav__logo'
  logo.href = '/index.html'
  logo.innerHTML = 'Neder<span>lands</span>'
  nav.appendChild(logo)

  for (const link of LINKS) {
    const a = document.createElement('a')
    a.className = 'site-nav__link' + (link.key === currentPage ? ' active' : '')
    a.href = link.href
    a.textContent = link.label
    if (link.key === currentPage) a.setAttribute('aria-current', 'page')
    nav.appendChild(a)
  }

  document.body.prepend(nav)
}
