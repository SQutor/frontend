import type { Flashcard, ProgressStats, Subject } from '../types'
import { subjectTopics } from './questionBank'

export const initialProgress: ProgressStats = {
  streakDays: 6,
  gradeEstimate: 'A (Higher)',
  weakTopics: ['Calculus', 'Persuasive Writing', 'Rates of Reaction'],
  topicMastery: [
    { subject: 'Maths', topic: 'Algebra', mastery: 82, questionsAttempted: 14 },
    { subject: 'Maths', topic: 'Trigonometry', mastery: 74, questionsAttempted: 9 },
    { subject: 'Maths', topic: 'Calculus', mastery: 41, questionsAttempted: 5 },
    { subject: 'Maths', topic: 'Statistics', mastery: 63, questionsAttempted: 7 },
    { subject: 'Maths', topic: 'Geometry', mastery: 88, questionsAttempted: 11 },
    { subject: 'English', topic: 'Critical Reading', mastery: 70, questionsAttempted: 8 },
    { subject: 'English', topic: 'Persuasive Writing', mastery: 38, questionsAttempted: 3 },
    { subject: 'English', topic: 'Poetry', mastery: 66, questionsAttempted: 6 },
    { subject: 'Physics', topic: 'Mechanics', mastery: 79, questionsAttempted: 10 },
    { subject: 'Physics', topic: 'Electricity', mastery: 58, questionsAttempted: 6 },
    { subject: 'Physics', topic: 'Waves', mastery: 69, questionsAttempted: 5 },
    { subject: 'Chemistry', topic: 'Bonding', mastery: 75, questionsAttempted: 9 },
    { subject: 'Chemistry', topic: 'Rates of Reaction', mastery: 34, questionsAttempted: 2 },
    { subject: 'Biology', topic: 'Cell Biology', mastery: 81, questionsAttempted: 12 },
    { subject: 'Biology', topic: 'Genetics', mastery: 60, questionsAttempted: 5 },
  ],
}

export const flashcards: Flashcard[] = [
  {
    id: 'fc-1',
    subject: 'Maths',
    topic: 'Algebra',
    front: 'What is the quadratic formula?',
    back: 'x = (-b ± √(b² - 4ac)) / 2a',
  },
  {
    id: 'fc-2',
    subject: 'Physics',
    topic: 'Mechanics',
    front: 'State Newton\'s Second Law.',
    back: 'F = ma — the resultant force on an object equals its mass times its acceleration.',
  },
  {
    id: 'fc-3',
    subject: 'Chemistry',
    topic: 'Bonding',
    front: 'Why does graphite conduct electricity?',
    back: 'It has delocalised electrons between its layers that are free to move and carry charge.',
  },
  {
    id: 'fc-4',
    subject: 'Biology',
    topic: 'Cell Biology',
    front: 'Define osmosis.',
    back: 'The movement of water molecules across a selectively permeable membrane from high to low water potential.',
  },
  {
    id: 'fc-5',
    subject: 'English',
    topic: 'Critical Reading',
    front: 'Name three techniques used to create tension in prose.',
    back: 'Short sentences, word choice/connotation, and imagery/sensory language.',
  },
  {
    id: 'fc-6',
    subject: 'Computing Science',
    topic: 'Algorithms',
    front: 'What condition must be true for binary search to work?',
    back: 'The list must already be sorted.',
  },
]

export const commonMistakes: Record<Subject, string[]> = {
  Maths: [
    'Forgetting to round to the required number of decimal places',
    'Mixing up degrees and radians in trigonometry',
    'Losing marks for missing working out',
  ],
  English: [
    'Not quoting directly from the text',
    'Describing a technique without explaining its effect',
    'Running out of time on the discursive essay',
  ],
  Physics: [
    'Forgetting units in the final answer',
    'Confusing mass and weight',
    'Not showing the formula before substituting values',
  ],
  Chemistry: [
    'Confusing atoms and ions in bonding explanations',
    'Not controlling all variables in experiment design',
    'Forgetting state symbols in equations',
  ],
  Biology: [
    'Confusing osmosis with diffusion',
    'Mixing up genotype and phenotype',
    'Not linking structure to function in extended answers',
  ],
  History: [
    'Describing events instead of evaluating them',
    'Not reaching a supported conclusion',
    'Weak use of specific factual evidence',
  ],
  'Modern Studies': [
    'Not using up-to-date statistics',
    'One-sided arguments without a counterpoint',
    'Vague conclusions that don\'t answer the question',
  ],
  'Computing Science': [
    'Confusing bits and bytes',
    'Not justifying data structure choices',
    'Mixing up compiler and interpreter',
  ],
}

export { subjectTopics }
