// Helpers for writing course content.

// A multiple-choice question. `answer` is the index of the right option.
// Backticks in prompts, options and explanations become code.
export const q = (prompt, options, answer, why, skill) => ({ prompt, options, answer, why, skill });

// A question that comes with a reading passage.
export const qp = (passage, prompt, options, answer, why, skill) => ({ passage, prompt, options, answer, why, skill });

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// A code block for lesson bodies.
export const code = s => `<pre><code>${escapeHtml(String(s).replace(/^\n+|\s+$/g, ''))}</code></pre>`;

// Inline code for lesson bodies.
export const c = s => `<code>${escapeHtml(s)}</code>`;

// A highlighted note. kind: 'tip' | 'info' | 'warn'
export const note = (kind, html) => `<div class="callout callout--${kind}"><p>${html}</p></div>`;
