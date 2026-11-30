// Web Development: HTML, CSS and JavaScript. One semester, 16 lessons.
import { q, code, c, note } from '../author.js';

const lessons = {};

/* ═════════ Unit 1: HTML Foundations ═════════ */

lessons.w1 = {
  minutes: 45,
  objectives: [
    'Explain what happens when you visit a website',
    'Describe the jobs of HTML, CSS and JavaScript',
    'Write a complete HTML document from scratch',
  ],
  body: `
    <h2>What happens when you visit a website</h2>
    <p>When you type an address like ${c('diamondhub.app')} into a browser, your browser sends a <strong>request</strong> across the internet to a computer called a <strong>server</strong>. The server sends back files, and your browser turns those files into the page you see. This back-and-forth uses a set of rules called <strong>HTTP</strong> (or HTTPS when the connection is encrypted).</p>
    <p>Almost every page is built from three languages, each with its own job:</p>
    <ul>
      <li><strong>HTML</strong> (HyperText Markup Language) is the structure and content: headings, paragraphs, images, links.</li>
      <li><strong>CSS</strong> (Cascading Style Sheets) is the look: colors, fonts, spacing and layout.</li>
      <li><strong>JavaScript</strong> is the behavior: what happens when you click, type or scroll.</li>
    </ul>
    <p>Think of a house. HTML is the frame and the rooms, CSS is the paint and furniture, and JavaScript is the electricity that makes things switch on.</p>
    <h2>Elements and tags</h2>
    <p>HTML is made of <strong>elements</strong>. Most elements have an opening tag, some content, and a closing tag with a slash:</p>
    ${code('<p>This is a paragraph.</p>')}
    <p>Tags can carry extra information called <strong>attributes</strong>, written inside the opening tag as ${c('name="value"')}. A few elements, like ${c('<img>')} and ${c('<br>')}, have no content and no closing tag. These are called <strong>void elements</strong>.</p>
    <h2>The shape of every HTML page</h2>
    ${code(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>This is my first web page.</p>
  </body>
</html>`)}
    <ul>
      <li>${c('<!DOCTYPE html>')} tells the browser this is a modern HTML page.</li>
      <li>${c('<html lang="en">')} wraps the whole page and says it is written in English, which helps screen readers pronounce it correctly.</li>
      <li>${c('<head>')} holds information <em>about</em> the page. The ${c('<title>')} shows in the browser tab.</li>
      <li>${c('<body>')} holds everything visitors actually see.</li>
    </ul>
    ${note('tip', `Indent elements that sit inside other elements. The browser doesn't care, but it makes your code far easier to read. You can also leave notes in HTML with comments: ${c('<!-- like this -->')}. Comments never show on the page.`)}
  `,
  vocab: [
    ['Server', 'A computer that stores website files and sends them to browsers that ask for them.'],
    ['Element', 'A piece of an HTML page, usually an opening tag, content and a closing tag.'],
    ['Attribute', 'Extra information on an element, written as name="value" in the opening tag.'],
    ['Void element', 'An element with no content and no closing tag, such as <img> or <br>.'],
  ],
  tryIt: { html: '<h1>Hello, world!</h1>\n<p>Change this text and watch the preview.</p>\n<!-- Try adding another paragraph below -->\n' },
  quiz: [
    q('Which language controls the structure and content of a web page?', ['CSS', 'HTML', 'JavaScript', 'HTTP'], 1, 'HTML gives a page its structure: headings, paragraphs, images and links.', 'HTML'),
    q('Where does the text inside `<title>` appear?', ['As the biggest heading on the page', 'In the browser tab', 'At the bottom of the page', 'Nowhere; it is a comment'], 1, 'The title shows in the browser tab and in search results, not on the page itself.', 'HTML'),
    q('Which part of an HTML document holds the content visitors see?', ['`<head>`', '`<meta>`', '`<body>`', '`<!DOCTYPE html>`'], 2, 'Everything visible goes in the body. The head holds information about the page.', 'HTML'),
    q('In `<img src="cat.jpg">`, what is `src="cat.jpg"`?', ['A tag', 'An attribute', 'A comment', 'A closing tag'], 1, 'Attributes add information to an element and go inside the opening tag.', 'HTML'),
    q('What does a server do when your browser requests a page?', ['It draws the page on your screen', 'It sends back the files that make up the page', 'It runs your keyboard and mouse', 'It turns CSS into HTML'], 1, 'The server sends files; the browser turns them into the page you see.', 'The web'),
  ],
  assignment: {
    title: 'Your first web page',
    prompt: 'Build a complete "About Me" page from scratch using the document structure from this lesson.',
    steps: [
      'Start with `<!DOCTYPE html>` and an `<html>` element with `lang="en"`.',
      'In the `<head>`, add `<meta charset="utf-8">` and a `<title>` with your name.',
      'In the `<body>`, add one `<h1>` with a heading about you.',
      'Add at least two paragraphs about your interests and goals.',
    ],
    starter: { html: '<!-- Build your whole page here, starting with <!DOCTYPE html> -->\n' },
    checks: [
      ['The page starts with a doctype', doc => doc.doctype !== null && doc.doctype.name === 'html'],
      ['The `<html>` element has a `lang` attribute', doc => doc.documentElement.getAttribute('lang')?.trim().length > 0],
      ['The page has a `<title>`', doc => !!doc.querySelector('head title') && doc.title.trim().length > 0 && doc.title !== 'Preview'],
      ['There is exactly one `<h1>`', doc => doc.querySelectorAll('h1').length === 1],
      ['There are at least two paragraphs', doc => [...doc.querySelectorAll('p')].filter(p => p.textContent.trim().length > 10).length >= 2],
    ],
  },
};

lessons.w2 = {
  minutes: 45,
  objectives: [
    'Use headings to build a clear outline',
    'Write paragraphs and emphasize text the right way',
    'Create ordered, unordered and nested lists',
  ],
  body: `
    <h2>Headings make an outline</h2>
    <p>HTML has six heading levels, ${c('<h1>')} through ${c('<h6>')}. Use them like an outline, not for size. A page should have one ${c('<h1>')} for its main topic, ${c('<h2>')} for main sections, ${c('<h3>')} for sub-sections, and so on. Don't skip levels: an ${c('<h4>')} should sit under an ${c('<h3>')}.</p>
    <p>Screen-reader users often jump from heading to heading to find what they need, and search engines use headings to understand a page. If you just want bigger text, that's a job for CSS.</p>
    <h2>Paragraphs and emphasis</h2>
    <p>Wrap each block of text in ${c('<p>')}. The browser ignores extra spaces and line breaks in your code, so a new line in your file does <em>not</em> make a new line on the page. Use separate paragraphs, or ${c('<br>')} for a line break inside one (for example, in an address or a poem).</p>
    <ul>
      <li>${c('<strong>')} marks text as <strong>important</strong>. Browsers show it in bold.</li>
      <li>${c('<em>')} adds <em>stress</em>, the way you'd lean on a word when speaking. Browsers show it in italics.</li>
    </ul>
    <h2>Lists</h2>
    <p>An <strong>unordered list</strong> (${c('<ul>')}) is for items where order doesn't matter, like ingredients. An <strong>ordered list</strong> (${c('<ol>')}) is for steps or rankings. Each item in either list is an ${c('<li>')}.</p>
    ${code(`<h2>Ingredients</h2>
<ul>
  <li>2 cups flour</li>
  <li>1 cup sugar</li>
</ul>

<h2>Steps</h2>
<ol>
  <li>Preheat the oven to 350°F.</li>
  <li>Mix the dry ingredients.</li>
</ol>`)}
    <p>Lists can be <strong>nested</strong>: put a whole new ${c('<ul>')} or ${c('<ol>')} <em>inside</em> an ${c('<li>')} to make sub-points.</p>
    ${note('tip', 'Ask yourself: "If I shuffled these items, would it still make sense?" If yes, use <code>&lt;ul&gt;</code>. If no, use <code>&lt;ol&gt;</code>.')}
  `,
  vocab: [
    ['Heading levels', '<h1> to <h6>, used to show how sections relate, not to change size.'],
    ['<strong> vs. <em>', '<strong> marks importance; <em> marks spoken stress.'],
    ['Ordered list', 'A numbered list, <ol>, for steps or rankings.'],
    ['Nested list', 'A list placed inside a list item to show sub-points.'],
  ],
  tryIt: { html: '<h1>My Weekend</h1>\n<h2>Things to do</h2>\n<ul>\n  <li>Finish homework</li>\n  <li>Practice guitar</li>\n</ul>\n<p>I am <strong>really</strong> excited for <em>Saturday</em>.</p>\n' },
  quiz: [
    q('How many `<h1>` elements should a typical page have?', ['None', 'One', 'One per paragraph', 'As many as you like'], 1, 'One <h1> names the main topic; sections use <h2> and below.', 'HTML'),
    q('You want a heading to look smaller. What should you do?', ['Switch from `<h2>` to `<h5>`', 'Keep the right level and change its size with CSS', 'Use `<p>` instead', 'Use `<small>` around the heading'], 1, 'Heading levels describe structure. Size is a CSS decision.', 'HTML'),
    q('Which list fits "steps to make a sandwich"?', ['`<ul>`', '`<ol>`', '`<li>`', '`<dl>`'], 1, 'Steps have an order, so they belong in an ordered list.', 'HTML'),
    q('You press Enter three times in your HTML between two sentences inside one `<p>`. What does the browser show?', ['Three blank lines', 'The sentences on one line, separated by a space', 'An error', 'Two separate paragraphs'], 1, 'Browsers collapse extra whitespace into a single space.', 'HTML'),
    q('Which element marks text as important?', ['`<em>`', '`<b>`', '`<strong>`', '`<i>`'], 2, '<strong> means importance. <b> only makes text bold without adding meaning.', 'HTML'),
  ],
  assignment: {
    title: 'A recipe page',
    prompt: 'Write a recipe page for a food you love using headings, paragraphs and lists.',
    steps: [
      'Add an `<h1>` with the recipe name and a short intro paragraph.',
      'Add an `<h2>` called "Ingredients" followed by an unordered list with at least three items.',
      'Add an `<h2>` called "Steps" followed by an ordered list with at least three steps.',
      'Use `<strong>` at least once for something important, like a safety tip.',
    ],
    starter: { html: '<h1>Recipe name</h1>\n<p>Write an intro here.</p>\n' },
    checks: [
      ['One `<h1>` with the recipe name', doc => doc.querySelectorAll('h1').length === 1 && doc.querySelector('h1').textContent.trim() !== 'Recipe name'],
      ['At least two `<h2>` section headings', doc => doc.querySelectorAll('h2').length >= 2],
      ['An unordered list with 3+ items', doc => [...doc.querySelectorAll('ul')].some(u => u.querySelectorAll(':scope > li').length >= 3)],
      ['An ordered list with 3+ steps', doc => [...doc.querySelectorAll('ol')].some(o => o.querySelectorAll(':scope > li').length >= 3)],
      ['At least one `<strong>`', doc => doc.querySelectorAll('strong').length >= 1],
    ],
  },
};

lessons.w3 = {
  minutes: 50,
  objectives: [
    'Link to other pages, sections and email addresses',
    'Tell the difference between absolute and relative URLs',
    'Add images with useful alternative text',
  ],
  body: `
    <h2>Links</h2>
    <p>Links are what make the web a <em>web</em>. A link is an anchor element, ${c('<a>')}, and its ${c('href')} attribute says where it goes:</p>
    ${code('<a href="https://www.nasa.gov">Visit NASA</a>')}
    <p>The text between the tags is what people click, so make it describe the destination. "Read our guide to volcanoes" is far more useful than "click here", especially for screen-reader users who may hear a list of links on their own.</p>
    <h3>Absolute and relative URLs</h3>
    <ul>
      <li>An <strong>absolute URL</strong> includes everything: ${c('https://www.example.com/about.html')}. Use it to link to other websites.</li>
      <li>A <strong>relative URL</strong> is a path from the current page: ${c('about.html')} or ${c('images/logo.png')}. Use it for files in your own site.</li>
    </ul>
    <h3>Other useful links</h3>
    <ul>
      <li>${c('href="#contact"')} jumps to the element with ${c('id="contact"')} on the same page.</li>
      <li>${c('href="mailto:hello@example.com"')} opens an email to that address.</li>
      <li>${c('target="_blank"')} opens the link in a new tab. Pair it with ${c('rel="noopener"')} for safety, and use it sparingly.</li>
    </ul>
    <h2>Images</h2>
    ${code('<img src="images/golden-gate.jpg" alt="The Golden Gate Bridge in morning fog" width="600" height="400">')}
    <ul>
      <li>${c('src')} is the path to the image file.</li>
      <li>${c('alt')} is <strong>alternative text</strong>. Screen readers read it aloud, and the browser shows it if the image fails to load. Describe what matters about the image in a short phrase.</li>
      <li>${c('width')} and ${c('height')} let the browser save space before the image loads, so the page doesn't jump around.</li>
    </ul>
    <p>If an image is purely decorative, use an empty alt, ${c('alt=""')}, so screen readers skip it.</p>
    <h3>Captions</h3>
    <p>To give an image a visible caption, wrap it in ${c('<figure>')} and add a ${c('<figcaption>')}:</p>
    ${code(`<figure>
  <img src="volcano.jpg" alt="Lava flowing down a mountainside at night">
  <figcaption>Kīlauea erupting in Hawaiʻi.</figcaption>
</figure>`)}
    ${note('info', 'Only use images you have permission to use: your own photos, public-domain images, or images with a license that allows reuse. Credit the creator when the license asks you to.')}
  `,
  vocab: [
    ['href', 'The attribute that holds a link\'s destination.'],
    ['Absolute URL', 'A full web address including https:// and the domain.'],
    ['Relative URL', 'A path to a file in the same site, starting from the current page.'],
    ['Alt text', 'A short description of an image for people who can\'t see it.'],
  ],
  tryIt: { html: '<p>Learn more at <a href="https://www.nasa.gov" target="_blank" rel="noopener">NASA\'s website</a>.</p>\n<figure>\n  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/240px-The_Earth_seen_from_Apollo_17.jpg" alt="Earth seen from space, showing Africa and Antarctica" width="240" height="240">\n  <figcaption>The "Blue Marble", taken by the Apollo 17 crew in 1972.</figcaption>\n</figure>\n' },
  quiz: [
    q('Which attribute sets where a link goes?', ['`src`', '`alt`', '`href`', '`link`'], 2, 'Links use href. Images use src.', 'HTML'),
    q('Which is a relative URL?', ['`https://example.com/about.html`', '`about.html`', '`www.example.com`', '`mailto:hi@example.com`'], 1, 'A relative URL is a path from the current page, without a domain.', 'HTML'),
    q('What is the best link text?', ['Click here', 'Link', 'Read the full storm safety checklist', 'https://example.com/storms/checklist-2026'], 2, 'Good link text tells people where the link goes.', 'Accessibility'),
    q('A photo shows students planting trees. Which alt text is best?', ['`alt="image"`', '`alt="photo.jpg"`', '`alt="Students planting oak saplings in the school garden"`', 'Leave out the alt attribute'], 2, 'Describe what matters in the image in a short phrase.', 'Accessibility'),
    q('What does `href="#faq"` do?', ['Opens a page called faq', 'Jumps to the element with `id="faq"` on the same page', 'Downloads a file', 'Nothing; it is invalid'], 1, 'A # link jumps to the element with that id.', 'HTML'),
  ],
  assignment: {
    title: 'My favorite things',
    prompt: 'Make a page about three of your favorite things (games, places, books, athletes…) with links and an image.',
    steps: [
      'Add an `<h1>` and a short introduction.',
      'Include at least two links to real websites using absolute URLs that start with https://.',
      'Add at least one image inside a `<figure>` with a `<figcaption>`.',
      'Give every image meaningful alt text.',
    ],
    starter: { html: '<h1>My Favorite Things</h1>\n<p>Here are three things I love.</p>\n' },
    checks: [
      ['At least two links to https:// addresses', doc => [...doc.querySelectorAll('a[href]')].filter(a => /^https:\/\//.test(a.getAttribute('href'))).length >= 2],
      ['Every link has descriptive text (not "click here")', doc => { const a = [...doc.querySelectorAll('a')]; return a.length > 0 && a.every(x => x.textContent.trim().length > 3 && !/^click here$/i.test(x.textContent.trim())); }],
      ['At least one image', doc => doc.querySelectorAll('img').length >= 1],
      ['Every image has alt text', doc => { const i = [...doc.querySelectorAll('img')]; return i.length > 0 && i.every(x => x.hasAttribute('alt') && x.getAttribute('alt').trim().length > 3); }],
      ['An image inside a `<figure>` with a `<figcaption>`', doc => [...doc.querySelectorAll('figure')].some(f => f.querySelector('img') && f.querySelector('figcaption')?.textContent.trim())],
    ],
  },
};

lessons.w4 = {
  minutes: 50,
  objectives: [
    'Use semantic elements to give a page meaningful regions',
    'Explain why semantic HTML helps people and search engines',
    'Apply basic accessibility rules to your pages',
  ],
  body: `
    <h2>Say what things are</h2>
    <p>You could build a whole page out of ${c('<div>')} elements, which are generic boxes with no meaning. But HTML has <strong>semantic elements</strong> that say what each part of the page <em>is</em>:</p>
    <table>
      <tr><th>Element</th><th>Use it for</th></tr>
      <tr><td>${c('<header>')}</td><td>The intro area: logo, site name, sometimes navigation</td></tr>
      <tr><td>${c('<nav>')}</td><td>A group of main navigation links</td></tr>
      <tr><td>${c('<main>')}</td><td>The main content. Use it once per page.</td></tr>
      <tr><td>${c('<section>')}</td><td>A themed group of content, usually with its own heading</td></tr>
      <tr><td>${c('<article>')}</td><td>Content that makes sense on its own: a post, story or card</td></tr>
      <tr><td>${c('<aside>')}</td><td>Related extras, like a sidebar</td></tr>
      <tr><td>${c('<footer>')}</td><td>The closing area: contact info, copyright, links</td></tr>
    </table>
    ${code(`<header>
  <h1>Riverside Robotics Club</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#events">Events</a>
    <a href="#join">Join</a>
  </nav>
</header>
<main>
  <section id="about">
    <h2>About us</h2>
    <p>We build robots every Thursday.</p>
  </section>
</main>
<footer>
  <p>© 2026 Riverside Robotics Club</p>
</footer>`)}
    <h2>Why it matters</h2>
    <p>Screen readers let people jump straight to "main" or "navigation". Search engines understand your page better. And other developers (including future you) can read your code more easily.</p>
    <h2>Accessibility basics</h2>
    <p><strong>Accessibility</strong> means everyone can use your site, including people who are blind, have low vision, are deaf, or can't use a mouse. In the U.S., schools and many organizations are expected to meet the Web Content Accessibility Guidelines (WCAG). Start with these habits:</p>
    <ul>
      <li>Use headings in order and one ${c('<h1>')}.</li>
      <li>Give every meaningful image alt text.</li>
      <li>Write link text that makes sense on its own.</li>
      <li>Make sure text has strong contrast with its background.</li>
      <li>Make sure everything works with the keyboard alone (try pressing Tab through your page).</li>
      <li>Set the page language with ${c('<html lang="en">')}.</li>
    </ul>
    ${note('tip', 'Rule of thumb: use a semantic element when one fits, and fall back to <code>&lt;div&gt;</code> only when you need a box purely for styling.')}
  `,
  vocab: [
    ['Semantic element', 'An HTML element whose name describes its meaning, like <nav> or <footer>.'],
    ['Accessibility', 'Designing so that people with disabilities can use a site fully.'],
    ['Landmark', 'A page region, like main or navigation, that assistive technology can jump to.'],
    ['WCAG', 'Web Content Accessibility Guidelines, the main standard for accessible websites.'],
  ],
  quiz: [
    q('Which element should hold the main content of a page?', ['`<section>`', '`<main>`', '`<body>`', '`<div id="main">`'], 1, '<main> marks the main content and should appear once per page.', 'HTML'),
    q('Where do primary site links belong?', ['`<nav>`', '`<aside>`', '`<footer>`', '`<links>`'], 0, '<nav> groups main navigation links.', 'HTML'),
    q('A blog post that makes sense on its own fits best in…', ['`<aside>`', '`<article>`', '`<header>`', '`<span>`'], 1, 'An article is self-contained content.', 'HTML'),
    q('Which is NOT an accessibility best practice?', ['Using headings in order', 'Using only color to show an error', 'Adding alt text', 'Making the page keyboard-friendly'], 1, 'Color alone fails people who are color-blind; add text or an icon too.', 'Accessibility'),
    q('Why use semantic elements instead of only `<div>`s?', ['They load faster', 'They describe meaning to browsers, assistive tech and developers', 'They are required for CSS', 'Divs are not allowed in HTML5'], 1, 'Semantic elements carry meaning; divs carry none.', 'HTML'),
  ],
  assignment: {
    title: 'From divs to semantic HTML',
    prompt: 'The starter code is a club page built only from divs. Rewrite it with semantic elements so screen readers can find each region.',
    steps: [
      'Replace the top div with a `<header>` that contains the `<h1>` and a `<nav>`.',
      'Put at least three links inside the `<nav>`.',
      'Wrap the main content in `<main>` and each part in a `<section>` with an `<h2>`.',
      'Replace the bottom div with a `<footer>`.',
    ],
    starter: { html: `<div class="top">
  <div class="title">Riverside Robotics Club</div>
  <div class="links"><a href="#about">About</a> <a href="#events">Events</a> <a href="#join">Join</a></div>
</div>
<div class="content">
  <div id="about"><b>About us</b><br>We build robots every Thursday after school.</div>
  <div id="events"><b>Events</b><br>Regional competition on March 14.</div>
  <div id="join"><b>Join</b><br>Email the club advisor to sign up.</div>
</div>
<div class="bottom">© 2026 Riverside Robotics Club</div>
` },
    checks: [
      ['A `<header>` containing an `<h1>`', doc => !!doc.querySelector('header h1')],
      ['A `<nav>` with at least 3 links', doc => doc.querySelectorAll('nav a[href]').length >= 3],
      ['Exactly one `<main>`', doc => doc.querySelectorAll('main').length === 1],
      ['At least two `<section>`s inside main, each with an `<h2>`', doc => { const s = [...doc.querySelectorAll('main section')]; return s.length >= 2 && s.every(x => x.querySelector('h2')); }],
      ['A `<footer>`', doc => !!doc.querySelector('footer')],
    ],
  },
};

/* ═════════ Unit 2: Styling with CSS ═════════ */

lessons.w5 = {
  minutes: 50,
  objectives: [
    'Write CSS rules with selectors, properties and values',
    'Target elements by type, class and id',
    'Describe how the cascade decides which rule wins',
  ],
  body: `
    <h2>Anatomy of a CSS rule</h2>
    ${code(`h1 {
  color: navy;
  font-size: 40px;
}`)}
    <p>The <strong>selector</strong> (${c('h1')}) picks which elements to style. Inside the braces are <strong>declarations</strong>: a <strong>property</strong> (${c('color')}), a colon, a <strong>value</strong> (${c('navy')}) and a semicolon.</p>
    <h2>Where CSS goes</h2>
    <ul>
      <li><strong>External stylesheet</strong> (best for real sites): a separate ${c('.css')} file linked in the head with ${c('<link rel="stylesheet" href="styles.css">')}.</li>
      <li><strong>Internal</strong>: a ${c('<style>')} element in the head.</li>
      <li><strong>Inline</strong>: a ${c('style')} attribute on one element. Avoid it; it's hard to maintain.</li>
    </ul>
    <p>In the editor here, the CSS tab works like an external stylesheet.</p>
    <h2>Selectors</h2>
    <table>
      <tr><th>Selector</th><th>Selects</th></tr>
      <tr><td>${c('p')}</td><td>Every paragraph</td></tr>
      <tr><td>${c('.highlight')}</td><td>Every element with ${c('class="highlight"')}</td></tr>
      <tr><td>${c('#signup')}</td><td>The one element with ${c('id="signup"')}</td></tr>
      <tr><td>${c('nav a')}</td><td>Links <em>inside</em> a nav (a descendant selector)</td></tr>
      <tr><td>${c('h1, h2')}</td><td>Every h1 and every h2 (a group)</td></tr>
    </table>
    <p>Classes are the workhorse of CSS: you can reuse a class on many elements, and an element can have several classes, like ${c('class="card featured"')}. An id must be unique on the page.</p>
    <h2>Colors</h2>
    <p>CSS understands color names (${c('tomato')}), hex codes (${c('#1e90ff')}), ${c('rgb(30, 144, 255)')} and ${c('hsl(210, 100%, 56%)')}. Use ${c('color')} for text and ${c('background-color')} for the area behind it.</p>
    <h2>The cascade</h2>
    <p>When two rules disagree, CSS decides with the <strong>cascade</strong>:</p>
    <ol>
      <li><strong>Specificity</strong>: more specific selectors win. An id beats a class, and a class beats an element selector.</li>
      <li><strong>Order</strong>: if specificity is equal, the rule that comes later wins.</li>
    </ol>
    <p>Some properties, like ${c('color')} and ${c('font-family')}, are also <strong>inherited</strong>: set them on ${c('body')} and every element inside picks them up.</p>
  `,
  vocab: [
    ['Selector', 'The part of a CSS rule that picks which elements to style.'],
    ['Declaration', 'A property and value pair, like color: navy;'],
    ['Class', 'A reusable label in HTML that CSS can target with a dot: .card'],
    ['Specificity', 'How specific a selector is; more specific rules win.'],
  ],
  tryIt: { html: '<h1>Styled heading</h1>\n<p>A normal paragraph.</p>\n<p class="highlight">A highlighted paragraph.</p>\n', css: 'body {\n  font-family: system-ui, sans-serif;\n  background-color: #f4f1ff;\n}\n\nh1 {\n  color: rebeccapurple;\n}\n\n.highlight {\n  background-color: gold;\n}\n' },
  quiz: [
    q('In `p { color: red; }`, what is `color`?', ['The selector', 'The property', 'The value', 'The element'], 1, 'color is the property; red is its value; p is the selector.', 'CSS'),
    q('Which selector targets every element with `class="card"`?', ['`card`', '`#card`', '`.card`', '`*card`'], 2, 'A dot selects by class; a # selects by id.', 'CSS'),
    q('Two rules set the same paragraph\'s color: `p { color: blue; }` and `.note { color: green; }`. The paragraph has `class="note"`. Which color wins?', ['Blue, because it comes first', 'Green, because a class is more specific than an element', 'Both mix together', 'Black, the default'], 1, 'Class selectors are more specific than element selectors.', 'CSS'),
    q('What is the best place for CSS on a real website?', ['Inline style attributes', 'An external stylesheet', 'Inside `<title>`', 'In JavaScript only'], 1, 'An external file keeps style separate and reusable across pages.', 'CSS'),
    q('Which property sets the color behind text?', ['`color`', '`text-color`', '`background-color`', '`fill`'], 2, 'color is for the text itself; background-color is behind it.', 'CSS'),
  ],
  assignment: {
    title: 'Style a profile card',
    prompt: 'Use CSS to give the profile page some personality. Write all your styles in the CSS tab.',
    steps: [
      'Give the `body` a background color and a font family.',
      'Change the color of the `<h1>`.',
      'Add the class `highlight` to at least one element in the HTML and give `.highlight` a background color.',
      'Style the links inside the `<nav>` with a descendant selector.',
    ],
    starter: {
      html: '<h1>Alex Rivera</h1>\n<nav><a href="#">Projects</a> <a href="#">Contact</a></nav>\n<p>Grade 10 · Aspiring game designer</p>\n<p>Favorite language: JavaScript</p>\n',
      css: '/* Write your CSS here */\n',
    },
    checks: [
      ['The body has a background color', (doc, win) => { const b = win.getComputedStyle(doc.body).backgroundColor; return b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent'; }],
      ['The h1 is not plain black', (doc, win) => win.getComputedStyle(doc.querySelector('h1')).color !== 'rgb(0, 0, 0)'],
      ['An element with class `highlight` has a background color', (doc, win) => [...doc.querySelectorAll('.highlight')].some(e => win.getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)')],
      ['Nav links are styled (color changed from the default blue)', (doc, win) => { const a = doc.querySelector('nav a'); return !!a && win.getComputedStyle(a).color !== 'rgb(0, 0, 238)'; }],
    ],
  },
};

lessons.w6 = {
  minutes: 50,
  objectives: [
    'Describe the four layers of the box model',
    'Use padding, border and margin to space elements',
    'Center a box and use box-sizing: border-box',
  ],
  body: `
    <h2>Everything is a box</h2>
    <p>Every element on a page is a rectangle made of four layers, from the inside out:</p>
    <ol>
      <li><strong>Content</strong>: the text or image itself.</li>
      <li><strong>Padding</strong>: space <em>inside</em> the box, between the content and the border. The background color fills it.</li>
      <li><strong>Border</strong>: a line around the padding.</li>
      <li><strong>Margin</strong>: space <em>outside</em> the border, pushing other elements away. It is always transparent.</li>
    </ol>
    ${code(`.card {
  padding: 20px;
  border: 2px solid #8fa2ff;
  border-radius: 12px;
  margin: 24px;
}`)}
    <p>Shorthand values go clockwise from the top: ${c('margin: 10px 20px 10px 20px')} sets top, right, bottom, left. Two values, ${c('margin: 10px 20px')}, mean top-and-bottom, then left-and-right.</p>
    <h2>Width and box-sizing</h2>
    <p>By default, ${c('width')} sets only the content area, so padding and border make the box <em>wider</em> than you asked. Most developers switch that off:</p>
    ${code(`* {
  box-sizing: border-box;
}`)}
    <p>Now ${c('width: 300px')} means the whole box, padding and border included, is 300 pixels wide. Much easier.</p>
    <h2>Block and inline</h2>
    <p><strong>Block</strong> elements (like ${c('<p>')}, ${c('<h1>')}, ${c('<div>')}) start on a new line and stretch across their container. <strong>Inline</strong> elements (like ${c('<a>')}, ${c('<strong>')}) sit inside a line of text and ignore width and height. You can change this with ${c('display: block')}, ${c('display: inline')} or ${c('display: inline-block')}.</p>
    <h2>Centering a box</h2>
    <p>To center a block element horizontally, give it a width or ${c('max-width')} and set its left and right margins to ${c('auto')}:</p>
    ${code(`.card {
  max-width: 400px;
  margin: 0 auto;
}`)}
    ${note('tip', 'Your browser\'s developer tools (right-click → Inspect) show every element\'s box model as a colored diagram. It\'s the fastest way to find out where unexpected space comes from.')}
  `,
  vocab: [
    ['Padding', 'Space inside an element, between its content and its border.'],
    ['Margin', 'Space outside an element\'s border.'],
    ['box-sizing: border-box', 'Makes width include padding and border.'],
    ['Block element', 'An element that starts on a new line and fills the available width.'],
  ],
  tryIt: { html: '<div class="card">\n  <h2>Box model</h2>\n  <p>Change the padding, border and margin.</p>\n</div>\n', css: '* { box-sizing: border-box; }\nbody { font-family: system-ui, sans-serif; background: #eef2ff; }\n\n.card {\n  max-width: 320px;\n  margin: 40px auto;\n  padding: 20px;\n  background: white;\n  border: 3px solid #8fa2ff;\n  border-radius: 16px;\n}\n' },
  quiz: [
    q('Which layer is *inside* the border?', ['Margin', 'Padding', 'Outline', 'Shadow'], 1, 'Padding sits between the content and the border; margin is outside.', 'CSS'),
    q('Which layer is always transparent?', ['Content', 'Padding', 'Border', 'Margin'], 3, 'Margin never shows the background color.', 'CSS'),
    q('With the default box-sizing, a box has `width: 200px`, `padding: 10px` and `border: 5px solid`. How wide is it on screen?', ['200px', '215px', '230px', '210px'], 2, '200 + 10 + 10 + 5 + 5 = 230px. With border-box it would be 200px.', 'CSS'),
    q('What does `margin: 0 auto` do to a block element with a set width?', ['Removes all margins', 'Centers it horizontally', 'Centers it vertically', 'Makes it full width'], 1, 'Auto left and right margins split the leftover space evenly.', 'CSS'),
    q('`margin: 10px 20px` sets…', ['Top 10px, all others 20px', 'Top and bottom 10px; left and right 20px', 'Left 10px, right 20px', 'All sides 30px'], 1, 'Two values mean vertical, then horizontal.', 'CSS'),
  ],
  assignment: {
    title: 'A centered card',
    prompt: 'Turn the plain text into a polished card centered on the page.',
    steps: [
      'Add `box-sizing: border-box` for all elements.',
      'Give `.card` padding of at least 16px, a border, and rounded corners.',
      'Give `.card` a `max-width` and center it with auto margins.',
      'Add a background color to `.card` so it stands out from the page.',
    ],
    starter: { html: '<div class="card">\n  <h2>Science Fair 2026</h2>\n  <p>Projects are due Friday. Bring your poster and your lab notebook.</p>\n</div>\n', css: 'body {\n  font-family: system-ui, sans-serif;\n  background: #f0f3ff;\n}\n\n.card {\n  \n}\n' },
    checks: [
      ['`.card` uses border-box sizing', (doc, win) => win.getComputedStyle(doc.querySelector('.card')).boxSizing === 'border-box'],
      ['`.card` has at least 16px of padding', (doc, win) => parseFloat(win.getComputedStyle(doc.querySelector('.card')).paddingLeft) >= 16],
      ['`.card` has a border and rounded corners', (doc, win) => { const s = win.getComputedStyle(doc.querySelector('.card')); return parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && parseFloat(s.borderTopLeftRadius) > 0; }],
      ['`.card` is centered (equal left and right margins)', (doc, win) => { const s = win.getComputedStyle(doc.querySelector('.card')); const l = parseFloat(s.marginLeft), r = parseFloat(s.marginRight); return l > 0 && Math.abs(l - r) < 2; }],
      ['`.card` has its own background color', (doc, win) => win.getComputedStyle(doc.querySelector('.card')).backgroundColor !== 'rgba(0, 0, 0, 0)'],
    ],
  },
};

lessons.w7 = {
  minutes: 45,
  objectives: [
    'Choose readable fonts with fallback stacks',
    'Size text with rem, em and percentages',
    'Set line height, weight and alignment for readability',
  ],
  body: `
    <h2>Fonts and fallbacks</h2>
    <p>${c('font-family')} takes a list of fonts. The browser uses the first one it has, so always end with a generic family like ${c('sans-serif')} or ${c('serif')}:</p>
    ${code(`body {
  font-family: "Inter", "Segoe UI", Arial, sans-serif;
}`)}
    <p>Services like Google Fonts host free fonts you can load with a ${c('<link>')} in your head, then use by name.</p>
    <h2>Units</h2>
    <table>
      <tr><th>Unit</th><th>Means</th><th>Good for</th></tr>
      <tr><td>${c('px')}</td><td>Pixels, a fixed size</td><td>Borders, small details</td></tr>
      <tr><td>${c('rem')}</td><td>Times the root (html) font size, usually 16px</td><td>Font sizes and spacing</td></tr>
      <tr><td>${c('em')}</td><td>Times the current element's font size</td><td>Spacing that should grow with its text</td></tr>
      <tr><td>${c('%')}</td><td>A share of the parent</td><td>Widths</td></tr>
      <tr><td>${c('vw')} / ${c('vh')}</td><td>1% of the window's width / height</td><td>Full-screen sections, big headlines</td></tr>
    </table>
    <p>Why ${c('rem')} for text? People who need larger text can raise their browser's default font size, and rem-based sizes grow with it. Fixed pixel sizes ignore that setting. So ${c('font-size: 2rem')} is 32px for most visitors, and bigger for those who need it.</p>
    <h2>Readable text</h2>
    <ul>
      <li>${c('line-height')}: about ${c('1.5')} for body text gives lines room to breathe. Use a number with no unit.</li>
      <li>${c('font-weight')}: ${c('400')} is normal, ${c('700')} is bold.</li>
      <li>${c('text-align')}: ${c('left')}, ${c('center')} or ${c('right')}. Keep long paragraphs left-aligned; centered text is hard to read in big blocks.</li>
      <li>${c('max-width: 65ch')} on paragraphs keeps lines to roughly 65 characters, a comfortable reading length.</li>
    </ul>
    ${code(`h1 {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.1;
}
p {
  font-size: 1.125rem;
  line-height: 1.6;
  max-width: 65ch;
}`)}
  `,
  vocab: [
    ['Font stack', 'A list of fonts in order of preference, ending with a generic family.'],
    ['rem', 'A unit equal to the root font size, usually 16px.'],
    ['line-height', 'The height of each line of text; about 1.5 is comfortable for paragraphs.'],
    ['ch', 'A unit equal to the width of the "0" character, useful for line length.'],
  ],
  tryIt: { html: '<h1>Readable text</h1>\n<p>Good typography makes reading effortless. Try changing the line height and font size to see how comfortable this paragraph feels.</p>\n', css: 'body {\n  font-family: Georgia, serif;\n  padding: 1rem;\n}\nh1 {\n  font-size: 2.5rem;\n}\np {\n  font-size: 1.125rem;\n  line-height: 1.6;\n  max-width: 65ch;\n}\n' },
  quiz: [
    q('Why end a font stack with `sans-serif` or `serif`?', ['It makes text bold', 'It is a fallback if none of the named fonts are available', 'It is required for Google Fonts', 'It sets the font size'], 1, 'Generic families guarantee the browser has something to use.', 'CSS'),
    q('If the root font size is 16px, how big is `1.5rem`?', ['15px', '16px', '24px', '32px'], 2, '1.5 × 16 = 24px.', 'CSS'),
    q('Why is `rem` better than `px` for font sizes?', ['It loads faster', 'It respects the visitor\'s browser font-size setting', 'It is always smaller', 'px is not allowed for fonts'], 1, 'rem scales with the user\'s preferred text size, which helps people with low vision.', 'Accessibility'),
    q('A comfortable `line-height` for paragraphs is about…', ['0.8', '1.5', '4', '10px'], 1, 'Around 1.4–1.7 is easy to read.', 'CSS'),
    q('Which is usually best for a long paragraph?', ['`text-align: center`', '`text-align: left`', '`text-align: justify` with no other changes', '`text-align: right`'], 1, 'Left-aligned text gives the eye a steady starting point on each line.', 'CSS'),
  ],
  assignment: {
    title: 'Readable article',
    prompt: 'Make this article comfortable to read using what you learned about typography.',
    steps: [
      'Give the body a font stack that ends with a generic family (not the default Times).',
      'Make the `h1` bigger than the browser default: at least 2.5rem.',
      'Give paragraphs a line height of at least 1.4.',
      'Limit paragraph width with `max-width` so lines aren\'t too long.',
    ],
    starter: { html: '<article>\n  <h1>Why Sleep Matters for Students</h1>\n  <p>Teenagers need about eight to ten hours of sleep each night. Sleep helps the brain store what you learned during the day, and it affects mood, focus and even how fast you react.</p>\n  <p>Screens before bed can make it harder to fall asleep. Try putting your phone away thirty minutes before bedtime.</p>\n</article>\n', css: '/* Make this article easy to read */\n' },
    checks: [
      ['The body does not use the default Times font', (doc, win) => !/^"?times/i.test(win.getComputedStyle(doc.body).fontFamily)],
      ['The h1 is at least 40px (2.5rem)', (doc, win) => parseFloat(win.getComputedStyle(doc.querySelector('h1')).fontSize) >= 40],
      ['Paragraph line height is at least 1.4', (doc, win) => { const s = win.getComputedStyle(doc.querySelector('p')); return parseFloat(s.lineHeight) / parseFloat(s.fontSize) >= 1.4; }],
      ['Paragraphs have a max-width', (doc, win) => win.getComputedStyle(doc.querySelector('p')).maxWidth !== 'none'],
    ],
  },
};

lessons.w8 = {
  minutes: 55,
  objectives: [
    'Lay out items in a row or column with Flexbox',
    'Align and space items with justify-content, align-items and gap',
    'Build a responsive navigation bar',
  ],
  body: `
    <h2>Flexbox in one line</h2>
    <p>Put ${c('display: flex')} on a container, and its direct children (the <strong>flex items</strong>) line up in a row. That single line solves layouts that used to take pages of CSS.</p>
    ${code(`.toolbar {
  display: flex;
  gap: 12px;
}`)}
    <h2>The main axis and the cross axis</h2>
    <p>${c('flex-direction')} sets the <strong>main axis</strong>: ${c('row')} (the default, left to right) or ${c('column')} (top to bottom). The <strong>cross axis</strong> runs the other way.</p>
    <ul>
      <li>${c('justify-content')} spaces items along the main axis: ${c('flex-start')}, ${c('center')}, ${c('flex-end')}, ${c('space-between')}, ${c('space-around')}.</li>
      <li>${c('align-items')} lines items up on the cross axis: ${c('stretch')} (default), ${c('center')}, ${c('flex-start')}, ${c('flex-end')}.</li>
      <li>${c('gap')} puts space between items without margins.</li>
      <li>${c('flex-wrap: wrap')} lets items move onto a new line when they run out of room.</li>
    </ul>
    <h2>Growing and shrinking</h2>
    <p>On an item, ${c('flex: 1')} means "take a share of the leftover space". Give three cards ${c('flex: 1')} and they split the row evenly.</p>
    <h2>A classic navigation bar</h2>
    ${code(`<header class="site">
  <a class="logo" href="#">Diamond Club</a>
  <ul class="links">
    <li><a href="#">Home</a></li>
    <li><a href="#">Events</a></li>
    <li><a href="#">Join</a></li>
  </ul>
</header>`)}
    ${code(`.site {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* vertically centered */
  padding: 16px;
}
.links {
  display: flex;
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}`)}
    ${note('tip', 'To center something perfectly in a box, use three lines on the box: <code>display: flex; justify-content: center; align-items: center;</code>')}
  `,
  vocab: [
    ['Flex container', 'An element with display: flex; its children become flex items.'],
    ['Main axis', 'The direction items flow: a row or a column.'],
    ['justify-content', 'Spaces items along the main axis.'],
    ['align-items', 'Aligns items along the cross axis.'],
  ],
  tryIt: { html: '<div class="row">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n</div>\n', css: '.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  height: 200px;\n  padding: 12px;\n  background: #eef2ff;\n}\n.box {\n  width: 70px;\n  height: 70px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #8fa2ff;\n  color: white;\n  font: 700 24px system-ui;\n  border-radius: 12px;\n}\n' },
  quiz: [
    q('What does `display: flex` affect?', ['Only the container\'s own text', 'How the container\'s direct children are laid out', 'Every element on the page', 'Only images'], 1, 'Flexbox lays out the container\'s direct children.', 'CSS'),
    q('With `flex-direction: row`, which property spaces items left to right?', ['`align-items`', '`justify-content`', '`flex-wrap`', '`text-align`'], 1, 'justify-content works along the main axis, which is horizontal for a row.', 'CSS'),
    q('Which value puts the first item at the far left and the last at the far right?', ['`center`', '`space-between`', '`flex-start`', '`stretch`'], 1, 'space-between pushes the ends out and spreads the rest evenly.', 'CSS'),
    q('Three cards all have `flex: 1`. What happens?', ['Only the first grows', 'They share the row equally', 'They wrap to new lines', 'They shrink to nothing'], 1, 'Equal flex values share leftover space equally.', 'CSS'),
    q('Which property adds space between flex items without using margins?', ['`padding`', '`gap`', '`space`', '`border-spacing`'], 1, 'gap adds space between items only.', 'CSS'),
  ],
  assignment: {
    title: 'Build a navigation bar',
    prompt: 'Style the header into a navigation bar with the logo on the left and the links on the right.',
    steps: [
      'Make `.site` a flex container.',
      'Push the logo and the links to opposite ends with `justify-content`.',
      'Center them vertically with `align-items`.',
      'Make `.links` a flex row with a gap of at least 8px, and remove the list bullets.',
    ],
    starter: { html: '<header class="site">\n  <a class="logo" href="#">Diamond Club</a>\n  <ul class="links">\n    <li><a href="#">Home</a></li>\n    <li><a href="#">Events</a></li>\n    <li><a href="#">Join</a></li>\n  </ul>\n</header>\n', css: 'body { margin: 0; font-family: system-ui, sans-serif; }\n.site { padding: 16px; background: #10132b; }\n.site a { color: white; text-decoration: none; }\n.logo { font-weight: 800; font-size: 1.25rem; }\n\n/* Your flexbox code here */\n' },
    checks: [
      ['`.site` is a flex container', (doc, win) => win.getComputedStyle(doc.querySelector('.site')).display === 'flex'],
      ['Logo and links are pushed apart', (doc, win) => win.getComputedStyle(doc.querySelector('.site')).justifyContent === 'space-between'],
      ['Items are vertically centered', (doc, win) => win.getComputedStyle(doc.querySelector('.site')).alignItems === 'center'],
      ['`.links` is a flex row with a gap of 8px or more', (doc, win) => { const s = win.getComputedStyle(doc.querySelector('.links')); return s.display === 'flex' && parseFloat(s.columnGap) >= 8; }],
      ['The list has no bullets', (doc, win) => win.getComputedStyle(doc.querySelector('.links')).listStyleType === 'none' || win.getComputedStyle(doc.querySelector('.links li')).listStyleType === 'none'],
    ],
  },
};

/* ═════════ Unit 3: Layout and Interaction ═════════ */

lessons.w9 = {
  minutes: 55,
  objectives: [
    'Build two-dimensional layouts with CSS Grid',
    'Size columns with fr, repeat() and minmax()',
    'Make an item span several columns',
  ],
  body: `
    <h2>Rows and columns at once</h2>
    <p>Flexbox is great for one row <em>or</em> one column. <strong>CSS Grid</strong> handles rows <em>and</em> columns together, which makes it perfect for galleries, dashboards and whole page layouts.</p>
    ${code(`.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}`)}
    <p>The ${c('fr')} unit means "one fraction of the free space". Three ${c('1fr')} columns are equal; ${c('2fr 1fr')} makes the first column twice as wide as the second.</p>
    <h2>repeat() and minmax()</h2>
    <p>${c('repeat(4, 1fr)')} is shorthand for four equal columns. Combine it with ${c('minmax()')} and ${c('auto-fit')} for a grid that adjusts to any screen with no media queries at all:</p>
    ${code(`.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}`)}
    <p>That says: "fit as many columns as you can, each at least 200px wide, and share any extra space."</p>
    <h2>Spanning</h2>
    <p>An item can stretch across several tracks:</p>
    ${code(`.featured {
  grid-column: span 2;  /* two columns wide */
  grid-row: span 2;     /* two rows tall */
}`)}
    <h2>Named areas</h2>
    <p>For whole page layouts, you can name regions and draw the layout as text:</p>
    ${code(`.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }`)}
    ${note('tip', 'Grid or Flexbox? Use Flexbox when content flows in one direction (a nav bar, a row of buttons). Use Grid when you\'re placing things in rows and columns (a gallery, a page layout). They work great together.')}
  `,
  vocab: [
    ['Grid track', 'A row or column in a grid.'],
    ['fr', 'A fraction of the free space in a grid container.'],
    ['minmax()', 'Sets a minimum and maximum size for a track.'],
    ['span', 'Makes an item stretch across more than one track.'],
  ],
  tryIt: { html: '<div class="grid">\n  <div class="featured">Featured</div>\n  <div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>\n</div>\n', css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  padding: 10px;\n}\n.grid > div {\n  background: #8fa2ff;\n  color: white;\n  font: 700 18px system-ui;\n  padding: 30px 10px;\n  text-align: center;\n  border-radius: 10px;\n}\n.featured {\n  grid-column: span 2;\n  background: #ff7ad9 !important;\n}\n' },
  quiz: [
    q('When is Grid usually a better choice than Flexbox?', ['For a single row of buttons', 'For layouts with both rows and columns', 'For changing text color', 'Never'], 1, 'Grid controls two dimensions at once.', 'CSS'),
    q('`grid-template-columns: 2fr 1fr` makes…', ['Two equal columns', 'A first column twice as wide as the second', 'Three columns', 'Columns exactly 2px and 1px wide'], 1, 'fr shares the free space by ratio, 2:1 here.', 'CSS'),
    q('What does `repeat(3, 1fr)` mean?', ['Three equal columns', 'Repeat the grid three times', 'Three rows', 'Each item repeats three times'], 0, 'It is shorthand for 1fr 1fr 1fr.', 'CSS'),
    q('How do you make an item two columns wide?', ['`width: 2`', '`grid-column: span 2`', '`columns: 2`', '`flex: 2`'], 1, 'grid-column: span 2 stretches it across two tracks.', 'CSS'),
    q('`repeat(auto-fit, minmax(200px, 1fr))` creates…', ['Exactly 200 columns', 'As many columns of at least 200px as will fit', 'One column 200px wide', 'An error'], 1, 'auto-fit fills the row with as many tracks as fit at the minimum size.', 'CSS'),
  ],
  assignment: {
    title: 'Photo gallery grid',
    prompt: 'Turn the list of tiles into a gallery grid with one featured tile.',
    steps: [
      'Make `.gallery` a grid with three equal columns.',
      'Add a gap of at least 8px.',
      'Make `.featured` span two columns.',
    ],
    starter: { html: '<div class="gallery">\n  <div class="tile featured">Grand Canyon</div>\n  <div class="tile">Yosemite</div>\n  <div class="tile">Zion</div>\n  <div class="tile">Acadia</div>\n  <div class="tile">Denali</div>\n</div>\n', css: 'body { font-family: system-ui, sans-serif; margin: 12px; }\n.tile {\n  padding: 32px 12px;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #7cf3ff, #8fa2ff);\n  color: #0b0c1c;\n  font-weight: 700;\n  text-align: center;\n}\n.featured { background: linear-gradient(135deg, #ffc65c, #ff7ad9); }\n\n/* Your grid code here */\n' },
    checks: [
      ['`.gallery` is a grid', (doc, win) => win.getComputedStyle(doc.querySelector('.gallery')).display === 'grid'],
      ['The grid has three columns', (doc, win) => win.getComputedStyle(doc.querySelector('.gallery')).gridTemplateColumns.trim().split(/\s+/).length === 3],
      ['There is a gap of 8px or more', (doc, win) => parseFloat(win.getComputedStyle(doc.querySelector('.gallery')).columnGap) >= 8],
      ['`.featured` spans two columns', (doc, win) => win.getComputedStyle(doc.querySelector('.featured')).gridColumnEnd === 'span 2' || win.getComputedStyle(doc.querySelector('.featured')).gridColumnStart === 'span 2'],
    ],
  },
};

lessons.w10 = {
  minutes: 55,
  objectives: [
    'Explain mobile-first responsive design',
    'Write media queries that change a layout at a breakpoint',
    'Make images and layouts fluid',
  ],
  body: `
    <h2>One site, every screen</h2>
    <p>More than half of all web traffic comes from phones. <strong>Responsive design</strong> means one site that adapts to any screen size instead of separate "mobile" and "desktop" sites.</p>
    <h2>Step 1: the viewport tag</h2>
    <p>Without this line in the head, phones pretend to be a wide desktop screen and shrink your page until it's unreadable:</p>
    ${code('<meta name="viewport" content="width=device-width, initial-scale=1">')}
    <h2>Step 2: fluid by default</h2>
    <ul>
      <li>Use ${c('%')}, ${c('fr')}, ${c('max-width')} and ${c('rem')} instead of fixed pixel widths.</li>
      <li>Stop images from overflowing their containers: ${c('img { max-width: 100%; height: auto; }')}</li>
    </ul>
    <h2>Step 3: media queries</h2>
    <p>A <strong>media query</strong> applies CSS only when a condition is true, such as the screen being at least 600px wide. The width where a layout changes is called a <strong>breakpoint</strong>.</p>
    ${code(`/* Mobile first: one column by default */
.cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Tablets and up: two columns */
@media (min-width: 600px) {
  .cards {
    grid-template-columns: 1fr 1fr;
  }
}

/* Laptops and up: four columns */
@media (min-width: 1000px) {
  .cards {
    grid-template-columns: repeat(4, 1fr);
  }
}`)}
    <h2>Why mobile first?</h2>
    <p>Writing the small-screen styles first, then adding ${c('min-width')} queries for bigger screens, keeps phone CSS simple and fast. It also forces you to decide what really matters on a page.</p>
    ${note('tip', 'Test as you go: drag the edge of your browser window narrower and wider, or open developer tools and turn on device mode to preview phone and tablet sizes.')}
  `,
  vocab: [
    ['Responsive design', 'Building one page that adapts its layout to any screen size.'],
    ['Viewport', 'The visible area of the page in the browser window.'],
    ['Media query', 'A CSS rule that only applies when a condition, like a minimum width, is true.'],
    ['Breakpoint', 'The screen width at which a layout changes.'],
  ],
  quiz: [
    q('What does "mobile first" mean?', ['Building a separate phone app', 'Writing small-screen styles first, then adding styles for bigger screens', 'Only supporting phones', 'Testing on a phone before writing code'], 1, 'Base styles target phones; min-width media queries add to them.', 'CSS'),
    q('Which media query applies on screens 768px wide and wider?', ['`@media (max-width: 768px)`', '`@media (min-width: 768px)`', '`@media (width: 768px)`', '`@media screen-768`'], 1, 'min-width means "at least this wide".', 'CSS'),
    q('What does `img { max-width: 100%; }` prevent?', ['Images loading', 'Images being wider than their container', 'Images being taller than 100px', 'Blurry images'], 1, 'It keeps images inside their containers on small screens.', 'CSS'),
    q('What happens on a phone if you leave out the viewport meta tag?', ['The page won\'t load', 'The phone renders a wide desktop-size page and shrinks it', 'Images disappear', 'Nothing changes'], 1, 'The viewport tag tells phones to use their real width.', 'HTML'),
    q('A breakpoint is…', ['A JavaScript error', 'The width where a layout changes', 'A broken link', 'The bottom of a page'], 1, 'Breakpoints are where media queries switch the layout.', 'CSS'),
  ],
  assignment: {
    title: 'Responsive cards',
    prompt: 'Make the team cards stack in one column on phones and sit in two or more columns on wider screens.',
    steps: [
      'Make `.team` a grid with one column by default.',
      'Add a media query with `min-width` that switches `.team` to two or more columns.',
      'Make images fluid with `max-width: 100%`.',
    ],
    starter: { html: '<section class="team">\n  <article class="member"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'220\'%3E%3Crect width=\'400\' height=\'220\' fill=\'%238fa2ff\'/%3E%3C/svg%3E" alt="Placeholder portrait of Jordan"><h3>Jordan</h3><p>Captain</p></article>\n  <article class="member"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'220\'%3E%3Crect width=\'400\' height=\'220\' fill=\'%23ff7ad9\'/%3E%3C/svg%3E" alt="Placeholder portrait of Sam"><h3>Sam</h3><p>Designer</p></article>\n  <article class="member"><img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'220\'%3E%3Crect width=\'400\' height=\'220\' fill=\'%237cf3ff\'/%3E%3C/svg%3E" alt="Placeholder portrait of Riley"><h3>Riley</h3><p>Programmer</p></article>\n</section>\n', css: 'body { font-family: system-ui, sans-serif; margin: 12px; }\n.member { background: #f0f3ff; padding: 12px; border-radius: 12px; }\n\n/* Mobile first: your styles here */\n' },
    checks: [
      ['`.team` is a grid', (doc, win) => win.getComputedStyle(doc.querySelector('.team')).display === 'grid'],
      ['There is a `min-width` media query', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => r instanceof CSSMediaRule && /min-width/.test(r.conditionText || r.media.mediaText)); } catch (e) { return false; } })],
      ['The media query changes the columns of `.team`', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => r instanceof CSSMediaRule && [...r.cssRules].some(x => /\.team/.test(x.selectorText) && x.style.gridTemplateColumns)); } catch (e) { return false; } })],
      ['Images can\'t overflow (`max-width: 100%`)', (doc, win) => win.getComputedStyle(doc.querySelector('img')).maxWidth === '100%'],
    ],
  },
};

