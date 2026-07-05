import type { CreditEntry, TeamSection } from '../types'

// ---------------------------------------------------------------------------
// Edit this file to update the Team page. Each entry in `teamSections` is a
// heading (e.g. "Owner", "Community Managers") with a list of member cards
// underneath it. Sections render centred, stacked top to bottom, in the
// order you list them here.
//
// Fields on a member:
//   name          - shown with a small status dot next to it
//   role          - shown as a coloured badge under the name
//   comment       - optional one-line blurb under the role
//   status        - 'online' (green dot) | 'offline' (grey dot)
//   avatarPreset  - optional id from src/data/avatarPresets.ts; omit to fall
//                   back to initials
//   socials       - optional github / discord / website links
// ---------------------------------------------------------------------------

export const teamSections: TeamSection[] = [
  {
    section: 'Owner',
    description: 'Builds and maintains SQA AI Study Tutor end to end — features, infrastructure, the lot.',
    members: [
      {
        name: 'kacp',
        role: 'Founder & Developer',
        comment: 'Keeps the lights on and ships new features.',
        status: 'online',
        avatarPreset: 'preset-pink-purple',
        socials: { github: 'https://github.com/kacphur' },
      },
    ],
  },
  {
    section: 'Community Managers',
    description:
      'Community managers keep the study community running smoothly — moderating shared flashcards and notes, answering questions, and helping run events.',
    members: [
      {
        name: 'replace_me',
        role: 'Community Manager',
        comment: 'Reviews shared flashcards & notes before they go public.',
        status: 'offline',
        avatarPreset: 'preset-cyan-green',
      },
      {
        name: 'replace_me_too',
        role: 'Community Manager',
        comment: 'Handles reports and keeps the leaderboard fair.',
        status: 'offline',
        avatarPreset: 'preset-orange-purple',
      },
    ],
  },
  {
    section: 'Moderators',
    description: 'Moderators check community submissions and keep things on-topic.',
    members: [
      {
        name: 'add_a_mod',
        role: 'Moderator',
        status: 'offline',
        avatarPreset: 'preset-blue-lime',
      },
    ],
  },
]

export const credits: CreditEntry[] = [
  { label: 'Design inspiration', detail: 'gatari.pw and ez-pp.farm — thank you for the layout and dashboard ideas.' },
  { label: 'Built with', detail: 'React, TypeScript, Vite, Tailwind CSS and Framer Motion.' },
  { label: 'Fonts', detail: 'Space Grotesk, Sora, JetBrains Mono and Martian Mono via Google Fonts.' },
  { label: 'Curriculum reference', detail: 'Structured around the Scottish Qualifications Authority (SQA) course specs.' },
  { label: 'Everyone testing this early', detail: 'Thank you for the feedback — it shapes what gets built next.' },
]
