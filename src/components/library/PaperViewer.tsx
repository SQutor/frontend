import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSession } from '../../context/SessionContext'
import { ArrowLeftIcon, LightbulbIcon, PenIcon, TimerIcon } from '../ui/icons'

export default function PaperViewer() {
  const { paperId } = useParams()
  const navigate = useNavigate()
  const { getPaper, getQuestions } = useSession()
  const paper = paperId ? getPaper(paperId) : undefined
  const questions = paperId ? getQuestions(paperId) : []
  const [activeId, setActiveId] = useState(questions[0]?.id)
  const [showHint, setShowHint] = useState(false)

  if (!paper) return <Navigate to="/papers" replace />
  const active = questions.find((q) => q.id === activeId) ?? questions[0]

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/papers" className="mb-2 flex items-center gap-1 text-sm text-slate-400 hover:text-slate-200">
            <ArrowLeftIcon className="h-4 w-4" /> Back to library
          </Link>
          <h1 className="font-display text-2xl font-bold text-white">{paper.title}</h1>
          <p className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <span className="badge !cursor-default border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{paper.level}</span>
            {paper.questionIds.length} questions · {paper.totalMarks} marks ·
            <span className="flex items-center gap-1"><TimerIcon className="h-4 w-4" /> {paper.durationMins} min</span>
          </p>
        </div>
        <button onClick={() => navigate(`/exam/${paper.id}`)} className="btn-primary">
          <TimerIcon className="h-4 w-4" /> Start Exam Mode
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="app-card flex flex-col divide-y divide-white/10 overflow-hidden">
          {questions.map((q) => (
            <button
              key={q.id}
              onClick={() => {
                setActiveId(q.id)
                setShowHint(false)
              }}
              className={`flex items-center gap-3 px-4 py-3 text-left transition ${
                active?.id === q.id ? 'bg-brand-pink/10' : 'hover:bg-white/5'
              }`}
            >
              <div
                className={`stat-num grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold ${
                  active?.id === q.id ? 'border-brand-pink/40 bg-brand-pink/15 text-brand-pink' : 'border-white/10 bg-white/5 text-slate-400'
                }`}
              >
                {q.number}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-100">{q.topic}</p>
              </div>
              <span className="stat-num shrink-0 text-xs font-semibold text-slate-400">{q.marks} marks</span>
            </button>
          ))}
        </div>

        {active && (
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="app-card flex flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <span className="badge !cursor-default border-brand-purple/30 bg-brand-purple/10 text-brand-purple">{active.topic}</span>
              <span className="text-sm font-semibold text-slate-400">{active.marks} marks</span>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-slate-100">{active.text}</p>

            <div className="mt-4">
              <button
                onClick={() => setShowHint((s) => !s)}
                className="flex items-center gap-1 text-sm font-medium text-brand-blue"
              >
                <LightbulbIcon className="h-4 w-4" /> {showHint ? 'Hide hint' : 'Show hint'}
              </button>
              {showHint && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-2 rounded-xl border border-brand-yellow/20 bg-brand-yellow/10 p-3 text-sm text-brand-yellow"
                >
                  {active.hint}
                </motion.p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => navigate(`/workspace/${paper.id}/${active.id}`)} className="btn-primary">
                <PenIcon className="h-4 w-4" /> Answer this question
              </button>
              <button onClick={() => navigate(`/exam/${paper.id}`)} className="btn-secondary">
                Attempt full paper instead
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