lessons.w11 = {
  minutes: 55,
  objectives: [
    'Build forms with labeled inputs of the right types',
    'Use built-in validation like required and type="email"',
    'Style forms so they are clear and accessible',
  ],
  body: `
    <h2>Forms collect information</h2>
    <p>Sign-ups, searches, quizzes and checkouts are all forms. A ${c('<form>')} wraps the fields, and a button with ${c('type="submit"')} sends it.</p>
    ${code(`<form>
  <label for="name">Full name</label>
  <input id="name" name="name" type="text" required>

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required>

  <label for="grade">Grade</label>
  <select id="grade" name="grade">
    <option>9</option>
    <option>10</option>
  </select>

  <button type="submit">Sign up</button>
</form>`)}
    <h2>Labels are not optional</h2>
    <p>Connect every field to a ${c('<label>')} by matching the label's ${c('for')} to the input's ${c('id')}. Screen readers then announce the label, and clicking the label puts the cursor in the field, which is a much bigger target on a phone. A placeholder is <em>not</em> a label: it disappears as soon as someone starts typing.</p>
    <h2>Pick the right input type</h2>
    <table>
      <tr><th>Type</th><th>Gives you</th></tr>
      <tr><td>${c('email')}</td><td>Email checking and an @ key on phone keyboards</td></tr>
      <tr><td>${c('number')}</td><td>A number keypad and min/max limits</td></tr>
      <tr><td>${c('date')}</td><td>A date picker</td></tr>
      <tr><td>${c('checkbox')}</td><td>On/off choices; several can be checked</td></tr>
      <tr><td>${c('radio')}</td><td>One choice from a group (give them the same ${c('name')})</td></tr>
      <tr><td>${c('password')}</td><td>Hidden characters</td></tr>
    </table>
    <p>Use ${c('<textarea>')} for longer text and ${c('<select>')} with ${c('<option>')}s for a drop-down.</p>
    <h2>Built-in validation</h2>
    <p>Attributes like ${c('required')}, ${c('minlength="8"')}, ${c('min="13"')} and ${c('type="email"')} make the browser check input before the form is sent. Real sites must <em>also</em> check on the server, because anyone can bypass the browser.</p>
    <h2>The name attribute</h2>
    <p>When a form is submitted, each value is sent with its field's ${c('name')}, like ${c('email=sam@example.com')}. No name, no data.</p>
    ${note('warn', 'Never build a form that asks for passwords or personal details unless it is going to a secure (https) site you trust. Phishing pages copy real forms to steal information.')}
  `,
  vocab: [
    ['<label>', 'Text that names a form field; link it with for and id.'],
    ['name attribute', 'The key a field\'s value is sent under when the form is submitted.'],
    ['required', 'An attribute that stops the form from submitting while the field is empty.'],
    ['Validation', 'Checking that input is complete and in the right format.'],
  ],
  tryIt: { html: '<form>\n  <label for="color">Favorite color</label>\n  <input id="color" name="color" type="color">\n  <label for="age">Age</label>\n  <input id="age" name="age" type="number" min="5" max="120">\n  <button type="submit">Send</button>\n</form>\n', css: 'form { display: grid; gap: 8px; max-width: 280px; font-family: system-ui; }\ninput, button { font: inherit; padding: 8px; }\n' },
  quiz: [
    q('How do you connect a `<label>` to an `<input>`?', ['Put them next to each other', 'Match the label\'s `for` to the input\'s `id`', 'Give them the same class', 'Use a placeholder'], 1, 'for and id must match.', 'HTML'),
    q('Which input type shows an @ key on phone keyboards and checks the format?', ['`text`', '`email`', '`url`', '`string`'], 1, 'type="email" adds both.', 'HTML'),
    q('Why isn\'t a placeholder a good replacement for a label?', ['Placeholders are not allowed', 'It disappears when the user starts typing', 'It makes the form submit', 'It is always invisible'], 1, 'Once typing starts, the hint is gone, and many screen readers handle placeholders poorly.', 'Accessibility'),
    q('For "Choose ONE size: small, medium or large", use…', ['Checkboxes', 'Radio buttons with the same name', 'A textarea', 'Three separate forms'], 1, 'Radio buttons in one group allow only one choice.', 'HTML'),
    q('Why must a server also check form data?', ['Browsers can\'t check anything', 'Browser validation can be bypassed', 'It makes the page load faster', 'It is required by CSS'], 1, 'Anyone can send data without going through your form.', 'Security'),
  ],
  assignment: {
    title: 'Club sign-up form',
    prompt: 'Build an accessible sign-up form for a school club.',
    steps: [
      'Add a `<form>` with fields for name, email and grade.',
      'Give every field a `<label>` connected with `for` and `id`.',
      'Make the email field `type="email"` and `required`.',
      'Use a `<select>` with at least two options for the grade.',
      'Add a submit button.',
    ],
    starter: { html: '<h1>Join the Robotics Club</h1>\n<!-- Build your form here -->\n', css: 'form { display: grid; gap: 10px; max-width: 320px; font-family: system-ui, sans-serif; }\nlabel { font-weight: 600; }\ninput, select, button { font: inherit; padding: 10px; border-radius: 8px; border: 1px solid #aab; }\nbutton { background: #10132b; color: white; border: 0; }\n' },
    checks: [
      ['There is a `<form>` with at least 3 fields', doc => !!doc.querySelector('form') && doc.querySelectorAll('form input, form select, form textarea').length >= 3],
      ['Every field has a connected label', doc => { const f = [...doc.querySelectorAll('form input:not([type=submit]):not([type=hidden]), form select, form textarea')]; return f.length > 0 && f.every(x => x.labels && x.labels.length > 0); }],
      ['A required email field', doc => !!doc.querySelector('input[type=email][required]')],
      ['A `<select>` with 2+ options', doc => [...doc.querySelectorAll('select')].some(s => s.options.length >= 2)],
      ['A submit button', doc => !!doc.querySelector('form button:not([type=button]), form input[type=submit]')],
    ],
  },
};

