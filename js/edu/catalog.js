// Diamond Hub Education: the course catalog.
//
// Every course is one semester: 4 units × 4 weekly lessons, a midterm after week 8 and a final
// after week 16 (18 weeks in all). `depth` says how much is written so far:
//   'full'    every lesson has a reading, a quiz and an assignment, plus unit tests and exams
//   'started' Unit 1 is fully written; later units are outlined
//   'outline' the syllabus is set; lessons are taught by the AI tutor until they are written
// Fully written lessons live in js/edu/content/<content>.js.

export const LEVELS = [
  { id: 'elementary', label: 'Elementary', sub: 'Grades K–5' },
  { id: 'middle', label: 'Middle School', sub: 'Grades 6–8' },
  { id: 'high', label: 'High School', sub: 'Grades 9–12' },
  { id: 'electives', label: 'Electives', sub: 'Career & enrichment' },
  { id: 'test-prep', label: 'Test Prep', sub: 'SAT & ACT' },
];

export const SUBJECTS = {
  ela: { label: 'English', color: '#ff8fa3', icon: 'book' },
  math: { label: 'Math', color: '#7cf3ff', icon: 'sigma' },
  science: { label: 'Science', color: '#5ee6a0', icon: 'flask' },
  social: { label: 'Social Studies', color: '#ffc65c', icon: 'globe' },
  coding: { label: 'Coding', color: '#8fa2ff', icon: 'code' },
  business: { label: 'Economics & Business', color: '#ffb84d', icon: 'chart' },
  law: { label: 'Law', color: '#c48bff', icon: 'scale' },
  health: { label: 'Health & Medicine', color: '#ff7a8a', icon: 'heart' },
  arts: { label: 'Arts & Languages', color: '#ff7ad9', icon: 'palette' },
  'test-prep': { label: 'Test Prep', color: '#9ff8ff', icon: 'target' },
};

const course = (id, title, level, grade, subject, blurb, units, extra = {}) => ({
  id, title, level, grade, subject, blurb,
  units: units.map(([t, weeks]) => ({ title: t, weeks })),
  depth: 'outline',
  ...extra,
});

