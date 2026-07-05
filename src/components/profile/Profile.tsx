import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { levelProgress } from '../../utils/xp'
import { presetForUsername } from '../../data/avatarPresets'
import { leaderboardSeed } from '../../data/leaderboard'
import type { AuthUser } from '../../types'
import Avatar from '../ui/Avatar'
import { FireIcon, LogOutIcon, PenIcon, SettingsIcon, ShieldIcon, TrophyIcon, UserIcon } from '../ui/icons'

function rankOf(user: AuthUser): number {
  const seed = leaderboardSeed[user.homeLevel]
  const xpValues = seed.map((e) => e.xpTotal)
  if (!seed.some((e) => e.username.toLowerCase() === user.username.toLowerCase())) {
    xpValues.push(user.xpTotal)
  }
  xpValues.sort((a, b) => b - a)
  return xpValues.indexOf(user.xpTotal) + 1
}

function findMockUser(username: string): AuthUser | null {
  for (const entries of Object.values(leaderboardSeed)) {
    const entry = entries.find((e) => e.username.toLowerCase() === username.toLowerCase())
    if (entry) {
      const hash = Array.from(entry.username).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 0)
      return {
        id: entry.id,
        username: entry.username,
        homeLevel: entry.level,
        subjects: [],
        hasOnboarded: true,
        avatar: { type: 'preset', value: presetForUsername(entry.username).id },
        twoFactorEnabled: false,
        twoFactorSecret: '',
        xpTotal: entry.xpTotal,
        questionsAnswered: entry.questionsAnswered,
        streakDays: entry.streakDays,
        lastActiveDate: null,
        joinedAt: new Date(Date.now() - (hash % 500) * 86_400_000).toISOString(),
        customEvents: [],
      }
    }
  }
  return null
}

export default function Profile() {
  const { username } = useParams()
  const { currentUser, logout, getAccountByUsername } = useAuth()
  const navigate = useNavigate()

  if (!currentUser) return null

  const targetUsername = username ?? currentUser.username
  const isOwn = targetUsername.toLowerCase() === currentUser.username.toLowerCase()
  const viewedUser = isOwn ? currentUser : getAccountByUsername(targetUsername) ?? findMockUser(targetUsername)

  if (!viewedUser) return <Navigate to="/leaderboard" replace />

  const { level, xpIntoLevel, xpForNextLevel, pct } = levelProgress(viewedUser.xpTotal)
  const joined = new Date(viewedUser.joinedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
  const rank = rankOf(viewedUser)

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <UserIcon className="h-6 w-6 text-brand-pink" /> {isOwn ? 'Your profile' : `${viewedUser.username}'s profile`}
        </h1>
        <p className="text-slate-400">{isOwn ? 'Level, XP and account details.' : 'Public revision stats.'}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="app-card flex flex-col gap-5 p-6 sm:flex-row sm:items-center"
      >
        <div className="flex shrink-0 items-center gap-4">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Rank</p>
            <p className="stat-num text-2xl font-bold text-brand-pink">#{rank}</p>
          </div>
          <Avatar avatar={viewedUser.avatar} username={viewedUser.username} size="xl" shape="square" className="shadow-glow-pink" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold text-white">{viewedUser.username}</h2>
            <span className="badge border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{viewedUser.homeLevel}</span>
            {viewedUser.twoFactorEnabled && (
              <span className="badge border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                <ShieldIcon className="h-3 w-3" /> 2FA on
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-400">Member since {joined}</p>

          <div className="mt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-white">Level {level}</span>
              <span className="stat-num text-slate-400">
                {xpIntoLevel} / {xpForNextLevel} XP
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full gradient-brand"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="app-card grid grid-cols-3 divide-x divide-white/[0.06] text-center">
        <div className="p-5">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <FireIcon className="h-3.5 w-3.5 text-brand-pink" /> Streak
          </p>
          <p className="stat-num mt-1 text-2xl font-bold text-white">{viewedUser.streakDays}</p>
        </div>
        <div className="p-5">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <PenIcon className="h-3.5 w-3.5 text-brand-blue" /> Answered
          </p>
          <p className="stat-num mt-1 text-2xl font-bold text-white">{viewedUser.questionsAnswered}</p>
        </div>
        <div className="p-5">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <TrophyIcon className="h-3.5 w-3.5 text-brand-yellow" /> Total XP
          </p>
          <p className="stat-num mt-1 text-2xl font-bold text-white">{viewedUser.xpTotal}</p>
        </div>
      </div>

      {isOwn ? (
        <div className="app-card flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <p className="font-semibold text-white">Account</p>
            <p className="text-sm text-slate-400">Manage your avatar, study details and security.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/settings" className="btn-secondary">
              <SettingsIcon className="h-4 w-4" /> Settings
            </Link>
            <button
              onClick={() => {
                logout()
                navigate('/')
              }}
              className="btn-secondary"
            >
              <LogOutIcon className="h-4 w-4" /> Log out
            </button>
          </div>
        </div>
      ) : (
        <Link to="/leaderboard" className="text-sm font-medium text-brand-pink hover:underline">
          ← Back to leaderboard
        </Link>
      )}
    </div>
  )
}