lessons.w12 = {
  minutes: 50,
  objectives: [
    'Style hover and focus states',
    'Animate changes smoothly with transitions and transforms',
    'Create keyframe animations that respect reduced-motion settings',
  ],
  body: `
    <h2>States</h2>
    <p><strong>Pseudo-classes</strong> style an element when it is in a certain state:</p>
    <ul>
      <li>${c(':hover')}: the mouse is over it.</li>
      <li>${c(':focus-visible')}: it was reached with the keyboard. Never remove focus outlines without replacing them; keyboard users depend on them.</li>
      <li>${c(':active')}: it is being pressed.</li>
    </ul>
    <h2>Transitions</h2>
    <p>A <strong>transition</strong> smooths the change between two states instead of jumping:</p>
    ${code(`.button {
  background: #8fa2ff;
  transition: background-color 0.2s ease, transform 0.2s ease;
}
.button:hover {
  background: #ff7ad9;
  transform: translateY(-3px);
}`)}
    <p>List the property, the duration and an <strong>easing</strong> curve (${c('ease')}, ${c('linear')}, ${c('ease-in-out')}).</p>
    <h2>Transforms</h2>
    <p>${c('transform')} moves, turns or resizes an element without disturbing the layout around it: ${c('translate(10px, 0)')}, ${c('rotate(15deg)')}, ${c('scale(1.1)')}. Transforms and ${c('opacity')} are the smoothest things to animate.</p>
    <h2>Keyframe animations</h2>
    <p>For motion that runs on its own, define ${c('@keyframes')} and attach them with ${c('animation')}:</p>
    ${code(`@keyframes pulse {
  from { transform: scale(1); }
  to   { transform: scale(1.08); }
}
.badge {
  animation: pulse 1s ease-in-out infinite alternate;
}`)}
    <h2>Respect people who need less motion</h2>
    <p>Some people get dizzy or sick from on-screen motion and turn on a "reduce motion" setting. Honor it:</p>
    ${code(`@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}`)}
    ${note('tip', 'Good motion is quick (150–300 ms for hovers) and has a purpose: it shows that something changed, opened or responded.')}
  `,
  vocab: [
    ['Pseudo-class', 'A keyword like :hover that styles an element in a certain state.'],
    ['Transition', 'A smooth change between two values over a set time.'],
    ['Transform', 'Moves, rotates or scales an element without affecting layout.'],
    ['@keyframes', 'Defines the steps of an animation.'],
  ],
  tryIt: { html: '<button class="button">Hover me</button>\n<span class="badge">NEW</span>\n', css: 'body { font-family: system-ui; padding: 30px; display: flex; gap: 20px; align-items: center; }\n.button {\n  padding: 12px 22px; border: 0; border-radius: 999px; font: 700 16px system-ui;\n  background: #8fa2ff; color: white; cursor: pointer;\n  transition: background-color 0.2s ease, transform 0.2s ease;\n}\n.button:hover { background: #ff7ad9; transform: translateY(-3px); }\n@keyframes pulse { from { transform: scale(1); } to { transform: scale(1.12); } }\n.badge { background: gold; padding: 4px 10px; border-radius: 6px; font-weight: 800; animation: pulse 0.8s ease-in-out infinite alternate; }\n' },
  quiz: [
    q('Which pseudo-class styles an element reached with the keyboard?', ['`:hover`', '`:focus-visible`', '`:active`', '`:visited`'], 1, ':focus-visible shows when keyboard users land on an element.', 'CSS'),
    q('In `transition: transform 0.3s ease`, what is `0.3s`?', ['The delay', 'The duration', 'The easing', 'The distance'], 1, 'The time value after the property is the duration.', 'CSS'),
    q('Which properties are smoothest to animate?', ['`width` and `height`', '`transform` and `opacity`', '`margin` and `padding`', '`font-family`'], 1, 'They don\'t force the browser to recalculate the layout.', 'CSS'),
    q('What does `@keyframes` define?', ['A media query', 'The steps of an animation', 'A font', 'A grid layout'], 1, 'Keyframes describe how an animation changes over time.', 'CSS'),
    q('Why use `prefers-reduced-motion`?', ['To make animations faster', 'To turn off motion for people who asked their device for less of it', 'To support old browsers', 'To save battery only'], 1, 'Motion can cause dizziness or nausea for some people.', 'Accessibility'),
  ],
  assignment: {
    title: 'Animated call-to-action',
    prompt: 'Make the "Join now" button feel alive while keeping it accessible.',
    steps: [
      'Add a `:hover` style to `.cta` that changes its look.',
      'Add a `transition` so the hover change is smooth.',
      'Create a `@keyframes` animation and apply it to `.badge`.',
      'Add a `prefers-reduced-motion` media query that turns the animation off.',
    ],
    starter: { html: '<button class="cta">Join now</button>\n<span class="badge">Spots left!</span>\n', css: 'body { font-family: system-ui, sans-serif; padding: 30px; }\n.cta { padding: 14px 26px; border: 0; border-radius: 999px; background: #10132b; color: white; font: 700 17px system-ui; cursor: pointer; }\n.badge { display: inline-block; margin-left: 12px; background: gold; padding: 4px 10px; border-radius: 6px; font-weight: 700; }\n\n/* Your animation code here */\n' },
    checks: [
      ['`.cta` has a `:hover` rule', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => /\.cta:hover/.test(r.selectorText || '')); } catch (e) { return false; } })],
      ['`.cta` has a transition', (doc, win) => win.getComputedStyle(doc.querySelector('.cta')).transitionDuration.split(',').some(d => parseFloat(d) > 0)],
      ['There is an `@keyframes` rule', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => r instanceof CSSKeyframesRule); } catch (e) { return false; } })],
      ['`.badge` uses an animation', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => /\.badge/.test(r.selectorText || '') && (r.style.animationName || r.style.animation) && !/none/.test(r.style.animationName)); } catch (e) { return false; } })],
      ['There is a `prefers-reduced-motion` media query', doc => [...doc.styleSheets].some(s => { try { return [...s.cssRules].some(r => r instanceof CSSMediaRule && /prefers-reduced-motion/.test(r.conditionText || r.media.mediaText)); } catch (e) { return false; } })],
    ],
  },
};