const ELEMENTARY = [
  course('k-ela', 'Kindergarten English Language Arts', 'elementary', 'K', 'ela', 'Letters, sounds, first words and the joy of stories.', [
    ['Print and Sounds', ['Letters all around us', 'Uppercase and lowercase letters', 'Rhyming words', 'Beginning sounds']],
    ['Phonics and Words', ['Short vowel sounds', 'Blending three-letter words', 'Sight words, set 1', 'Sight words, set 2']],
    ['Reading Stories', ['Characters and setting', 'Retelling a story', 'Asking questions about a story', 'Learning facts from books']],
    ['Writing and Speaking', ['Writing my name and letters', 'Drawing and writing to tell a story', 'My favorite: writing an opinion', 'Speaking and listening in a group']],
  ]),
  course('k-math', 'Kindergarten Math', 'elementary', 'K', 'math', 'Counting, comparing, first addition and shapes.', [
    ['Counting', ['Counting to 10', 'Counting to 20', 'Counting to 100 by ones and tens', 'Writing numbers 0–20']],
    ['Comparing Numbers', ['More, fewer and the same', 'Comparing numbers to 10', 'Teen numbers: ten and some ones', 'Number order']],
    ['Adding and Subtracting', ['Joining groups: addition', 'Taking apart: subtraction', 'Ways to make 10', 'Story problems within 10']],
    ['Shapes and Measurement', ['Flat shapes', 'Solid shapes', 'Above, below and beside', 'Comparing length and weight']],
  ]),
  course('k-science', 'Kindergarten Science', 'elementary', 'K', 'science', 'Weather, living things, pushes and pulls.', [
    ['Weather', ['What is weather?', 'The sun warms the Earth', 'Seasons', 'Staying safe in severe weather']],
    ['Living Things', ['Living and nonliving', 'What plants need', 'What animals need', 'How living things change their surroundings']],
    ['Pushes and Pulls', ['Pushes and pulls', 'Faster and slower', 'Collisions', 'Design challenge: a ramp']],
    ['Earth and Us', ['Rocks, soil and water', 'Reduce, reuse, recycle', 'The day and night sky', 'Being a scientist: observing']],
  ]),
  course('k-social', 'Kindergarten Social Studies', 'elementary', 'K', 'social', 'Me, my family, my community and my country.', [
    ['All About Me', ['All about me', 'My feelings', 'Rules at school', 'Being a good friend']],
    ['Families', ['Families are different', 'Family traditions', 'Then and now', 'Needs and wants']],
    ['My Community', ['Community helpers', 'A map of my classroom', 'Where I live', 'Jobs and money']],
    ['Our Country', ['American symbols', 'The Pledge of Allegiance', 'Holidays and why we celebrate', 'Being a good citizen']],
  ]),
  course('g1-ela', 'Grade 1 English Language Arts', 'elementary', '1', 'ela', 'Phonics, fluency and writing complete sentences.', [
    ['Phonics', ['Short and long vowels', 'Consonant blends and digraphs', 'Silent e', 'Two-syllable words']],
    ['Fluency and Vocabulary', ['Reading with expression', 'Grade 1 sight words', 'Word families', 'Using context clues']],
    ['Comprehension', ['Main idea and key details', 'Characters, setting and events', 'Comparing two stories', 'Using text features']],
    ['Writing', ['Writing complete sentences', 'Capital letters and end marks', 'Writing a how-to', 'Writing a short narrative']],
  ]),
  course('g1-math', 'Grade 1 Math', 'elementary', '1', 'math', 'Adding and subtracting to 20, place value and time.', [
    ['Adding and Subtracting to 20', ['Addition strategies to 20', 'Subtraction strategies to 20', 'Fact families', 'Word problems']],
    ['Place Value', ['Tens and ones', 'Counting to 120', 'Comparing two-digit numbers', 'Adding tens and ones']],
    ['Measurement and Data', ['Measuring length with units', 'Time to the hour and half hour', 'Sorting and organizing data', 'Picture graphs and tally charts']],
    ['Geometry', ['Attributes of shapes', 'Putting shapes together', 'Halves and fourths', 'Review and math games']],
  ]),
  course('g1-science', 'Grade 1 Science', 'elementary', '1', 'science', 'Light and sound, plant and animal parts, patterns in the sky.', [
    ['Light and Sound', ['Sound comes from vibrations', 'Light lets us see', 'Shadows and materials', 'Communicating with light and sound']],
    ['Plants and Animals', ['Plant parts and their jobs', 'Animal body parts', 'How parents help their young', 'Offspring look like their parents']],
    ['Patterns in the Sky', ['The sun moves across the sky', 'Phases of the moon', 'Stars at night', 'Daylight through the seasons']],
    ['Engineering', ['What is an engineer?', 'Copying nature to solve problems', 'Build a sun shade', 'Testing and improving designs']],
  ]),
  course('g1-social', 'Grade 1 Social Studies', 'elementary', '1', 'social', 'Rules, maps, long ago and today, and goods and services.', [
    ['Rules and Citizenship', ['Why we have rules', 'Leaders at school and in town', 'Rights and responsibilities', 'Solving problems fairly']],
    ['Maps and Geography', ['Maps and globes', 'Map keys and directions', 'Land and water', 'Continents and oceans']],
    ['History', ['Timelines', 'Long ago and today', 'School and travel then and now', 'People who made a difference']],
    ['Economics', ['Goods and services', 'Producers and consumers', 'Saving and spending', 'Trading']],
  ]),
  course('g2-ela', 'Grade 2 English Language Arts', 'elementary', '2', 'ela', 'Vowel teams, story structure, nonfiction and paragraphs.', [
    ['Phonics and Words', ['Vowel teams', 'R-controlled vowels', 'Prefixes and suffixes', 'Compound words and contractions']],
    ['Fiction', ['Beginning, middle and end', 'How characters respond', 'Lessons in fables', 'Point of view']],
    ['Nonfiction', ['Main topic of a paragraph', 'Text features', "Author's purpose", 'Two texts on one topic']],
    ['Writing', ['Writing a paragraph', 'Opinion writing with reasons', 'Informative writing', 'Editing grammar and spelling']],
  ]),
  course('g2-math', 'Grade 2 Math', 'elementary', '2', 'math', 'Two-digit addition, place value to 1,000, money and time.', [
    ['Adding and Subtracting within 100', ['Fluency within 20', 'Adding two-digit numbers', 'Subtracting two-digit numbers', 'Two-step word problems']],
    ['Place Value to 1,000', ['Hundreds, tens and ones', 'Skip counting by 5s, 10s and 100s', 'Comparing three-digit numbers', 'Adding and subtracting within 1,000']],
    ['Measurement and Money', ['Inches, feet, centimeters and meters', 'Estimating length', 'Time to five minutes', 'Counting money']],
    ['Data and Geometry', ['Bar graphs and line plots', 'Shapes and their attributes', 'Rows and columns', 'Halves, thirds and fourths']],
  ]),
  course('g2-science', 'Grade 2 Science', 'elementary', '2', 'science', 'Matter, habitats and how land changes.', [
    ['Matter', ['Properties of materials', 'Solids and liquids', 'Heating and cooling', 'Building with small pieces']],
    ['Plants and Animals', ['What plants need to grow', 'Seeds and pollination', 'Habitats', 'Many kinds of life']],
    ['A Changing Earth', ['Landforms and bodies of water', 'Fast changes: earthquakes and floods', 'Slow changes: erosion', 'Protecting land from wind and water']],
    ['Engineering', ['Defining a problem', 'Comparing solutions', 'Mapping land and water', 'My science investigation']],
  ]),
  course('g2-social', 'Grade 2 Social Studies', 'elementary', '2', 'social', 'Communities, U.S. geography, voting and budgets.', [
    ['Communities', ['Urban, suburban and rural', 'How communities change', 'Cultures in our community', 'Community celebrations']],
    ['Geography', ['Reading a map grid', 'The map of the United States', 'Natural resources', 'People and the environment']],
    ['Government', ['Local government', 'Voting', 'Laws and consequences', 'Heroes and leaders']],
    ['Economics', ['Scarcity and choices', 'Jobs in our community', 'Making a budget', 'How goods get to us']],
  ]),
  course('g3-ela', 'Grade 3 English Language Arts', 'elementary', '3', 'ela', 'Character traits, cause and effect, essays and grammar.', [
    ['Reading Literature', ["Characters' traits and motivations", 'Theme in folktales and myths', 'Chapters and scenes', 'Comparing books in a series']],
    ['Reading Informational Text', ['Main idea and supporting details', 'Cause and effect', 'Text features and search tools', 'Comparing two texts']],
    ['Writing', ['Opinion essays', 'Informative reports', 'Narratives with dialogue', 'Research: taking notes']],
    ['Language', ['Nouns, verbs, adjectives and adverbs', 'Subject-verb agreement', 'Commas and quotation marks', 'Root words and affixes']],
  ]),
  course('g3-math', 'Grade 3 Math', 'elementary', '3', 'math', 'Multiplication, division, fractions, area and perimeter.', [
    ['Multiplication and Division', ['What multiplication means', 'What division means', 'Multiplication facts to 100', 'Properties of operations']],
    ['Problem Solving', ['Two-step word problems', 'Patterns in arithmetic', 'Rounding to tens and hundreds', 'Adding and subtracting within 1,000']],
    ['Fractions', ['Unit fractions', 'Fractions on a number line', 'Equivalent fractions', 'Comparing fractions']],
    ['Measurement and Geometry', ['Time intervals', 'Liquid volume and mass', 'Area', 'Perimeter']],
  ]),
  course('g3-science', 'Grade 3 Science', 'elementary', '3', 'science', 'Forces and magnets, life cycles, fossils and climate.', [
    ['Forces', ['Balanced and unbalanced forces', 'Patterns of motion', 'Magnets', 'Design challenge: a magnetic latch']],
    ['Life Cycles and Traits', ['Life cycles of plants and animals', 'Inherited traits', 'Traits shaped by environment', 'Variation helps survival']],
    ['Ecosystems', ['Animals in groups', 'Habitats change', 'Fossils tell about the past', 'Adaptations']],
    ['Weather and Climate', ['Weather data and graphs', 'Climates around the world', 'Weather hazards', 'Reducing weather damage']],
  ]),
  course('g3-social', 'Grade 3 Social Studies', 'elementary', '3', 'social', 'Communities over time, regions and three levels of government.', [
    ['Communities Over Time', ['How communities begin', 'Native American communities', 'Immigrants build communities', 'Communities around the world']],
    ['Geography', ['Regions', 'Map scale and the compass rose', 'Physical and human features', 'Climate and how people live']],
    ['Civics', ['Three levels of government', 'Branches of government', 'Citizenship and civic responsibility', 'Making a difference']],
    ['Economics', ['Producers and consumers', 'Specialization and trade', 'Banks and saving', 'Entrepreneurs']],
  ]),
  course('g4-ela', 'Grade 4 English Language Arts', 'elementary', '4', 'ela', 'Inference, text structure, research and figurative language.', [
    ['Literature', ['Making inferences', 'Theme and summary', 'Characters, settings and events', 'Poetry, drama and prose']],
    ['Informational Text', ['Main idea and summary', 'Text structure', 'Firsthand and secondhand accounts', 'Combining information from two texts']],
    ['Writing', ['Opinion pieces with evidence', 'Informative writing with headings', 'Narratives with sensory details', 'Short research projects']],
    ['Language', ['Relative pronouns and progressive tense', 'Prepositional phrases', 'Commonly confused words', 'Similes, metaphors and idioms']],
  ]),
  course('g4-math', 'Grade 4 Math', 'elementary', '4', 'math', 'Multi-digit operations, fractions, decimals and angles.', [
    ['Place Value and Operations', ['Place value to one million', 'Rounding multi-digit numbers', 'Multi-digit addition and subtraction', 'Factors and multiples']],
    ['Multiplication and Division', ['Multiplying up to 4 digits by 1 digit', 'Two-digit by two-digit multiplication', 'Division with remainders', 'Multi-step word problems']],
    ['Fractions and Decimals', ['Equivalent fractions', 'Adding and subtracting fractions', 'Multiplying a fraction by a whole number', 'Tenths and hundredths']],
    ['Measurement and Geometry', ['Converting units', 'Area and perimeter formulas', 'Angles and protractors', 'Lines, symmetry and classifying shapes']],
  ]),
  course('g4-science', 'Grade 4 Science', 'elementary', '4', 'science', 'Energy, waves, Earth processes and structures of living things.', [
    ['Energy', ['Energy and speed', 'Energy transfer', 'Collisions', 'Design challenge: an energy converter']],
    ['Waves and Information', ['Wave patterns', 'Light and how we see', 'Sending information with codes', 'Sound waves']],
    ["Earth's Processes", ['Weathering and erosion', 'Rock layers and fossils', 'Earthquakes, volcanoes and mountains', 'Natural hazards']],
    ['Structures of Life', ['Internal and external structures', 'Senses and the brain', 'Energy resources', 'How energy use affects the environment']],
  ]),
  course('g4-social', 'Grade 4 Social Studies', 'elementary', '4', 'social', 'My state, the regions of the U.S. and state government.', [
    ['My State', ["My state's geography", 'First peoples of my state', 'Exploration and settlement', 'Statehood']],
    ['Regions of the United States', ['The Northeast', 'The Southeast', 'The Midwest and Southwest', 'The West']],
    ['Government', ['State government', 'The state constitution', 'Local government services', 'Rights and responsibilities']],
    ['Economy', ["My state's economy and resources", 'Trade between states', 'Technology changes work', 'Famous people from my state']],
  ]),
  course('g5-ela', 'Grade 5 English Language Arts', 'elementary', '5', 'ela', 'Quoting evidence, theme across genres and citing sources.', [
    ['Literature', ['Quoting to support inferences', 'Theme across genres', 'Comparing characters', 'Figurative language']],
    ['Informational Text', ['More than one main idea', 'Relationships between people and ideas', 'Multiple accounts of one event', 'Evidence that supports a point']],
    ['Writing', ['Opinion writing with logical order', 'Informative writing with precise words', 'Narrative pacing and dialogue', 'Research and citing sources']],
    ['Language', ['Conjunctions, prepositions and interjections', 'Verb tenses', 'Punctuation for effect', 'Greek and Latin roots']],
  ]),
  course('g5-math', 'Grade 5 Math', 'elementary', '5', 'math', 'Decimals, fraction operations, volume and the coordinate plane.', [
    ['Place Value and Decimals', ['Powers of 10', 'Reading, writing and comparing decimals', 'Rounding decimals', 'Adding and subtracting decimals']],
    ['Operations', ['Multi-digit multiplication', 'Dividing by two-digit numbers', 'Multiplying and dividing decimals', 'Numerical expressions']],
    ['Fractions', ['Adding and subtracting unlike fractions', 'Multiplying fractions', 'Dividing with unit fractions', 'Fraction word problems']],
    ['Geometry and Measurement', ['Volume of rectangular prisms', 'The coordinate plane', 'Classifying 2D figures', 'Converting measurements and line plots']],
  ]),
  course('g5-science', 'Grade 5 Science', 'elementary', '5', 'science', 'Matter, food webs, Earth systems and space.', [
    ['Matter', ['Particles too small to see', 'Conservation of matter', 'Identifying materials by properties', 'Mixing substances']],
    ['Ecosystems', ['Plants get matter from air and water', 'Food webs', 'Decomposers', 'Energy from the sun in food']],
    ['Earth Systems', ["Earth's four spheres", 'Water on Earth', "Protecting Earth's resources", 'Human impact']],
    ['Space', ['Gravity', 'Brightness of the sun and stars', 'Shadows and day length', 'Star patterns through the year']],
  ]),
  course('g5-social', 'Grade 5 Social Studies', 'elementary', '5', 'social', 'U.S. history from the first Americans to the Constitution.', [
    ['First Americans and Exploration', ['Native American civilizations', 'European exploration', 'The Columbian Exchange', 'Early colonies']],
    ['Colonial America', ['New England, Middle and Southern colonies', 'Colonial life and economy', 'Slavery in the colonies', 'Colonial government']],
    ['The American Revolution', ['Causes of the Revolution', 'The Declaration of Independence', 'The Revolutionary War', 'Life during the war']],
    ['A New Nation', ['The Articles of Confederation', 'The Constitution', 'The Bill of Rights', 'Our government today']],
  ]),
];

