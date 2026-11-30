// ACT Prep. Strategy lessons for English, Math, Reading and Science, plus timed practice sets.
// All questions are original practice items written for Diamond Hub, not official ACT questions.
import { q, qp, note } from '../author.js';

const E = 'English', M = 'Math', R = 'Reading', S = 'Science';
const plan = (title, prompt, rubric) => ({ title, prompt, rubric, minWords: 100 });

const lessons = {
  w1: {
    minutes: 30,
    objectives: ['Describe the sections, timing and scoring of the ACT', 'Decide whether to take the optional Science and Writing sections', 'Set a target score'],
    body: `
      <h2>The ACT at a glance</h2>
      <p>Since its 2025 update, the ACT has three core sections plus optional Science and Writing:</p>
      <table>
        <tr><th>Section</th><th>Questions</th><th>Time</th><th>Pace</th></tr>
        <tr><td>English</td><td>50</td><td>35 minutes</td><td>~42 seconds each</td></tr>
        <tr><td>Math</td><td>45</td><td>50 minutes</td><td>~67 seconds each</td></tr>
        <tr><td>Reading</td><td>36</td><td>40 minutes</td><td>~67 seconds each</td></tr>
        <tr><td>Science (optional)</td><td>40</td><td>40 minutes</td><td>~60 seconds each</td></tr>
        <tr><td>Writing (optional)</td><td>1 essay</td><td>40 minutes</td><td></td></tr>
      </table>
      <h2>Scoring</h2>
      <p>Each section is scored from 1 to 36. Your <strong>composite score</strong> is the average of English, Math and Reading. Science gets its own score and is combined with Math for a STEM score. There's no penalty for guessing, so answer every question.</p>
      <h2>Should you take Science?</h2>
      <p>Check the colleges and scholarships you're aiming for. Some require or recommend it, especially for science and engineering programs. If you're unsure, taking it keeps your options open.</p>
      <h2>Calculators</h2>
      <p>You can use an approved calculator on the whole Math section. Check ACT's calculator policy before test day.</p>
      ${note('info', 'The ACT updates its format from time to time. Check the official ACT website for the current details for your test date.')}
    `,
    quiz: [
      q('How is the ACT composite score calculated?', ['The average of all four sections', 'The average of English, Math and Reading', 'The sum of every section', 'The Math score doubled'], 1, 'Science is reported separately and is not part of the composite.', 'Test format'),
      q('About how much time do you have per English question?', ['20 seconds', '42 seconds', '67 seconds', '2 minutes'], 1, '35 minutes for 50 questions.', 'Test format'),
      q('What is the score range for each section?', ['200–800', '1–36', '0–100', '1–5'], 1, 'Each ACT section is scored from 1 to 36.', 'Test format'),
    ],
    assignment: plan('Your ACT game plan', 'Write your ACT plan: target composite score and why, test date, whether you\'ll take Science and Writing (and why), weekly study hours, and the section you most need to improve.', ['Specific target and date', 'Clear decision on optional sections', 'Realistic weekly schedule', 'Names the weakest section with a plan']),
  },

  w2: {
    minutes: 35,
    objectives: ['Fix punctuation errors with commas, semicolons and apostrophes', 'Make subjects, verbs and pronouns agree', 'Choose the clearest, most correct option'],
    body: `
      <h2>How ACT English works</h2>
      <p>You read five passages with underlined portions. For each, choose the best version, or <strong>NO CHANGE</strong> if the original is already best. NO CHANGE is right about as often as any other choice, so don't avoid it.</p>
      <h2>The rules that show up most</h2>
      <ul>
        <li><strong>Commas</strong>: not between a subject and its verb; yes around extra information ("My sister, who loves chess, won").</li>
        <li><strong>Semicolons</strong>: only between two complete sentences.</li>
        <li><strong>Apostrophes</strong>: its/it's, their/they're/there, and singular vs. plural possessive.</li>
        <li><strong>Agreement</strong>: singular subjects take singular verbs and pronouns.</li>
        <li><strong>Verb tense</strong>: stay consistent with the passage.</li>
      </ul>
      ${note('tip', 'When two choices are both grammatically correct, the ACT usually prefers the shorter one.')}
    `,
    quiz: [
      q('Choose the correct version: "The team celebrated ______ victory with a parade."', ['it\'s', 'its', 'their\'s', 'its\''], 1, '"Its" is possessive; "it\'s" means "it is".', E),
      q('Choose the correct version: "The students who finished early ______ allowed to leave."', ['was', 'were', 'is', 'has been'], 1, 'The subject "students" is plural.', E),
      q('Choose the correct version: "I wanted to go hiking ______ it rained all weekend."', ['hiking, it', 'hiking; but it', 'hiking, but it', 'hiking but, it'], 2, 'Two complete sentences joined with a comma and "but".', E),
      q('Choose the correct version: "My grandmother, who grew up in Puerto Rico ______ taught me to cook."', ['Rico', 'Rico,', 'Rico;', 'Rico:'], 1, 'Extra information is set off by a pair of commas.', E),
    ],
  },

  w3: {
    minutes: 35,
    objectives: ['Cut wordy or redundant phrases', 'Choose transitions and sentence order that make a paragraph flow', 'Decide whether to add or delete a sentence'],
    body: `
      <h2>Rhetorical skills</h2>
      <p>Many English questions are about the writing's effectiveness, not grammar.</p>
      <ul>
        <li><strong>Concision</strong>: cut repetition. "Completely surrounded on all sides" says the same thing three times.</li>
        <li><strong>Transitions</strong>: match the logic: contrast (<em>however</em>), cause (<em>therefore</em>), addition (<em>also</em>), example (<em>for instance</em>).</li>
        <li><strong>Order</strong>: put sentences where they connect to the sentence before and after.</li>
        <li><strong>Add or delete</strong>: ask "Is this sentence relevant to the paragraph's main point?" Read the reasons in the choices; the right one names the paragraph's actual focus.</li>
      </ul>
    `,
    quiz: [
      q('Which is the most concise? "The meeting was postponed ______."', ['to a later time in the future', 'until later on at a future date', 'until next week', 'until next week, which is later'], 2, 'Postponed already implies "later".', E),
      q('"Many birds migrate south in winter. ______, some species stay in cold regions all year."', ['Therefore', 'However', 'Similarly', 'For example'], 1, 'The second sentence contrasts with the first.', E),
      q('A paragraph explains how bees make honey. Should the writer add a sentence about a famous beekeeper\'s childhood?', ['Yes, it adds interest', 'Yes, it provides an example', 'No, it strays from the paragraph\'s focus on how honey is made', 'No, because it is too short'], 2, 'Relevance to the paragraph\'s focus decides add/delete questions.', E),
    ],
  },

  w4: {
    minutes: 40,
    objectives: ['Work with fractions, percents and ratios', 'Solve linear equations and word problems', 'Evaluate expressions quickly'],
    body: `
      <h2>Pre-algebra and algebra</h2>
      <p>The ACT Math section starts with more straightforward questions and gets harder, so move quickly early on to save time for the end.</p>
      <ul>
        <li>Percent of a number: convert to a decimal and multiply (15% of 80 = 0.15 × 80 = 12).</li>
        <li>Ratios: if boys:girls = 2:3 in a class of 30, there are 2/5 × 30 = 12 boys.</li>
        <li>Linear equations: undo operations in reverse order.</li>
        <li>Word problems: translate. "Is" means =, "of" means ×, "per" means ÷.</li>
      </ul>
      ${note('tip', 'Stuck on an algebra question with numbers in the choices? Try plugging the answer choices back in. Start with a middle value.')}
    `,
    quiz: [
      q('What is 15% of 80?', ['8', '12', '15', '65'], 1, '0.15 × 80 = 12.', M),
      q('In a class of 30, the ratio of boys to girls is 2:3. How many girls are there?', ['12', '15', '18', '20'], 2, '3/5 of 30 = 18.', M),
      q('If 2(x + 3) = 20, what is x?', ['7', '8.5', '10', '11.5'], 0, 'x + 3 = 10, so x = 7.', M),
      q('A shirt costs $24 after a 20% discount. What was the original price?', ['$28.80', '$30', '$32', '$19.20'], 1, '0.8 × price = 24, so price = 30.', M),
    ],
  },

  w5: {
    minutes: 40,
    objectives: ['Evaluate and interpret functions', 'Use slope, distance and midpoint', 'Find area, perimeter and angles'],
    body: `
      <h2>Functions</h2>
      <p>f(x) notation means "plug in". If f(x) = 2x² − 1, then f(3) = 2(9) − 1 = 17.</p>
      <h2>Coordinate geometry</h2>
      <ul>
        <li>Slope = (y₂ − y₁) / (x₂ − x₁).</li>
        <li>Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).</li>
        <li>Distance = √((x₂ − x₁)² + (y₂ − y₁)²), the Pythagorean theorem in disguise.</li>
        <li>Parallel lines have equal slopes; perpendicular slopes are negative reciprocals (2 and −1/2).</li>
      </ul>
      <h2>Plane geometry</h2>
      <p>The ACT doesn't provide a formula sheet, so memorize: triangle area ½bh, circle area πr², circumference 2πr, angles in a triangle sum to 180°, angles in a quadrilateral sum to 360°.</p>
    `,
    quiz: [
      q('If f(x) = 2x² − 1, what is f(3)?', ['11', '17', '35', '5'], 1, '2(9) − 1 = 17.', M),
      q('What is the slope of the line through (1, 2) and (4, 11)?', ['3', '1/3', '9', '−3'], 0, '(11 − 2)/(4 − 1) = 9/3 = 3.', M),
      q('What is the midpoint of (2, 6) and (8, 10)?', ['(5, 8)', '(6, 4)', '(10, 16)', '(3, 2)'], 0, 'Average the x\'s and the y\'s.', M),
      q('A line has slope 2. What is the slope of a line perpendicular to it?', ['2', '−2', '1/2', '−1/2'], 3, 'Negative reciprocal of 2.', M),
    ],
  },

  w6: {
    minutes: 35,
    objectives: ['Find mean, median and mode', 'Calculate simple and compound probabilities', 'Read charts and tables'],
    body: `
      <h2>Statistics</h2>
      <ul>
        <li><strong>Mean</strong>: add them up, divide by how many.</li>
        <li><strong>Median</strong>: the middle value when sorted (average the two middle values for an even count).</li>
        <li><strong>Mode</strong>: the most frequent value.</li>
      </ul>
      <p>A useful trick: if you know the mean of n values, their total is mean × n.</p>
      <h2>Probability</h2>
      <p>P(event) = favorable outcomes / total outcomes. For two independent events, P(A and B) = P(A) × P(B). The probability that something does <em>not</em> happen is 1 − P(it happens).</p>
    `,
    quiz: [
      q('The mean of four test scores is 85. What is their total?', ['85', '255', '340', '425'], 2, 'Total = mean × count = 340.', M),
      q('What is the median of 4, 9, 2, 7?', ['5.5', '6', '7', '4.5'],0, 'Sorted: 2, 4, 7, 9. Middle two average to 5.5.', M),
      q('A fair coin is flipped twice. What is the probability of two heads?', ['1/2', '1/3', '1/4', '1/8'], 2, '1/2 × 1/2 = 1/4.', M),
      q('The probability of rain tomorrow is 0.3. What is the probability it does NOT rain?', ['0.3', '0.7', '1.3', '0.03'], 1, '1 − 0.3 = 0.7.', M),
    ],
  },

  w7: {
    minutes: 35,
    objectives: ['Find the main idea of a passage', 'Locate details quickly', 'Answer questions in an efficient order'],
    body: `
      <h2>How ACT Reading works</h2>
      <p>You'll read several passages (literary narrative, social science, humanities and natural science) with questions about each. At about 67 seconds per question, you need a plan.</p>
      <h2>A strategy that works</h2>
      <ol>
        <li>Skim the passage for its main idea and structure. Jot a few words beside each paragraph.</li>
        <li>Answer detail questions with line references first; they're fastest.</li>
        <li>Save big-picture questions for last, when you know the passage better.</li>
        <li>Every right answer is supported by the passage. If you can't point to the text, don't pick it.</li>
      </ol>
    `,
    quiz: [
      qp('In 1903, Mary Anderson patented the first windshield wiper after noticing that streetcar drivers in New York had to open their windows to see in the sleet. Car makers ignored the invention at first, but by 1916 wipers were standard equipment on American cars.', 'The main idea of the passage is that…', ['Mary Anderson drove a streetcar.', 'Anderson\'s invention was dismissed at first but later became standard.', 'Sleet was common in New York.', 'Car makers invented the windshield wiper in 1916.'], 1, 'The passage traces the invention from being ignored to becoming standard.', R),
      qp('In 1903, Mary Anderson patented the first windshield wiper after noticing that streetcar drivers in New York had to open their windows to see in the sleet. Car makers ignored the invention at first, but by 1916 wipers were standard equipment on American cars.', 'According to the passage, what gave Anderson the idea?', ['A car accident', 'Watching streetcar drivers struggle to see in the sleet', 'A request from car makers', 'Her job as an engineer'], 1, 'The first sentence states it directly.', R),
      q('Which questions are usually fastest to answer first?', ['Main idea questions', 'Detail questions with line references', 'Questions about the author\'s life', 'The last question'], 1, 'Line references take you straight to the answer.', 'Strategy'),
    ],
  },

  w8: {
    minutes: 35,
    objectives: ['Determine word meaning and tone from context', 'Identify an author\'s purpose and point of view', 'Compare paired passages'],
    body: `
      <h2>Craft and structure</h2>
      <p>Some questions ask why an author included a detail, what a word means in context, or what the narrator's tone is. Tone answers are usually moderate: "admiring" and "skeptical" are more likely than "furious" or "ecstatic".</p>
      <h2>Paired passages</h2>
      <p>One passage set has two shorter passages on a related topic. Read Passage A and answer its questions, then Passage B and its questions, then the questions about both. Ask: where do they agree, and where do they differ?</p>
    `,
    quiz: [
      qp('The old librarian handled each donated book as if it were a newborn, turning its pages slowly and smoothing every crease.', 'The comparison to a newborn mainly suggests that the librarian…', ['is careless', 'treats the books with great care', 'is a parent', 'dislikes donations'], 1, 'Handling something like a newborn implies tenderness and care.', R),
      qp('Passage A argues that city parks improve residents\' health by encouraging exercise. Passage B agrees that parks matter but warns that many low-income neighborhoods have far fewer parks than wealthier ones.', 'Unlike Passage A, Passage B…', ['denies that parks improve health', 'raises a concern about fair access to parks', 'focuses only on exercise', 'argues parks should be removed'], 1, 'B accepts the benefit but adds an equity concern.', R),
      q('An author writes, "The results, while promising, need further study." The tone is best described as…', ['dismissive', 'cautiously optimistic', 'outraged', 'indifferent'], 1, '"Promising" is positive; "need further study" adds caution.', R),
    ],
  },

  w9: {
    minutes: 35,
    objectives: ['Read graphs and tables accurately', 'Identify trends', 'Interpolate and extrapolate from data'],
    body: `
      <h2>ACT Science is mostly reading data</h2>
      <p>You don't need to memorize much science. You need to read graphs and tables carefully and reason about experiments.</p>
      <h2>Data representation</h2>
      <ul>
        <li>Read the axes, units and key first.</li>
        <li>Look for trends: as X increases, does Y increase, decrease, or stay the same?</li>
        <li><strong>Interpolate</strong>: estimate a value between two data points.</li>
        <li><strong>Extrapolate</strong>: extend a trend beyond the data.</li>
      </ul>
      ${note('tip', 'Go straight to the questions and look up only what each one needs. You rarely need to understand every detail of a passage.')}
    `,
    quiz: [
      qp('Table: water temperature and dissolved oxygen.\n10°C: 11.3 mg/L · 20°C: 9.1 mg/L · 30°C: 7.6 mg/L', 'As water temperature increases, dissolved oxygen…', ['increases', 'decreases', 'stays the same', 'increases, then decreases'], 1, 'Each higher temperature shows less oxygen.', S),
      qp('Table: water temperature and dissolved oxygen.\n10°C: 11.3 mg/L · 20°C: 9.1 mg/L · 30°C: 7.6 mg/L', 'Based on the table, the dissolved oxygen at 25°C would most likely be about…', ['6.5 mg/L', '8.3 mg/L', '10.0 mg/L', '11.5 mg/L'], 1, 'Between 9.1 and 7.6, roughly halfway: about 8.3.', S),
      qp('Table: water temperature and dissolved oxygen.\n10°C: 11.3 mg/L · 20°C: 9.1 mg/L · 30°C: 7.6 mg/L', 'If the trend continues, the dissolved oxygen at 40°C would most likely be…', ['less than 7.6 mg/L', 'between 7.6 and 9.1 mg/L', 'about 11.3 mg/L', 'more than 11.3 mg/L'], 0, 'Extrapolating the decreasing trend gives a value below 7.6.', S),
    ],
  },

  w10: {
    minutes: 35,
    objectives: ['Identify independent, dependent and controlled variables', 'Understand why experiments include controls', 'Predict results of a new trial'],
    body: `
      <h2>Research summaries</h2>
      <p>These passages describe one or more experiments. Questions ask about design and results.</p>
      <ul>
        <li>The <strong>independent variable</strong> is what the scientist changes on purpose.</li>
        <li>The <strong>dependent variable</strong> is what is measured.</li>
        <li><strong>Controlled variables</strong> are kept the same so the test is fair.</li>
        <li>A <strong>control group</strong> gets no treatment, as a baseline for comparison.</li>
      </ul>
      <p>To compare two experiments, look for the one variable that's different between them.</p>
    `,
    quiz: [
      qp('A student grew bean plants under red, blue and green light for 14 days, using the same soil, water and temperature, and measured each plant\'s height.', 'What is the independent variable?', ['Plant height', 'Light color', 'Soil type', 'Number of days'], 1, 'Light color is what the student changed on purpose.', S),
      qp('A student grew bean plants under red, blue and green light for 14 days, using the same soil, water and temperature, and measured each plant\'s height.', 'Why did the student keep the soil, water and temperature the same?', ['To make the plants grow faster', 'So any difference in height could be linked to light color', 'Because the plants needed it', 'To save money'], 1, 'Controlling other variables makes the comparison fair.', S),
      q('What is the purpose of a control group?', ['To get the biggest result', 'To provide a baseline for comparison', 'To test a second hypothesis', 'To replace the experiment'], 1, 'Controls show what happens without the treatment.', S),
    ],
  },

  w11: {
    minutes: 35,
    objectives: ['Summarize each scientist\'s viewpoint', 'Find where viewpoints agree and differ', 'Identify evidence that supports or weakens a view'],
    body: `
      <h2>Conflicting viewpoints</h2>
      <p>One Science passage presents two or more scientists or students who explain the same thing differently. This is the most reading-heavy passage, so it's often smart to do it last.</p>
      <ol>
        <li>Read the introduction for the shared background.</li>
        <li>Read each viewpoint and write a one-line summary of each.</li>
        <li>Note what they agree on. Questions love to ask about that.</li>
        <li>For "which finding would support Scientist 2?", pick evidence that fits Scientist 2's explanation and not the others'.</li>
      </ol>
    `,
    quiz: [
      qp('Scientist 1: The dinosaurs died out mainly because a large asteroid struck Earth, causing global cooling.\nScientist 2: The dinosaurs died out mainly because massive volcanic eruptions changed the climate over thousands of years.', 'Both scientists agree that…', ['an asteroid struck Earth', 'climate change played a role in the extinction', 'volcanoes caused global cooling', 'the extinction happened in one day'], 1, 'Both explanations rely on a changing climate.', S),
      qp('Scientist 1: The dinosaurs died out mainly because a large asteroid struck Earth, causing global cooling.\nScientist 2: The dinosaurs died out mainly because massive volcanic eruptions changed the climate over thousands of years.', 'Which finding would most support Scientist 2?', ['A huge crater dated to the extinction', 'Evidence that dinosaur populations declined gradually over thousands of years during intense volcanic activity', 'A thin layer of asteroid dust worldwide', 'Fossils showing dinosaurs lived in many climates'], 1, 'A gradual decline during volcanic activity fits Scientist 2, not a sudden impact.', S),
    ],
  },

  w12: {
    minutes: 25,
    objectives: ['Pace yourself section by section', 'Use a letter-of-the-day guessing strategy', 'Know when to skip and return'],
    body: `
      <h2>Pacing</h2>
      <p>Check the clock at set points. In English, aim to finish each passage in about 7 minutes. In Reading, about 10 minutes per passage set. In Science, about 6 to 7 minutes per passage.</p>
      <h2>Guess smart</h2>
      <p>No penalty for wrong answers means every blank is a guaranteed zero. When time is nearly up, fill every remaining question with the same letter. Picking one letter every time (a "letter of the day") is faster than choosing at random.</p>
      <h2>Skip and return</h2>
      <p>If a question will take more than twice the average time, mark your best guess, circle it, and come back if you have time.</p>
    `,
    quiz: [
      q('Two minutes remain and you have six questions left that you can\'t finish. What should you do?', ['Leave them blank', 'Fill them all in with a guess', 'Work slowly on one', 'Erase earlier answers'], 1, 'Guesses can only help; blanks can\'t.', 'Strategy'),
      q('About how long should each English passage take?', ['3 minutes', '7 minutes', '15 minutes', '20 minutes'], 1, '35 minutes ÷ 5 passages = 7 minutes.', 'Strategy'),
    ],
  },

  w13: {
    minutes: 45,
    objectives: ['Take a timed English set under test conditions', 'Review grammar and rhetorical mistakes'],
    body: `
      <h2>English practice</h2>
      <p>Warm up with the quiz, then take the Unit 4 English practice set at about 42 seconds per question. Afterward, sort each mistake: punctuation, agreement, concision, transitions, or relevance.</p>
      <h2>Read the whole sentence</h2>
      <p>Many English mistakes come from looking only at the underlined part. The error is often about how that part fits the rest of the sentence: a verb that must agree with a subject earlier on, or a comma that needs a partner after the underlined section. Read the full sentence each time, then plug in your choice and read it again.</p>
      <h2>Trust NO CHANGE</h2>
      <p>If the original is clear, correct and concise, choose NO CHANGE with confidence. Test-takers who never pick it lose easy points.</p>
    `,
    quiz: [
      q('"Neither the coach nor the players ______ ready for the rain."', ['was', 'were', 'is', 'been'], 1, 'With "neither…nor", the verb agrees with the nearer subject: "players".', E),
      q('Which is most concise? "The reason why she left was ______."', ['because she was tired', 'that she was tired', 'due to the fact that she was tired', 'because of the reason she was tired'], 1, '"The reason… was that…" avoids the redundant "because".', E),
      q('"The scientists published ______ findings in a journal."', ['there', 'they\'re', 'their', 'thier'], 2, '"Their" is the possessive.', E),
    ],
  },

  w14: {
    minutes: 60,
    objectives: ['Take a timed Math set under test conditions', 'Check work efficiently'],
    body: `
      <h2>Math practice</h2>
      <p>Warm up with the quiz, then take the Unit 4 practice set. Aim for about 67 seconds per question, moving faster through the early questions to bank time for the harder ones.</p>
      <h2>Answer the question that was asked</h2>
      <p>Before you circle an answer, reread the last line of the question. Many wrong choices are the right answer to a different question: the value of x when the question asked for 2x, or the radius when it asked for the diameter.</p>
      <h2>Formulas to know cold</h2>
      <p>The ACT doesn't give you a formula sheet. Make sure you can write these from memory: slope, distance, midpoint, area of a triangle and circle, the Pythagorean theorem, SOH-CAH-TOA, and the quadratic formula.</p>
    `,
    quiz: [
      q('If 3x − 4 = 2x + 5, what is x?', ['1', '9', '−9', '1/5'], 1, 'Subtract 2x and add 4: x = 9.', M),
      q('What is the area of a triangle with base 10 and height 7?', ['17', '35', '70', '140'], 1, '½ × 10 × 7 = 35.', M),
      q('Simplify: (2x³)(3x²)', ['5x⁵', '6x⁵', '6x⁶', '5x⁶'], 1, 'Multiply coefficients, add exponents.', M),
    ],
  },

  w15: {
    minutes: 80,
    objectives: ['Take timed Reading and Science sets', 'Compare your pace with your accuracy'],
    body: `
      <h2>Reading and Science practice</h2>
      <p>These two sections reward a steady pace more than any others. Take the Unit 4 practice set and note how many questions you reached in time. If you ran out of time, practice skimming; if you finished early but missed questions, slow down and check the passage for every answer.</p>
      <h2>Reading: map the passage</h2>
      <p>As you skim, jot two or three words next to each paragraph ("history of invention", "critics respond"). These notes act like an index, so you can jump straight to the right paragraph for each question.</p>
      <h2>Science: questions first</h2>
      <p>For data-heavy passages, read the first question before the passage. It tells you which figure or table matters. Many Science questions can be answered from a single graph without reading the experiment description at all.</p>
    `,
    quiz: [
      qp('Plant growth (cm) after 3 weeks: no fertilizer 4 cm; fertilizer A 9 cm; fertilizer B 6 cm.', 'Which conclusion is best supported?', ['Fertilizer B worked best', 'Both fertilizers increased growth compared with none', 'Fertilizer had no effect', 'Fertilizer A reduced growth'], 1, 'Both 9 cm and 6 cm beat 4 cm.', S),
      q('An author describes a new invention as "clever but impractical". The author\'s attitude is…', ['entirely positive', 'mixed', 'hostile', 'neutral'], 1, 'Praise and criticism together: mixed.', R),
    ],
  },

  w16: {
    minutes: 25,
    objectives: ['Prepare your materials and documents', 'Plan the night before and the morning of the test'],
    body: `
      <h2>Get ready</h2>
      <ul>
        <li>Print your admission ticket and check your test center and reporting time.</li>
        <li>Bring an acceptable photo ID, sharpened No. 2 pencils (for paper tests), an approved calculator with fresh batteries, and a watch without an alarm if allowed.</li>
        <li>Pack a snack and water for the break.</li>
      </ul>
      <h2>The night before</h2>
      <p>Light review only, then sleep. Lay out everything you need so the morning is calm.</p>
      ${note('info', 'Rules about calculators, watches and devices change. Check the official ACT website for your test date\'s requirements.')}
    `,
    quiz: [
      q('What\'s the best use of the night before the ACT?', ['A full practice test', 'Learning new topics', 'Light review, packing, and a full night\'s sleep', 'Staying up late'], 2, 'Rest beats cramming.', 'Strategy'),
      q('Where should you check the current calculator policy?', ['A classmate', 'The official ACT website', 'Any calculator store', 'There isn\'t one'], 1, 'Policies change; the official site is current.', 'Strategy'),
    ],
    assignment: plan('Test-day checklist', 'Write your ACT test-day checklist and timeline: items to pack, bedtime, wake-up time, breakfast, travel plan, and how you\'ll reset during the break.', ['Every required item listed', 'Realistic timeline', 'Break plan', 'Strategy for nerves']),
  },
};