/* ═════════ Unit 4: JavaScript ═════════ */

lessons.w13 = {
  minutes: 55,
  objectives: [
    'Add JavaScript to a page and print to the console',
    'Store values in variables with const and let',
    'Work with strings, numbers, booleans, arrays and objects',
  ],
  body: `
    <h2>Making pages think</h2>
    <p>HTML and CSS describe a page. <strong>JavaScript</strong> is a programming language that makes it <em>do</em> things: respond to clicks, calculate, load new content, run games. You add it with a ${c('<script>')} element, usually at the end of the body or in a separate ${c('.js')} file.</p>
    ${code(`console.log('Hello from JavaScript!');`)}
    <p>${c('console.log')} prints to the browser's <strong>console</strong> (open developer tools → Console). It is your best friend for checking what your code is doing.</p>
    <h2>Variables</h2>
    <p>A <strong>variable</strong> is a named box for a value.</p>
    ${code(`const schoolName = 'Lincoln High'; // can't be reassigned
let score = 0;                     // can change
score = score + 10;                // now 10`)}
    <p>Use ${c('const')} by default and ${c('let')} only when the value needs to change. (Older code uses ${c('var')}; avoid it.)</p>
    <h2>Types of values</h2>
    <table>
      <tr><th>Type</th><th>Examples</th></tr>
      <tr><td>String (text)</td><td>${c("'Hello'")}, ${c('"Grade 10"')}</td></tr>
      <tr><td>Number</td><td>${c('42')}, ${c('3.14')}, ${c('-7')}</td></tr>
      <tr><td>Boolean</td><td>${c('true')}, ${c('false')}</td></tr>
      <tr><td>Array (a list)</td><td>${c("['red', 'green', 'blue']")}</td></tr>
      <tr><td>Object (labeled values)</td><td>${c("{ name: 'Sam', grade: 10 }")}</td></tr>
      <tr><td>Nothing yet</td><td>${c('null')}, ${c('undefined')}</td></tr>
    </table>
    <h2>Working with values</h2>
    ${code(`const scores = [88, 92, 79];
console.log(scores[0]);      // 88 (arrays count from 0)
console.log(scores.length);  // 3

const student = { name: 'Maya', grade: 9 };
console.log(student.name);   // Maya

// Template literals use backticks and \${ } to mix in values
const message = \`\${student.name} is in grade \${student.grade}.\`;`)}
    <p>Math works as you'd expect: ${c('+ - * /')}, plus ${c('%')} for the remainder. Careful: ${c("'5' + 3")} gives ${c("'53'")} because ${c('+')} joins strings. Convert with ${c('Number()')} first.</p>
    <h2>Changing the page</h2>
    <p>To show a result on the page, find an element and set its text:</p>
    ${code(`document.querySelector('#out').textContent = message;`)}
  `,
  vocab: [
    ['Variable', 'A named container for a value.'],
    ['const / let', 'const for values that won\'t be reassigned; let for values that will.'],
    ['Array', 'An ordered list of values, counted from index 0.'],
    ['Object', 'A group of named values (properties), like { name: "Sam" }.'],
    ['Template literal', 'A string in backticks that can include ${values}.'],
  ],
  tryIt: { html: '<p id="out"></p>\n', js: "const student = { name: 'Maya', grade: 9 };\nconst scores = [88, 92, 79];\n\nconst message = `${student.name} is in grade ${student.grade} and has ${scores.length} scores.`;\ndocument.querySelector('#out').textContent = message;\n" },
  quiz: [
    q('Which keyword should you use for a value that will never be reassigned?', ['`let`', '`const`', '`var`', '`fixed`'], 1, 'const is the default choice; use let only when you need to reassign.', 'JavaScript'),
    q('Given `const colors = [\'red\', \'green\', \'blue\']`, what is `colors[1]`?', ["`'red'`", "`'green'`", "`'blue'`", '`undefined`'], 1, 'Arrays count from 0, so index 1 is the second item.', 'JavaScript'),
    q("What is `'5' + 3`?", ['`8`', "`'53'`", '`53` as a number', 'An error'], 1, '+ joins strings, so the 3 becomes text.', 'JavaScript'),
    q('How do you get the name from `const s = { name: \'Ana\', grade: 11 }`?', ['`s[name]`', '`s.name`', '`s->name`', '`name.s`'], 1, 'Use a dot to read an object\'s property.', 'JavaScript'),
    q('What does `console.log()` do?', ['Shows text on the page', 'Prints a value in the browser\'s developer console', 'Saves a file', 'Logs you in'], 1, 'It prints to the console for debugging.', 'JavaScript'),
  ],
  assignment: {
    title: 'Report card calculator',
    prompt: 'Use variables, an array and an object to display a student summary and an average score.',
    steps: [
      'Create a `const student` object with a `name` and a `grade`.',
      'Show "NAME is in grade GRADE" in `#out` using a template literal.',
      'The scores are `[88, 92, 79, 95]`. Add them up, divide by how many there are, and show the average in `#avg`.',
    ],
    starter: { html: '<h1>Report Card</h1>\n<p id="out"></p>\n<p>Average: <span id="avg"></span></p>\n', js: "const scores = [88, 92, 79, 95];\n\n// 1. Create your student object\n\n// 2. Show the summary in #out\n\n// 3. Calculate and show the average in #avg\n" },
    checks: [
      ['`#out` says "… is in grade …"', doc => /\S+ is in grade \d+/i.test(doc.querySelector('#out')?.textContent || '')],
      ['`#avg` shows the correct average (88.5)', doc => /88\.5/.test(doc.querySelector('#avg')?.textContent || '')],
      ['The code uses a template literal', doc => [...doc.scripts].filter(s => !s.textContent.includes('dhChecks')).some(s => s.textContent.includes('`') && s.textContent.includes('${'))],
    ],
  },
};