const MIDDLE = [
  course('g6-ela', 'Grade 6 English Language Arts', 'middle', '6', 'ela', 'Plot, point of view, argument and research.', [
    ['Fiction', ['Plot and conflict', 'Characterization', 'Point of view', 'How theme develops']],
    ['Nonfiction', ['Central idea and summary', 'Text structure', "An author's claims and evidence", 'Comparing media']],
    ['Writing', ['Argumentative writing', 'Informative essays', 'Narrative craft', 'Research and citations']],
    ['Language', ['Pronouns and clarity', 'Sentence variety', 'Context clues and roots', 'Connotation and denotation']],
  ]),
  course('g7-ela', 'Grade 7 English Language Arts', 'middle', '7', 'ela', 'How setting and character drive a story; counterclaims and sources.', [
    ['Literature', ['How setting shapes plot', 'How characters develop', 'Poetry: sound and structure', 'Drama and film adaptations']],
    ['Nonfiction', ['Tracing an argument', "An author's point of view", 'Evaluating sources', 'Two authors on one topic']],
    ['Writing', ['Arguments with counterclaims', 'Explanatory writing', 'Narrative techniques', 'Research projects']],
    ['Language', ['Phrases and clauses', 'Simple, compound and complex sentences', 'Precise and concise language', 'Analogies and allusions']],
  ]),
  course('g8-ela', 'Grade 8 English Language Arts', 'middle', '8', 'ela', 'Irony, conflicting viewpoints, literary analysis and verb moods.', [
    ['Literature', ['Dialogue and key incidents', 'Dramatic irony', 'Modern stories drawn from myths', 'Analyzing theme']],
    ['Nonfiction', ['Paragraph structure', 'Conflicting viewpoints', 'Evaluating arguments and reasoning', 'Analyzing primary sources']],
    ['Writing', ['Argumentative essays', 'Literary analysis', 'Narrative writing', 'Research with multiple sources']],
    ['Language', ['Gerunds, participles and infinitives', 'Active and passive voice', 'Verb moods', 'Ellipses and dashes']],
  ]),
  course('g6-math', 'Grade 6 Math', 'middle', '6', 'math', 'Ratios, negative numbers, equations and statistics.', [
    ['Ratios and Rates', ['Ratios and rates', 'Unit rates', 'Percents', 'Converting units with ratios']],
    ['The Number System', ['Dividing fractions', 'Multi-digit decimals', 'GCF and LCM', 'Negative numbers on the number line']],
    ['Expressions and Equations', ['Exponents and order of operations', 'Writing and evaluating expressions', 'One-step equations', 'Inequalities']],
    ['Geometry and Statistics', ['Area of triangles and polygons', 'Surface area and volume', 'Statistical questions and distributions', 'Mean, median and range']],
  ]),
  course('g7-math', 'Grade 7 Math', 'middle', '7', 'math', 'Proportions, integers, two-step equations and probability.', [
    ['Proportional Relationships', ['Proportions', 'Graphing proportional relationships', 'Percent increase and decrease', 'Scale drawings']],
    ['Rational Numbers', ['Adding and subtracting integers', 'Multiplying and dividing integers', 'Operations with rational numbers', 'Real-world rational number problems']],
    ['Expressions and Equations', ['Equivalent expressions', 'Two-step equations', 'Two-step inequalities', 'Word problems']],
    ['Geometry and Probability', ['Angle relationships', 'Circumference and area of circles', 'Sampling and inferences', 'Probability']],
  ]),
  course('g8-math', 'Grade 8 Math (Pre-Algebra)', 'middle', '8', 'math', 'Exponents, linear functions, systems and the Pythagorean theorem.', [
    ['Numbers and Exponents', ['Rational and irrational numbers', 'Integer exponents', 'Square and cube roots', 'Scientific notation']],
    ['Equations and Functions', ['Multi-step equations', 'Slope and linear equations', 'Functions', 'Comparing functions']],
    ['Systems and Data', ['Solving systems by graphing', 'Solving systems algebraically', 'Scatter plots', 'Lines of best fit']],
    ['Geometry', ['Transformations', 'Congruence and similarity', 'The Pythagorean theorem', 'Volume of cylinders, cones and spheres']],
  ]),
  course('g6-science', 'Grade 6 Earth and Space Science', 'middle', '6', 'science', 'Space, plate tectonics, weather, climate and human impact.', [
    ['Space', ['The Earth-sun-moon system', 'Gravity and orbits', 'The solar system', 'The scale of the universe']],
    ["Earth's Structure", ['The rock cycle', 'Plate tectonics', 'Geologic time', 'Natural resources']],
    ['Weather and Climate', ['The water cycle', 'Air masses and weather', 'Ocean and atmosphere circulation', 'Climate change']],
    ['Human Impact', ['Forecasting natural hazards', 'Human impact on Earth', 'Engineering solutions', 'Investigation project']],
  ]),
  course('g7-science', 'Grade 7 Life Science', 'middle', '7', 'science', 'Cells, ecosystems, heredity and evolution.', [
    ['Cells and Body Systems', ['Cell theory', 'Cell structures', 'Body systems', 'Senses and the nervous system']],
    ['Ecosystems', ['Matter and energy in organisms', 'Photosynthesis and respiration', 'Food webs and energy flow', 'Interactions in ecosystems']],
    ['Heredity', ['Reproduction', 'Genes and traits', 'Mutations', 'Artificial selection and genetic engineering']],
    ['Evolution', ['The fossil record', 'Natural selection', 'Adaptation', 'Biodiversity']],
  ]),
  course('g8-science', 'Grade 8 Physical Science', 'middle', '8', 'science', "Atoms, reactions, Newton's laws, energy and waves.", [
    ['Matter', ['Atoms and molecules', 'States of matter', 'Chemical reactions', 'Conservation of mass']],
    ['Forces and Motion', ["Newton's laws", 'Speed, velocity and acceleration', 'Gravity and friction', 'Design challenge: a safer collision']],
    ['Energy', ['Kinetic and potential energy', 'Thermal energy', 'Energy transfer', 'Electricity and magnetism']],
    ['Waves', ['Wave properties', 'Sound', 'Light and the electromagnetic spectrum', 'Digital and analog signals']],
  ]),
  course('g6-social', 'Grade 6 Ancient Civilizations', 'middle', '6', 'social', 'From early humans to Rome, India, China and the Americas.', [
    ['Beginnings', ['How we learn about the past', 'Early humans', 'The agricultural revolution', 'Mesopotamia']],
    ['River Civilizations', ['Ancient Egypt', 'Kush', 'Ancient India', 'Ancient China']],
    ['The Classical Mediterranean', ['Ancient Israel', 'Ancient Greece', 'Greek democracy and ideas', 'Alexander and the Hellenistic world']],
    ['Rome and Beyond', ['The Roman Republic', 'The Roman Empire', 'Christianity and the fall of Rome', 'Early civilizations of the Americas']],
  ]),
  course('g7-social', 'Grade 7 World History', 'middle', '7', 'social', 'The world from 500 to 1750: empires, faiths, Renaissance and Enlightenment.', [
    ['Empires and Faiths', ['The Byzantine Empire', 'The rise of Islam', 'Ghana, Mali and Songhai', "China's dynasties"]],
    ['Medieval Worlds', ['Feudal Japan', 'Medieval Europe', 'The Crusades and the Black Death', 'The Maya, Aztec and Inca']],
    ['A Changing Europe', ['The Renaissance', 'The Reformation', 'The Scientific Revolution', 'The Age of Exploration']],
    ['A Connected World', ['Colonization of the Americas', 'The Atlantic slave trade', 'The Enlightenment', 'Map and source skills review']],
  ]),
  course('g8-social', 'Grade 8 U.S. History to 1877', 'middle', '8', 'social', 'From the Revolution through the Civil War and Reconstruction.', [
    ['Founding the Nation', ['Colonial foundations', 'The road to revolution', 'The Revolutionary War', 'The Constitution and Bill of Rights']],
    ['The Early Republic', ['Washington and the new government', 'Jefferson and expansion', 'The War of 1812', 'The Age of Jackson']],
    ['A Growing Nation', ['Manifest Destiny', 'The industrial and market revolution', 'Reform movements', 'Slavery and abolition']],
    ['A Nation Divided', ['The road to civil war', 'The Civil War', 'Reconstruction', 'Legacy and review']],
  ]),
];