const tests = {
  'unit-1': {
    title: 'Practice set: English and Algebra',
    secondsPerQuestion: 52,
    count: 12,
    pool: ['w2', 'w3', 'w4'],
    intro: 'English questions at about 42 seconds each and algebra at about 67 seconds, blended.',
    questions: [
      q('"Each of the paintings ______ been restored."', ['have', 'has', 'are', 'were'], 1, '"Each" is singular.', E),
      q('If 5x = 3x + 12, what is x?', ['3', '6', '12', '1.5'], 1, '2x = 12.', M),
    ],
  },
  'unit-2': {
    title: 'Practice set: Math and Reading',
    secondsPerQuestion: 67,
    count: 12,
    pool: ['w5', 'w6', 'w7', 'w8'],
    intro: 'Math and Reading questions at about 67 seconds each.',
    questions: [
      q('What is the distance between (0, 0) and (6, 8)?', ['7', '10', '14', '48'], 1, '√(36 + 64) = 10.', M),
    ],
  },
  'unit-3': {
    title: 'Practice set: Science',
    secondsPerQuestion: 60,
    count: 10,
    pool: ['w9', 'w10', 'w11', 'w15'],
    intro: 'Science questions at about 60 seconds each.',
    questions: [
      qp('Students dropped a ball from different heights and measured how high it bounced: 1 m → 0.6 m; 2 m → 1.2 m; 3 m → 1.8 m.', 'If the ball were dropped from 4 m, it would most likely bounce about…', ['1.8 m', '2.0 m', '2.4 m', '4.0 m'], 2, 'The bounce is 60% of the drop height.', S),
    ],
  },
  'unit-4': {
    title: 'Mixed practice: English, Math, Reading and Science',
    secondsPerQuestion: 55,
    count: 30,
    pool: ['w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10', 'w11', 'w13', 'w14', 'w15'],
    intro: 'Thirty questions from every section, timed at a blend of real ACT pace. For full-length official practice, use the free practice tests on the ACT website.',
    questions: [],
  },
};

export default { lessons, tests };