lessons.w14 = {
  minutes: 60,
  objectives: [
    'Write functions with parameters and return values',
    'Make decisions with if, else if and else',
    'Repeat work with loops and array methods',
  ],
  body: `
    <h2>Functions</h2>
    <p>A <strong>function</strong> is a reusable recipe. You give it inputs (<strong>parameters</strong>), it does some work, and it can hand back a result with ${c('return')}.</p>
    ${code(`function area(width, height) {
  return width * height;
}
area(4, 5); // 20

// The same thing as an arrow function:
const area2 = (width, height) => width * height;`)}
    <h2>Decisions</h2>
    <p>${c('if')} runs code only when a condition is true. Chain more conditions with ${c('else if')}, and catch everything else with ${c('else')}.</p>
    ${code(`function canVote(age) {
  if (age >= 18) {
    return 'Yes';
  } else if (age >= 16) {
    return 'Soon: you can pre-register in many states';
  } else {
    return 'Not yet';
  }
}`)}
    <p>Comparisons: ${c('===')} (equal), ${c('!==')} (not equal), ${c('<')}, ${c('>')}, ${c('<=')}, ${c('>=')}. Combine them with ${c('&&')} (and), ${c('||')} (or) and ${c('!')} (not). Always use ${c('===')}, not ${c('==')}, which tries to convert types and can surprise you.</p>
    <h2>Loops</h2>
    <p>Loops repeat work. ${c('for...of')} walks through every item in an array:</p>
    ${code(`const scores = [88, 92, 79];
let total = 0;
for (const s of scores) {
  total += s;
}
console.log(total / scores.length); // 86.33…`)}
    <p>The classic ${c('for')} loop counts: ${c('for (let i = 0; i < 5; i++) { … }')} runs five times with ${c('i')} from 0 to 4. A ${c('while')} loop repeats as long as a condition stays true.</p>
    <h2>Array methods</h2>
    <p>Arrays have built-in methods that loop for you:</p>
    ${code(`const prices = [4, 12, 7];
const withTax = prices.map(p => p * 1.08);   // a new array
const cheap = prices.filter(p => p < 10);    // [4, 7]
prices.forEach(p => console.log(p));         // run code for each`)}
    ${note('tip', 'Name functions with verbs that describe what they do: <code>calculateTotal</code>, <code>showMessage</code>, <code>letterGrade</code>. Good names make code read like sentences.')}
  `,
  vocab: [
    ['Function', 'A named, reusable block of code.'],
    ['Parameter', 'A named input a function receives.'],
    ['return', 'Sends a value back from a function.'],
    ['Loop', 'Code that repeats, such as for, for...of or while.'],
  ],
  tryIt: { html: '<ul id="list"></ul>\n', js: "const animals = ['otter', 'falcon', 'tortoise'];\nconst list = document.querySelector('#list');\n\nfor (const a of animals) {\n  const li = document.createElement('li');\n  li.textContent = a.toUpperCase();\n  list.append(li);\n}\n" },
  quiz: [
    q('What does `return` do in a function?', ['Ends the program', 'Sends a value back to where the function was called', 'Prints to the console', 'Repeats the function'], 1, 'return hands a value back and stops the function.', 'JavaScript'),
    q('What does `[3, 8, 1].filter(n => n > 2)` give?', ['`[3, 8]`', '`[1]`', '`[3, 8, 1]`', '`true`'], 0, 'filter keeps the items where the test is true.', 'JavaScript'),
    q('Which comparison should you normally use for "is equal"?', ['`=`', '`==`', '`===`', '`=>`'], 2, '=== compares without converting types. = assigns a value.', 'JavaScript'),
    q('How many times does `for (let i = 0; i < 4; i++)` run?', ['3', '4', '5', 'Forever'], 1, 'i is 0, 1, 2 and 3: four times.', 'JavaScript'),
    q('What does `age >= 13 && age <= 19` check?', ['Age is 13 or 19', 'Age is between 13 and 19, inclusive', 'Age is under 13', 'Age is not a number'], 1, '&& requires both conditions to be true.', 'JavaScript'),
  ],
  assignment: {
    title: 'Letter grade function',
    prompt: 'Write a function that turns a score into a letter grade, then use a loop to list every score with its grade.',
    steps: [
      'Write `function letterGrade(score)` that returns "A" for 90+, "B" for 80–89, "C" for 70–79, "D" for 60–69 and "F" below 60.',
      'Loop over the `scores` array.',
      'For each score, add an `<li>` to `#grades` like "95: A".',
    ],
    starter: { html: '<h1>Grades</h1>\n<ul id="grades"></ul>\n', js: "const scores = [95, 83, 71, 64, 42];\n\nfunction letterGrade(score) {\n  // your code here\n}\n\n// Loop over scores and add an <li> for each to #grades\n" },
    checks: [
      ['`letterGrade` is a function', (doc, win) => typeof win.letterGrade === 'function'],
      ['`letterGrade(95)` is "A" and `letterGrade(90)` is "A"', (doc, win) => win.letterGrade(95) === 'A' && win.letterGrade(90) === 'A'],
      ['`letterGrade(85)` is "B", `75` is "C", `65` is "D"', (doc, win) => win.letterGrade(85) === 'B' && win.letterGrade(75) === 'C' && win.letterGrade(65) === 'D'],
      ['`letterGrade(42)` is "F"', (doc, win) => win.letterGrade(42) === 'F'],
      ['`#grades` lists all 5 scores', doc => doc.querySelectorAll('#grades li').length === 5 && /95\D+A/.test(doc.querySelector('#grades li').textContent)],
    ],
  },
};