const HIGH = [
  course('english-9', 'English 9: Literature and Composition', 'high', '9', 'ela', 'Short fiction, poetry, Shakespeare, The Odyssey and the research paper.', [
    ['The Short Story', ['Elements of a short story', 'Narrative point of view', 'Personal narrative', 'Vocabulary in context']],
    ['Poetry and Drama', ['Poetry analysis', 'Figurative language and tone', 'Shakespeare: Romeo and Juliet', 'Drama conventions']],
    ['The Epic', ['Homer: The Odyssey', "Archetypes and the hero's journey", 'The literary analysis essay', 'MLA format']],
    ['Nonfiction and Argument', ['Nonfiction and rhetoric', 'The argument essay', 'The research paper', 'Speaking and presentations']],
  ], { credit: 'English' }),
  course('english-10', 'English 10: World Literature', 'high', '10', 'ela', 'Literature from around the world, Greek tragedy, Shakespeare and synthesis writing.', [
    ['World Short Fiction', ['World short fiction', 'Cultural context in literature', 'Theme across cultures', 'The comparative essay']],
    ['Tragedy and Rhetoric', ['Sophocles: Antigone', 'Shakespeare: Julius Caesar', 'The rhetoric of speeches', 'Writing a persuasive speech']],
    ['The Novel', ['Achebe: Things Fall Apart', 'Dystopian fiction', 'Symbolism and allegory', 'The literary argument']],
    ['Media and Synthesis', ['Informational texts and media', 'Evaluating sources', 'The synthesis essay', 'Grammar for style']],
  ], { credit: 'English' }),
  course('english-11', 'English 11: American Literature', 'high', '11', 'ela', 'American voices from oral traditions to today, and rhetorical analysis.', [
    ['Early America', ['Native American oral traditions', 'Puritan and colonial writing', 'Revolutionary rhetoric', 'Romanticism and Transcendentalism']],
    ['A Nation Divided', ['Gothic writers: Poe and Hawthorne', 'Frederick Douglass and slave narratives', 'Civil War voices', 'Realism and Naturalism']],
    ['Modern America', ['Fitzgerald: The Great Gatsby', 'The Harlem Renaissance', 'Contemporary American voices', 'Miller: The Crucible']],
    ['Writing for College', ['The rhetorical analysis essay', 'Argument with research', 'The college application essay', 'Timed writing']],
  ], { credit: 'English' }),
  course('english-12', 'English 12: British Literature and Composition', 'high', '12', 'ela', 'Beowulf to modern Britain, critical lenses and real-world writing.', [
    ['Early British Literature', ['Beowulf', 'Chaucer: The Canterbury Tales', 'Shakespeare: Macbeth', 'Renaissance and metaphysical poets']],
    ['Enlightenment to Modern', ['Satire and the Restoration', 'The Romantic poets', 'The Victorian novel', 'Modern British literature']],
    ['Critical Reading and Research', ['Postcolonial voices', 'Lenses of literary criticism', 'The senior research project', 'Annotated bibliography']],
    ['Writing for Life', ['Workplace and technical writing', 'Resumes and cover letters', 'Public speaking', 'Portfolio and reflection']],
  ], { credit: 'English' }),
  course('algebra-1', 'Algebra I', 'high', '9', 'math', 'Equations, linear functions, systems, exponents and quadratics.', [
    ['Foundations', ['Variables, expressions and order of operations', 'Real numbers and their properties', 'Multi-step equations', 'Literal equations and formulas']],
    ['Linear Functions', ['Inequalities and compound inequalities', 'Functions and relations', 'Slope and rate of change', 'Writing and graphing linear equations']],
    ['Systems and Exponents', ['Systems of equations', 'Systems of inequalities', 'Exponent rules', 'Exponential growth and decay']],
    ['Polynomials and Quadratics', ['Adding, subtracting and multiplying polynomials', 'Factoring', 'Graphing quadratics', 'Solving quadratics and the quadratic formula']],
  ], { credit: 'Math' }),
  course('geometry', 'Geometry', 'high', '10', 'math', 'Proof, congruence, similarity, trigonometry, circles and volume.', [
    ['Tools of Geometry', ['Points, lines, planes and angles', 'Reasoning and proof', 'Parallel and perpendicular lines', 'Transformations']],
    ['Triangles', ['Congruent triangles', 'Triangle relationships', 'Similarity', 'Right triangles and the Pythagorean theorem']],
    ['Trigonometry, Polygons and Circles', ['Trigonometric ratios', 'Quadrilaterals and polygons', 'Arcs, chords and angles', 'Coordinate geometry']],
    ['Measurement', ['Area of 2D figures', 'Surface area', 'Volume', 'Probability']],
  ], { credit: 'Math' }),
  course('algebra-2', 'Algebra II', 'high', '11', 'math', 'Functions, polynomials, logarithms, trig functions and statistics.', [
    ['Functions', ['Functions and transformations', 'Linear and absolute value functions', 'Systems in three variables', 'Quadratics and complex numbers']],
    ['Polynomials and Radicals', ['Polynomial functions', 'Polynomial division and theorems', 'Rational exponents and radicals', 'Inverse functions']],
    ['Exponentials and Rationals', ['Exponential functions', 'Logarithms', 'Rational functions', 'Sequences and series']],
    ['Trigonometry and Statistics', ['The unit circle', 'Graphing trig functions', 'Probability and combinatorics', 'The normal distribution and inference']],
  ], { credit: 'Math' }),
  course('precalculus', 'Pre-Calculus', 'high', '12', 'math', 'Advanced functions, trigonometry, vectors and an introduction to limits.', [
    ['Functions and Models', ['Parent functions review', 'Polynomial and rational functions', 'Exponential and logarithmic models', 'Right-triangle trigonometry']],
    ['Trigonometry', ['The unit circle and radians', 'Trig identities', 'Law of sines and law of cosines', 'Polar coordinates']],
    ['Vectors and Conics', ['Vectors', 'Parametric equations', 'Conic sections', 'Matrices']],
    ['Toward Calculus', ['Sequences, series and induction', 'Introduction to limits', 'Rates of change', 'Preparing for calculus']],
  ], { credit: 'Math' }),
  course('biology', 'Biology', 'high', '9', 'science', 'Cells, energy, genetics, evolution and ecology.', [
    ['The Cell', ['The nature of science and lab safety', 'The chemistry of life', 'Cell structure', 'The cell membrane and transport']],
    ['Energy and Division', ['Photosynthesis', 'Cellular respiration', 'The cell cycle and mitosis', 'Meiosis']],
    ['Genetics', ['DNA structure and replication', 'Protein synthesis', 'Mendelian genetics', 'Biotechnology']],
    ['Evolution and Ecology', ['Evolution and natural selection', 'Classification', 'Ecology and energy flow', 'Human body systems overview']],
  ], { credit: 'Science' }),
  course('chemistry', 'Chemistry', 'high', '10', 'science', 'Atoms, bonding, the mole, reactions, gases and acids.', [
    ['Atoms', ['Measurement and significant figures', 'Matter and its properties', 'Atomic structure', 'Electron configuration']],
    ['Bonding', ['The periodic table', 'Ionic and covalent bonds', 'Naming compounds', 'The mole']],
    ['Reactions', ['Chemical reactions', 'Stoichiometry', 'Gases', 'Solutions']],
    ['Change', ['Acids and bases', 'Reaction rates and equilibrium', 'Thermochemistry', 'Nuclear chemistry']],
  ], { credit: 'Science' }),
  course('physics', 'Physics', 'high', '11', 'science', 'Motion, forces, energy, waves, electricity and modern physics.', [
    ['Motion', ['Measurement and vectors', 'Motion in one dimension', 'Motion in two dimensions', "Newton's laws"]],
    ['Forces and Energy', ['Forces and friction', 'Circular motion and gravitation', 'Work and energy', 'Momentum and collisions']],
    ['Waves', ['Waves', 'Sound', 'Light and optics', 'Electrostatics']],
    ['Electricity and Modern Physics', ['Electric circuits', 'Magnetism', 'Electromagnetic induction', 'Modern physics']],
  ], { credit: 'Science' }),
  course('earth-space', 'Earth and Space Science', 'high', '12', 'science', 'Geology, oceans, atmosphere, climate and the universe.', [
    ['The Solid Earth', ["Earth's structure", 'Minerals and rocks', 'Plate tectonics', 'Earthquakes and volcanoes']],
    ['Surface and Water', ['Weathering, erosion and deposition', 'Geologic time', 'Water resources', 'Oceans']],
    ['Air and Climate', ['The atmosphere', 'Weather systems', 'Climate and climate change', 'Natural resources and sustainability']],
    ['Space', ['The Earth-moon-sun system', 'The solar system', 'Stars and galaxies', 'The universe and cosmology']],
  ], { credit: 'Science' }),
  course('world-history', 'World History', 'high', '9', 'social', 'From classical empires through the world wars to globalization.', [
    ['Foundations', ['Early civilizations', 'Classical empires', 'World religions', 'The medieval world']],
    ['The Early Modern World', ['Renaissance and Reformation', 'Exploration and empires', 'Scientific and political revolutions', 'The Industrial Revolution']],
    ['A Century of Conflict', ['Imperialism', 'World War I', 'Revolution and totalitarianism', 'World War II and the Holocaust']],
    ['The Modern World', ['The Cold War', 'Decolonization', 'Globalization', 'The world today']],
  ], { credit: 'Social Studies' }),
  course('us-history', 'U.S. History', 'high', '11', 'social', 'From Reconstruction and industrialization to the present day.', [
    ['A Changing Nation', ['Reconstruction review', 'Industrialization and immigration', 'The Progressive Era', 'Imperialism and World War I']],
    ['Boom, Bust and War', ['The Roaring Twenties', 'The Great Depression and the New Deal', 'World War II', 'The Cold War']],
    ['Rights and Upheaval', ['The Civil Rights Movement', 'Vietnam and the 1960s', 'The 1970s and 1980s', 'America after the Cold War']],
    ['Into the 21st Century', ['9/11 and the War on Terror', 'The digital age', 'Contemporary issues', 'Historical research project']],
  ], { credit: 'Social Studies' }),
  course('us-government', 'U.S. Government and Civics', 'high', '12', 'social', 'The Constitution, the three branches, rights, elections and civic action.', [
    ['Foundations', ['Foundations of government', 'The Constitution', 'Federalism', 'The Bill of Rights']],
    ['The Branches', ['Congress', 'The presidency', 'The federal courts', 'The federal bureaucracy']],
    ['Rights and Politics', ['Civil liberties', 'Civil rights', 'Political parties and elections', 'Media and public opinion']],
    ['Government in Action', ['State and local government', 'Public policy', 'Comparing governments', 'Civic action project']],
  ], { credit: 'Social Studies' }),
  course('economics', 'Economics', 'high', '12', 'business', 'How people, businesses and governments make choices with limited resources.', [
    ['Economic Fundamentals', ['Scarcity and choice', 'Opportunity cost and production possibilities', 'Economic systems', 'Supply and demand']],
    ['Microeconomics', ['Elasticity', 'Market structures', 'Labor and wages', 'Market failures and government']],
    ['Macroeconomics', ['GDP and economic growth', 'Unemployment and inflation', 'Money, banks and the Federal Reserve', 'Fiscal policy']],
    ['Global and Personal Economics', ['International trade', 'Exchange rates', 'Personal finance basics', 'Economic policy debates']],
  ], { credit: 'Social Studies', elective: true, content: 'economics', depth: 'started' }),
  course('personal-finance', 'Personal Finance', 'high', '11', 'business', 'Budgeting, banking, credit, investing, taxes and avoiding scams.', [
    ['Earning and Budgeting', ['Financial goals and decisions', 'Income and paychecks', 'Budgeting', 'Banking']],
    ['Saving and Credit', ['Saving and emergency funds', 'Credit and credit scores', 'Loans and debt', 'Paying for college']],
    ['Investing and Protecting', ['Investing basics', 'Retirement accounts', 'Insurance', 'Taxes']],
    ['Life Decisions', ['Consumer protection and scams', 'Renting or buying', 'Starting a business', 'My financial plan']],
  ], { credit: 'Personal Finance' }),
  course('health', 'Health', 'high', '9', 'health', 'Nutrition, mental health, relationships, safety and first aid.', [
    ['Wellness', ['Wellness and the health triangle', 'Nutrition', 'Physical activity', 'Sleep']],
    ['Mental and Social Health', ['Mental and emotional health', 'Managing stress', 'Healthy relationships and communication', 'Preventing bullying and violence']],
    ['Safety and Prevention', ['Tobacco, alcohol and other drugs', 'Disease prevention', 'First aid and CPR basics', 'Injury prevention']],
    ['Lifelong Health', ['Growth and development', 'Consumer health', 'Environmental health', 'My personal health plan']],
  ], { credit: 'Health' }),
  course('physical-education', 'Physical Education and Fitness', 'high', '9', 'health', 'Training principles, sports skills and a plan for lifelong fitness.', [
    ['Fitness Basics', ['Components of fitness', 'Warming up and cooling down', 'Cardio training', 'Strength training']],
    ['Building Skills', ['Flexibility and mobility', 'Setting fitness goals', 'Team sports skills', 'Individual sports']],
    ['Training Smart', ['Nutrition for performance', 'Preventing injuries', 'Mind-body fitness', 'Tracking your fitness']],
    ['Lifetime Fitness', ['Fitness for life', 'Designing a workout plan', 'Fitness assessment', 'Reflection']],
  ], { credit: 'Physical Education' }),
  course('spanish-1', 'Spanish I', 'high', '9', 'arts', 'Greetings, family, food, daily routines and Hispanic cultures.', [
    ['¡Hola!', ['Greetings and introductions', 'The alphabet and pronunciation', 'Numbers, dates and time', 'The classroom and school']],
    ['Mi familia', ['Family and descriptions', 'Ser and estar', 'Present tense -ar verbs', 'Present tense -er and -ir verbs']],
    ['La vida diaria', ['Food and restaurants', 'Home and daily routine', 'Reflexive verbs', 'Weather and seasons']],
    ['El mundo', ['Shopping and clothing', 'Travel and directions', 'Hispanic cultures around the world', 'Conversation project']],
  ], { credit: 'World Language' }),
  course('art-foundations', 'Art Foundations', 'high', '9', 'arts', 'The elements of art, drawing, color, sculpture, digital art and portfolios.', [
    ['Seeing Like an Artist', ['The elements of art', 'Principles of design', 'Drawing basics', 'Value and shading']],
    ['Color and Space', ['Color theory', 'Painting', 'Perspective', 'Portraits']],
    ['Media', ['Sculpture and 3D art', 'Printmaking', 'Digital art', 'Photography basics']],
    ['The Artist\'s Voice', ['Art history overview', 'Art criticism', 'Building a portfolio', 'Exhibition project']],
  ], { credit: 'Fine Arts' }),
];

