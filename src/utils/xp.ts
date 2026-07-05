export function xpForLevel(level: number): number {
  return 50 * (level - 1) * (level - 1)
}

export interface LevelProgress {
  level: number
  xpIntoLevel: number
  xpForNextLevel: number
  pct: number
}

export function levelProgress(xpTotal: number): LevelProgress {
  let level = 1
  while (xpForLevel(level + 1) <= xpTotal) {
    level += 1
  }
  const floor = xpForLevel(level)
  const ceil = xpForLevel(level + 1)
  const span = ceil - floor
  const xpIntoLevel = xpTotal - floor
  return {
    level,
    xpIntoLevel,
    xpForNextLevel: span,
    pct: Math.min(100, Math.round((xpIntoLevel / span) * 100)),
  }
}

export function xpForAnswer(score: number, maxScore: number): number {
  if (maxScore <= 0) return 0
  const base = score * 12
  const perfectBonus = score === maxScore ? 20 : 0
  return Math.max(4, Math.round(base + perfectBonus))
}
