import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSession } from '../../context/SessionContext'
import { useAuth } from '../../context/AuthContext'
import { xpForAnswer } from '../../utils/xp'
import type { AnswerBlock } from '../../types'
import { ArrowLeftIcon, CheckIcon, TimerIcon } from '../ui/icons'

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function ExamMode() {
  const { paperId } = useParams()
  const { getPaper, getQuestions, answers, setAnswerBlocks, submitAnswer, markingResults } = useSession()
  const { recordQuestionAnswered } = useAuth()

  const paper = paperId ? getPaper(paperId) : undefined
  const questions = paperId ? getQuestions(paperId) : []

  const [index, setIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState((paper?.durationMins ?? 60) * 60)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (submitted) return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id)
          handleSubmitPaper()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted])

  if (!paper) return <Navigate to="/papers" replace />

  const current = questions[index]

  function getContent(qId: string) {
    return answers[qId]?.[0]?.content ?? ''
  }

  function updateContent(qId: string, content: string) {
    const block: AnswerBlock = { id: `exam-${qId}`, type: 'paragraph', content }
    setAnswerBlocks(qId, [block])
  }

  function handleSubmitPaper() {
    questions.forEach((q) => {
      const result = submitAnswer(q.id)
      recordQuestionAnswered(xpForAnswer(result.score, result.maxScore))
    })
    setSubmitted(true)
  }

  const totalScore = questions.reduce((sum, q) => sum + (markingResults[q.id]?.score ?? 0), 0)
  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0)

  const timeUrgent = secondsLeft < 300

  if (submitted) {
    return (
      <div className="min-h-screen px-4 py-10">
        <div className="mx-auto flex max-w-2xl flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="app-card flex flex-col items-center gap-3 p-8 text-center"
          >
            <div className="stat-num grid h-16 w-16 place-items-center rounded-full gradient-brand text-xl font-bold text-white shadow-glow-pink">
              {totalScore}/{totalMarks}
            </div>
            <h1 className="font-display text-xl font-bold text-white">Paper submitted!</h1>
            <p className="text-sm text-slate-400">Here's how you did across every question — full breakdowns are saved to your progress.</p>
          </motion.div>

          <div className="app-card flex flex-col divide-y divide-white/10">
            {questions.map((q, i) => {
              const r = markingResults[q.id]
              return (
                <div key={q.id} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">Q{i + 1}. {q.topic}</p>
                    <p className="text-xs text-slate-500">{q.text.slice(0, 60)}…</p>
                  </div>
                  <span className="stat-num shrink-0 pl-3 text-sm font-semibold text-slate-300">
                    {r?.score ?? 0}/{q.marks}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/progress" className="btn-primary">View progress</Link>
            <Link to="/papers" className="btn-secondary">Back to library</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink-950/60 px-4 py-3 backdrop-blur-xl md:px-8">
        <Link to={`/papers/${paper.id}`} className="flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-slate-200">
          <ArrowLeftIcon className="h-4 w-4" /> Exit exam
        </Link>
        <p className="font-display hidden font-semibold text-white md:block">{paper.title}</p>
        <div
          className={`stat-num flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold ${
            timeUrgent ? 'border-rose-400/30 bg-rose-400/10 text-rose-300' : 'border-brand-blue/30 bg-brand-blue/10 text-brand-blue'
          }`}
        >
          <TimerIcon className="h-4 w-4" /> {formatTime(secondsLeft)}
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-6 p-4 md:grid-cols-[220px_1fr] md:p-8">
        <aside className="app-card flex flex-row gap-2 overflow-x-auto p-4 md:flex-col md:overflow-visible">
          {questions.map((q, i) => {
            const answered = getContent(q.id).trim().length > 0
            return (
              <button
                key={q.id}
                onClick={() => setIndex(i)}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  i === index
                    ? 'gradient-brand text-white shadow-glow-pink'
                    : answered
                      ? 'bg-emerald-400/10 text-emerald-300'
                      : 'bg-white/5 text-slate-400'
                }`}
              >
                <span>Q{i + 1}</span>
                {answered && i !== index && <CheckIcon className="h-3.5 w-3.5" />}
              </button>
            )
          })}
          <button onClick={handleSubmitPaper} className="btn-primary mt-0 hidden md:flex">
            Submit paper
          </button>
        </aside>

        {current && (
          <motion.section
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="app-card flex flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <span className="badge !cursor-default border-brand-purple/30 bg-brand-purple/10 text-brand-purple">{current.topic}</span>
              <span className="text-sm font-semibold text-slate-400">{current.marks} marks</span>
            </div>
            <p className="mt-4 text-lg leading-relaxed text-slate-100">{current.text}</p>

            <textarea
              value={getContent(current.id)}
              onChange={(e) => updateContent(current.id, e.target.value)}
              placeholder="Write your answer here…"
              rows={10}
              className="mt-5 w-full flex-1 resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
            />

            <div className="mt-4 flex flex-wrap justify-between gap-3">
              <div className="flex gap-2">
                <button
                  disabled={index === 0}
                  onClick={() => setIndex((i) => Math.max(0, i - 1))}
                  className="btn-secondary disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  disabled={index === questions.length - 1}
                  onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="btn-secondary disabled:opacity-40"
                >
                  Next
                </button>
              </div>
              <button onClick={handleSubmitPaper} className="btn-primary md:hidden">
                Submit paper
              </button>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}