const ELECTIVES = [
  course('web-development', 'Web Development: HTML, CSS and JavaScript', 'electives', '9–12', 'coding', 'Build real, responsive, interactive websites from scratch, right in your browser.', [
    ['HTML Foundations', ['How the web works and your first page', 'Headings, paragraphs and lists', 'Links and images', 'Semantic HTML and accessibility']],
    ['Styling with CSS', ['CSS basics: selectors and properties', 'The box model', 'Typography and units', 'Flexbox']],
    ['Layout and Interaction', ['CSS Grid', 'Responsive design', 'Forms', 'Transitions and animation']],
    ['JavaScript', ['JavaScript basics', 'Functions, conditions and loops', 'The DOM and events', 'Final project: a to-do app']],
  ], { credit: 'Career & Technical Education', content: 'webdev', depth: 'full' }),
  course('us-law', 'Introduction to U.S. Law', 'electives', '9–12', 'law', 'How American law works: the Constitution, courts, criminal and civil law, and your rights.', [
    ['Foundations of Law', ['What is law? Sources of American law', 'The Constitution as supreme law', 'The court system', 'How a case moves through court']],
    ['Criminal Law', ['Crimes and their elements', 'Rights of the accused', 'Criminal trials', 'Juvenile justice']],
    ['Civil Law', ['Torts', 'Contracts', 'Property and consumer law', 'Family law']],
    ['Rights and Practice', ['Free speech and student rights', 'Equal protection', 'Preparing for mock trial', 'Careers in law and mock trial']],
  ], { credit: 'Social Studies elective', content: 'uslaw', depth: 'started' }),
  course('anatomy', 'Human Anatomy and Physiology', 'electives', '11–12', 'health', 'How the human body is built and how it works, system by system.', [
    ['Organization of the Body', ['Anatomical terms and body organization', 'Cells and tissues', 'The integumentary system', 'The skeletal system']],
    ['Movement and Control', ['The muscular system', 'The nervous system', 'The special senses', 'The endocrine system']],
    ['Transport and Defense', ['The cardiovascular system', 'The lymphatic and immune systems', 'The respiratory system', 'The digestive system']],
    ['Balance and Life', ['The urinary system', 'Reproduction and development', 'Homeostasis and disease', 'Careers in health science']],
  ], { credit: 'Science elective', content: 'anatomy', depth: 'started' }),
  course('psychology', 'Psychology', 'electives', '10–12', 'health', 'The science of the mind: the brain, memory, development, personality and mental health.', [
    ['The Science of Mind', ['What is psychology?', 'Research methods', 'The brain and behavior', 'Sensation and perception']],
    ['Thinking and Learning', ['Learning', 'Memory', 'Thinking and intelligence', 'Motivation and emotion']],
    ['People', ['Development across the lifespan', 'Personality', 'Social psychology', 'Stress and health']],
    ['Mental Health', ['Psychological disorders', 'Therapy and treatment', 'Ethics in psychology', 'Applied psychology project']],
  ], { credit: 'Social Studies elective' }),
  course('business', 'Business and Entrepreneurship', 'electives', '9–12', 'business', 'Turn an idea into a business: research, marketing, money and the pitch.', [
    ['Starting Up', ['What is a business?', 'Finding a business idea', 'Market research', 'Business models']],
    ['Reaching Customers', ['Marketing and branding', 'Sales and customer service', 'Pricing', 'Digital marketing']],
    ['Running the Business', ['Accounting basics', 'Funding a business', 'Legal structures', 'Operations and supply chain']],
    ['Leading', ['Leadership and teams', 'Ethics and social responsibility', 'Writing a business plan', 'Pitch day']],
  ], { credit: 'Career & Technical Education' }),
];

