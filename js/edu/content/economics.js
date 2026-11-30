// Economics. Unit 1 (Economic Fundamentals) is fully written.
import { q, note } from '../author.js';

const written = (title, prompt, rubric, minWords = 150) => ({ title, prompt, rubric, minWords });

const lessons = {
  w1: {
    minutes: 45,
    objectives: ['Define scarcity and explain why it forces choices', 'Name the four factors of production', 'State the three basic economic questions every society answers'],
    body: `
      <h2>The basic problem</h2>
      <p><strong>Economics</strong> is the study of how people, businesses and governments make choices when resources are limited. It starts with one fact: <strong>scarcity</strong>. Our wants are unlimited, but the resources to satisfy them (time, money, materials, workers) are not. Because of scarcity, every person and every society has to choose.</p>
      <p>Scarcity is not the same as a shortage. A shortage is temporary: a store runs out of a popular game. Scarcity is permanent: even the richest country in the world can't produce everything everyone wants.</p>
      <h2>Needs, wants, goods and services</h2>
      <p><strong>Needs</strong> are things required to survive, like food, water and shelter. <strong>Wants</strong> are things we'd like to have. Economies produce <strong>goods</strong> (physical items you can touch, like sneakers) and <strong>services</strong> (actions done for you, like a haircut or a music stream).</p>
      <h2>The factors of production</h2>
      <p>Everything produced uses four kinds of resources, called the <strong>factors of production</strong>:</p>
      <ul>
        <li><strong>Land</strong>: natural resources: soil, water, oil, minerals, forests.</li>
        <li><strong>Labor</strong>: human effort, both physical and mental.</li>
        <li><strong>Capital</strong>: tools, machines and buildings used to make other goods. (Economists don't count money itself as capital.) Skills and education are called <strong>human capital</strong>.</li>
        <li><strong>Entrepreneurship</strong>: the ideas, risk-taking and organizing that combine the other three into a business.</li>
      </ul>
      <h2>Three questions every economy answers</h2>
      <ol>
        <li><strong>What</strong> goods and services should be produced?</li>
        <li><strong>How</strong> should they be produced?</li>
        <li><strong>For whom</strong> should they be produced?</li>
      </ol>
      <p>Different economic systems answer these questions in different ways, which you'll explore in Week 3.</p>
      <h2>Micro and macro</h2>
      <p><strong>Microeconomics</strong> studies individual choices: one family, one business, one market. <strong>Macroeconomics</strong> studies the whole economy: national growth, unemployment, inflation.</p>
      ${note('tip', 'Try spotting scarcity in your own day. Every time you choose how to spend an hour or a dollar, you\'re making an economic decision.')}
    `,
    vocab: [
      ['Scarcity', 'Limited resources compared with unlimited wants.'],
      ['Factors of production', 'Land, labor, capital and entrepreneurship.'],
      ['Capital', 'Tools, machines and buildings used to produce goods and services.'],
      ['Human capital', 'The skills and knowledge a worker brings.'],
      ['Microeconomics', 'The study of individual households, firms and markets.'],
    ],
    quiz: [
      q('What is scarcity?', ['A store running out of an item for a week', 'Limited resources compared with unlimited wants', 'A shortage caused by bad weather', 'When prices go up'], 1, 'Scarcity is permanent and universal; shortages are temporary.', 'Fundamentals'),
      q('A bakery\'s oven is an example of which factor of production?', ['Land', 'Labor', 'Capital', 'Entrepreneurship'], 2, 'Tools and equipment used to produce goods are capital.', 'Fundamentals'),
      q('Which is a service?', ['A bicycle', 'A dental cleaning', 'A loaf of bread', 'A textbook'], 1, 'A service is an action performed for someone.', 'Fundamentals'),
      q('Which question is NOT one of the three basic economic questions?', ['What to produce?', 'How to produce?', 'For whom to produce?', 'Why do people buy things?'], 3, 'The three are what, how and for whom.', 'Fundamentals'),
      q('A study of why gas prices rise across the whole country falls under…', ['Microeconomics', 'Macroeconomics', 'Entrepreneurship', 'Human capital'], 1, 'Nationwide price levels are a macro topic.', 'Fundamentals'),
    ],
    assignment: written('Scarcity in my life', 'Describe three choices you made this week because of scarcity (of time, money or something else). For each, name the limited resource and explain what you chose and why.', ['Three real examples', 'Names the scarce resource in each', 'Explains the reasoning behind each choice', 'Uses at least two vocabulary terms correctly']),
  },

  w2: {
    minutes: 50,
    objectives: ['Identify opportunity cost in everyday decisions', 'Read and interpret a production possibilities frontier', 'Explain why opportunity costs often increase'],
    body: `
      <h2>There's no such thing as a free lunch</h2>
      <p>Because of scarcity, every choice has a <strong>trade-off</strong>: choosing one thing means giving up something else. The <strong>opportunity cost</strong> of a choice is the value of the <em>next best</em> alternative you gave up. If you spend Saturday working a shift instead of going to a concert, the concert is your opportunity cost.</p>
      <p>Opportunity cost isn't just money. A "free" concert ticket still costs you the evening you could have spent doing something else.</p>
      <h2>Thinking at the margin</h2>
      <p>Most decisions aren't all-or-nothing. Economists use <strong>marginal analysis</strong>: comparing the extra benefit of one more unit with its extra cost. Should you study one more hour? It depends whether the extra points are worth more to you than an extra hour of sleep.</p>
      <h2>The production possibilities frontier</h2>
      <p>A <strong>production possibilities frontier (PPF)</strong> is a graph showing the combinations of two goods an economy can produce with all its resources fully used. Imagine a country that makes only phones and wheat:</p>
      <table>
        <tr><th>Option</th><th>Phones (millions)</th><th>Wheat (tons)</th></tr>
        <tr><td>A</td><td>0</td><td>100</td></tr>
        <tr><td>B</td><td>10</td><td>90</td></tr>
        <tr><td>C</td><td>20</td><td>70</td></tr>
        <tr><td>D</td><td>30</td><td>40</td></tr>
        <tr><td>E</td><td>40</td><td>0</td></tr>
      </table>
      <ul>
        <li>Points <strong>on</strong> the curve are <strong>efficient</strong>: all resources are used.</li>
        <li>Points <strong>inside</strong> are <strong>inefficient</strong>: resources are unused, as in a recession.</li>
        <li>Points <strong>outside</strong> are <strong>unattainable</strong> with current resources.</li>
      </ul>
      <h2>Increasing opportunity cost</h2>
      <p>Look at the table. Going from A to B costs 10 tons of wheat for 10 million phones. Going from D to E costs 40 tons for the same 10 million phones. Opportunity cost rises because resources aren't equally good at everything: the last farmland converted to factories is the best farmland. That's why a PPF bows outward.</p>
      <h2>Growth</h2>
      <p>New technology, more workers, or more capital shift the whole PPF <strong>outward</strong>: the economy can produce more of both goods.</p>
    `,
    vocab: [
      ['Trade-off', 'Giving up one thing to get another.'],
      ['Opportunity cost', 'The value of the next best alternative given up.'],
      ['Marginal analysis', 'Comparing the extra benefit and extra cost of one more unit.'],
      ['PPF', 'A graph of the combinations of two goods an economy can produce with its resources.'],
    ],
    quiz: [
      q('Maya can either babysit for $40 or go to the movies with friends. She chooses the movies. What is her opportunity cost?', ['The price of the movie ticket only', 'The $40 she could have earned babysitting', 'Nothing, because she enjoyed it', 'Her friends\' time'], 1, 'Opportunity cost is the next best alternative given up.', 'Opportunity cost'),
      q('A point inside a PPF shows…', ['Efficient use of resources', 'Unused or wasted resources', 'An impossible combination', 'Economic growth'], 1, 'Inside the curve means the economy could produce more.', 'PPF'),
      q('Which would shift a country\'s PPF outward?', ['A recession', 'A new technology that makes factories more productive', 'A natural disaster', 'Higher prices'], 1, 'Better technology increases what the economy can produce.', 'PPF'),
      q('In the lesson\'s table, what is the opportunity cost of moving from option C to option D?', ['10 million phones', '30 tons of wheat', '40 tons of wheat', '20 million phones'], 1, 'Wheat falls from 70 to 40 tons: 30 tons given up.', 'PPF'),
      q('Why does a PPF usually bow outward?', ['Because prices rise', 'Because resources aren\'t equally suited to producing every good', 'Because of taxes', 'Because demand is unlimited'], 1, 'Specialized resources make opportunity costs increase.', 'PPF'),
    ],
    assignment: written('Opportunity cost decision', 'Choose a real decision you face (a job, a sport, a class, a purchase). List at least three options, pick the one you would choose, and explain its opportunity cost. Then use marginal thinking: would one more hour or one more dollar change your answer?', ['Lists three or more realistic options', 'Correctly identifies the next best alternative as the opportunity cost', 'Applies marginal analysis', 'Clear, organized explanation']),
  },

  w3: {
    minutes: 50,
    objectives: ['Compare traditional, command, market and mixed economies', 'Explain the features of the U.S. mixed market economy', 'Describe the circular flow of an economy'],
    body: `
      <h2>Four ways to answer the basic questions</h2>
      <table>
        <tr><th>System</th><th>Who decides?</th><th>Strengths</th><th>Weaknesses</th></tr>
        <tr><td><strong>Traditional</strong></td><td>Custom and habit, passed down through generations</td><td>Stability, clear roles</td><td>Slow to change or grow</td></tr>
        <tr><td><strong>Command</strong></td><td>The central government</td><td>Can move resources quickly to a goal</td><td>Shortages, little choice, weak incentives</td></tr>
        <tr><td><strong>Market</strong></td><td>Individuals and businesses through buying and selling</td><td>Efficiency, innovation, choice</td><td>Inequality, too little of some public goods</td></tr>
        <tr><td><strong>Mixed</strong></td><td>Markets, with some government role</td><td>Balances freedom and protection</td><td>Ongoing debate about the right balance</td></tr>
      </table>
      <p>Almost every real economy is <strong>mixed</strong>. The question is the mix.</p>
      <h2>The U.S. economy</h2>
      <p>The United States has a <strong>mixed market economy</strong> built mostly on free enterprise. Its main features include:</p>
      <ul>
        <li><strong>Private property</strong>: people and businesses can own resources and keep what they earn.</li>
        <li><strong>Voluntary exchange</strong>: buyers and sellers trade only when both expect to benefit.</li>
        <li><strong>Competition</strong>: many sellers push prices down and quality up.</li>
        <li><strong>The profit motive</strong>: the chance to earn a profit encourages risk-taking and new ideas.</li>
      </ul>
      <p>The government plays a role too: it enforces contracts, protects consumers and the environment, provides public goods like roads and national defense, and runs programs like Social Security.</p>
      <h2>The circular flow</h2>
      <p>The <strong>circular flow model</strong> shows how money and resources move through a market economy. <strong>Households</strong> sell their labor and other resources to <strong>businesses</strong> in the <em>factor market</em> and receive income. They spend that income buying goods and services from businesses in the <em>product market</em>. Businesses use that money to pay for more resources, and the circle continues. Government takes in taxes and buys goods and services in both markets.</p>
    `,
    vocab: [
      ['Command economy', 'An economy where the government makes the major economic decisions.'],
      ['Market economy', 'An economy where individuals and businesses make decisions through buying and selling.'],
      ['Mixed economy', 'A market economy with some government involvement.'],
      ['Profit motive', 'The incentive to earn more money than it costs to produce something.'],
      ['Circular flow', 'A model of how money, goods and resources move between households and businesses.'],
    ],
    quiz: [
      q('In which system does the central government decide what is produced?', ['Traditional', 'Command', 'Market', 'Barter'], 1, 'Command economies are centrally planned.', 'Economic systems'),
      q('Which best describes the U.S. economy?', ['Pure command', 'Traditional', 'Mixed market', 'Pure market with no government'], 2, 'Mostly free enterprise, with a government role.', 'Economic systems'),
      q('A teenager sells their time working at a grocery store. In the circular flow, this happens in the…', ['product market', 'factor market', 'stock market', 'government sector'], 1, 'Labor is a factor of production, sold in the factor market.', 'Circular flow'),
      q('What is a major weakness of command economies?', ['Too many choices', 'Shortages and weak incentives', 'Too much competition', 'Prices change too often'], 1, 'Central planners often misjudge what people want.', 'Economic systems'),
      q('Which is an example of voluntary exchange?', ['Paying a speeding ticket', 'Buying a used bike from a neighbor at a price you both agree on', 'Paying income tax', 'Being drafted'], 1, 'Both sides choose freely and expect to benefit.', 'Economic systems'),
    ],
    assignment: written('Compare two economies', 'Choose two countries with different economic systems (for example, the United States and North Korea, or Sweden and Cuba). Research how each answers the three basic economic questions, then argue which system better serves its people, using evidence.', ['Accurately describes both systems', 'Addresses what, how and for whom', 'Makes a clear claim', 'Supports the claim with at least two pieces of evidence and cites sources'], 200),
  },

  w4: {
    minutes: 55,
    objectives: ['State the laws of supply and demand', 'Find equilibrium price and explain shortages and surpluses', 'Distinguish a shift of a curve from a movement along it'],
    body: `
      <h2>Demand</h2>
      <p><strong>Demand</strong> is how much of something people are willing and able to buy at each price. The <strong>law of demand</strong>: when the price goes up, the quantity demanded goes down, and when the price goes down, quantity demanded goes up. That's why a demand curve slopes <em>downward</em>.</p>
      <h2>Supply</h2>
      <p><strong>Supply</strong> is how much producers are willing and able to sell at each price. The <strong>law of supply</strong>: higher prices lead producers to offer more, because selling is more profitable. A supply curve slopes <em>upward</em>.</p>
      <h2>Equilibrium</h2>
      <p>Where the curves cross is <strong>equilibrium</strong>: the price at which the quantity buyers want equals the quantity sellers offer.</p>
      <table>
        <tr><th>Price of a concert T-shirt</th><th>Quantity demanded</th><th>Quantity supplied</th></tr>
        <tr><td>$10</td><td>500</td><td>100</td></tr>
        <tr><td>$20</td><td>300</td><td>300</td></tr>
        <tr><td>$30</td><td>150</td><td>450</td></tr>
      </table>
      <p>Here equilibrium is $20 and 300 shirts. At $10 there's a <strong>shortage</strong> (demand exceeds supply), so prices tend to rise. At $30 there's a <strong>surplus</strong> (supply exceeds demand), so sellers cut prices. Markets tend to move toward equilibrium.</p>
      <h2>Movement or shift?</h2>
      <p>A change in the item's <strong>own price</strong> causes a movement <em>along</em> the curve. A change in anything else <strong>shifts</strong> the whole curve.</p>
      <p><strong>Demand shifters</strong>: income, tastes and trends, prices of related goods (substitutes and complements), expectations about the future, and the number of buyers.</p>
      <p><strong>Supply shifters</strong>: the cost of inputs, technology, the number of sellers, expectations, and government actions such as taxes and subsidies.</p>
      ${note('tip', 'Example: a viral video makes a sneaker popular. Tastes changed, so demand shifts right. With supply unchanged, the equilibrium price and quantity both rise.')}
    `,
    vocab: [
      ['Law of demand', 'As price rises, quantity demanded falls, and the reverse.'],
      ['Law of supply', 'As price rises, quantity supplied rises, and the reverse.'],
      ['Equilibrium', 'The price where quantity demanded equals quantity supplied.'],
      ['Shortage', 'When quantity demanded is greater than quantity supplied.'],
      ['Substitute', 'A good that can replace another, like tea for coffee.'],
      ['Complement', 'A good used together with another, like game consoles and games.'],
    ],
    quiz: [
      q('According to the law of demand, when the price of pizza rises, the quantity of pizza demanded…', ['rises', 'falls', 'stays the same', 'doubles'], 1, 'Higher prices lead people to buy less.', 'Supply and demand'),
      q('In the T-shirt table, what happens at a price of $10?', ['A surplus of 400 shirts', 'A shortage of 400 shirts', 'Equilibrium', 'No shirts are made'], 1, '500 demanded − 100 supplied = a shortage of 400.', 'Supply and demand'),
      q('A new machine cuts the cost of making bicycles. What happens to the supply of bicycles?', ['It shifts left (decreases)', 'It shifts right (increases)', 'It doesn\'t change', 'Demand falls'], 1, 'Better technology lowers costs, increasing supply.', 'Supply and demand'),
      q('The price of game consoles drops sharply. What likely happens to the demand for video games?', ['It increases, because consoles and games are complements', 'It decreases', 'It stays the same', 'Supply of games falls'], 0, 'Cheaper consoles mean more console owners who want games.', 'Supply and demand'),
      q('Which causes a movement ALONG the demand curve for apples, rather than a shift?', ['A change in the price of apples', 'A study showing apples are healthy', 'A rise in people\'s incomes', 'A drop in the price of oranges'], 0, 'Only a change in the good\'s own price moves along the curve.', 'Supply and demand'),
    ],
    assignment: written('Supply and demand in the news', 'Find a recent news story about a product whose price changed (eggs, gasoline, concert tickets, a new phone…). Explain the change using supply and demand: which curve shifted, which direction, why, and what happened to equilibrium price and quantity. Describe what the graph would look like.', ['Uses a real, cited news story', 'Correctly identifies which curve shifted and the direction', 'Names the cause using a shifter from the lesson', 'Correctly predicts the change in price and quantity'], 180),
  },
};

