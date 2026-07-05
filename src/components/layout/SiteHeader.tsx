import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import SqutorLogo from '../ui/SqutorLogo'

const navLinks = [
  { to: '/papers', label: 'Past Papers' },
  { to: '/generate', label: 'AI Generator' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/team', label: 'Team' },
]

export default function SiteHeader() {
  const { currentUser } = useAuth()
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <SqutorLogo className="h-9 w-9" />
          <span className="font-display font-semibold text-white">SQA AI Study Tutor</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm font-medium text-slate-400 transition hover:text-slate-100">
              {l.label}
            </Link>
          ))}
        </nav>
        {currentUser ? (
          <Link to="/dashboard" className="btn-primary !px-4 !py-2 text-sm">
            Open App
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn-secondary !px-4 !py-2 text-sm">
              Log in
            </Link>
            <Link to="/signup" className="btn-primary !px-4 !py-2 text-sm">
              Sign up
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