const TEST_PREP = [
  course('sat-prep', 'SAT Prep', 'test-prep', '10–12', 'test-prep', 'Every domain of the digital SAT, with timed practice sections at real test pace.', [
    ['Reading and Writing I', ['How the digital SAT works', 'Information and Ideas', 'Craft and Structure', 'Expression of Ideas']],
    ['Reading and Writing II, Math I', ['Conventions: sentence boundaries', 'Conventions: form, structure and sense', 'Math: Algebra', 'Math: Advanced Math']],
    ['Math II', ['Problem-Solving and Data Analysis', 'Geometry and Trigonometry', 'Calculator and Desmos strategy', 'Timing and pacing']],
    ['Practice', ['Practice section: Reading and Writing', 'Practice section: Math', 'Learning from mistakes', 'Your test-day plan']],
  ], { content: 'sat', depth: 'full', exams: false }),
  course('act-prep', 'ACT Prep', 'test-prep', '10–12', 'test-prep', 'English, math, reading and science strategies, with timed practice at ACT pace.', [
    ['Getting Started', ['How the ACT works', 'English: punctuation and grammar', 'English: style and organization', 'Math: pre-algebra and algebra']],
    ['Math and Reading', ['Math: functions and geometry', 'Math: statistics and probability', 'Reading: main idea and details', 'Reading: craft and paired passages']],
    ['Science', ['Science: data representation', 'Science: research summaries', 'Science: conflicting viewpoints', 'Pacing and guessing strategy']],
    ['Practice', ['Practice section: English', 'Practice section: Math', 'Practice section: Reading and Science', 'Your test-day plan']],
  ], { content: 'act', depth: 'full', exams: false }),
];

