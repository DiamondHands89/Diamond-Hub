// SAT Prep. Strategy lessons for every domain of the digital SAT, plus timed practice sets.
// All questions are original practice items written for Diamond Hub, not official SAT questions.
import { q, qp, note } from '../author.js';

const RW = 'Reading & Writing', M = 'Math';
const plan = (title, prompt, rubric) => ({ title, prompt, rubric, minWords: 120 });

const lessons = {
  w1: {
    minutes: 30,
    objectives: ['Describe the structure and timing of the digital SAT', 'Explain how adaptive modules and scoring work', 'Set a target score and a study plan'],
    body: `
      <h2>The test at a glance</h2>
      <p>The SAT is taken on a laptop or tablet in College Board's <strong>Bluebook</strong> app. It has two sections, and each section is split into two <strong>modules</strong>:</p>
      <table>
        <tr><th>Section</th><th>Questions</th><th>Time</th></tr>
        <tr><td>Reading and Writing</td><td>54 (two modules of 27)</td><td>64 minutes</td></tr>
        <tr><td>Math</td><td>44 (two modules of 22)</td><td>70 minutes</td></tr>
      </table>
      <p>There is a 10-minute break between the sections. The whole test takes about two hours and fifteen minutes.</p>
      <h2>Adaptive modules</h2>
      <p>The SAT is <strong>adaptive by module</strong>. How you do on the first module of a section decides whether your second module is easier or harder. A harder second module is good news: it is what makes the highest scores possible. Within a module you can skip around, flag questions and come back, but once a module ends you can't return to it.</p>
      <h2>Scoring</h2>
      <p>Each section is scored from 200 to 800, for a total of <strong>400 to 1600</strong>. There is <strong>no penalty for wrong answers</strong>, so never leave a question blank.</p>
      <h2>Tools you get</h2>
      <ul>
        <li>A built-in <strong>Desmos graphing calculator</strong> for the entire Math section (you may also bring an approved calculator).</li>
        <li>A <strong>reference sheet</strong> of common math formulas.</li>
        <li>A countdown timer, a flag-for-review button, and an answer eliminator.</li>
      </ul>
      <p>Every Reading and Writing question has its own short passage, usually 25 to 150 words. About a quarter of the Math questions ask you to type in your own answer instead of choosing one.</p>
      ${note('tip', 'Download Bluebook early and take College Board\'s free full-length practice tests in it. Practicing on the real interface removes surprises on test day.')}
    `,
    quiz: [
      q('How many questions are in the Reading and Writing section?', ['44', '54', '65', '98'], 1, 'Two modules of 27 questions each.', 'Test format'),
      q('What decides the difficulty of your second module in a section?', ['Your grade level', 'Your performance on the first module', 'A random draw', 'Your PSAT score'], 1, 'The SAT adapts by module based on how you did on module 1.', 'Test format'),
      q('Should you ever leave a question blank?', ['Yes, wrong answers lose points', 'Only in Math', 'No, there is no penalty for guessing', 'Only on the last question'], 2, 'Wrong answers cost nothing, so always answer.', 'Strategy'),
      q('When can you use a calculator?', ['Never', 'Only in Math module 2', 'Throughout the Math section', 'In both sections'], 2, 'A calculator, including the built-in Desmos, is allowed for all of Math.', 'Test format'),
    ],
    assignment: plan('Your SAT game plan', 'Write your personal SAT plan: your target score and why, your test date, how many hours a week you will study, your current strengths and weaknesses, and how you will use practice tests.', ['States a specific target score and test date', 'Includes a realistic weekly schedule', 'Names at least one strength and one weakness', 'Explains how practice tests fit in']),
  },

  w2: {
    minutes: 35,
    objectives: ['Find central ideas and key details', 'Choose evidence that supports a claim, including data from tables and graphs', 'Make logical inferences'],
    body: `
      <h2>What Information and Ideas tests</h2>
      <p>These questions check whether you understand what a text says and can use evidence. There are three kinds:</p>
      <ul>
        <li><strong>Central Ideas and Details</strong>: What is the main point? What does the text say about X?</li>
        <li><strong>Command of Evidence</strong>: Which quotation or which data from a table or graph best supports a claim?</li>
        <li><strong>Inferences</strong>: Which choice most logically completes the text?</li>
      </ul>
      <h2>Strategy</h2>
      <ol>
        <li><strong>Read the question first</strong> so you know what you are looking for.</li>
        <li><strong>Predict an answer</strong> in your own words before looking at the choices.</li>
        <li><strong>Eliminate</strong> choices that are too broad, too narrow, or not supported by the text, even if they sound true in real life.</li>
      </ol>
      <h2>Data questions</h2>
      <p>For tables and graphs, read the title, labels and units first. The right answer must be <strong>accurate to the data</strong> and <strong>relevant to the claim</strong>. A choice can be true about the graph and still be wrong if it doesn't support the specific claim in the question.</p>
      ${note('tip', 'On inference questions, the right answer is the one the passage forces to be true, not the one that might be true. If you need outside knowledge to justify it, it\'s probably wrong.')}
    `,
    quiz: [
      qp('Urban beekeeping has grown rapidly in many cities. Supporters argue that rooftop hives help pollinators, but some ecologists caution that too many honeybee colonies may compete with native bees for limited flowers. A study in Montreal found that as the number of urban hives rose, the amount of pollen available to each bee fell.', 'Which choice best states the main idea of the text?', ['Urban beekeeping is illegal in most cities.', 'Rooftop hives are popular, but they may harm native bees by increasing competition for flowers.', 'Native bees produce more honey than honeybees.', 'Montreal has more beehives than any other city.'], 1, 'The text presents the popularity of hives, then the caution and supporting study.', RW),
      qp('Marine biologist Mariana Ortiz hypothesizes that sea otters keep kelp forests healthy by eating sea urchins, which graze on kelp.', 'Which finding, if true, would most directly support Ortiz\'s hypothesis?', ['Areas with more sea otters have fewer urchins and denser kelp.', 'Sea otters often rest by wrapping themselves in kelp.', 'Sea urchins are found along many coastlines.', 'Kelp grows faster in cold water.'], 0, 'It links more otters to fewer urchins and healthier kelp, which is the chain the hypothesis describes.', RW),
      qp('Share of survey respondents who read for pleasure at least once a week: 2010: 48% · 2015: 44% · 2020: 41%.\nResearchers concluded that weekly reading for pleasure declined over the decade.', 'Which choice best uses data from the table to support the researchers\' conclusion?', ['48% of respondents read weekly in 2010, compared with 41% in 2020.', '44% of respondents read weekly in 2015.', 'More than 40% of respondents read weekly in every year.', '2020 had the fewest respondents.'], 0, 'Only the first choice compares the start and end of the decade to show a decline.', RW),
      qp('Early telescopes produced blurry, rainbow-edged images because glass lenses bend different colors of light by different amounts. Isaac Newton designed a telescope that gathered light with a curved mirror instead of a lens. Because a mirror reflects all colors at the same angle, Newton\'s design ______', 'Which choice most logically completes the text?', ['required much larger glass lenses.', 'avoided the color blurring caused by lenses.', 'could only be used during daylight.', 'made distant objects appear closer than lenses could.'], 1, 'If all colors reflect the same way, the color separation from lenses disappears.', RW),
    ],
  },

  w3: {
    minutes: 35,
    objectives: ['Choose the most precise word for a context', 'Identify the structure and purpose of a text', 'Connect ideas across two related texts'],
    body: `
      <h2>Words in Context</h2>
      <p>You'll fill a blank with the most logical and precise word. Cover the choices, read the whole sentence, and <strong>predict your own word</strong> from the clues. Look for signal words: <em>although</em> and <em>yet</em> mean contrast; a colon or <em>because</em> means explanation.</p>
      <h2>Text Structure and Purpose</h2>
      <p>These ask what a text or a sentence is <em>doing</em>: introducing a problem, giving an example, challenging a view, describing a process. Use verbs to describe purpose: "It challenges a common assumption", "It illustrates a claim with an example".</p>
      <h2>Cross-Text Connections</h2>
      <p>You'll read two short texts on the same topic. Ask: Do they agree? Does Text 2 add evidence, offer an exception, or disagree? Then predict how one author would respond to the other.</p>
      ${note('tip', 'Wrong answers on vocabulary questions are often real words with the wrong <strong>tone</strong>. If the sentence is positive, a negative word is out, however sophisticated it sounds.')}
    `,
    quiz: [
      q('The scientist\'s results were ______: other labs repeated the experiment many times and always got the same outcome.', ['dubious', 'robust', 'fleeting', 'arbitrary'], 1, 'Results that hold up when repeated are robust.', RW),
      q('Although the mayor\'s speech was brief, it was far from ______; she addressed every major concern raised at the meeting.', ['superficial', 'thorough', 'eloquent', 'recent'], 0, '"Brief but far from superficial" fits a short speech that still covered everything.', RW),
      qp('Most people picture deserts as lifeless. Yet the Sonoran Desert is home to more than 2,000 species of plants, from towering saguaro cacti to tiny wildflowers that bloom only after rare rains.', 'Which choice best describes the function of the second sentence?', ['It offers evidence that challenges a common assumption.', 'It explains the history of the Sonoran Desert.', 'It argues that deserts should be protected.', 'It explains why rain is rare in deserts.'], 0, 'The first sentence states the assumption; the second contradicts it with evidence.', RW),
      qp('Text 1: Some economists argue that raising the minimum wage reduces employment, because businesses hire fewer workers when labor costs rise.\nText 2: A study of two neighboring areas found that after one raised its minimum wage, restaurant employment there did not fall compared with the area that kept the lower wage.', 'How would the author of Text 2 most likely respond to the argument in Text 1?', ['By agreeing that higher wages always reduce jobs', 'By pointing to a case where the predicted job losses did not occur', 'By arguing that restaurants should pay less', 'By claiming that economists do not study wages'], 1, 'Text 2 offers evidence that doesn\'t match Text 1\'s prediction.', RW),
    ],
  },

  w4: {
    minutes: 35,
    objectives: ['Use notes to write a sentence that meets a specific goal', 'Choose transitions that match the logical relationship between ideas'],
    body: `
      <h2>Rhetorical Synthesis</h2>
      <p>You'll see a student's bullet-point notes and a goal, such as "emphasize a difference" or "introduce the study to an unfamiliar audience". Pick the sentence that <strong>meets the goal</strong>. Several choices will be accurate to the notes; only one does what the question asks. Read the goal first, and underline its key words.</p>
      <h2>Transitions</h2>
      <p>Decide how the two sentences relate, then pick the word that names that relationship:</p>
      <table>
        <tr><th>Relationship</th><th>Transitions</th></tr>
        <tr><td>Contrast</td><td>however, nevertheless, in contrast, still</td></tr>
        <tr><td>Cause and effect</td><td>therefore, as a result, consequently, thus</td></tr>
        <tr><td>Adding a similar point</td><td>moreover, furthermore, additionally, similarly</td></tr>
        <tr><td>Example</td><td>for example, for instance</td></tr>
        <tr><td>Sequence</td><td>then, finally, subsequently</td></tr>
      </table>
      ${note('tip', 'Say the relationship out loud before you look: "The second sentence is a result of the first." Then choose the transition that matches.')}
    `,
    quiz: [
      qp('A student has taken these notes:\n• The Great Wall of China is a series of fortifications.\n• Construction began in the 7th century BCE.\n• Its best-known sections were built during the Ming dynasty (1368–1644).\n• Its total length is about 21,000 kilometers.', 'The student wants to emphasize the wall\'s great length. Which choice most effectively uses relevant information from the notes to accomplish this goal?', ['The best-known sections of the Great Wall date to the Ming dynasty.', 'Stretching about 21,000 kilometers, the Great Wall of China is a vast series of fortifications.', 'Construction on the Great Wall began in the 7th century BCE.', 'The Great Wall of China is a series of fortifications.'], 1, 'Only this choice mentions the length.', RW),
      q('Solar panels have become far cheaper over the past decade. ______, many homeowners who once found them too expensive are now installing them.', ['However', 'As a result', 'For example', 'In contrast'], 1, 'Lower prices cause more installations: cause and effect.', RW),
      q('Octopuses can change the color of their skin in a fraction of a second. ______, some species can change the texture of their skin to match rocks or coral.', ['Moreover', 'Nevertheless', 'Therefore', 'Instead'], 0, 'The second sentence adds a similar ability.', RW),
      q('Early electric cars were praised for being quiet and clean. ______, critics pointed out that their batteries could not travel very far on a charge.', ['Similarly', 'Thus', 'However', 'For instance'], 2, 'Praise followed by criticism is a contrast.', RW),
    ],
  },

  w5: {
    minutes: 35,
    objectives: ['Join independent clauses correctly', 'Use semicolons, colons and dashes', 'Avoid unnecessary punctuation'],
    body: `
      <h2>Independent clauses</h2>
      <p>An <strong>independent clause</strong> has a subject and a verb and can stand alone as a sentence. Two of them can be joined in only a few ways:</p>
      <ul>
        <li>A period: <em>The bell rang. Students left.</em></li>
        <li>A semicolon: <em>The bell rang; students left.</em></li>
        <li>A comma plus a FANBOYS word (for, and, nor, but, or, yet, so): <em>The bell rang, and students left.</em></li>
      </ul>
      <p>A comma alone between two independent clauses is a <strong>comma splice</strong>, and it is always wrong on the SAT. Words like <em>however</em> and <em>therefore</em> are not FANBOYS, so they need a semicolon or period before them: <em>It rained; however, the game continued.</em></p>
      <h2>Colons and dashes</h2>
      <p>A <strong>colon</strong> comes after a complete clause and introduces a list, an explanation or an example. A pair of <strong>dashes</strong> works like a pair of commas around extra information; don't mix one dash with one comma.</p>
      <h2>When to use no punctuation</h2>
      <p>Never separate a subject from its verb, or a verb from its object, with a single comma. "The students in the robotics club<strong>,</strong> built a rover" is wrong.</p>
    `,
    quiz: [
      q('The museum\'s new exhibit features ancient pottery ______ can also try making their own clay bowls.', ['pottery, visitors', 'pottery; visitors', 'pottery visitors', 'pottery, and, visitors'], 1, 'Two independent clauses: a semicolon joins them. A comma alone would be a splice.', RW),
      q('The coach told the team that winning requires one quality above all ______ patience.', ['all: patience', 'all; patience', 'all and patience', 'all patience'], 0, 'A colon after a complete clause introduces the explanation.', RW),
      q('Researchers studying the ______ found that it can survive temperatures below −30°C.', ['beetle,', 'beetle', 'beetle;', 'beetle:'], 1, 'No punctuation between the subject ("Researchers studying the beetle") and the verb ("found").', RW),
      q('Mount Everest is the highest mountain above sea ______ Mauna Kea, measured from its base on the ocean floor, is taller.', ['level,', 'level; however,', 'level however', 'level, however,'], 1, '"However" between two independent clauses needs a semicolon before it and a comma after.', RW),
    ],
  },

  w6: {
    minutes: 35,
    objectives: ['Make subjects and verbs agree', 'Match pronouns to their antecedents', 'Fix dangling modifiers and possessives'],
    body: `
      <h2>Subject-verb agreement</h2>
      <p>Find the real subject. Cross out prepositional phrases and extra information between commas: "The <s>collection of rare coins</s> collection … <strong>is</strong>". Words like <em>each</em>, <em>every</em>, <em>either</em> and <em>neither</em> are singular.</p>
      <h2>Pronouns</h2>
      <p>A pronoun must match the noun it replaces. A company, a team or a city is singular: <strong>it</strong>, <strong>its</strong>. Remember: <em>its</em> = belonging to it; <em>it's</em> = it is. <em>Their</em> = belonging to them; <em>they're</em> = they are; <em>there</em> = a place.</p>
      <h2>Verb tense</h2>
      <p>Keep tense consistent with the rest of the passage unless the timing actually changes.</p>
      <h2>Modifiers</h2>
      <p>An opening phrase describes whatever comes right after the comma. "<em>Walking through the forest</em>, the trees amazed the hikers" says the trees were walking. Fix it so the subject is who did the action: "<em>Walking through the forest, the hikers</em> were amazed…"</p>
      <h2>Possessives</h2>
      <p>One scientist's notes; two scientists' notes; the children's books. A plural noun with no ownership has no apostrophe.</p>
    `,
    quiz: [
      q('The collection of rare coins, which includes pieces from ancient Rome, ______ on display this month.', ['are', 'is', 'were', 'have been'], 1, 'The subject is "collection", which is singular.', RW),
      q('Each of the robotics teams brought ______ own toolkit to the competition.', ['their', 'its', 'it\'s', 'they\'re'], 1, '"Each" is singular, so the possessive is "its".', RW),
      q('Walking through the forest, ______', ['the tall trees amazed the hikers.', 'the hikers were amazed by the tall trees.', 'amazement filled the hikers.', 'the hikers\' amazement grew.'], 1, 'The hikers are the ones walking, so they must come right after the comma.', RW),
      q('Both ______ findings surprised the committee.', ['scientists', 'scientist\'s', 'scientists\'', 'scientists\'s'], 2, 'Two scientists own the findings: plural possessive.', RW),
    ],
  },

  w7: {
    minutes: 40,
    objectives: ['Solve linear equations and inequalities', 'Interpret slope and intercepts in context', 'Solve systems of linear equations'],
    body: `
      <h2>Algebra on the SAT</h2>
      <p>Algebra is about a third of the Math section. Expect linear equations, linear functions, inequalities and systems, often in real-world contexts.</p>
      <h2>Linear models</h2>
      <p>In ${'<em>y = mx + b</em>'}, <strong>m</strong> is the slope (the rate of change) and <strong>b</strong> is the starting value. In a word problem, the "per" amount is usually the slope and the one-time amount is the intercept. A gym that charges a $25 sign-up fee and $15 per month costs <em>C = 15m + 25</em>.</p>
      <h2>Systems</h2>
      <p>Two equations, two unknowns. Use <strong>elimination</strong> when adding or subtracting the equations cancels a variable, <strong>substitution</strong> when one variable is already alone, or graph both lines and find where they cross.</p>
      <ul>
        <li>One solution: the lines cross once.</li>
        <li>No solution: parallel lines (same slope, different intercepts).</li>
        <li>Infinitely many: the same line.</li>
      </ul>
      <h2>Inequalities</h2>
      <p>Solve like equations, but <strong>flip the sign</strong> when you multiply or divide by a negative number.</p>
    `,
    quiz: [
      q('If 3x − 7 = 11, what is the value of x?', ['4/3', '6', '18', '4'], 1, 'Add 7: 3x = 18, so x = 6.', M),
      q('A gym charges a $25 sign-up fee plus $15 per month. Which equation gives the total cost C after m months?', ['C = 15m + 25', 'C = 25m + 15', 'C = 40m', 'C = 15(m + 25)'], 0, 'The monthly rate is the slope; the one-time fee is the intercept.', M),
      q('If x + y = 10 and x − y = 4, what is x?', ['3', '6', '7', '14'], 2, 'Add the equations: 2x = 14, so x = 7.', M),
      q('What is the slope of the line y = −2x + 5?', ['5', '−2', '2', '−5/2'], 1, 'In y = mx + b, the slope is m = −2.', M),
      q('Which value of x satisfies 2x + 3 > 11?', ['2', '3', '4', '5'], 3, '2x > 8 means x > 4, so only 5 works.', M),
    ],
  },

  w8: {
    minutes: 40,
    objectives: ['Solve quadratic equations', 'Work with exponential growth and decay', 'Rewrite equivalent expressions'],
    body: `
      <h2>Advanced Math</h2>
      <p>This domain, also about a third of the Math section, covers nonlinear functions: quadratics, exponentials, polynomials and rational expressions.</p>
      <h2>Quadratics</h2>
      <ul>
        <li><strong>Factor</strong>: x² − 5x + 6 = (x − 2)(x − 3), so x = 2 or x = 3.</li>
        <li><strong>Quadratic formula</strong>: x = (−b ± √(b² − 4ac)) / 2a, for any ax² + bx + c = 0.</li>
        <li>The <strong>discriminant</strong> b² − 4ac tells you how many real solutions: positive → 2, zero → 1, negative → 0.</li>
        <li><strong>Vertex form</strong> y = a(x − h)² + k has its vertex at (h, k).</li>
      </ul>
      <h2>Exponentials</h2>
      <p>Growth or decay by a constant <em>percent</em> is exponential: <em>y = a(1 + r)<sup>t</sup></em> for growth and <em>a(1 − r)<sup>t</sup></em> for decay. Something that doubles every 3 hours from 500 is <em>500(2)<sup>t/3</sup></em>.</p>
      <h2>Equivalent expressions</h2>
      <p>Know these patterns cold: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², and a² − b² = (a + b)(a − b).</p>
    `,
    quiz: [
      q('What are the solutions to x² − 5x + 6 = 0?', ['−2 and −3', '2 and 3', '1 and 6', '−1 and 6'], 1, '(x − 2)(x − 3) = 0.', M),
      q('If f(x) = 3(2)^x, what is f(3)?', ['18', '24', '216', '12'], 1, '2³ = 8, and 3 × 8 = 24.', M),
      q('Which expression is equivalent to (x + 4)²?', ['x² + 16', 'x² + 4x + 16', 'x² + 8x + 16', '2x + 8'], 2, '(a + b)² = a² + 2ab + b².', M),
      q('A colony of 500 bacteria doubles every 3 hours. Which function gives the population after t hours?', ['P = 500(2)^(3t)', 'P = 500(2)^(t/3)', 'P = 500 + 2t', 'P = 500(3)^(t/2)'], 1, 'One doubling every 3 hours means the exponent is t/3.', M),
      q('What is the vertex of y = (x − 2)² + 5?', ['(−2, 5)', '(2, 5)', '(2, −5)', '(5, 2)'], 1, 'Vertex form a(x − h)² + k has vertex (h, k).', M),
    ],
  },

  w9: {
    minutes: 40,
    objectives: ['Solve ratio, rate, percent and unit problems', 'Use mean, median and spread', 'Interpret probability, samples and data displays'],
    body: `
      <h2>Problem-Solving and Data Analysis</h2>
      <p>About 15% of the Math section uses real-world data.</p>
      <h2>Percents</h2>
      <p>Percent off: multiply by (1 − rate). Percent increase: multiply by (1 + rate). Percent change = (new − old) / old.</p>
      <h2>Rates and units</h2>
      <p>Set up a proportion, or multiply by conversion factors so the units cancel.</p>
      <h2>Statistics</h2>
      <ul>
        <li><strong>Mean</strong>: the sum divided by the count. Outliers pull it toward them.</li>
        <li><strong>Median</strong>: the middle value when sorted. Outliers barely affect it.</li>
        <li><strong>Range</strong> and <strong>standard deviation</strong> measure spread.</li>
      </ul>
      <h2>Samples and inference</h2>
      <p>A <strong>random sample</strong> lets you generalize to the population it was drawn from, and only that population. A margin of error gives a range of likely values; it does not mean the true value must be the estimate.</p>
      <h2>Probability</h2>
      <p>Probability = favorable outcomes / total outcomes. In a two-way table, read the question carefully to find which row or column is the "total".</p>
    `,
    quiz: [
      q('A $40 shirt is on sale for 25% off. What is the sale price?', ['$10', '$15', '$30', '$35'], 2, '40 × 0.75 = 30.', M),
      q('What is the median of 3, 5, 5, 8, 9?', ['5', '6', '8', '3'], 0, 'The middle of five sorted values is the third: 5.', M),
      q('A car travels 180 miles in 3 hours. At the same rate, how far does it travel in 5 hours?', ['240 miles', '300 miles', '360 miles', '900 miles'], 1, '60 miles per hour × 5 hours.', M),
      q('In a random sample of 200 students at a school of 1,500, 60 prefer online classes. What is the best estimate of how many students at the school prefer online classes?', ['60', '300', '450', '1,200'], 2, '60/200 = 30%, and 30% of 1,500 is 450.', M),
      q('A bag holds 4 red and 6 blue marbles. What is the probability of drawing a red marble?', ['2/5', '2/3', '3/5', '1/4'], 0, '4 red out of 10 total = 2/5.', M),
    ],
  },

  w10: {
    minutes: 40,
    objectives: ['Find area, volume and missing angles', 'Use the Pythagorean theorem and right-triangle trigonometry', 'Work with circles'],
    body: `
      <h2>Geometry and Trigonometry</h2>
      <p>About 15% of the Math section. The reference sheet gives many formulas, so focus on knowing <em>when</em> to use each.</p>
      <ul>
        <li>The angles in a triangle add to 180°.</li>
        <li><strong>Pythagorean theorem</strong>: a² + b² = c². Learn the triples 3-4-5, 5-12-13 and their multiples (6-8-10).</li>
        <li><strong>Special right triangles</strong>: 45-45-90 has sides x, x, x√2; 30-60-90 has sides x, x√3, 2x.</li>
        <li><strong>SOH-CAH-TOA</strong>: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent. For complementary angles, sin A = cos(90° − A).</li>
        <li><strong>Circles</strong>: area πr², circumference 2πr. The equation (x − h)² + (y − k)² = r² has center (h, k) and radius r.</li>
        <li><strong>Volume</strong> of a rectangular prism: length × width × height.</li>
      </ul>
      ${note('tip', 'Draw a quick sketch for every geometry question, even when one is given. Label every length and angle you know.')}
    `,
    quiz: [
      q('A right triangle has legs of 6 and 8. How long is the hypotenuse?', ['10', '12', '14', '√28'], 0, '6² + 8² = 100, so the hypotenuse is 10.', M),
      q('What is the area of a circle with radius 5?', ['10π', '25π', '5π', '100π'], 1, 'πr² = 25π.', M),
      q('In a right triangle, sin A = 3/5. What is cos A?', ['3/4', '4/5', '5/3', '5/4'], 1, 'A 3-4-5 triangle: adjacent side 4, so cos A = 4/5.', M),
      q('Two angles of a triangle measure 50° and 60°. What is the third angle?', ['60°', '70°', '80°', '110°'], 1, '180 − 50 − 60 = 70.', M),
      q('What is the volume of a box that is 2 by 3 by 4 units?', ['9', '24', '26', '12'], 1, '2 × 3 × 4 = 24 cubic units.', M),
    ],
  },

  w11: {
    minutes: 30,
    objectives: ['Use the built-in Desmos calculator to solve problems faster', 'Know when mental math beats the calculator', 'Enter student-produced answers correctly'],
    body: `
      <h2>Desmos is a superpower</h2>
      <p>The built-in Desmos graphing calculator can solve many questions in seconds:</p>
      <ul>
        <li><strong>Solve an equation</strong>: graph each side as its own function and find where they cross.</li>
        <li><strong>Solve a system</strong>: type both equations and click the intersection.</li>
        <li><strong>Find zeros</strong>: graph y = (the expression) and click the x-intercepts.</li>
        <li><strong>Check answer choices</strong>: graph each choice to see which matches.</li>
      </ul>
      <h2>Don't over-use it</h2>
      <p>If you can solve something in your head in five seconds (like 3x = 12), do. Typing takes time, and typos cause mistakes.</p>
      <h2>Typing your own answers</h2>
      <p>For student-produced response questions, you can enter fractions or decimals. If a decimal is too long to fit, fill all the available space: for 2/3 you could enter <strong>2/3</strong>, <strong>.6666</strong> or <strong>.6667</strong>, but <strong>.67</strong> is not accurate enough. Don't enter mixed numbers: type 7/2, not 3 1/2.</p>
    `,
    quiz: [
      q('What is the fastest Desmos approach to a system of two linear equations?', ['Type random values', 'Graph both and click the intersection', 'Use the reference sheet', 'Desmos cannot solve systems'], 1, 'The intersection point is the solution.', M),
      q('Graphing y = x² − 3x − 10 shows x-intercepts at…', ['−2 and 5', '2 and −5', '−10 and 3', '0 and 10'], 0, 'x² − 3x − 10 = (x − 5)(x + 2).', M),
      q('Which entry is NOT an acceptable answer for 2/3?', ['2/3', '.6666', '.6667', '.67'], 3, '.67 does not use enough digits to be accurate.', M),
      q('How should you enter three and one-half?', ['3 1/2', '3.5 or 7/2', '31/2', '3+1/2'], 1, 'Mixed numbers are read incorrectly; use a decimal or improper fraction.', M),
    ],
  },

  w12: {
    minutes: 25,
    objectives: ['Know your time budget per question', 'Use flagging to protect your time', 'Guess strategically'],
    body: `
      <h2>Your time budget</h2>
      <table>
        <tr><th>Section</th><th>Average time per question</th></tr>
        <tr><td>Reading and Writing</td><td>About 71 seconds</td></tr>
        <tr><td>Math</td><td>About 95 seconds</td></tr>
      </table>
      <p>That's an average. Easy grammar questions might take 30 seconds, giving you extra time for a tricky passage.</p>
      <h2>The two-pass method</h2>
      <ol>
        <li>First pass: answer everything you can. If a question will clearly take a long time, <strong>make your best guess, flag it, and move on</strong>.</li>
        <li>Second pass: return to flagged questions with the time you saved.</li>
      </ol>
      <p>Always put down a guess before flagging. If time runs out, a guess can still earn the point; a blank can't.</p>
      <h2>Remember the module rule</h2>
      <p>You can move freely within a module, but not back to an earlier one. Finish each module completely before time runs out.</p>
    `,
    quiz: [
      q('About how much time do you have per Reading and Writing question?', ['45 seconds', '71 seconds', '95 seconds', '2 minutes'], 1, '64 minutes ÷ 54 questions ≈ 71 seconds.', 'Strategy'),
      q('You\'re stuck on a hard question. What should you do?', ['Keep working until you solve it', 'Leave it blank', 'Make your best guess, flag it, and move on', 'Skip to the next module'], 2, 'Protect your time, and keep a guess on record.', 'Strategy'),
      q('During Math module 2, can you go back to a question in module 1?', ['Yes, any time', 'Only flagged ones', 'No, earlier modules are closed', 'Only with the calculator'], 2, 'Once a module ends, you can\'t return to it.', 'Test format'),
    ],
  },

  w13: {
    minutes: 70,
    objectives: ['Take a timed Reading and Writing set under real conditions', 'Review every question, not just the wrong ones'],
    body: `
      <h2>Practice like it's real</h2>
      <p>This week you'll take a timed Reading and Writing set. Set yourself up the way the test will be:</p>
      <ul>
        <li>A quiet room, phone in another room, one sitting.</li>
        <li>Work at test pace: about 71 seconds per question.</li>
        <li>Use the two-pass method and guess on everything.</li>
      </ul>
      <p>Start with the warm-up quiz below, then take the Unit 4 practice set, or go back to the Unit 1 and Unit 2 practice sets for Reading and Writing only.</p>
      <h2>Review well</h2>
      <p>For every question, including the ones you got right, ask: <em>Did I know it, or did I guess?</em> A lucky guess is a weakness that hasn't cost you a point yet.</p>
      ${note('info', 'For a full-length, adaptive practice test that matches the real SAT, use the free official practice tests in College Board\'s Bluebook app.')}
    `,
    quiz: [
      q('The new library\'s design is ______: solar panels power the building, and rainwater is collected to water the gardens.', ['wasteful', 'sustainable', 'temporary', 'ornate'], 1, 'The details describe an environmentally sustainable design.', RW),
      q('Hummingbirds beat their wings up to 80 times per ______ this rapid motion lets them hover in place while feeding.', ['second, this', 'second; this', 'second this', 'second, and, this'], 1, 'Two independent clauses: a semicolon joins them.', RW),
      q('The novel was rejected by eleven publishers. ______, it went on to sell millions of copies.', ['Therefore', 'Nevertheless', 'For example', 'Similarly'], 1, 'Rejection then success is a contrast.', RW),
      qp('Many people assume that the Sahara has always been a desert. However, rock paintings in the region show giraffes, crocodiles and grazing cattle, and lake sediments contain pollen from grasses and trees.', 'Which choice best states the main idea?', ['The Sahara was once much wetter and greener than it is today.', 'Giraffes are native to the Sahara today.', 'Rock paintings are the only evidence about the Sahara\'s past.', 'The Sahara is getting larger every year.'], 0, 'The paintings and pollen are evidence that the region was once green.', RW),
    ],
  },

  w14: {
    minutes: 75,
    objectives: ['Take a timed Math set under real conditions', 'Decide when to use Desmos and when to solve by hand'],
    body: `
      <h2>Timed Math practice</h2>
      <p>Same conditions as last week, now at about 95 seconds per question. Keep Desmos open and decide quickly: hand-solve or graph?</p>
      <p>Warm up with the quiz below, then take the Unit 3 Math practice set (or the mixed Unit 4 set).</p>
      <h2>Show your work</h2>
      <p>Use scratch paper for every problem. Writing down each step catches sign errors, and on review it shows you exactly where things went wrong.</p>
    `,
    quiz: [
      q('If 5(x − 2) = 3x + 4, what is x?', ['3', '7', '−3', '1'], 1, '5x − 10 = 3x + 4, so 2x = 14 and x = 7.', M),
      q('A phone plan costs $30 per month plus $0.10 per text. Last month\'s bill was $42. How many texts were sent?', ['12', '42', '120', '1,200'], 2, '$12 of texts at $0.10 each = 120.', M),
      q('What is 20% of 35% of 400?', ['28', '70', '140', '22'], 0, '35% of 400 = 140; 20% of 140 = 28.', M),
      q('The equation of a circle is (x − 3)² + (y + 1)² = 16. What is its radius?', ['16', '8', '4', '3'], 2, 'r² = 16, so r = 4.', M),
    ],
  },

  w15: {
    minutes: 40,
    objectives: ['Keep an error log', 'Sort mistakes by cause', 'Turn mistakes into a study plan'],
    body: `
      <h2>Your mistakes are your study guide</h2>
      <p>Students who improve the most don't just take more practice tests. They study their mistakes. Keep an <strong>error log</strong> with one line per missed or guessed question:</p>
      <table>
        <tr><th>Question</th><th>Skill</th><th>Why I missed it</th><th>What I'll do next time</th></tr>
        <tr><td>Module 1 #14</td><td>Transitions</td><td>Picked "however" without checking the relationship</td><td>Say the relationship out loud before looking at choices</td></tr>
      </table>
      <h2>Four kinds of mistakes</h2>
      <ol>
        <li><strong>Content gap</strong>: you didn't know the rule or formula. Fix: relearn it, then do ten more like it.</li>
        <li><strong>Misread</strong>: you answered a different question than the one asked. Fix: underline what the question asks.</li>
        <li><strong>Careless</strong>: a sign error or a mis-click. Fix: write steps and double-check.</li>
        <li><strong>Timing</strong>: you ran out of time or rushed. Fix: practice the two-pass method.</li>
      </ol>
      <p>After a few practice sets, patterns jump out. Spend most of your study time on the categories that cost you the most points.</p>
    `,
    quiz: [
      q('You forgot the formula for the area of a circle. What kind of mistake is that?', ['Misread', 'Content gap', 'Careless', 'Timing'], 1, 'Not knowing the formula is a content gap.', 'Strategy'),
      q('You solved for x when the question asked for 2x. What kind of mistake is that?', ['Misread', 'Content gap', 'Timing', 'Lucky guess'], 0, 'You answered a different question than the one asked.', 'Strategy'),
      q('Why should you also review questions you got right?', ['You might have guessed and not truly know the skill', 'It\'s required by College Board', 'Right answers don\'t count', 'You shouldn\'t'], 0, 'A lucky guess hides a weakness.', 'Strategy'),
    ],
    assignment: plan('Error log analysis', 'Take any practice set in this course. Build an error log of every question you missed or guessed on, sort each one into the four categories, and write a two-week study plan that targets your biggest category.', ['Logs every missed or guessed question', 'Labels each with a skill and a mistake type', 'Identifies the most costly pattern', 'Gives a specific two-week plan']),
  },

  w16: {
    minutes: 25,
    objectives: ['Prepare your device, documents and materials', 'Plan the night before and the morning of the test', 'Manage stress on test day'],
    body: `
      <h2>The week before</h2>
      <ul>
        <li>Take one last full-length practice test early in the week, then review lightly. No cramming.</li>
        <li>Install or update Bluebook on your device and complete the exam setup. If you need to borrow a device, request one from College Board well before the deadline.</li>
        <li>Check your admission ticket for your test center and arrival time.</li>
      </ul>
      <h2>What to bring</h2>
      <ul>
        <li>Your fully charged testing device with Bluebook, and its charger.</li>
        <li>An acceptable photo ID.</li>
        <li>Pencils or pens for scratch work (scratch paper is provided).</li>
        <li>An approved calculator if you want one (Desmos is built in).</li>
        <li>A snack and water for the break.</li>
      </ul>
      <h2>The night before and the morning of</h2>
      <p>Sleep matters more than one more hour of studying. Eat a real breakfast and arrive early. If you feel nervous, try slow breathing: in for four counts, hold for four, out for four.</p>
      ${note('info', 'Test-day rules change from time to time. Check College Board\'s official SAT website for the current list of what to bring and what\'s not allowed.')}
    `,
    quiz: [
      q('Which is most helpful the night before the SAT?', ['A full practice test', 'Studying until midnight', 'Packing your bag and getting a full night\'s sleep', 'Learning new formulas'], 2, 'Rest and preparation beat last-minute cramming.', 'Strategy'),
      q('What must your testing device have?', ['Bluebook installed and a full charge', 'A webcam', 'Internet browser history cleared', 'A paid calculator app'], 0, 'Bluebook runs the test; bring the charger too.', 'Test format'),
      q('Where should you check the current test-day rules?', ['A friend\'s advice', 'College Board\'s official SAT website', 'Any test-prep video', 'There are no rules'], 1, 'The official source is always up to date.', 'Strategy'),
    ],
    assignment: plan('Test-day checklist', 'Write your personal test-day checklist and schedule: what you\'ll pack, your bedtime and wake-up time, breakfast, travel plan with arrival time, and what you\'ll do during the break to reset.', ['Lists every required item', 'Includes a realistic timeline', 'Has a plan for the break', 'Includes a strategy for nerves']),
  },
};

