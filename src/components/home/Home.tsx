import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SiteHeader from '../layout/SiteHeader'
import SiteFooter from '../layout/SiteFooter'
import Avatar from '../ui/Avatar'
import Mascot from '../ui/Mascot'
import Meteors from '../ui/Meteors'
import SpotlightCard from '../ui/SpotlightCard'
import { leaderboardSeed } from '../../data/leaderboard'
import { presetForUsername } from '../../data/avatarPresets'
import {
  BookIcon,
  CardsIcon,
  ChartIcon,
  CheckIcon,
  ChevronRightIcon,
  FireIcon,
  PenIcon,
  SparklesIcon,
  TimerIcon,
  TrophyIcon,
  WandIcon,
} from '../ui/icons'

const topOfLeaderboard = [...leaderboardSeed.Higher].sort((a, b) => b.xpTotal - a.xpTotal).slice(0, 5)
const rankStyles = [
  'border-brand-yellow/40 bg-brand-yellow/10 text-brand-yellow',
  'border-slate-300/30 bg-slate-300/10 text-slate-200',
  'border-orange-400/30 bg-orange-400/10 text-orange-300',
]

const stats = [
  { value: '1,200+', label: 'past paper questions' },
  { value: '8', label: 'subjects covered' },
  { value: '3', label: 'SQA levels' },
  { value: '24/7', label: 'AI marking, on demand' },
]

const features = [
  {
    icon: WandIcon,
    title: 'AI Exam Generator',
    body: 'Pick a subject, level and difficulty and get a fresh SQA-style paper in seconds — mixed topics or laser-focused on your weak spots.',
    big: true,
  },
  {
    icon: SparklesIcon,
    title: 'Instant AI marking',
    body: 'Point-by-point breakdown against the real marking scheme, plus a model answer to compare against.',
  },
  {
    icon: TimerIcon,
    title: 'Timed exam mode',
    body: 'Full papers under real exam conditions, with a countdown and question navigator.',
  },
  {
    icon: ChartIcon,
    title: 'Topic heatmap',
    body: 'See exactly which topics are costing you marks, updated after every question.',
  },
  {
    icon: CardsIcon,
    title: 'Flashcards & notes',
    body: 'Flip cards, common-mistake lists and AI-style summaries for quick revision between papers.',
  },
]

const steps = [
  {
    n: '01',
    title: 'Pick a paper — or generate one',
    body: 'Browse the past paper library filtered by subject, level and year, or describe what you want to practise and let the AI generator build it.',
  },
  {
    n: '02',
    title: 'Answer like it counts',
    body: 'Write your answer in the block editor, check your marks-per-point, and submit when you\'re ready.',
  },
  {
    n: '03',
    title: 'See exactly where you lost marks',
    body: 'Get a mark-point breakdown, a model answer, and your topic mastery updated automatically.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <Hero />
      <StatsStrip />
      <LeaderboardTeaser />
      <FeatureGrid />
      <HowItWorks />
      <FinalCta />
      <SiteFooter />
    </div>
  )
}

function LeaderboardTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display flex items-center gap-2 text-2xl font-bold text-white sm:text-3xl">
            <TrophyIcon className="h-6 w-6 text-brand-yellow" /> Top of the Higher leaderboard
          </h2>
          <p className="mt-2 text-slate-400">Streaks, XP and answer counts — reset every 1 August.</p>
        </div>
        <Link to="/leaderboard" className="flex items-center text-sm font-medium text-brand-pink hover:underline">
          View full leaderboard <ChevronRightIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="app-card overflow-hidden">
        <div className="grid grid-cols-[2.5rem_1fr_5.5rem] items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 sm:grid-cols-[2.5rem_1fr_5.5rem_5.5rem]">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">#</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Player</span>
          <span className="stat-num text-right text-xs font-semibold uppercase tracking-wide text-brand-pink">XP</span>
          <span className="hidden stat-num text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:block">Streak</span>
        </div>
        {topOfLeaderboard.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: i * 0.05 }}
            className="grid grid-cols-[2.5rem_1fr_5.5rem] items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 last:border-0 sm:grid-cols-[2.5rem_1fr_5.5rem_5.5rem]"
          >
            <div
              className={`stat-num grid h-7 w-7 place-items-center rounded-full border text-[11px] font-bold ${
                rankStyles[i] ?? 'border-white/10 bg-white/5 text-slate-400'
              }`}
            >
              {i + 1}
            </div>
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar avatar={{ type: 'preset', value: presetForUsername(entry.username).id }} username={entry.username} size="sm" />
              <p className="truncate text-sm font-semibold text-slate-100">{entry.username}</p>
            </div>
            <span className="stat-num text-right text-sm font-bold text-white">{entry.xpTotal}</span>
            <span className="hidden stat-num text-right text-sm text-slate-400 sm:block">{entry.streakDays}d</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section className="relative mx-auto grid max-w-6xl gap-12 overflow-hidden px-4 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:px-8 md:pt-24">
      <Meteors count={14} className="opacity-70" />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col justify-center"
      >
        <span className="badge w-fit border-brand-pink/30 bg-brand-pink/10 text-brand-pink">
          Built for the Scottish curriculum
        </span>
        <h1 className="font-display mt-5 text-4xl font-bold leading-[1.05] text-white sm:text-5xl">
          Revise like you've already
          <br />
          seen <span className="gradient-text">the exam.</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400">
          Practise real National 5, Higher and Advanced Higher papers, generate fresh ones with AI, and get
          point-by-point marking back in seconds — not days.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/dashboard" className="btn-primary">
            <PenIcon className="h-4 w-4" /> Open Study Tutor
          </Link>
          <Link to="/papers" className="btn-secondary">
            <BookIcon className="h-4 w-4" /> Browse past papers
          </Link>
        </div>
        <p className="mt-6 flex items-center gap-1.5 text-xs text-slate-500">
          <FireIcon className="h-3.5 w-3.5 text-brand-pink" /> No sign-up needed to try it out
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative flex items-center justify-center py-4"
      >
        <div className="absolute -top-12 right-2 z-20 h-24 w-24 sm:-top-14 sm:right-8 sm:h-28 sm:w-28">
          <Mascot
            className="h-full w-full drop-shadow-[0_10px_28px_rgba(255,46,136,0.45)]"
            expression="excited"
            wave
            lively
          />
        </div>

        <div className="app-card w-full max-w-sm -rotate-3 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="badge border-brand-purple/30 bg-brand-purple/10 text-brand-purple">Statistics</span>
            <span className="text-xs font-semibold text-slate-500">2 marks</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="stat-num grid h-11 w-11 shrink-0 place-items-center rounded-full gradient-brand text-sm font-bold text-white">
              2/2
            </div>
            <p className="text-xs text-slate-400">Every marking point hit — model answer matched.</p>
          </div>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1.5 text-xs text-emerald-300">
              <CheckIcon className="h-3.5 w-3.5" /> States the z-score formula
            </li>
            <li className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1.5 text-xs text-emerald-300">
              <CheckIcon className="h-3.5 w-3.5" /> Calculates z correctly
            </li>
          </ul>
        </div>

        <div className="app-card absolute -bottom-6 -left-2 hidden w-48 rotate-6 p-3.5 sm:block">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Mastery</p>
          <div className="grid grid-cols-3 gap-1.5">
            {['bg-emerald-500', 'bg-brand-blue', 'bg-brand-yellow', 'bg-brand-pink', 'bg-brand-blue', 'bg-emerald-500'].map(
              (c, i) => (
                <div key={i} className={`h-5 rounded ${c}`} />
              ),
            )}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function StatsStrip() {
  return (
    <section className="border-y border-white/[0.06] bg-white/[0.02]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/[0.06] px-4 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 px-4 py-6 first:pl-0">
            <span className="stat-num text-2xl font-bold text-white sm:text-3xl">{s.value}</span>
            <span className="text-xs text-slate-500 sm:text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <div className="mb-10 max-w-lg">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Everything you need between now and results day.
        </h2>
        <p className="mt-2 text-slate-400">One tool for generating, practising, marking and tracking.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className={f.big ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}
          >
            <SpotlightCard className="app-card flex h-full flex-col justify-between p-6">
              <div>
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-brand-pink">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className={`font-display mt-4 font-semibold text-white ${f.big ? 'text-xl' : 'text-base'}`}>
                  {f.title}
                </h3>
                <p className={`mt-2 text-slate-400 ${f.big ? 'text-sm leading-relaxed' : 'text-sm'}`}>{f.body}</p>
              </div>
              {f.big && (
                <div className="mt-6 flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">Q3. Algebra</span>
                    <span className="text-slate-500">4 marks</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300">Q4. Trigonometry</span>
                    <span className="text-slate-500">3 marks</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-brand-pink">
                    <SparklesIcon className="h-3.5 w-3.5" /> Generated in ~2 seconds
                  </div>
                </div>
              )}
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 md:px-8">
      <h2 className="font-display max-w-lg text-2xl font-bold text-white sm:text-3xl">From blank page to graded answer.</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.08 }}
            className="relative border-t border-white/10 pt-5"
          >
            <span className="font-display text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] text-5xl font-bold">
              {s.n}
            </span>
            <h3 className="font-display mt-2 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
      <div className="app-card flex flex-col items-start gap-5 border-brand-pink/20 p-8 sm:flex-row sm:items-center sm:justify-between md:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Your next paper is one click away.</h2>
          <p className="mt-2 max-w-md text-slate-400">Jump into the dashboard and pick up where you left off, or generate something new.</p>
        </div>
        <Link to="/dashboard" className="btn-primary shrink-0">
          Open Study Tutor <ChevronRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}