export const COURSES = [...ELEMENTARY, ...MIDDLE, ...HIGH, ...ELECTIVES, ...TEST_PREP];

export const findCourse = id => COURSES.find(c => c.id === id);

export const isElective = c => c.level === 'electives' || !!c.elective;

export const gradeLabel = c => (c.grade === 'K' ? 'Kindergarten' : /[–-]/.test(c.grade) ? `Grades ${c.grade}` : `Grade ${c.grade}`);

// The 18-week sequence of a course: 16 lessons, a test after each unit, a midterm and a final.
export function courseItems(c) {
  const items = [];
  let week = 0;
  c.units.forEach((u, ui) => {
    u.weeks.forEach(title => {
      week += 1;
      items.push({ kind: 'lesson', id: `w${week}`, week, unit: ui, title });
    });
    items.push({ kind: 'test', id: `unit-${ui + 1}`, week, unit: ui, title: `Unit ${ui + 1} test: ${u.title}` });
    if (ui === 1 && c.exams !== false) items.push({ kind: 'exam', id: 'midterm', week: 9, unit: ui, title: 'Midterm exam' });
    if (ui === 3 && c.exams !== false) items.push({ kind: 'exam', id: 'final', week: 18, unit: ui, title: 'Final exam' });
  });
  return items;
}

