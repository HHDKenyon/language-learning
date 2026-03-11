/**
 * Shared utility functions
 */

/**
 * Shuffle an array in-place using Fisher-Yates.
 * Returns the same array (mutated).
 */
export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Normalise a user-typed answer for comparison:
 * - lowercase
 * - trim whitespace
 * - collapse internal whitespace
 */
export function normaliseAnswer(str) {
  return str.toLowerCase().trim().replace(/\s+/g, ' ')
}

/**
 * Check whether a user answer matches any of the accepted forms for a question.
 * Accepted forms are separated by ' / ' in the data.
 *
 * @param {string} userInput  — raw string typed by the user
 * @param {string} acceptedForms — e.g. 'wilt / wil' or 'was'
 * @returns {boolean}
 */
export function checkAnswer(userInput, acceptedForms) {
  const normalised = normaliseAnswer(userInput)
  return acceptedForms
    .split('/')
    .map(f => normaliseAnswer(f))
    .includes(normalised)
}

/**
 * Add an event listener and return a cleanup function.
 * Useful for components that need to remove their listeners.
 */
export function on(el, event, handler) {
  el.addEventListener(event, handler)
  return () => el.removeEventListener(event, handler)
}

/**
 * Create a DOM element with optional attributes and children.
 *
 * @param {string} tag
 * @param {Object} attrs  — key/value pairs (use 'className' not 'class')
 * @param {...(Node|string)} children
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') node.className = v
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v)
    else node.setAttribute(k, v)
  }
  for (const child of children) {
    node.append(typeof child === 'string' ? document.createTextNode(child) : child)
  }
  return node
}
