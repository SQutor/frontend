import type { Subject } from '../types'

export interface QuestionTemplate {
  topic: string
  text: string
  marks: number
  hint: string
  markingScheme: string[]
  modelAnswer: string
}

export const subjectTopics: Record<Subject, string[]> = {
  Maths: ['Algebra', 'Trigonometry', 'Calculus', 'Statistics', 'Geometry'],
  English: ['Critical Reading', 'Textual Analysis', 'Persuasive Writing', 'Poetry'],
  Physics: ['Mechanics', 'Electricity', 'Waves', 'Energy'],
  Chemistry: ['Bonding', 'Rates of Reaction', 'Organic Chemistry', 'Equilibria'],
  Biology: ['Cell Biology', 'Genetics', 'Physiology', 'Ecology'],
  History: ['Migration & Empire', 'Appeasement', 'Nazi Germany', 'Free at Last'],
  'Modern Studies': ['Democracy in Scotland/UK', 'International Issues', 'Social Inequality'],
  'Computing Science': ['Algorithms', 'Data Representation', 'Databases', 'Networking'],
}

export const questionBank: Record<Subject, QuestionTemplate[]> = {
  Maths: [
    {
      topic: 'Algebra',
      text: 'Solve the equation 2x² - 5x - 3 = 0, giving your answers correct to 2 decimal places.',
      marks: 4,
      hint: 'Use the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a',
      markingScheme: [
        'Correctly identifies a=2, b=-5, c=-3',
        'Substitutes into the quadratic formula',
        'Simplifies the discriminant correctly',
        'States both roots to 2 decimal places',
      ],
      modelAnswer:
        'Using x = (5 ± √(25 + 24)) / 4 = (5 ± 7) / 4, so x = 3 or x = -0.5, giving x = 3.00 or x = -0.50.',
    },
    {
      topic: 'Trigonometry',
      text: 'A triangle has sides a = 8cm, b = 11cm and included angle C = 52°. Calculate the area of the triangle.',
      marks: 3,
      hint: 'Area = (1/2)ab sin(C)',
      markingScheme: [
        'States the correct area formula',
        'Substitutes values correctly',
        'Calculates the final area with units',
      ],
      modelAnswer: 'Area = 0.5 × 8 × 11 × sin(52°) = 34.7 cm² (to 3 s.f.)',
    },
    {
      topic: 'Calculus',
      text: 'Differentiate f(x) = 3x⁴ - 2x³ + x with respect to x, and find f\'(1).',
      marks: 4,
      hint: 'Apply the power rule term by term.',
      markingScheme: [
        'Differentiates 3x⁴ correctly',
        'Differentiates -2x³ correctly',
        'Differentiates x correctly',
        'Substitutes x=1 correctly',
      ],
      modelAnswer: "f'(x) = 12x³ - 6x² + 1, so f'(1) = 12 - 6 + 1 = 7.",
    },
    {
      topic: 'Statistics',
      text: 'A data set has mean 24 and standard deviation 3.5. Calculate the standard score (z-score) for a value of 30.',
      marks: 2,
      hint: 'z = (x - mean) / standard deviation',
      markingScheme: ['States the z-score formula', 'Calculates z correctly'],
      modelAnswer: 'z = (30 - 24) / 3.5 = 1.71 (to 2 d.p.)',
    },
    {
      topic: 'Geometry',
      text: 'A sector of a circle has radius 6cm and angle 75°. Calculate the arc length of the sector.',
      marks: 3,
      hint: 'Arc length = (θ/360) × 2πr',
      markingScheme: [
        'Uses the correct arc length formula',
        'Substitutes radius and angle correctly',
        'Gives the final answer with correct units',
      ],
      modelAnswer: 'Arc length = (75/360) × 2π × 6 = 7.85 cm (to 3 s.f.)',
    },
  ],
  English: [
    {
      topic: 'Critical Reading',
      text: 'By referring to at least two techniques, analyse how the writer creates tension in the extract.',
      marks: 6,
      hint: 'Consider sentence structure, word choice and imagery.',
      markingScheme: [
        'Identifies a relevant technique (e.g. short sentences)',
        'Quotes accurately from the extract',
        'Explains the effect of the technique on the reader',
        'Identifies a second, different technique',
        'Quotes accurately to support the second technique',
        'Explains the effect of the second technique',
      ],
      modelAnswer:
        'The writer uses short, staccato sentences ("He stopped. Listened. Nothing.") to mirror the character\'s racing thoughts, creating urgency. Word choice such as "clawed" connotes desperation, heightening the sense of threat for the reader.',
    },
    {
      topic: 'Persuasive Writing',
      text: 'Write a persuasive essay arguing that school should start later in the day.',
      marks: 10,
      hint: 'Use rhetorical questions, statistics and emotive language.',
      markingScheme: [
        'Clear line of argument throughout',
        'Uses rhetorical devices effectively',
        'Provides supporting evidence/examples',
        'Considers a counter-argument',
        'Strong, memorable conclusion',
      ],
      modelAnswer:
        'A well-structured essay would open with a striking statistic on teenage sleep deprivation, build a case using expert evidence, acknowledge the counter-argument about after-school activities, and close with a call to action.',
    },
    {
      topic: 'Poetry',
      text: 'Discuss how the poet uses structure to reflect the theme of the poem.',
      marks: 8,
      hint: 'Look at stanza length, rhyme scheme and enjambment.',
      markingScheme: [
        'Identifies a structural feature',
        'Links the feature to the poem\'s theme',
        'Provides a relevant quotation',
        'Explains the effect on meaning',
      ],
      modelAnswer:
        'The irregular stanza lengths mirror the speaker\'s emotional turmoil, while the use of enjambment across stanzas 2 and 3 reflects the uncontainable nature of the memory being described.',
    },
  ],
  Physics: [
    {
      topic: 'Mechanics',
      text: 'A car of mass 1200 kg accelerates from rest to 20 m/s in 8 seconds. Calculate the average force required.',
      marks: 3,
      hint: 'Use F = ma, and a = (v-u)/t',
      markingScheme: [
        'Calculates acceleration correctly',
        'States F = ma',
        'Calculates the final force with units',
      ],
      modelAnswer: 'a = 20/8 = 2.5 m/s². F = 1200 × 2.5 = 3000 N.',
    },
    {
      topic: 'Electricity',
      text: 'A resistor of 15Ω is connected to a 9V supply. Calculate the current through the resistor and the power dissipated.',
      marks: 4,
      hint: 'Use V = IR and P = IV',
      markingScheme: [
        'States V = IR',
        'Calculates current correctly',
        'States a power formula',
        'Calculates power correctly',
      ],
      modelAnswer: 'I = 9/15 = 0.6 A. P = 9 × 0.6 = 5.4 W.',
    },
    {
      topic: 'Waves',
      text: 'A wave has frequency 50 Hz and wavelength 4m. Calculate its speed, and explain what happens to the speed if the medium changes.',
      marks: 4,
      hint: 'v = fλ. Speed depends on the medium, not the source.',
      markingScheme: [
        'States v = fλ',
        'Calculates speed correctly',
        'States frequency stays constant when medium changes',
        'Explains wavelength changes to compensate',
      ],
      modelAnswer:
        'v = 50 × 4 = 200 m/s. If the medium changes, frequency stays the same (set by the source) but wavelength changes, altering the speed.',
    },
  ],
  Chemistry: [
    {
      topic: 'Bonding',
      text: 'Explain, in terms of structure and bonding, why graphite conducts electricity but diamond does not.',
      marks: 3,
      hint: 'Think about delocalised electrons.',
      markingScheme: [
        'States graphite has delocalised electrons between layers',
        'States these electrons can move and carry charge',
        'States diamond has all electrons in fixed covalent bonds',
      ],
      modelAnswer:
        'Graphite has layers of carbon atoms with one delocalised electron per atom, which is free to move and carry charge. In diamond, all four outer electrons of each carbon are held in strong covalent bonds, so there are no free charge carriers.',
    },
    {
      topic: 'Rates of Reaction',
      text: 'Describe how you would investigate the effect of concentration on the rate of reaction between magnesium and hydrochloric acid.',
      marks: 5,
      hint: 'Think about the variables you must control.',
      markingScheme: [
        'States the independent variable (concentration)',
        'States a method to measure rate (e.g. gas volume over time)',
        'States variables kept constant (mass of Mg, temperature, volume of acid)',
        'Describes repeating for reliability',
        'States how results would be plotted/analysed',
      ],
      modelAnswer:
        'Vary the concentration of HCl while keeping mass of magnesium ribbon, temperature and acid volume constant. Measure the volume of gas produced every 10 seconds using a gas syringe, repeat each concentration three times, and plot volume against time to compare rates.',
    },
  ],
  Biology: [
    {
      topic: 'Cell Biology',
      text: 'Describe the process of osmosis and explain what would happen to a plant cell placed in a hypotonic solution.',
      marks: 4,
      hint: 'Think about water potential and the cell wall.',
      markingScheme: [
        'Defines osmosis as water movement across a selectively permeable membrane',
        'States water moves from high to low water potential',
        'States the cell would take in water and become turgid',
        'States the cell wall prevents bursting',
      ],
      modelAnswer:
        'Osmosis is the movement of water molecules across a selectively permeable membrane from a region of high water potential to low water potential. In a hypotonic solution, water enters the plant cell by osmosis, causing it to swell and become turgid; the cell wall prevents it from bursting.',
    },
    {
      topic: 'Genetics',
      text: 'Two heterozygous pea plants (Tt) are crossed. Using a Punnett square, predict the phenotype ratio of the offspring where T (tall) is dominant.',
      marks: 3,
      hint: 'Draw a 2x2 Punnett square with T and t alleles.',
      markingScheme: [
        'Draws a correct Punnett square',
        'Identifies genotype ratio 1:2:1 (TT:Tt:tt)',
        'States phenotype ratio 3:1 tall to short',
      ],
      modelAnswer:
        'The Punnett square gives genotypes TT, Tt, Tt, tt (1:2:1). Since T is dominant, the phenotype ratio is 3 tall : 1 short.',
    },
  ],
  History: [
    {
      topic: 'Nazi Germany',
      text: 'Evaluate the extent to which propaganda was responsible for consolidating Nazi control over Germany, 1933-1939.',
      marks: 20,
      hint: 'Balance propaganda against terror, economic policy and other factors.',
      markingScheme: [
        'Provides a clear line of argument',
        'Uses relevant factual evidence about propaganda',
        'Considers counter-factors (terror, economic recovery)',
        'Reaches a balanced, supported conclusion',
      ],
      modelAnswer:
        'A strong answer would argue propaganda played a significant but not sole role, weighing it against the use of terror (SS/Gestapo) and economic policies (reducing unemployment), before reaching a supported judgement.',
    },
  ],
  'Modern Studies': [
    {
      topic: 'Democracy in Scotland/UK',
      text: 'To what extent is the First Past the Post electoral system fair?',
      marks: 12,
      hint: 'Weigh simplicity and strong government against proportionality.',
      markingScheme: [
        'Explains an advantage of FPTP',
        'Explains a disadvantage of FPTP',
        'Uses relevant example/statistic',
        'Reaches a balanced conclusion',
      ],
      modelAnswer:
        'FPTP produces clear, strong single-party governments and simple ballots, but often produces disproportionate results, as seen when a party can win a majority of seats with under 40% of the vote.',
    },
  ],
  'Computing Science': [
    {
      topic: 'Algorithms',
      text: 'Explain the difference between a linear search and a binary search, including one condition required for binary search to work.',
      marks: 4,
      hint: 'Think about how each algorithm narrows down the search space.',
      markingScheme: [
        'Describes linear search checking each item in turn',
        'Describes binary search repeatedly halving the search space',
        'States binary search is generally faster on large lists',
        'States the list must be sorted for binary search to work',
      ],
      modelAnswer:
        'Linear search checks every element in turn until a match is found, taking longer on average for large lists. Binary search repeatedly compares the middle element and discards half the remaining list, making it much faster, but the list must first be sorted.',
    },
    {
      topic: 'Data Representation',
      text: 'Convert the denary number 173 into 8-bit binary, then into hexadecimal.',
      marks: 3,
      hint: 'Break the binary into two nibbles for hex conversion.',
      markingScheme: [
        'Converts to correct 8-bit binary (10101101)',
        'Splits into two 4-bit nibbles correctly',
        'Converts to correct hexadecimal (AD)',
      ],
      modelAnswer: '173 in binary is 10101101. Split into nibbles 1010 and 1101, giving hexadecimal AD.',
    },
  ],
}