// What a typical U.S. high school diploma requires, and which Diamond Hub courses cover it.
export const REQUIREMENTS = [
  { area: 'English', typical: '4 credits', courses: ['english-9', 'english-10', 'english-11', 'english-12'] },
  { area: 'Math', typical: '3–4 credits', courses: ['algebra-1', 'geometry', 'algebra-2', 'precalculus'] },
  { area: 'Science', typical: '2–4 credits, usually including a life and a physical science with labs', courses: ['biology', 'chemistry', 'physics', 'earth-space'] },
  { area: 'Social Studies', typical: '3–4 credits: world history, U.S. history, government and often economics', courses: ['world-history', 'us-history', 'us-government', 'economics'] },
  { area: 'Health and Physical Education', typical: '1–2 credits', courses: ['health', 'physical-education'] },
  { area: 'Personal Finance', typical: '0.5 credit, required in a growing number of states', courses: ['personal-finance'] },
  { area: 'Fine Arts', typical: '0.5–1 credit in most states', courses: ['art-foundations'] },
  { area: 'World Language', typical: 'Required in some states; usually 2 years for college admission', courses: ['spanish-1'] },
  { area: 'Electives and Career & Technical Education', typical: 'The remaining credits (most states require 18–24 in total)', courses: ['web-development', 'us-law', 'anatomy', 'psychology', 'business'] },
];