const tests = {
  'unit-1': {
    title: 'Practice set: Reading and Writing I',
    secondsPerQuestion: 71,
    count: 14,
    pool: ['w2', 'w3', 'w4'],
    intro: 'A timed set at real SAT pace (about 71 seconds per question), with questions on Information and Ideas, Craft and Structure, and Expression of Ideas.',
    questions: [
      q('The documentary\'s portrayal of the city was ______: it showed both its celebrated landmarks and its struggling neighborhoods.', ['one-sided', 'balanced', 'brief', 'outdated'], 1, 'Showing both sides is balanced.', RW),
      qp('Bats navigate in darkness using echolocation: they emit high-pitched calls and listen for the echoes. Researchers noticed that moths that can hear these calls often dive or zigzag when a bat approaches.', 'Based on the text, what can most reasonably be inferred about these moths?', ['They hunt bats at night.', 'Their hearing may help them avoid being caught.', 'They cannot fly in a straight line.', 'They produce their own echolocation calls.'], 1, 'Diving when a bat approaches suggests an escape behavior made possible by hearing the calls.', RW),
    ],
  },
  'unit-2': {
    title: 'Practice set: Conventions and Algebra',
    secondsPerQuestion: 80,
    count: 14,
    pool: ['w5', 'w6', 'w7', 'w8'],
    intro: 'Grammar and punctuation questions mixed with Algebra and Advanced Math, timed between Reading and Writing pace and Math pace.',
    questions: [
      q('The orchestra, along with its conductor, ______ touring Europe next spring.', ['are', 'is', 'were', 'have been'], 1, 'The subject is "orchestra"; "along with its conductor" is extra information.', RW),
      q('If 4x + 2 = 2x + 10, what is x?', ['2', '4', '6', '8'], 1, '2x = 8, so x = 4.', M),
    ],
  },
  'unit-3': {
    title: 'Practice set: Math',
    secondsPerQuestion: 95,
    count: 15,
    pool: ['w8', 'w9', 'w10', 'w11', 'w14'],
    intro: 'A timed Math set at real SAT pace (about 95 seconds per question). Use a calculator or Desmos whenever it helps.',
    questions: [
      q('A recipe uses 3 cups of flour for every 2 cups of sugar. How many cups of flour go with 8 cups of sugar?', ['10', '12', '16', '5⅓'], 1, '3/2 = x/8, so x = 12.', M),
      q('The function g(x) = x² − 9 equals zero when x = ?', ['3 only', '−3 only', '3 and −3', '9'], 2, 'x² = 9 has two solutions.', M),
    ],
  },
  'unit-4': {
    title: 'Mixed practice: Reading, Writing and Math',
    secondsPerQuestion: 82,
    count: 30,
    pool: ['w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10', 'w13', 'w14'],
    intro: 'Thirty questions from every domain, timed at a blend of Reading and Writing and Math pace. For a full-length adaptive test, use the official Bluebook practice tests.',
    questions: [],
  },
};

export default { lessons, tests };