lessons.w15 = {
  minutes: 60,
  objectives: [
    'Select and change elements with the DOM',
    'Respond to clicks, typing and form submissions with events',
    'Create and remove elements from JavaScript',
  ],
  body: `
    <h2>The DOM</h2>
    <p>When the browser reads your HTML, it builds a tree of objects called the <strong>Document Object Model</strong> (DOM). JavaScript can read and change that tree, and the page updates instantly.</p>
    <h2>Finding elements</h2>
    ${code(`const title = document.querySelector('h1');        // first match
const buttons = document.querySelectorAll('.btn'); // every match
const box = document.querySelector('#result');`)}
    <p>${c('querySelector')} uses the same selectors as CSS.</p>
    <h2>Changing elements</h2>
    ${code(`title.textContent = 'Welcome back!';  // change text
box.classList.add('highlight');          // add a class
box.classList.toggle('hidden');          // add or remove
box.style.color = 'tomato';              // one style
input.value;                             // what's typed in a field`)}
    <p>Prefer ${c('textContent')} for text. ${c('innerHTML')} reads text as HTML, so never put anything a user typed into it: someone could slip in a harmful script.</p>
    <h2>Events</h2>
    <p>An <strong>event</strong> is something that happens: a click, a key press, a form submission. ${c('addEventListener')} runs a function when it happens:</p>
    ${code(`const button = document.querySelector('#like');
let likes = 0;

button.addEventListener('click', () => {
  likes += 1;
  document.querySelector('#likes').textContent = likes;
});`)}
    <p>Useful events: ${c('click')}, ${c('input')} (every keystroke in a field), ${c('submit')} (a form is sent), ${c('keydown')}, ${c('change')}.</p>
    <h2>Forms without reloading</h2>
    <p>Submitting a form normally reloads the page. Stop that with ${c('event.preventDefault()')}, then handle the data yourself:</p>
    ${code(`form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.querySelector('input').value.trim();
  if (name === '') return;
  const li = document.createElement('li');
  li.textContent = name;
  document.querySelector('#names').append(li);
  form.reset();
});`)}
  `,
  vocab: [
    ['DOM', 'The Document Object Model: the browser\'s tree of objects for a page.'],
    ['Event', 'Something that happens on the page, like a click or a submit.'],
    ['Event listener', 'A function that runs when a specific event happens.'],
    ['preventDefault()', 'Stops the browser\'s normal action, like reloading on submit.'],
  ],
  tryIt: { html: '<button id="like">❤ Like</button>\n<p><span id="likes">0</span> likes</p>\n', js: "let likes = 0;\ndocument.querySelector('#like').addEventListener('click', () => {\n  likes += 1;\n  document.querySelector('#likes').textContent = likes;\n});\n" },
  quiz: [
    q('What does `document.querySelector(\'.card\')` return?', ['Every element with class card', 'The first element with class card', 'The text of the card', 'A new card'], 1, 'querySelector returns the first match; querySelectorAll returns all of them.', 'JavaScript'),
    q('Which is safest for putting a user\'s typed name on the page?', ['`innerHTML`', '`textContent`', '`document.write`', '`eval`'], 1, 'textContent treats input as plain text, so no code can run.', 'Security'),
    q('Which event fires on every keystroke in a text field?', ['`submit`', '`click`', '`input`', '`load`'], 2, 'input fires whenever the field\'s value changes.', 'JavaScript'),
    q('Why call `event.preventDefault()` in a submit handler?', ['To delete the form', 'To stop the page from reloading', 'To clear the inputs', 'To validate email'], 1, 'It cancels the default action, which for forms is sending and reloading.', 'JavaScript'),
    q('What does `el.classList.toggle(\'dark\')` do?', ['Always adds dark', 'Always removes dark', 'Adds dark if missing, removes it if present', 'Changes the text to dark'], 2, 'toggle flips the class on and off.', 'JavaScript'),
  ],
  assignment: {
    title: 'Counter and theme switch',
    prompt: 'Make the buttons work with event listeners.',
    steps: [
      'When `#plus` is clicked, add 1 to the number shown in `#count`.',
      'When `#reset` is clicked, set `#count` back to 0.',
      'When `#theme` is clicked, toggle the class `dark` on the `body`.',
    ],
    starter: { html: '<h1 id="count">0</h1>\n<button id="plus">+1</button>\n<button id="reset">Reset</button>\n<button id="theme">Toggle theme</button>\n', css: 'body { font-family: system-ui, sans-serif; padding: 20px; transition: background 0.3s; }\nbody.dark { background: #10132b; color: white; }\nbutton { font: inherit; padding: 8px 14px; margin-right: 6px; }\n', js: "// Your event listeners here\n" },
    checks: [
      ['Clicking +1 three times shows 3', doc => { doc.querySelector('#reset').click(); for (let i = 0; i < 3; i++) doc.querySelector('#plus').click(); return doc.querySelector('#count').textContent.trim() === '3'; }],
      ['Reset sets the count to 0', doc => { doc.querySelector('#plus').click(); doc.querySelector('#plus').click(); const up = doc.querySelector('#count').textContent.trim() !== '0'; doc.querySelector('#reset').click(); return up && doc.querySelector('#count').textContent.trim() === '0'; }],
      ['The theme button toggles `dark` on the body', doc => { const before = doc.body.classList.contains('dark'); doc.querySelector('#theme').click(); const mid = doc.body.classList.contains('dark'); doc.querySelector('#theme').click(); return mid !== before && doc.body.classList.contains('dark') === before; }],
    ],
  },
};

