import circuit from './assets/quiz/circuit.svg';
import field from './assets/quiz/field.svg';
import atom from './assets/quiz/atom.svg';
import osmosis from './assets/quiz/osmosis.svg';
import water from './assets/quiz/water.svg';
import dots from './assets/quiz/dots.svg';
import matrix from './assets/quiz/matrix.svg';
import area from './assets/quiz/area.svg';
import neuron from './assets/quiz/neuron.svg';
import cross from './assets/quiz/cross.svg';
import cell from './assets/quiz/cell.svg';
import { SAMPLE_HLS } from './branding.js';

// Subject > chapter > topic > subtopic. Every subtopic has a video, a quiz and notes.
// Write a chapter as 'Topic: subtopic, subtopic | Topic: subtopic, subtopic'. Sample content.
const CHAPTERS = {
  phys: {
    'Effects of electric current': 'Heating effect: Joule’s law, Heating coils and fuses | Electric power: Power and voltage, Reading an electricity bill | Lighting: Filament lamps, LED bulbs',
    'Magnetic effect': 'Field around a wire | Solenoids | Electric motor',
    'Reflection of light': 'Plane mirrors | Curved mirrors | Mirror equation',
    'Refraction of light': 'Refractive index | Total internal reflection | Lenses',
    Electrostatics: 'Coulomb’s law: Force between charges, Adding forces | Electric field: Field lines, Field of a point charge | Gauss’s law: Electric flux, Charged conductors',
    'Current electricity': 'Ohm’s law | Kirchhoff’s laws | Meter bridge',
    Magnetism: 'Bar magnets | Earth’s magnetism | Magnetic materials',
    'Wave optics': 'Interference | Diffraction | Polarisation',
    'Laws of motion': 'Newton’s laws | Friction | Circular motion',
    Optics: 'Mirrors | Lenses | Optical instruments',
  },
  chem: {
    'Periodic table': 'Shells and subshells: Filling order, Writing configurations | Blocks: s and p block, d and f block | Periodic trends: Atomic size, Ionisation energy',
    'Gas laws and mole concept': 'Boyle’s and Charles’s laws | The mole | Molar volume',
    'Reactivity series': 'Metals and water | Displacement | Galvanic cells',
    'Production of metals': 'Ores | Extracting iron | Refining metals',
    Solutions: 'Concentration: Molarity, Molality | Vapour pressure: Raoult’s law, Ideal and real solutions | Colligative properties: Boiling point rise, Osmotic pressure',
    Electrochemistry: 'Galvanic cells | Nernst equation | Conductance',
    'Chemical kinetics': 'Rate of reaction | Order of reaction | Activation energy',
    Haloalkanes: 'Naming | Substitution | Elimination',
    'Chemical bonding': 'Ionic and covalent bonds: Lattice energy, Lewis structures | Shapes of molecules: VSEPR theory, Hybridisation | Molecular orbitals: Bond order, Magnetic nature',
    Hydrocarbons: 'Alkanes | Alkenes and alkynes | Aromatic compounds',
    Thermodynamics: 'First law | Enthalpy | Entropy and free energy',
  },
  math: {
    'Arithmetic sequences': 'Number patterns: Common difference, Position and term | Terms: Finding any term, Counting terms | Sums: Sum of terms, Sum from the middle term',
    Circles: 'Angles in a circle | Cyclic quadrilaterals | Chords',
    Trigonometry: 'Sine and cosine | Tangent | Heights and distances',
    Coordinates: 'Points on a plane | Distance | Rectangles',
    Matrices: 'Matrix basics: Order and types, Equal matrices | Operations: Adding matrices, Multiplying matrices | Inverse: Transpose, Finding the inverse',
    Integration: 'Basic integrals: Standard forms, Substitution | Methods: Integration by parts, Partial fractions | Definite integrals: Limits, Properties',
    'Vector algebra': 'Vector basics | Dot product | Cross product',
    Probability: 'Conditional probability | Bayes’ theorem | Distributions',
    Limits: 'Finding limits | Standard limits | Continuity',
  },
  bio: {
    'Nervous system': 'Neurons: Parts of a neuron, How impulses travel | The brain: Parts of the brain, Protecting the brain | Reflexes: Reflex arc, Spinal cord',
    Hormones: 'Endocrine glands | Insulin and glucagon | Plant hormones',
    Immunity: 'Body barriers | White blood cells | Vaccines',
    Genetics: 'Mendel’s experiments: One trait, Two traits | Patterns of inheritance: Incomplete dominance, Blood groups | Chromosomes: Sex determination, Genetic disorders',
    Evolution: 'Origin of life | Natural selection | Human evolution',
    Biotechnology: 'Restriction enzymes | Cloning vectors | Uses in medicine',
    Ecosystem: 'Food chains | Energy flow | Ecological pyramids',
    'Cell division': 'Cell cycle: Interphase, Checkpoints | Mitosis: Stages of mitosis, Cytokinesis | Meiosis: Meiosis I, Meiosis II',
    'Plant tissue': 'Meristems | Permanent tissue | Stem and root',
    'Human physiology': 'Digestion | Breathing | Circulation',
  },
};

