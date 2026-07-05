import type { Level, LeaderboardEntry } from '../types'

const namesByLevel: Record<Level, string[]> = {
  'National 5': [
    'ellie.mcr', 'jamie_b', 'cool_calum', 'skyeh', 'ryan.d', 'ailsa_p', 'lewis99',
    'zara_k', 'finlay.w', 'orla_m', 'kyle_r', 'maisie.t',
  ],
  Higher: [
    'hamish_g', 'niamh.c', 'euan_s', 'freya.mac', 'connor98', 'isla_b', 'jack.mck',
    'mairi_h', 'dylan_c', 'shona.f', 'ross_a', 'katie.mc',
  ],
  'Advanced Higher': [
    'callum.phd', 'briar_s', 'angus_m', 'lorna.k', 'gregor99', 'eilidh_r', 'stuart.b',
    'moira_c', 'archie.d', 'flora_n',
  ],
}

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function buildLevel(level: Level, seedBase: number): LeaderboardEntry[] {
  const rand = seededRandom(seedBase)
  return namesByLevel[level].map((username, i) => {
    const xpTotal = Math.round(400 + rand() * 4200)
    const streakDays = Math.round(1 + rand() * 40)
    const questionsAnswered = Math.round(15 + rand() * 260)
    return {
      id: `${level}-${i}-${username}`,
      username,
      level,
      xpTotal,
      streakDays,
      questionsAnswered,
    }
  })
}

export const leaderboardSeed: Record<Level, LeaderboardEntry[]> = {
  'National 5': buildLevel('National 5', 11),
  Higher: buildLevel('Higher', 42),
  'Advanced Higher': buildLevel('Advanced Higher', 7),
}

export function nextSummerReset(from: Date = new Date()): Date {
  const resetThisYear = new Date(from.getFullYear(), 7, 1) // 1 August
  return from < resetThisYear ? resetThisYear : new Date(from.getFullYear() + 1, 7, 1)
}
