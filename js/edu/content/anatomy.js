// Human Anatomy and Physiology. Unit 1 (Organization of the Body) is fully written.
import { q, note } from '../author.js';

const written = (title, prompt, rubric, minWords = 150) => ({ title, prompt, rubric, minWords });

const lessons = {
  w1: {
    minutes: 50,
    objectives: ['List the levels of organization from chemicals to organism', 'Use directional terms, body planes and body cavities correctly', 'Explain homeostasis and negative feedback'],
    body: `
      <h2>Anatomy and physiology</h2>
      <p><strong>Anatomy</strong> is the study of the body's structures: what they are and where they are. <strong>Physiology</strong> is the study of how those structures work. The two always go together: the shape of a structure fits its function.</p>
      <h2>Levels of organization</h2>
      <ol>
        <li><strong>Chemical</strong>: atoms and molecules, like water and proteins.</li>
        <li><strong>Cellular</strong>: cells, the smallest units of life.</li>
        <li><strong>Tissue</strong>: groups of similar cells working together.</li>
        <li><strong>Organ</strong>: two or more tissue types forming a structure with a job, like the stomach.</li>
        <li><strong>Organ system</strong>: organs working together, like the digestive system.</li>
        <li><strong>Organism</strong>: the whole living person.</li>
      </ol>
      <h2>Speaking the language</h2>
      <p>All directions assume <strong>anatomical position</strong>: standing upright, facing forward, arms at the sides, palms facing forward.</p>
      <table>
        <tr><th>Term</th><th>Means</th><th>Example</th></tr>
        <tr><td>Superior / inferior</td><td>Toward the head / toward the feet</td><td>The nose is superior to the mouth.</td></tr>
        <tr><td>Anterior (ventral) / posterior (dorsal)</td><td>Front / back</td><td>The sternum is anterior to the heart.</td></tr>
        <tr><td>Medial / lateral</td><td>Toward the midline / away from it</td><td>The ears are lateral to the eyes.</td></tr>
        <tr><td>Proximal / distal</td><td>Closer to / farther from where a limb attaches</td><td>The elbow is proximal to the wrist.</td></tr>
        <tr><td>Superficial / deep</td><td>Toward the surface / away from it</td><td>The skin is superficial to the muscles.</td></tr>
      </table>
      <h2>Planes and cavities</h2>
      <p>A <strong>sagittal</strong> plane divides the body into left and right; a <strong>frontal (coronal)</strong> plane into front and back; a <strong>transverse</strong> plane into top and bottom. These are the "slices" you see in MRI and CT scans.</p>
      <p>The <strong>dorsal cavity</strong> holds the brain (cranial cavity) and spinal cord (vertebral canal). The <strong>ventral cavity</strong> holds the <strong>thoracic cavity</strong> (heart and lungs) and, below the diaphragm, the <strong>abdominopelvic cavity</strong> (digestive organs, bladder, reproductive organs).</p>
      <h2>Homeostasis</h2>
      <p><strong>Homeostasis</strong> is the body's ability to keep its internal conditions stable, like temperature, blood sugar and water balance. Most of it works by <strong>negative feedback</strong>: when a value drifts too far, the body responds to push it back. When you overheat, you sweat; as the sweat evaporates you cool down, and sweating slows.</p>
    `,
    vocab: [
      ['Anatomy', 'The study of the body\'s structures.'],
      ['Physiology', 'The study of how body structures function.'],
      ['Anatomical position', 'Standing upright, facing forward, arms at sides, palms forward.'],
      ['Sagittal plane', 'A plane dividing the body into left and right parts.'],
      ['Homeostasis', 'Keeping the body\'s internal conditions stable.'],
      ['Negative feedback', 'A response that reverses a change to bring a value back to normal.'],
    ],
    quiz: [
      q('Which level of organization comes right after "tissue"?', ['Cell', 'Organ', 'Organ system', 'Organism'], 1, 'Tissues combine to form organs.', 'Organization'),
      q('The knee is ______ to the ankle.', ['distal', 'proximal', 'medial', 'superficial'], 1, 'The knee is closer to where the leg attaches to the body.', 'Terminology'),
      q('Which plane divides the body into front and back halves?', ['Sagittal', 'Transverse', 'Frontal (coronal)', 'Medial'], 2, 'The frontal or coronal plane.', 'Terminology'),
      q('The heart and lungs are in the…', ['cranial cavity', 'thoracic cavity', 'abdominopelvic cavity', 'vertebral canal'], 1, 'The thoracic cavity is the chest.', 'Organization'),
      q('Shivering when you\'re cold, which warms you up, is an example of…', ['positive feedback', 'negative feedback', 'anatomical position', 'a body plane'], 1, 'It reverses the change, bringing temperature back to normal.', 'Homeostasis'),
    ],
    assignment: written('Describe it like an anatomist', 'Using at least eight directional terms correctly, write directions that guide a classmate from your nose to your big toe, mentioning at least four body structures along the way. Then explain one example of negative feedback in your body that you\'ve experienced.', ['At least eight directional terms used correctly', 'At least four structures named', 'Accurate description of a negative feedback loop', 'Clear and organized']),
  },

  w2: {
    minutes: 50,
    objectives: ['Describe the main parts of a human cell and their jobs', 'Name the four tissue types and give examples', 'Connect tissue structure to function'],
    body: `
      <h2>The cell</h2>
      <p>Your body has trillions of cells, and most share the same basic parts:</p>
      <ul>
        <li><strong>Plasma membrane</strong>: the flexible outer boundary that controls what enters and leaves.</li>
        <li><strong>Nucleus</strong>: holds DNA, the instructions for building proteins.</li>
        <li><strong>Mitochondria</strong>: make most of the cell's usable energy (ATP) through cellular respiration.</li>
        <li><strong>Ribosomes</strong>: build proteins.</li>
        <li><strong>Endoplasmic reticulum</strong> and <strong>Golgi apparatus</strong>: process, package and ship proteins and lipids.</li>
      </ul>
      <p>Cells are specialized. A nerve cell is long and thin to carry signals; a red blood cell has no nucleus, leaving more room for oxygen-carrying hemoglobin.</p>
      <h2>The four tissue types</h2>
      <table>
        <tr><th>Tissue</th><th>Job</th><th>Examples</th></tr>
        <tr><td><strong>Epithelial</strong></td><td>Covers surfaces and lines cavities; protects, absorbs, secretes</td><td>The outer skin, the lining of the stomach and blood vessels</td></tr>
        <tr><td><strong>Connective</strong></td><td>Supports, connects and protects; the most widespread tissue</td><td>Bone, cartilage, tendons, fat, blood</td></tr>
        <tr><td><strong>Muscle</strong></td><td>Contracts to produce movement</td><td>Skeletal muscle (voluntary), cardiac muscle (heart), smooth muscle (stomach, blood vessels)</td></tr>
        <tr><td><strong>Nervous</strong></td><td>Senses, sends and processes signals</td><td>Brain, spinal cord, nerves</td></tr>
      </table>
      <h2>Structure fits function</h2>
      <p>Lung air sacs are lined with a single, very thin layer of flat epithelial cells, so oxygen can pass through quickly. Skin's outer layer has many stacked layers of cells, which is better for protection. Same tissue type, different arrangements, because the jobs are different.</p>
    `,
    vocab: [
      ['Mitochondria', 'Organelles that produce most of a cell\'s ATP energy.'],
      ['Epithelial tissue', 'Tissue that covers surfaces and lines body cavities.'],
      ['Connective tissue', 'Tissue that supports and connects; includes bone, fat and blood.'],
      ['Cardiac muscle', 'The involuntary muscle tissue of the heart.'],
    ],
    quiz: [
      q('Which organelle makes most of a cell\'s usable energy?', ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'], 2, 'Mitochondria carry out cellular respiration to make ATP.', 'Cells'),
      q('Blood is classified as which tissue type?', ['Epithelial', 'Connective', 'Muscle', 'Nervous'], 1, 'Blood is a fluid connective tissue.', 'Tissues'),
      q('Which muscle tissue is found only in the heart?', ['Skeletal', 'Smooth', 'Cardiac', 'Striated voluntary'], 2, 'Cardiac muscle is unique to the heart.', 'Tissues'),
      q('Why are lung air sacs lined with a single thin layer of cells?', ['For protection from germs', 'So gases can pass through quickly', 'To store fat', 'To produce hormones'], 1, 'A thin barrier speeds up gas exchange.', 'Tissues'),
      q('Which tissue covers the outer surface of the body?', ['Nervous', 'Muscle', 'Epithelial', 'Connective'], 2, 'The outer skin is epithelial tissue.', 'Tissues'),
    ],
    assignment: written('Tissue detective', 'Choose one organ (for example, the stomach, heart or skin). Identify at least three of the four tissue types it contains and explain what each one does in that organ. Finish by explaining how the organ\'s structure fits its function.', ['Identifies at least three tissue types correctly', 'Explains each tissue\'s job in that organ', 'Connects structure to function', 'Uses vocabulary accurately']),
  },

  w3: {
    minutes: 45,
    objectives: ['Describe the layers of the skin', 'Explain the functions of the integumentary system', 'Describe how to protect skin from sun damage'],
    body: `
      <h2>Your largest organ</h2>
      <p>The <strong>integumentary system</strong> includes the skin, hair, nails, and sweat and oil glands. Skin is the body's largest organ.</p>
      <h2>Three layers</h2>
      <ul>
        <li>The <strong>epidermis</strong> is the thin outer layer of stacked epithelial cells. New cells form at its base and push upward, filling with the tough protein <strong>keratin</strong> and dying by the time they reach the surface, where they flake off. <strong>Melanocytes</strong> in the epidermis make <strong>melanin</strong>, the pigment that gives skin its color and absorbs ultraviolet (UV) light. The epidermis has no blood vessels.</li>
        <li>The <strong>dermis</strong> is the thicker layer beneath, made of connective tissue. It holds blood vessels, nerve endings, hair follicles, sweat glands and oil glands. Collagen and elastic fibers make it strong and stretchy.</li>
        <li>The <strong>hypodermis</strong> (subcutaneous layer) beneath the skin is mostly fat, which insulates, cushions and stores energy.</li>
      </ul>
      <h2>What skin does</h2>
      <ul>
        <li><strong>Protection</strong> from germs, injury, chemicals and water loss.</li>
        <li><strong>Temperature control</strong>: sweating and widening blood vessels release heat; narrowing them saves it.</li>
        <li><strong>Sensation</strong>: receptors detect touch, pressure, pain and temperature.</li>
        <li><strong>Vitamin D production</strong> when skin is exposed to sunlight.</li>
      </ul>
      <h2>Burns and sun damage</h2>
      <p>Burns are classified by depth. First-degree burns affect only the epidermis (a mild sunburn); second-degree burns reach into the dermis and blister; third-degree burns destroy the full thickness of the skin and need emergency care.</p>
      <p>UV radiation damages skin cells' DNA and is the main cause of skin cancer, the most common cancer in the United States. Protect your skin with broad-spectrum sunscreen of SPF 30 or higher, reapplied about every two hours and after swimming, plus shade, hats and sunglasses. Avoid tanning beds.</p>
      ${note('warn', 'See a doctor about any mole that changes in size, shape or color, has uneven borders, or bleeds. Serious burns need emergency care: call 911.')}
    `,
    vocab: [
      ['Epidermis', 'The outer layer of the skin.'],
      ['Dermis', 'The connective-tissue layer of the skin with vessels, nerves and glands.'],
      ['Hypodermis', 'The fatty layer beneath the skin.'],
      ['Keratin', 'A tough protein in skin, hair and nails.'],
      ['Melanin', 'The pigment that colors skin and absorbs UV light.'],
    ],
    quiz: [
      q('Which skin layer contains blood vessels and sweat glands?', ['Epidermis', 'Dermis', 'Keratin layer', 'None of them'], 1, 'The dermis holds vessels, nerves and glands.', 'Integumentary'),
      q('What does melanin do?', ['Makes skin waterproof', 'Gives skin color and absorbs UV light', 'Produces sweat', 'Stores fat'], 1, 'Melanin is pigment that protects against UV.', 'Integumentary'),
      q('A burn that blisters and reaches the dermis is…', ['first-degree', 'second-degree', 'third-degree', 'not a burn'], 1, 'Second-degree burns reach the dermis.', 'Integumentary'),
      q('How does skin help cool the body?', ['By producing keratin', 'By sweating and widening blood vessels near the surface', 'By storing fat', 'By making vitamin D'], 1, 'Evaporating sweat and surface blood flow release heat.', 'Integumentary'),
      q('Which is the best sun protection habit?', ['SPF 15 once a day', 'Broad-spectrum SPF 30+, reapplied about every two hours', 'Tanning beds to build a base tan', 'Sunscreen only on cloudy days'], 1, 'Reapplying broad-spectrum SPF 30+ is the standard advice.', 'Health'),
    ],
    assignment: written('Sun safety campaign', 'Write a short public service announcement (script or poster text) aimed at students your age about skin and sun safety. Explain in simple terms what UV does to the epidermis and DNA, and give at least four protection tips.', ['Accurate explanation of UV damage', 'At least four correct protection tips', 'Clear message for a teen audience', 'Mentions when to see a doctor']),
  },

  w4: {
    minutes: 55,
    objectives: ['List the functions of the skeletal system', 'Distinguish the axial and appendicular skeletons', 'Describe bone structure, bone cells and joint types'],
    body: `
      <h2>More than a frame</h2>
      <p>An adult skeleton has <strong>206 bones</strong> (babies are born with more, which fuse as they grow). The skeletal system:</p>
      <ul>
        <li><strong>Supports</strong> the body and gives it shape.</li>
        <li><strong>Protects</strong> organs: the skull guards the brain, the rib cage the heart and lungs.</li>
        <li>Works with muscles to allow <strong>movement</strong>.</li>
        <li><strong>Stores minerals</strong>, especially calcium and phosphorus.</li>
        <li>Makes <strong>blood cells</strong> in red bone marrow, and stores fat in yellow marrow.</li>
      </ul>
      <h2>Two divisions</h2>
      <p>The <strong>axial skeleton</strong> (80 bones) forms the body's central axis: skull, spine and rib cage. The <strong>appendicular skeleton</strong> (126 bones) includes the limbs plus the shoulder and hip girdles that attach them.</p>
      <h2>Bone shapes and structure</h2>
      <p>Bones are classified as <strong>long</strong> (femur), <strong>short</strong> (wrist bones), <strong>flat</strong> (skull, sternum), <strong>irregular</strong> (vertebrae) or <strong>sesamoid</strong> (kneecap). Bones have a hard outer layer of <strong>compact bone</strong> and, inside, lightweight <strong>spongy bone</strong> whose spaces hold red marrow.</p>
      <h2>Living tissue</h2>
      <p>Bone is alive and constantly rebuilt. <strong>Osteoblasts</strong> build new bone; <strong>osteoclasts</strong> break old bone down. Weight-bearing exercise, calcium and vitamin D keep the balance healthy. When breakdown outpaces building, bones become weak and porous, a condition called <strong>osteoporosis</strong>. The bone density you build as a teenager helps protect you for life.</p>
      <h2>Joints</h2>
      <p>Joints are where bones meet. <strong>Fibrous</strong> joints don't move (the sutures of the skull). <strong>Cartilaginous</strong> joints move a little (between vertebrae). <strong>Synovial</strong> joints move freely and are cushioned by fluid: hinge joints like the elbow and knee, and ball-and-socket joints like the shoulder and hip.</p>
    `,
    vocab: [
      ['Axial skeleton', 'The skull, spine and rib cage: 80 bones.'],
      ['Appendicular skeleton', 'The limbs and the girdles that attach them: 126 bones.'],
      ['Red marrow', 'Tissue inside bones that makes blood cells.'],
      ['Osteoblast', 'A cell that builds new bone.'],
      ['Osteoclast', 'A cell that breaks down bone.'],
      ['Synovial joint', 'A freely movable joint cushioned by fluid.'],
    ],
    quiz: [
      q('How many bones are in a typical adult skeleton?', ['106', '206', '256', '306'], 1, 'Adults have 206 bones.', 'Skeletal'),
      q('Which belongs to the axial skeleton?', ['Femur', 'Scapula', 'Vertebrae', 'Pelvis'], 2, 'The spine is part of the central axis.', 'Skeletal'),
      q('Where are blood cells made?', ['Yellow marrow', 'Red marrow', 'Compact bone', 'Cartilage'], 1, 'Red bone marrow makes blood cells.', 'Skeletal'),
      q('Which cells build new bone?', ['Osteoclasts', 'Osteoblasts', 'Melanocytes', 'Neurons'], 1, 'Osteo-BLASTS Build; osteo-CLASTS break down.', 'Skeletal'),
      q('The shoulder is an example of which joint?', ['Fibrous', 'Hinge', 'Ball-and-socket', 'Cartilaginous'], 2, 'The shoulder allows movement in many directions.', 'Skeletal'),
    ],
    assignment: written('Bones for life', 'Pick one sport or activity you enjoy. Explain which bones and joint types it depends on most, how the activity affects bone health (think osteoblasts and osteoclasts), and give three evidence-based habits a teenager can adopt now to build strong bones.', ['Names specific bones and joint types', 'Explains bone remodeling accurately', 'Three accurate bone-health habits', 'Cites at least one reliable health source']),
  },
};

const tests = {
  'unit-1': {
    title: 'Unit 1 test: Organization of the Body',
    minutes: 25,
    pool: ['w1', 'w2', 'w3', 'w4'],
    count: 15,
    intro: 'Covers levels of organization, terminology, homeostasis, cells, tissues, skin and the skeleton.',
    questions: [
      q('The ears are ______ to the nose.', ['medial', 'lateral', 'superior', 'distal'], 1, 'The ears are farther from the midline.', 'Terminology'),
      q('Which tissue type carries electrical signals?', ['Epithelial', 'Connective', 'Muscle', 'Nervous'], 3, 'Nervous tissue senses and sends signals.', 'Tissues'),
      q('Which layer of the skin is mostly fat?', ['Epidermis', 'Dermis', 'Hypodermis', 'Keratin'], 2, 'The hypodermis insulates and cushions.', 'Integumentary'),
      q('Osteoporosis happens when…', ['bones make too many blood cells', 'bone breakdown outpaces bone building', 'joints fuse together', 'skin produces too much melanin'], 1, 'Weak, porous bones result.', 'Skeletal'),
      q('A transverse plane divides the body into…', ['left and right', 'front and back', 'upper and lower', 'inside and outside'], 2, 'Transverse means horizontal.', 'Terminology'),
    ],
  },
};

export default { lessons, tests };