export function topicsFor(subject, chapter) {
  return (CHAPTERS[subject][chapter] || 'Introduction').split(' | ').map((entry) => {
    const [name, subtopics] = entry.split(': ');
    return { name, subtopics: subtopics ? subtopics.split(', ') : ['Key ideas', 'Exam questions'] };
  });
}

const q = (text, opts, ok, why) => ({ text, opts, ok, why });

// Quizzes by chapter. A chapter without its own quiz uses the first chapter's.
const QUIZZES = {
  'Effects of electric current': [
    q('What is the SI unit of electric current?', ['Volt', 'Ampere', 'Ohm', 'Watt'], 1, 'Current is measured in amperes. Volts measure voltage and ohms measure resistance.'),
    q('The voltage stays the same and the resistance doubles. The current becomes', ['Half', 'Double', 'Four times', 'Unchanged'], 0, 'By Ohm’s law, current is voltage divided by resistance.'),
    q('An electric iron mainly changes electrical energy into', ['Light', 'Sound', 'Heat', 'Chemical energy'], 2, 'Its coil has resistance, so it heats up when current flows.'),
  ],
  Electrostatics: [
    q('Two charges are moved to twice the distance apart. The force between them becomes', ['Half', 'One quarter', 'Double', 'Four times'], 1, 'Force falls with the square of the distance, so twice as far means one quarter.'),
    q('What is the SI unit of electric field?', ['N/C', 'C/N', 'N m', 'J/s'], 0, 'Electric field is force per unit charge: newtons per coulomb.'),
    q('In a charged conductor at rest, the electric field inside is', ['Highest at the centre', 'Same as outside', 'Zero', 'Infinite'], 2, 'The charges settle on the surface and the field inside cancels out.'),
  ],
  'Periodic table': [
    q('How many electrons can a p subshell hold?', ['2', '6', '10', '14'], 1, 'A p subshell has 3 orbitals with 2 electrons each, so it holds 6.'),
    q('Going left to right across a period, atomic size mostly', ['Increases', 'Decreases', 'Stays the same', 'Doubles'], 1, 'Nuclear charge rises while the shell stays the same, so electrons are pulled closer.'),
    q('Sodium has the configuration 1s² 2s² 2p⁶ 3s¹. Its block is', ['s', 'p', 'd', 'f'], 0, 'The last electron enters an s subshell, so sodium is in the s block.'),
  ],
  Solutions: [
    q('Molarity is moles of solute in one', ['Kilogram of solvent', 'Litre of solution', 'Litre of solvent', 'Mole of solution'], 1, 'Molarity uses the volume of the whole solution. Molality uses the mass of solvent.'),
    q('Adding a non-volatile solute makes the boiling point', ['Rise', 'Fall', 'Stay the same', 'Become zero'], 0, 'The solute lowers the vapour pressure, so a higher temperature is needed to boil.'),
    q('Which does not change with temperature?', ['Molarity', 'Molality', 'Volume', 'Vapour pressure'], 1, 'Molality is based on mass, and mass does not change with temperature.'),
  ],
  'Chemical bonding': [
    q('What is the shape of a methane molecule?', ['Linear', 'Bent', 'Tetrahedral', 'Trigonal planar'], 2, 'Carbon has four bond pairs and no lone pairs, so they point to the corners of a tetrahedron.'),
    q('The hybridisation of carbon in ethene is', ['sp', 'sp²', 'sp³', 'sp³d'], 1, 'Each carbon forms three sigma bonds, which needs three sp² orbitals.'),
    q('What is the bond order of N₂?', ['1', '2', '3', '4'], 2, 'Nitrogen has 10 bonding and 4 antibonding electrons, so the bond order is 3.'),
  ],
  'Arithmetic sequences': [
    q('What is the common difference of 5, 9, 13, 17?', ['3', '4', '5', '9'], 1, 'Subtract any term from the next one: 9 minus 5 is 4.'),
    q('What is the 10th term of 2, 5, 8, 11?', ['27', '29', '30', '32'], 1, 'Add the difference 3 nine times to 2: 2 + 27 = 29.'),
    q('What is the sum of the numbers from 1 to 20?', ['200', '210', '220', '400'], 1, 'The sum is n(n + 1)/2, which is 20 × 21 / 2 = 210.'),
  ],
  Matrices: [
    q('A is a 2 × 3 matrix and B is a 3 × 4 matrix. The order of AB is', ['3 × 3', '2 × 4', '4 × 2', '2 × 3'], 1, 'AB takes its rows from A and its columns from B.'),
    q('A matrix equal to its own transpose is called', ['Diagonal', 'Symmetric', 'Skew-symmetric', 'Singular'], 1, 'In a symmetric matrix, rows and columns can be swapped with no change.'),
    q('A square matrix has an inverse when its determinant is', ['Zero', 'Not zero', 'One only', 'Negative only'], 1, 'Finding the inverse divides by the determinant, so it cannot be zero.'),
  ],
  Integration: [
    q('What is the integral of 2x?', ['x² + C', '2x² + C', '2 + C', 'x + C'], 0, 'The derivative of x² is 2x, so the integral of 2x is x² + C.'),
    q('What is the integral of cos x?', ['−sin x + C', 'sin x + C', '−cos x + C', 'tan x + C'], 1, 'The derivative of sin x is cos x.'),
    q('What is the integral of x from 0 to 2?', ['1', '2', '3', '4'], 1, 'x²/2 at 2 is 2, and at 0 it is 0.'),
  ],
  'Nervous system': [
    q('What is the basic unit of the nervous system?', ['Nephron', 'Neuron', 'Alveolus', 'Platelet'], 1, 'Neurons receive and pass on electrical messages.'),
    q('Which part of the brain keeps the body balanced?', ['Cerebrum', 'Cerebellum', 'Medulla oblongata', 'Thalamus'], 1, 'The cerebellum coordinates muscles and balance.'),
    q('The covering that speeds up impulses along an axon is the', ['Myelin sheath', 'Meninges', 'Synapse', 'Dendrite'], 0, 'Myelin insulates the axon, so impulses travel faster.'),
  ],
  Genetics: [
    q('Crossing two Tt plants gives tall and short plants in the ratio', ['1 : 1', '3 : 1', '9 : 7', '1 : 2'], 1, 'TT and Tt are tall and tt is short, which gives 3 tall to 1 short.'),
    q('A person with blood group O has', ['A antigen', 'B antigen', 'Both antigens', 'Neither antigen'], 3, 'Group O red blood cells carry neither the A nor the B antigen.'),
    q('How many chromosomes are in a normal human body cell?', ['23', '44', '46', '48'], 2, 'Body cells have 23 pairs, which makes 46.'),
  ],
  'Cell division': [
    q('DNA is copied during which phase?', ['G1', 'S', 'G2', 'M'], 1, 'S stands for synthesis, when DNA is copied.'),
    q('Chromosomes line up at the middle of the cell in', ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 1, 'In metaphase, the chromosomes sit on the plate at the middle of the cell.'),
    q('One cell going through meiosis makes', ['1 cell', '2 cells', '4 cells', '8 cells'], 2, 'Meiosis has two divisions, so one cell gives four.'),
  ],
};
const picture = (image, alt, ...rest) => ({ ...q(...rest), image, alt });

