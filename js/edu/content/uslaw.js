// Introduction to U.S. Law. Unit 1 (Foundations of Law) is fully written.
// This course teaches how the law works. It is not legal advice.
import { q, note } from '../author.js';

const written = (title, prompt, rubric, minWords = 150) => ({ title, prompt, rubric, minWords });

const lessons = {
  w1: {
    minutes: 45,
    objectives: ['Explain what law is and why societies need it', 'Identify the four main sources of American law', 'Tell the difference between criminal and civil law'],
    body: `
      <h2>What is law?</h2>
      <p><strong>Law</strong> is a set of rules, made and enforced by a government, that tells people what they must do, what they can't do, and what happens if they break the rules. Laws keep order, protect people's rights and property, settle disputes peacefully, and set expectations so people can plan their lives and businesses.</p>
      <p>Laws are different from rules set by families or schools, and from <strong>ethics</strong> (ideas about right and wrong). Many laws reflect shared ethics, like laws against stealing, but not every unethical act is illegal, and not every law is about right and wrong (think of which side of the road we drive on).</p>
      <h2>Where American law comes from</h2>
      <ol>
        <li><strong>Constitutions</strong>: the U.S. Constitution and each state's constitution. They set up the government and protect basic rights. The U.S. Constitution is the highest law in the country.</li>
        <li><strong>Statutes</strong>: laws passed by legislatures, like Congress, state legislatures, and city councils (whose local laws are often called ordinances).</li>
        <li><strong>Regulations</strong>: detailed rules written by government agencies, such as the Environmental Protection Agency or the Food and Drug Administration, under power granted by statutes.</li>
        <li><strong>Case law</strong>: decisions by judges. In the American system, courts follow <strong>precedent</strong>: earlier decisions on similar issues guide later ones. This principle is called <em>stare decisis</em>, Latin for "to stand by things decided". The tradition of judge-made law comes from English <strong>common law</strong>.</li>
      </ol>
      <h2>Criminal and civil law</h2>
      <table>
        <tr><th></th><th>Criminal law</th><th>Civil law</th></tr>
        <tr><td>What it covers</td><td>Wrongs against society: theft, assault, drunk driving</td><td>Disputes between people or organizations: contracts, injuries, property, family matters</td></tr>
        <tr><td>Who brings the case</td><td>The government (the prosecution)</td><td>The person or group claiming harm (the plaintiff)</td></tr>
        <tr><td>Possible outcome</td><td>Fines, probation, jail or prison</td><td>Usually money (damages) or a court order</td></tr>
        <tr><td>Standard of proof</td><td>Beyond a reasonable doubt</td><td>Usually a preponderance of the evidence (more likely than not)</td></tr>
      </table>
      <p>One event can lead to both kinds of cases. A driver who injures someone while driving drunk can be prosecuted for a crime <em>and</em> sued for the victim's medical bills.</p>
      ${note('info', 'This course explains how the legal system works. It isn\'t legal advice. Anyone with a real legal problem should talk to a licensed attorney or a legal aid office.')}
    `,
    vocab: [
      ['Statute', 'A law passed by a legislature.'],
      ['Regulation', 'A rule made by a government agency.'],
      ['Precedent', 'An earlier court decision that guides decisions in similar cases.'],
      ['Stare decisis', 'The principle of following precedent.'],
      ['Plaintiff', 'The person who brings a civil lawsuit.'],
    ],
    quiz: [
      q('A law passed by a state legislature is called a…', ['regulation', 'statute', 'precedent', 'constitution'], 1, 'Legislatures pass statutes.', 'Sources of law'),
      q('What is the highest law in the United States?', ['The Declaration of Independence', 'The U.S. Constitution', 'Federal regulations', 'Supreme Court rules'], 1, 'The Constitution is the supreme law of the land.', 'Sources of law'),
      q('Following earlier court decisions in similar cases is called…', ['judicial review', 'stare decisis', 'due process', 'federalism'], 1, 'Stare decisis means "to stand by things decided".', 'Sources of law'),
      q('Who brings a criminal case?', ['The victim', 'The government', 'The defendant', 'A jury'], 1, 'Crimes are wrongs against society, so the government prosecutes.', 'Criminal vs. civil'),
      q('Which is the standard of proof in most civil cases?', ['Beyond a reasonable doubt', 'A preponderance of the evidence', 'Absolute certainty', 'Probable cause'], 1, '"More likely than not" is the usual civil standard.', 'Criminal vs. civil'),
    ],
    assignment: written('Where does this rule come from?', 'For each situation, name the most likely source of law (constitution, statute, regulation or case law) and whether it would lead to a criminal or civil case, and explain why: (1) Your city bans skateboarding downtown. (2) A restaurant is fined for storing food at the wrong temperature. (3) A neighbor sues because your tree fell on their car. (4) A court decides a new case the same way it decided a similar case in 1990.', ['Correct source of law for each', 'Correct criminal/civil label where it applies', 'Explains reasoning with lesson vocabulary', 'Clear and organized']),
  },

  w2: {
    minutes: 50,
    objectives: ['Explain the Supremacy Clause and judicial review', 'Describe separation of powers, checks and balances and federalism', 'Explain how the Constitution is amended'],
    body: `
      <h2>The supreme law of the land</h2>
      <p>Article VI of the Constitution contains the <strong>Supremacy Clause</strong>: the Constitution, and federal laws made under it, are the "supreme Law of the Land". When a state law truly conflicts with valid federal law, federal law wins.</p>
      <h2>Separation of powers</h2>
      <p>The Constitution splits power among three branches so no single group holds it all:</p>
      <ul>
        <li><strong>Legislative</strong> (Congress, Article I): makes laws.</li>
        <li><strong>Executive</strong> (the President and agencies, Article II): carries out and enforces laws.</li>
        <li><strong>Judicial</strong> (the courts, Article III): interprets laws and decides cases.</li>
      </ul>
      <h2>Checks and balances</h2>
      <p>Each branch can limit the others. The President can veto bills; Congress can override a veto with a two-thirds vote in both houses; the Senate confirms judges and approves treaties; Congress can impeach and remove officials; and courts can strike down laws and actions that violate the Constitution.</p>
      <h2>Judicial review</h2>
      <p>That last power is called <strong>judicial review</strong>. It isn't spelled out in the Constitution. The Supreme Court established it in <em>Marbury v. Madison</em> (1803), when Chief Justice John Marshall wrote that "it is emphatically the province and duty of the judicial department to say what the law is."</p>
      <h2>Federalism</h2>
      <p><strong>Federalism</strong> divides power between the national government and the states. The national government has the powers listed in the Constitution, like coining money and declaring war. The <strong>Tenth Amendment</strong> reserves other powers to the states or the people, which is why states run most schools, set most criminal laws, and issue driver's licenses.</p>
      <h2>Changing the Constitution</h2>
      <p>The Constitution has been amended 27 times. The first ten amendments, the <strong>Bill of Rights</strong>, were ratified in 1791. The most common path to an amendment is a two-thirds vote in both houses of Congress, then ratification by three-fourths of the states. That high bar is on purpose: it protects basic rules from quick, temporary majorities.</p>
    `,
    vocab: [
      ['Supremacy Clause', 'Article VI: the Constitution and valid federal law override conflicting state law.'],
      ['Judicial review', 'The courts\' power to strike down laws that violate the Constitution.'],
      ['Checks and balances', 'Ways each branch can limit the power of the others.'],
      ['Federalism', 'Sharing power between the national and state governments.'],
      ['Bill of Rights', 'The first ten amendments to the Constitution.'],
    ],
    quiz: [
      q('Which case established judicial review?', ['Brown v. Board of Education', 'Marbury v. Madison', 'Miranda v. Arizona', 'Gideon v. Wainwright'], 1, 'Marbury v. Madison (1803).', 'Constitution'),
      q('Which is an example of checks and balances?', ['A state issues driver\'s licenses', 'The Senate confirms a Supreme Court nominee', 'A city passes a parking rule', 'A citizen votes'], 1, 'The Senate checks the President\'s appointment power.', 'Constitution'),
      q('Which amendment reserves powers not given to the national government to the states or the people?', ['First', 'Fifth', 'Tenth', 'Fourteenth'], 2, 'The Tenth Amendment.', 'Constitution'),
      q('How many states must ratify a proposed amendment?', ['One-half', 'Two-thirds', 'Three-fourths', 'All of them'], 2, 'Three-fourths of the states.', 'Constitution'),
      q('A state law directly conflicts with a valid federal law. Which usually controls?', ['The state law', 'The federal law', 'Whichever is newer', 'Neither'], 1, 'The Supremacy Clause makes valid federal law supreme.', 'Constitution'),
    ],
    assignment: written('Checks and balances in action', 'Research one real example of checks and balances from U.S. history or recent news (a veto, a veto override, a court striking down a law, a confirmation fight, an impeachment). Explain which branch checked which, how, and whether you think the check worked as the Framers intended.', ['Real, accurately described example with a source', 'Identifies both branches involved', 'Explains the specific constitutional power used', 'Gives a supported opinion'], 180),
  },

  w3: {
    minutes: 50,
    objectives: ['Describe the dual federal and state court systems', 'Distinguish trial courts from appellate courts', 'Explain how cases reach the U.S. Supreme Court'],
    body: `
      <h2>Two court systems</h2>
      <p>The United States has a <strong>dual court system</strong>: one set of federal courts and a separate court system in every state. The vast majority of cases, including most criminal cases, traffic cases, family cases and contract disputes, are decided in <strong>state courts</strong>.</p>
      <p>Federal courts hear cases about federal law or the U.S. Constitution, cases where the United States is a party, and certain lawsuits between citizens of different states (called <strong>diversity jurisdiction</strong>). A court's <strong>jurisdiction</strong> is its authority to hear a particular kind of case.</p>
      <h2>Trial courts and appellate courts</h2>
      <ul>
        <li><strong>Trial courts</strong> hear a case for the first time. Witnesses testify, evidence is presented, and a judge or jury decides the facts. In the federal system these are the <strong>U.S. District Courts</strong>; there are 94 federal judicial districts.</li>
        <li><strong>Appellate courts</strong> review a trial court's decision for legal errors. They don't hear new witnesses. A panel of judges reads the record and hears arguments. The federal system has <strong>13 U.S. Courts of Appeals</strong>.</li>
      </ul>
      <h2>The U.S. Supreme Court</h2>
      <p>The Supreme Court has nine justices and is the final authority on questions of federal law and the Constitution. It chooses which cases to hear: a party files a petition for a <strong>writ of certiorari</strong>, and if at least four justices agree (the "rule of four"), the Court takes the case. It receives thousands of petitions each year but usually decides fewer than a hundred cases, often ones where lower courts disagree or where an important constitutional question is at stake.</p>
      <h2>State courts</h2>
      <p>State court systems follow a similar pattern: trial courts (often with special courts for traffic, small claims, family or juvenile matters), usually an intermediate appeals court, and a state supreme court. A state supreme court has the final word on its own state's law; only questions of federal law can go from there to the U.S. Supreme Court.</p>
    `,
    vocab: [
      ['Jurisdiction', 'A court\'s authority to hear a certain kind of case.'],
      ['Trial court', 'The court where a case is first heard and facts are decided.'],
      ['Appellate court', 'A court that reviews lower-court decisions for legal errors.'],
      ['Writ of certiorari', 'An order by which the Supreme Court agrees to review a case.'],
    ],
    quiz: [
      q('Where are most cases in the United States decided?', ['The U.S. Supreme Court', 'Federal courts of appeals', 'State courts', 'Federal district courts'], 2, 'State courts handle the vast majority of cases.', 'Courts'),
      q('What does an appellate court mainly do?', ['Hear new witnesses', 'Pick a jury', 'Review a lower court\'s decision for legal errors', 'Arrest suspects'], 2, 'Appeals courts review the record for legal mistakes.', 'Courts'),
      q('How many justices sit on the U.S. Supreme Court?', ['7', '9', '12', '13'], 1, 'Nine justices.', 'Courts'),
      q('How many justices must agree before the Supreme Court takes a case?', ['Two', 'Four', 'Five', 'All nine'], 1, 'The "rule of four".', 'Courts'),
      q('What are the federal trial courts called?', ['U.S. District Courts', 'U.S. Courts of Appeals', 'Circuit Supreme Courts', 'Federal Small Claims Courts'], 0, 'District Courts are the federal trial courts.', 'Courts'),
    ],
    assignment: written('Map a case\'s journey', 'Pick a famous Supreme Court case (for example, Tinker v. Des Moines, Brown v. Board of Education, or Gideon v. Wainwright). Trace its path: where it started, which courts heard it, and how it reached the Supreme Court. Then explain the Court\'s decision and why it matters today.', ['Accurately traces each court level', 'Uses the terms trial court, appellate court and certiorari correctly', 'Correctly summarizes the decision', 'Explains its lasting importance with a cited source'], 180),
  },

  w4: {
    minutes: 55,
    objectives: ['Describe the main steps of a civil lawsuit', 'Describe the main steps of a criminal case', 'Explain plea bargains, the burden of proof and appeals'],
    body: `
      <h2>A civil case, step by step</h2>
      <ol>
        <li><strong>Complaint</strong>: the plaintiff files a document describing the harm and what they want.</li>
        <li><strong>Answer</strong>: the defendant responds, admitting or denying each claim.</li>
        <li><strong>Discovery</strong>: both sides exchange evidence, through documents, written questions and depositions (testimony under oath outside court).</li>
        <li><strong>Motions and settlement</strong>: many cases are settled by agreement or dismissed before trial.</li>
        <li><strong>Trial</strong>: a judge or jury decides, usually by a preponderance of the evidence.</li>
        <li><strong>Appeal</strong>: the losing side may ask a higher court to review legal errors.</li>
      </ol>
      <h2>A criminal case, step by step</h2>
      <ol>
        <li><strong>Investigation and arrest</strong>: police need <strong>probable cause</strong> to make an arrest.</li>
        <li><strong>Initial appearance</strong>: the defendant hears the charges, is told of their rights, and the judge decides on release or bail.</li>
        <li><strong>Charging</strong>: a prosecutor files charges. For serious federal crimes, a <strong>grand jury</strong> must issue an indictment; many states use a preliminary hearing instead.</li>
        <li><strong>Arraignment</strong>: the defendant enters a plea: guilty, not guilty, or no contest.</li>
        <li><strong>Plea bargaining</strong>: the vast majority of criminal cases end with a plea agreement instead of a trial, often a guilty plea to a lesser charge.</li>
        <li><strong>Trial</strong>: the prosecution must prove guilt <strong>beyond a reasonable doubt</strong>. The defendant is presumed innocent, has the right to a lawyer, and doesn't have to testify.</li>
        <li><strong>Sentencing</strong> if the defendant is found guilty, then possible <strong>appeal</strong>.</li>
      </ol>
      <h2>Protections built into the process</h2>
      <p>The Constitution guards the accused at every step: protection from unreasonable searches (Fourth Amendment), the right to remain silent and protection from <strong>double jeopardy</strong>, being tried twice for the same crime after an acquittal (Fifth), and the right to a speedy, public trial by jury with a lawyer (Sixth). You'll study these rights in depth in Unit 2.</p>
    `,
    vocab: [
      ['Discovery', 'The pretrial process of exchanging evidence.'],
      ['Probable cause', 'Reasonable grounds to believe a person committed a crime.'],
      ['Indictment', 'A formal charge issued by a grand jury.'],
      ['Arraignment', 'The court hearing where a defendant enters a plea.'],
      ['Plea bargain', 'An agreement in which a defendant pleads guilty, often to a lesser charge.'],
      ['Double jeopardy', 'Being tried twice for the same offense, which the Fifth Amendment forbids.'],
    ],
    quiz: [
      q('In which step do both sides in a civil case exchange evidence?', ['Complaint', 'Discovery', 'Arraignment', 'Sentencing'], 1, 'Discovery is the evidence-exchange phase.', 'Case process'),
      q('At an arraignment, the defendant…', ['is sentenced', 'enters a plea', 'files a complaint', 'chooses the judge'], 1, 'The arraignment is where a plea is entered.', 'Case process'),
      q('How do most criminal cases end?', ['Jury trials', 'Plea agreements', 'Supreme Court rulings', 'Dismissal by the police'], 1, 'The vast majority end in plea bargains.', 'Case process'),
      q('What must the prosecution prove in a criminal trial?', ['Guilt by a preponderance of evidence', 'Guilt beyond a reasonable doubt', 'That the defendant testified', 'Probable cause only'], 1, 'The highest standard of proof in American law.', 'Case process'),
      q('A person is found not guilty of a crime. Can the same government try them again for the same crime?', ['Yes, with new evidence', 'No, because of protection against double jeopardy', 'Yes, after one year', 'Only if the victim asks'], 1, 'The Fifth Amendment forbids double jeopardy.', 'Rights'),
    ],
    assignment: written('Flowchart of a criminal case', 'Create a written flowchart (a numbered list with arrows or short descriptions) that follows an imaginary person charged with shoplifting from arrest to the end of the case. At each step, name one constitutional right that protects them, and explain where a plea bargain could happen.', ['Includes every major step in the right order', 'Names an accurate right at each step', 'Explains plea bargaining correctly', 'Uses at least five vocabulary terms'], 180),
  },
};

