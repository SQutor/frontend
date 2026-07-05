import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useSession } from '../../context/SessionContext'
import { useAuth } from '../../context/AuthContext'
import { papers } from '../../data/papers'
import { levelProgress } from '../../utils/xp'
import { FireIcon, ChevronRightIcon, SparklesIcon, PenIcon, TrophyIcon } from '../ui/icons'

const continueCandidate = papers.find((p) => p.subject === 'Maths' && p.level === 'Higher' && p.year === 2024)!

const rankStyles = [
  'border-brand-yellow/40 bg-brand-yellow/10 text-brand-yellow',
  'border-slate-300/30 bg-slate-300/10 text-slate-200',
  'border-orange-400/30 bg-orange-400/10 text-orange-300',
]

export default function Dashboard() {
  const { progress } = useSession()
  const { currentUser } = useAuth()
  const weakest = [...progress.topicMastery].sort((a, b) => a.mastery - b.mastery).slice(0, 3)
  const { level } = levelProgress(currentUser?.xpTotal ?? 0)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="gradient-brand relative overflow-hidden rounded-card p-6 text-white shadow-glow md:p-8"
      >
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-sm font-medium text-white/80">
              <span className="flex items-center gap-1.5">
                <FireIcon className="h-4 w-4" /> {currentUser?.streakDays ?? 0} day streak
              </span>
              <span className="stat-num flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
                <TrophyIcon className="h-3.5 w-3.5" /> Level {level}
              </span>
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold md:text-3xl">Ready for today's revision?</h1>
            <p className="mt-1 max-w-md text-sm text-white/85">
              Estimated grade: <span className="font-semibold">{progress.gradeEstimate}</span>. Pick up where you left
              off or generate a fresh AI paper.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Link to={`/papers/${continueCandidate.id}`} className="btn-primary bg-white/15 shadow-none backdrop-blur">
              <PenIcon className="h-4 w-4" /> Start Practice
            </Link>
            <Link to="/generate" className="btn-secondary border-white/40 bg-white text-slate-900 hover:bg-white/90">
              <SparklesIcon className="h-4 w-4" /> Generate AI Paper
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      </motion.section>

      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="app-card md:col-span-2 p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-white">Continue learning</h2>
            <Link to="/papers" className="flex items-center text-sm font-medium text-brand-blue">
              Browse all <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/10 bg-white/5 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-pink">{continueCandidate.level}</p>
              <p className="font-semibold text-white">{continueCandidate.title}</p>
              <p className="text-sm text-slate-400">
                {continueCandidate.questionIds.length} questions · {continueCandidate.totalMarks} marks · {continueCandidate.durationMins} min
              </p>
            </div>
            <Link to={`/papers/${continueCandidate.id}`} className="btn-primary">
              Resume
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-3 divide-x divide-white/[0.06] rounded-xl border border-white/10 bg-white/[0.02] text-center">
            <div className="p-3">
              <p className="stat-num text-lg font-bold text-white">{currentUser?.questionsAnswered ?? 0}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Questions done</p>
            </div>
            <div className="p-3">
              <p className="stat-num text-lg font-bold text-white">76%</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Avg. mark rate</p>
            </div>
            <div className="p-3">
              <p className="stat-num text-lg font-bold text-white">{currentUser?.streakDays ?? 0}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Day streak</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="app-card p-5"
        >
          <h2 className="font-display font-semibold text-white">Weak topics</h2>
          <p className="text-sm text-slate-400">Focus here for the biggest grade boost.</p>
          <ul className="mt-4 flex flex-col gap-3">
            {weakest.map((topic, i) => (
              <li key={`${topic.subject}-${topic.topic}`} className="flex items-start gap-2.5">
                <div
                  className={`stat-num mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold ${
                    rankStyles[i] ?? 'border-white/10 bg-white/5 text-slate-400'
                  }`}
                >
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-200">{topic.topic}</span>
                    <span className="stat-num text-slate-400">{topic.mastery}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-pink to-brand-yellow"
                      style={{ width: `${topic.mastery}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{topic.subject}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/revision" className="mt-4 inline-flex items-center text-sm font-medium text-brand-blue">
            Revise these topics <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
