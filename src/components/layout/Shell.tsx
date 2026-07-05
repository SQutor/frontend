import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../ui/Avatar'
import ExamCountdown from '../ui/ExamCountdown'
import SqutorLogo from '../ui/SqutorLogo'
import {
  BookIcon,
  CalendarIcon,
  CardsIcon,
  ChartIcon,
  HomeIcon,
  LogOutIcon,
  SettingsIcon,
  SparklesIcon,
  TrophyIcon,
} from '../ui/icons'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: HomeIcon, end: true },
  { to: '/papers', label: 'Past Papers', icon: BookIcon, end: false },
  { to: '/generate', label: 'AI Generator', icon: SparklesIcon, end: false },
  { to: '/leaderboard', label: 'Leaderboard', icon: TrophyIcon, end: false },
  { to: '/calendar', label: 'Calendar', icon: CalendarIcon, end: false },
  { to: '/progress', label: 'Progress', icon: ChartIcon, end: false },
  { to: '/revision', label: 'Revision', icon: CardsIcon, end: false },
]

export default function Shell() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-ink-950/60 px-4 py-6 backdrop-blur-xl md:flex">
        <div className="mb-8 flex items-center gap-2 px-2">
          <SqutorLogo className="h-9 w-9" />
          <div>
            <p className="font-display text-sm font-semibold leading-tight text-white">SQA AI</p>
            <p className="text-xs leading-tight text-slate-400">Study Tutor</p>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-xl gradient-brand shadow-glow-pink"
                      transition={{ type: 'spring', duration: 0.5 }}
                    />
                  )}
                  <item.icon className="relative z-10 h-5 w-5" />
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <ExamCountdown className="mt-4" />
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink-950/50 px-4 py-3 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-2 md:hidden">
            <SqutorLogo className="h-8 w-8" />
            <span className="font-display font-semibold text-white">SQA AI</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm text-slate-400">Welcome back, {currentUser?.username}</p>
            <p className="font-display font-semibold text-white">Let's keep your streak going 🔥</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/settings"
              title="Settings"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:text-slate-200"
            >
              <SettingsIcon className="h-4 w-4" />
            </Link>
            <button
              onClick={() => {
                logout()
                navigate('/')
              }}
              title="Log out"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-white/20 hover:text-slate-200"
            >
              <LogOutIcon className="h-4 w-4" />
            </button>
            {currentUser && (
              <Link to={`/profile/${currentUser.username}`}>
                <Avatar avatar={currentUser.avatar} username={currentUser.username} className="shadow-glow-cyan" />
              </Link>
            )}
          </div>
        </header>

        <nav className="flex gap-1 overflow-x-auto border-b border-white/10 bg-ink-950/40 px-2 py-2 backdrop-blur-xl md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                  isActive ? 'gradient-brand text-white shadow-glow-pink' : 'text-slate-400'
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