const tests = {
  'unit-1': {
    title: 'Unit 1 test: Foundations of Law',
    minutes: 25,
    pool: ['w1', 'w2', 'w3', 'w4'],
    count: 15,
    intro: 'Covers sources of law, the Constitution, the court system and how cases move through court.',
    questions: [
      q('The Food and Drug Administration issues a rule about food labels. This rule is a…', ['statute', 'regulation', 'constitutional amendment', 'precedent'], 1, 'Agencies issue regulations.', 'Sources of law'),
      q('Which branch of government interprets the laws?', ['Legislative', 'Executive', 'Judicial', 'Electoral'], 2, 'The courts interpret laws.', 'Constitution'),
      q('A person sues a company for breaking a contract. This is a…', ['criminal case', 'civil case', 'constitutional amendment', 'grand jury proceeding'], 1, 'Contract disputes are civil.', 'Criminal vs. civil'),
      q('Which court would usually hear a case about a broken state traffic law?', ['U.S. Supreme Court', 'A state trial court', 'A U.S. Court of Appeals', 'The Senate'], 1, 'State law violations start in state trial courts.', 'Courts'),
      q('Congress can override a presidential veto with…', ['a simple majority in the House', 'a two-thirds vote in both houses', 'approval from the Supreme Court', 'a national vote'], 1, 'Two-thirds of both the House and Senate.', 'Constitution'),
    ],
  },
};

export default { lessons, tests };