lessons.w16 = {
  minutes: 90,
  objectives: [
    'Plan an app before coding it',
    'Combine HTML, CSS and JavaScript into a working app',
    'Save data in the browser with localStorage',
  ],
  body: `
    <h2>Your final project: a to-do app</h2>
    <p>This week you'll put the whole course together. A to-do app sounds simple, but it uses everything: semantic HTML, a styled form, layout, events, the DOM, arrays and saving data.</p>
    <h2>Plan first</h2>
    <p>Professional developers plan before they type. Write down what the app must do:</p>
    <ol>
      <li>Type a task and press Enter (or click Add) to add it to the list.</li>
      <li>Empty tasks are ignored.</li>
      <li>Click a task to mark it done (and click again to undo).</li>
      <li>Show how many tasks are left.</li>
      <li>Tasks are still there after a page reload.</li>
    </ol>
    <h2>Keep data and display separate</h2>
    <p>Store tasks in an array of objects, and write one function that draws the list from that array. Every change updates the array, then calls the draw function. This pattern is the heart of modern frameworks like React.</p>
    ${code(`let tasks = []; // { text: 'Study', done: false }

function render() {
  list.innerHTML = '';
  for (const task of tasks) {
    const li = document.createElement('li');
    li.textContent = task.text;          // textContent keeps it safe
    li.classList.toggle('done', task.done);
    li.addEventListener('click', () => {
      task.done = !task.done;
      save();
      render();
    });
    list.append(li);
  }
  remaining.textContent = tasks.filter(t => !t.done).length;
}`)}
    <h2>Saving with localStorage</h2>
    <p>${c('localStorage')} keeps small amounts of text in the browser, even after it closes. It only stores strings, so convert the array with JSON:</p>
    ${code(`function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
function load() {
  tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
}`)}
    ${note('info', 'localStorage lives only in this browser on this device, and anyone using the device can read it. Never store passwords or private information in it.')}
    <h2>Stretch goals</h2>
    <ul>
      <li>A delete button on each task.</li>
      <li>A "Clear completed" button.</li>
      <li>Filters: All, Active, Done.</li>
      <li>Your own visual design, with hover states and a mobile-friendly layout.</li>
    </ul>
    <p>When you finish, you'll have built a real, working app from nothing. That's the same skill set professional front-end developers use every day.</p>
  `,
  vocab: [
    ['localStorage', 'Browser storage that keeps text after the page closes.'],
    ['JSON', 'A text format for data; JSON.stringify and JSON.parse convert to and from it.'],
    ['Render function', 'A function that redraws the page from your data.'],
    ['State', 'The data that describes what the app looks like right now.'],
  ],
  quiz: [
    q('Why keep tasks in an array instead of only in the HTML?', ['Arrays are faster to type', 'The data becomes the single source of truth that the page is drawn from', 'HTML can\'t show lists', 'localStorage requires arrays'], 1, 'Data first, display second, keeps the app predictable.', 'JavaScript'),
    q('What does `JSON.stringify(tasks)` do?', ['Deletes tasks', 'Turns the array into a text string', 'Sorts the tasks', 'Displays the tasks'], 1, 'localStorage stores text, so data is converted to a JSON string.', 'JavaScript'),
    q('Which should you NOT store in localStorage?', ['A to-do list', 'A theme preference', 'A password', 'A high score'], 2, 'localStorage is readable by anyone using the device.', 'Security'),
    q('How should the app treat an empty task?', ['Add a blank item', 'Ignore it', 'Show an error page', 'Reload the page'], 1, 'Check for empty input (after trim) and do nothing.', 'JavaScript'),
    q('Why use `textContent` for task text?', ['It\'s shorter', 'It prevents typed HTML or scripts from running', 'It adds bullet points', 'It saves to localStorage'], 1, 'Task text comes from users, so it must be treated as plain text.', 'Security'),
  ],
  assignment: {
    title: 'Final project: To-do app',
    prompt: 'Build a working to-do app. The HTML is started for you; write the JavaScript and make it look great.',
    steps: [
      'When `#todo-form` is submitted, add the text from `#todo-input` as a new `<li>` in `#list` (don\'t reload the page).',
      'Ignore empty tasks, and clear the input after adding.',
      'Clicking a task toggles the class `done` on it.',
      'Show the number of unfinished tasks in `#remaining`.',
      'Save tasks to localStorage so they survive a reload.',
    ],
    starter: {
      html: '<main class="app">\n  <h1>My Tasks</h1>\n  <form id="todo-form">\n    <label for="todo-input" class="sr">New task</label>\n    <input id="todo-input" placeholder="What do you need to do?" autocomplete="off">\n    <button type="submit">Add</button>\n  </form>\n  <ul id="list"></ul>\n  <p><span id="remaining">0</span> tasks left</p>\n</main>\n',
      css: 'body { font-family: system-ui, sans-serif; background: #f0f3ff; margin: 0; padding: 20px; }\n.app { max-width: 420px; margin: 0 auto; background: white; padding: 20px; border-radius: 16px; }\n.sr { position: absolute; left: -9999px; }\nform { display: flex; gap: 8px; }\ninput { flex: 1; padding: 10px; font: inherit; }\nbutton { padding: 10px 16px; font: inherit; }\n#list { padding: 0; list-style: none; }\n#list li { padding: 10px; border-bottom: 1px solid #eee; cursor: pointer; }\n#list li.done { text-decoration: line-through; color: #999; }\n',
      js: "const form = document.querySelector('#todo-form');\nconst input = document.querySelector('#todo-input');\nconst list = document.querySelector('#list');\nconst remaining = document.querySelector('#remaining');\n\nlet tasks = [];\n\n// Build your app here\n",
    },
    checks: [
      ['Submitting adds a task to the list', doc => { const n = doc.querySelectorAll('#list li').length; doc.querySelector('#todo-input').value = 'Check task'; doc.querySelector('#todo-form').requestSubmit(); return doc.querySelectorAll('#list li').length === n + 1 && [...doc.querySelectorAll('#list li')].some(li => li.textContent.includes('Check task')); }],
      ['The input is cleared after adding', doc => doc.querySelectorAll('#list li').length > 0 && doc.querySelector('#todo-input').value === ''],
      ['Empty tasks are ignored', doc => { const n = doc.querySelectorAll('#list li').length; doc.querySelector('#todo-input').value = '   '; doc.querySelector('#todo-form').requestSubmit(); return n > 0 && doc.querySelectorAll('#list li').length === n; }],
      ['Clicking a task toggles `done`', doc => { const li = [...doc.querySelectorAll('#list li')].find(x => x.textContent.includes('Check task')); if (!li) return false; li.click(); const again = [...doc.querySelectorAll('#list li')].find(x => x.textContent.includes('Check task')); return again.classList.contains('done'); }],
      ['`#remaining` counts unfinished tasks', doc => { const lis = [...doc.querySelectorAll('#list li')]; return lis.length > 0 && Number(doc.querySelector('#remaining').textContent) === lis.filter(li => !li.classList.contains('done')).length; }],
      ['Tasks are saved to localStorage', (doc, win) => { for (let i = 0; i < win.localStorage.length; i++) { const v = win.localStorage.getItem(win.localStorage.key(i)) || ''; if (v.includes('Check task')) return true; } return false; }],
    ],
  },
};

