import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { levels } from '../../data/papers'
import { leaderboardSeed, nextSummerReset } from '../../data/leaderboard'
import { presetForUsername } from '../../data/avatarPresets'
import type { Level, LeaderboardEntry, LeaderboardFilter } from '../../types'
import Avatar from '../ui/Avatar'
import { TimerIcon, TrophyIcon } from '../ui/icons'

const columns: { id: LeaderboardFilter; label: string }[] = [
  { id: 'xp', label: 'XP' },
  { id: 'streak', label: 'Streak' },
  { id: 'questions', label: 'Answered' },
]

function metricOf(entry: LeaderboardEntry, filter: LeaderboardFilter) {
  if (filter === 'streak') return entry.streakDays
  if (filter === 'questions') return entry.questionsAnswered
  return entry.xpTotal
}

const rankStyles = [
  'border-brand-yellow/40 bg-brand-yellow/10 text-brand-yellow',
  'border-slate-300/30 bg-slate-300/10 text-slate-200',
  'border-orange-400/30 bg-orange-400/10 text-orange-300',
]

const gridTemplate = 'grid-cols-[2.5rem_1fr_4.5rem_4.5rem_4.5rem] sm:grid-cols-[2.5rem_1fr_5.5rem_5.5rem_5.5rem]'

export default function Leaderboard() {
  const { currentUser } = useAuth()
  const [level, setLevel] = useState<Level>(currentUser?.homeLevel ?? 'Higher')
  const [sortBy, setSortBy] = useState<LeaderboardFilter>('xp')

  const resetDate = useMemo(() => nextSummerReset(), [])
  const daysToReset = Math.max(0, Math.ceil((resetDate.getTime() - Date.now()) / 86_400_000))

  const entries = useMemo(() => {
    const base = leaderboardSeed[level]
    const withUser =
      currentUser && currentUser.homeLevel === level
        ? [
            ...base,
            {
              id: currentUser.id,
              username: currentUser.username,
              level,
              xpTotal: currentUser.xpTotal,
              streakDays: currentUser.streakDays,
              questionsAnswered: currentUser.questionsAnswered,
              isCurrentUser: true,
            } satisfies LeaderboardEntry,
          ]
        : base
    return [...withUser].sort((a, b) => metricOf(b, sortBy) - metricOf(a, sortBy))
  }, [level, sortBy, currentUser])

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <TrophyIcon className="h-6 w-6 text-brand-yellow" /> Leaderboard
        </h1>
        <p className="text-slate-400">See how you stack up against other students at your level.</p>
      </div>

      <div className="app-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <TimerIcon className="h-4 w-4 text-brand-pink" />
          Season resets in <span className="stat-num font-semibold text-white">{daysToReset} days</span> — 1 August
        </div>
        <span className="text-xs text-slate-500">All streaks, XP and answer counts wipe at reset.</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {levels.map((l) => (
          <button key={l} onClick={() => setLevel(l)} className={`chip ${level === l ? 'chip-active' : ''}`}>
            {l}
          </button>
        ))}
      </div>

      <div className="app-card overflow-hidden">
        <div className={`grid ${gridTemplate} items-center gap-2 border-b border-white/[0.06] px-4 py-2.5`}>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">#</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Player</span>
          {columns.map((col) => (
            <button
              key={col.id}
              onClick={() => setSortBy(col.id)}
              className={`stat-num text-right text-xs font-semibold uppercase tracking-wide transition ${
                sortBy === col.id ? 'text-brand-pink' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col divide-y divide-white/[0.06]">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i, 10) * 0.02 }}
            >
              <Link
                to={`/profile/${entry.username}`}
                className={`grid ${gridTemplate} items-center gap-2 px-4 py-2.5 transition hover:bg-white/[0.04] ${
                  entry.isCurrentUser ? 'bg-brand-pink/[0.06]' : ''
                }`}
              >
                <div
                  className={`stat-num grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold ${
                    rankStyles[i] ?? 'border-white/10 bg-white/5 text-slate-400'
                  }`}
                >
                  {i + 1}
                </div>

                <div className="flex min-w-0 items-center gap-2.5">
                  <Avatar
                    avatar={entry.isCurrentUser ? currentUser?.avatar : { type: 'preset', value: presetForUsername(entry.username).id }}
                    username={entry.username}
                    size="sm"
                  />
                  <p className={`truncate text-sm font-semibold ${entry.isCurrentUser ? 'text-brand-pink' : 'text-slate-100'}`}>
                    {entry.username}
                    {entry.isCurrentUser && <span className="ml-1.5 text-xs font-normal text-slate-500">(you)</span>}
                  </p>
                </div>

                <span className={`stat-num text-right text-sm ${sortBy === 'xp' ? 'font-bold text-white' : 'text-slate-400'}`}>
                  {entry.xpTotal}
                </span>
                <span className={`stat-num text-right text-sm ${sortBy === 'streak' ? 'font-bold text-white' : 'text-slate-400'}`}>
                  {entry.streakDays}
                </span>
                <span className={`stat-num text-right text-sm ${sortBy === 'questions' ? 'font-bold text-white' : 'text-slate-400'}`}>
                  {entry.questionsAnswered}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
