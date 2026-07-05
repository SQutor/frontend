import { motion } from 'framer-motion'
import { useSession } from '../../context/SessionContext'
import { useAuth } from '../../context/AuthContext'
import { ChartIcon, FireIcon, SparklesIcon } from '../ui/icons'

function masteryColor(mastery: number) {
  if (mastery >= 75) return 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.35)]'
  if (mastery >= 55) return 'bg-brand-blue text-ink-950 shadow-glow-cyan'
  if (mastery >= 35) return 'bg-brand-yellow text-ink-950 shadow-[0_0_20px_rgba(255,207,77,0.3)]'
  return 'bg-brand-pink text-white shadow-glow-pink'
}

export default function ProgressTracker() {
  const { progress } = useSession()
  const { currentUser } = useAuth()

  const bySubject = progress.topicMastery.reduce<Record<string, typeof progress.topicMastery>>((acc, tm) => {
    acc[tm.subject] = acc[tm.subject] ? [...acc[tm.subject], tm] : [tm]
    return acc
  }, {})

  const overallAvg = Math.round(
    progress.topicMastery.reduce((sum, tm) => sum + tm.mastery, 0) / progress.topicMastery.length,
  )

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <ChartIcon className="h-6 w-6 text-brand-blue" /> Progress Tracker
        </h1>
        <p className="text-slate-400">Your topic mastery heatmap and personalised improvement suggestions.</p>
      </div>

      <div className="app-card grid grid-cols-3 divide-x divide-white/[0.06] text-center sm:text-left">
        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Grade estimate</p>
          <p className="stat-num mt-1 text-2xl font-bold gradient-text">{progress.gradeEstimate}</p>
        </div>
        <div className="p-5">
          <p className="flex items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500 sm:justify-start">
            <FireIcon className="h-3.5 w-3.5 text-brand-pink" /> Streak
          </p>
          <p className="stat-num mt-1 text-2xl font-bold text-white">{currentUser?.streakDays ?? 0} days</p>
        </div>
        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Overall mastery</p>
          <p className="stat-num mt-1 text-2xl font-bold text-white">{overallAvg}%</p>
        </div>
      </div>

      <div className="app-card p-5">
        <h2 className="font-display font-semibold text-white">Topic mastery heatmap</h2>
        <p className="mb-4 text-sm text-slate-400">Darker green means stronger — pink topics need the most attention.</p>
        <div className="flex flex-col gap-5">
          {Object.entries(bySubject).map(([subject, topics]) => (
            <div key={subject}>
              <p className="mb-2 text-sm font-semibold text-slate-300">{subject}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                {topics.map((tm, i) => (
                  <motion.div
                    key={tm.topic}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className={`rounded-xl p-3 ${masteryColor(tm.mastery)}`}
                  >
                    <p className="text-xs font-medium opacity-90">{tm.topic}</p>
                    <p className="stat-num text-lg font-bold">{tm.mastery}%</p>
                    <p className="text-[11px] opacity-80">{tm.questionsAttempted} attempted</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="app-card p-5">
          <h2 className="font-display font-semibold text-white">Weak areas</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {progress.weakTopics.map((topic) => (
              <li key={topic} className="flex items-center justify-between rounded-lg border border-brand-pink/20 bg-brand-pink/10 px-3 py-2 text-sm text-brand-pink">
                {topic}
                <span className="text-xs font-semibold">Priority</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="app-card p-5">
          <h2 className="font-display flex items-center gap-1.5 font-semibold text-white">
            <SparklesIcon className="h-4 w-4 text-brand-purple" /> Improvement suggestions
          </h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            <li>• Generate a focused AI paper on {progress.weakTopics[0]} to target your lowest mastery score.</li>
            <li>• Revisit flashcards for topics under 50% mastery before attempting new past papers.</li>
            <li>• Try a timed Exam Mode paper weekly to build stamina for the real exam duration.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