const PICTURE_QUESTIONS = {
  'Effects of electric current': picture(circuit, 'A cell joined to a 2 ohm and a 4 ohm resistor, one after the other', 'What is the total resistance in this circuit?', ['2 Ω', '4 Ω', '6 Ω', '8 Ω'], 2, 'Resistors in series add up: 2 + 4 = 6 Ω.'),
  Electrostatics: picture(field, 'A charge with field lines pointing away from it on all sides', 'What kind of charge is at the centre?', ['Positive', 'Negative', 'Neutral', 'Cannot tell'], 0, 'Field lines point away from a positive charge.'),
  'Periodic table': picture(atom, 'An atom with 2, 8 and 1 electrons in its shells', 'Which element has this electron arrangement?', ['Neon', 'Sodium', 'Magnesium', 'Lithium'], 1, 'The shells hold 2, 8 and 1 electrons. That is 11, which is sodium.'),
  Solutions: picture(osmosis, 'Water on the left and sugar solution on the right of a membrane', 'The membrane lets only water through. Which way does more water move?', ['Into the sugar solution', 'Into the pure water', 'Neither way', 'Out of the vessel'], 0, 'In osmosis, water moves from the pure solvent into the solution.'),
  'Chemical bonding': picture(water, 'A water molecule with one oxygen and two hydrogen atoms', 'What is the shape of this molecule?', ['Linear', 'Bent', 'Tetrahedral', 'Trigonal planar'], 1, 'Oxygen has two bond pairs and two lone pairs. The lone pairs push the bonds into a bent shape.'),
  'Arithmetic sequences': picture(dots, 'Three dot patterns, with 3, 5 and 7 dots', 'How many dots will the 4th pattern have?', ['8', '9', '10', '11'], 1, 'Each pattern has 2 more dots than the one before: 3, 5, 7, 9.'),
  Matrices: picture(matrix, 'Matrix A with first row 2, 1 and second row 4, 3', 'What is the determinant of A?', ['2', '6', '10', '−2'], 0, 'The determinant is 2 × 3 − 1 × 4 = 2.'),
  Integration: picture(area, 'The area under the line y = x from 0 to 4', 'What is the shaded area under y = x?', ['4', '8', '12', '16'], 1, 'The integral of x from 0 to 4 is 16/2 = 8.'),
  'Nervous system': picture(neuron, 'A neuron with its long fibre marked A', 'Which part of the neuron is marked A?', ['Dendrite', 'Cell body', 'Axon', 'Synapse'], 2, 'The axon is the long fibre that carries impulses away from the cell body.'),
  Genetics: picture(cross, 'A cross of Tt with Tt. The boxes show TT, Tt, Tt and a question mark', 'What goes in the box with the question mark?', ['TT', 'Tt', 'tt', 'Tall'], 2, 'That box gets a t from each parent, so it is tt.'),
  'Cell division': picture(cell, 'A cell with chromosomes moving to its two ends', 'Which stage of mitosis is this?', ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 2, 'The chromatids have separated and are moving to opposite ends.'),
};

// clip: the part of the lesson video to watch first, in seconds. The sample video is a cartoon, so its question is too.
const CLIP_QUESTION = {
  ...q('Watch the clip. Which animal do you see?', ['Fox', 'Rabbit', 'Bear', 'Owl'], 1, 'This is the sample video. Your teachers pick the part of the lesson to show and write the question.'),
  clip: { src: SAMPLE_HLS, from: 240, to: 250 },
};

export function quizFor(chapters, index) {
  const chapter = QUIZZES[chapters[index]] ? chapters[index] : chapters[0];
  const [first, ...rest] = QUIZZES[chapter];
  return [first, PICTURE_QUESTIONS[chapter], CLIP_QUESTION, ...rest];
}
/** Key points for notes and PDFs. Empty when a chapter has no sample text yet. */
export const pointsFor = (chapter) => (QUIZZES[chapter] || []).map((x) => x.why);
