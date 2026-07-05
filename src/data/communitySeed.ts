import type { CommunityFlashcard, CommunityNote } from '../types'

export const communityFlashcardSeed: CommunityFlashcard[] = [
  {
    id: 'seed-fc-1',
    authorUsername: 'gregor99',
    subject: 'Maths',
    topic: 'Trigonometry',
    front: 'What is the sine rule?',
    back: 'a / sin(A) = b / sin(B) = c / sin(C)',
    attachments: [],
    status: 'approved',
    createdAt: new Date(Date.now() - 12 * 86_400_000).toISOString(),
  },
  {
    id: 'seed-fc-2',
    authorUsername: 'niamh.c',
    subject: 'Biology',
    topic: 'Genetics',
    front: 'What is a phenotype?',
    back: 'The observable physical or biochemical characteristics of an organism, resulting from its genotype and environment.',
    attachments: [],
    status: 'approved',
    createdAt: new Date(Date.now() - 8 * 86_400_000).toISOString(),
  },
  {
    id: 'seed-fc-3',
    authorUsername: 'callum.phd',
    subject: 'Chemistry',
    topic: 'Equilibria',
    front: "State Le Chatelier's principle.",
    back: 'If a system at equilibrium is subjected to a change, the system will shift to counteract that change and restore equilibrium.',
    attachments: [],
    status: 'approved',
    createdAt: new Date(Date.now() - 3 * 86_400_000).toISOString(),
  },
]

export const communityNoteSeed: CommunityNote[] = [
  {
    id: 'seed-note-1',
    authorUsername: 'stuart.b',
    subject: 'Physics',
    topic: 'Waves',
    title: 'Wave equations cheat sheet',
    body: 'v = fλ. For EM waves, v = c = 3×10^8 m/s. Frequency is set by the source; wavelength changes when the medium changes.',
    attachments: [],
    status: 'approved',
    createdAt: new Date(Date.now() - 10 * 86_400_000).toISOString(),
  },
  {
    id: 'seed-note-2',
    authorUsername: 'lorna.k',
    subject: 'English',
    topic: 'Critical Reading',
    title: 'Techniques checklist before the exam',
    body: 'Always name the technique, quote it, then explain the effect on the reader. Word choice, imagery, sentence structure, tone.',
    attachments: [],
    status: 'approved',
    createdAt: new Date(Date.now() - 5 * 86_400_000).toISOString(),
  },
]