/* ═════════ Unit tests ═════════ */

const tests = {
  'unit-1': {
    title: 'Unit 1 test: HTML Foundations',
    minutes: 20,
    questions: [
      q('Which element is a void element?', ['`<p>`', '`<img>`', '`<h1>`', '`<ul>`'], 1, '<img> has no content and no closing tag.', 'HTML'),
      q('Which correctly nests a list item?', ['`<li><ul>Milk</ul></li>`', '`<ul><li>Milk</li></ul>`', '`<ul>Milk</ul>`', '`<list><item>Milk</item></list>`'], 1, 'List items go inside ul or ol.', 'HTML'),
      q('What should `alt` text be for a purely decorative swirl image?', ['"Decorative swirl image"', 'An empty string, `alt=""`', 'Leave the attribute out', '"image.png"'], 1, 'Empty alt tells screen readers to skip it.', 'Accessibility'),
      q('Which element best wraps a site\'s copyright notice?', ['`<header>`', '`<aside>`', '`<footer>`', '`<nav>`'], 2, 'Footers hold closing information like copyright.', 'HTML'),
      q('`<a href="https://example.com" target="_blank" rel="noopener">` opens…', ['In the same tab', 'In a new tab, safely', 'A download', 'An email'], 1, 'target="_blank" opens a new tab; rel="noopener" is the safety partner.', 'HTML'),
      q('Which is the correct heading order for a section inside the main topic?', ['h1 → h3', 'h1 → h2', 'h2 → h1', 'h1 → h6'], 1, 'Don\'t skip levels.', 'HTML'),
      q('What does `<html lang="en">` help with?', ['Page speed', 'Screen-reader pronunciation and translation tools', 'Making text bigger', 'Nothing'], 1, 'The lang attribute tells software which language the page is in.', 'Accessibility'),
      q('Which tag is most appropriate for a self-contained news story?', ['`<div>`', '`<section>`', '`<article>`', '`<span>`'], 2, 'Articles stand on their own.', 'HTML'),
    ],
  },
  'unit-2': {
    title: 'Unit 2 test: Styling with CSS',
    minutes: 20,
    questions: [
      q('Which selector is most specific?', ['`p`', '`.intro`', '`#intro`', '`body p`'], 2, 'An id selector beats classes and elements.', 'CSS'),
      q('Two rules with equal specificity set different colors. Which wins?', ['The first one', 'The last one', 'Neither', 'The shorter one'], 1, 'With equal specificity, the later rule wins.', 'CSS'),
      q('Which property adds space inside a box?', ['`margin`', '`padding`', '`gap`', '`border`'], 1, 'Padding is inside the border.', 'CSS'),
      q('With `box-sizing: border-box`, `width: 300px` includes…', ['Content only', 'Content and padding and border', 'Margin too', 'Nothing; it\'s ignored'], 1, 'border-box includes padding and border in the width.', 'CSS'),
      q('A root font size of 16px makes `2rem` equal to…', ['8px', '16px', '32px', '2px'], 2, '2 × 16 = 32px.', 'CSS'),
      q('In a flex row, which property vertically centers items?', ['`justify-content: center`', '`align-items: center`', '`text-align: center`', '`vertical-align: middle`'], 1, 'align-items works on the cross axis, which is vertical for a row.', 'CSS'),
      q('Which property is inherited by default?', ['`border`', '`margin`', '`color`', '`padding`'], 2, 'Text properties like color and font-family inherit.', 'CSS'),
      q('`flex-wrap: wrap` lets items…', ['Overlap', 'Move to a new line when out of room', 'Shrink to nothing', 'Become a grid'], 1, 'Wrapping moves extra items onto a new line.', 'CSS'),
    ],
  },
  'unit-3': {
    title: 'Unit 3 test: Layout and Interaction',
    minutes: 20,
    questions: [
      q('`grid-template-columns: 1fr 1fr 2fr` creates…', ['Three equal columns', 'Three columns, the last twice as wide as each of the others', 'Four columns', 'Two columns'], 1, '2fr gets twice the share of 1fr.', 'CSS'),
      q('Which media query targets screens *at most* 599px wide?', ['`@media (min-width: 599px)`', '`@media (max-width: 599px)`', '`@media (width < 0)`', '`@media phone`'], 1, 'max-width means "this wide or narrower".', 'CSS'),
      q('Which is the best way to keep images inside their containers on phones?', ['`img { width: 2000px; }`', '`img { max-width: 100%; height: auto; }`', '`img { display: none; }`', '`img { float: left; }`'], 1, 'Fluid images scale down to fit.', 'CSS'),
      q('Which input type gives a date picker?', ['`type="calendar"`', '`type="date"`', '`type="time-day"`', '`type="text"`'], 1, 'type="date" shows the browser\'s date picker.', 'HTML'),
      q('Radio buttons in the same group must share the same…', ['`id`', '`class`', '`name`', '`value`'], 2, 'A shared name groups them so only one can be chosen.', 'HTML'),
      q('What does `transform: scale(1.1)` do?', ['Moves the element 1.1px', 'Makes it 10% bigger without shifting the layout', 'Rotates it', 'Changes its font size'], 1, 'Scale resizes visually without affecting surrounding layout.', 'CSS'),
      q('Which selector styles a button only while the mouse is over it?', ['`button:focus`', '`button:hover`', '`button:active`', '`button.hover`'], 1, ':hover applies while the pointer is over the element.', 'CSS'),
      q('Why should forms be checked on the server too?', ['Browsers can\'t validate', 'Anyone can send data that skips the browser\'s checks', 'It makes CSS work', 'Servers are faster than phones'], 1, 'Client-side checks are a convenience, not security.', 'Security'),
    ],
  },
  'unit-4': {
    title: 'Unit 4 test: JavaScript',
    minutes: 25,
    questions: [
      q('What is the value of `x` after `let x = 5; x = x * 2 + 1;`?', ['`10`', '`11`', '`12`', '`7`'], 1, '5 × 2 = 10, plus 1 = 11.', 'JavaScript'),
      q('`[2, 4, 6].map(n => n / 2)` returns…', ['`[1, 2, 3]`', '`[4, 8, 12]`', '`6`', '`[2, 4, 6]`'], 0, 'map makes a new array by applying the function to each item.', 'JavaScript'),
      q('Which line adds a click listener correctly?', ["`btn.onClick('click', go)`", "`btn.addEventListener('click', go)`", "`btn.listen(click, go)`", "`addEvent(btn, go)`"], 1, 'addEventListener takes the event name and a function.', 'JavaScript'),
      q('What does this print? `const a = [1, 2, 3]; console.log(a.length);`', ['`2`', '`3`', '`4`', '`undefined`'], 1, 'length is the number of items.', 'JavaScript'),
      q('Which is true about `const`?', ['It can never hold an array', 'It can\'t be reassigned', 'It is the same as var', 'It only holds numbers'], 1, 'A const variable can\'t be reassigned (though an array inside it can still change).', 'JavaScript'),
      q('`JSON.parse(\'[1,2]\')` gives…', ['The string "[1,2]"', 'The array `[1, 2]`', 'The number 12', 'An error'], 1, 'JSON.parse turns JSON text back into data.', 'JavaScript'),
      q('What does `if (score >= 90) {…} else if (score >= 80) {…}` do for a score of 95?', ['Runs both blocks', 'Runs only the first block', 'Runs only the second block', 'Runs neither'], 1, 'The first true branch runs, and the rest are skipped.', 'JavaScript'),
      q('Which is the main danger of `el.innerHTML = userInput`?', ['It is slow', 'Typed HTML or scripts could run on the page', 'It deletes the element', 'Nothing'], 1, 'Use textContent for user input.', 'Security'),
    ],
  },
};

export default { lessons, tests };
