import { useAuth } from '../../context/AuthContext'
import { upcomingExamsFor } from '../../data/examSchedule'

export default function ExamCountdown({ className = '' }: { className?: string }) {
  const { currentUser } = useAuth()
  if (!currentUser) return null

  const upcoming = upcomingExamsFor(currentUser.subjects, currentUser.homeLevel)
  const [next, after] = upcoming

  if (!next) {
    return (
      <div className={`app-card p-4 ${className}`}>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Exam countdown</p>
        <p className="mt-1 text-sm text-slate-400">No upcoming exams for your subjects yet.</p>
      </div>
    )
  }

  return (
    <div className={`app-card p-4 ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Next exam</p>
      <p className="mt-1 font-display text-lg font-bold gradient-text">
        {next.subject} · {next.level}
      </p>
      <p className="stat-num text-sm text-slate-300">{next.daysLeft === 0 ? 'Today' : `${next.daysLeft} days left`}</p>
      {after && (
        <p className="stat-num mt-2 text-xs text-slate-500">
          Then: {after.subject} in {after.daysLeft} days
        </p>
      )}
    </div>
  )
}