const tests = {
  'unit-1': {
    title: 'Unit 1 test: Economic Fundamentals',
    minutes: 25,
    pool: ['w1', 'w2', 'w3', 'w4'],
    count: 15,
    intro: 'Covers scarcity, opportunity cost, the PPF, economic systems and supply and demand.',
    questions: [
      q('A farmer\'s tractor is to capital as the farmer\'s soil is to…', ['labor', 'land', 'entrepreneurship', 'money'], 1, 'Soil is a natural resource: land.', 'Fundamentals'),
      q('Which best explains why even wealthy nations face scarcity?', ['They have too much money', 'Wants are unlimited while resources are limited', 'They don\'t trade', 'Prices are always high'], 1, 'Scarcity applies to everyone.', 'Fundamentals'),
      q('A city builds a park on land that could have held a hospital. The hospital is the park\'s…', ['profit', 'opportunity cost', 'surplus', 'complement'], 1, 'The next best use given up is the opportunity cost.', 'Opportunity cost'),
      q('When a price is set above equilibrium, the result is usually a…', ['shortage', 'surplus', 'new equilibrium immediately', 'shift in demand'], 1, 'At high prices, sellers offer more than buyers want.', 'Supply and demand'),
      q('Which change would shift the demand for umbrellas to the right?', ['A forecast of a very rainy month', 'A rise in the price of umbrellas', 'A new umbrella factory', 'Cheaper umbrella fabric'], 0, 'Expectations shift demand; the others affect price or supply.', 'Supply and demand'),
    ],
  },
};

export default { lessons, tests };
