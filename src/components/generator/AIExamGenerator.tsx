import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { subjects, levels } from '../../data/papers'
import { subjectTopics } from '../../data/questionBank'
import { useSession } from '../../context/SessionContext'
import { generatePaper } from '../../utils/generatePaper'
import { PenIcon, SparklesIcon, TimerIcon, WandIcon } from '../ui/icons'
import type { Level, Paper, Question, Subject } from '../../types'

const difficultyLabels = ['Foundation', 'Standard', 'Confident', 'Stretch', 'Exam-topper']

export default function AIExamGenerator() {
  const navigate = useNavigate()
  const { addGeneratedPaper } = useSession()
  const [subject, setSubject] = useState<Subject>(subjects[0])
  const [level, setLevel] = useState<Level>(levels[1])
  const [difficulty, setDifficulty] = useState(3)
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [generating, setGenerating] = useState(false)
  const [result, setResult] = useState<{ paper: Paper; questions: Question[] } | null>(null)

  const topics = subjectTopics[subject]

  function toggleTopic(topic: string) {
    setSelectedTopics((prev) => (prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]))
  }

  function handleSubjectChange(next: Subject) {
    setSubject(next)
    setSelectedTopics([])
    setResult(null)
  }

  function handleGenerate() {
    setGenerating(true)
    setResult(null)
    window.setTimeout(() => {
      const generated = generatePaper({ subject, level, difficulty, topics: selectedTopics })
      addGeneratedPaper(generated.paper, generated.questions)
      setResult(generated)
      setGenerating(false)
    }, 1400)
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <SparklesIcon className="h-6 w-6 text-brand-pink" /> AI Exam Generator
        </h1>
        <p className="text-slate-400">Tell us what to focus on and we'll build a fresh SQA-style paper.</p>
      </div>

      <div className="app-card flex flex-col gap-6 p-6">
        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Subject</p>
          <div className="flex flex-wrap gap-2">
            {subjects.map((s) => (
              <button
                key={s}
                onClick={() => handleSubjectChange(s)}
                className={`chip ${subject === s ? 'chip-active' : ''}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Level</p>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button key={l} onClick={() => setLevel(l)} className={`chip ${level === l ? 'chip-active' : ''}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-300">Difficulty</p>
            <span className="text-sm font-semibold text-brand-pink">{difficultyLabels[difficulty - 1]}</span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value))}
            className="w-full accent-brand-pink"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>Foundation</span>
            <span>Exam-topper</span>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Topic focus (optional)</p>
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => toggleTopic(topic)}
                className={`chip ${selectedTopics.includes(topic) ? 'chip-active' : ''}`}
              >
                {topic}
              </button>
            ))}
          </div>
          {selectedTopics.length === 0 && (
            <p className="mt-2 text-xs text-slate-400">No topics selected — we'll mix questions from the whole subject.</p>
          )}
        </div>

        <button onClick={handleGenerate} disabled={generating} className="btn-primary w-full sm:w-auto">
          <WandIcon className="h-4 w-4" /> {generating ? 'Generating…' : 'Generate Paper'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {generating && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="app-card flex flex-col items-center gap-4 p-10 text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
              className="grid h-14 w-14 place-items-center rounded-full gradient-brand text-white"
            >
              <SparklesIcon className="h-6 w-6" />
            </motion.div>
            <div>
              <p className="font-display font-semibold text-white">Generating your SQA-style paper…</p>
              <p className="text-sm text-slate-400">Selecting questions, balancing marks and checking difficulty.</p>
            </div>
          </motion.div>
        )}

        {result && !generating && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="app-card flex flex-col gap-5 p-6"
          >
            <div>
              <p className="text-sm font-semibold text-brand-green">✓ Your SQA-style exam has been generated</p>
              <h2 className="font-display mt-1 text-xl font-bold text-white">{result.paper.title}</h2>
              <p className="text-sm text-slate-400">
                {result.paper.questionIds.length} questions · {result.paper.totalMarks} marks · ~{result.paper.durationMins} min
              </p>
            </div>

            <div className="flex flex-col divide-y divide-white/10 rounded-xl border border-white/10">
              {result.questions.map((q) => (
                <div key={q.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="stat-num grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-xs font-bold text-slate-400">
                    {q.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-100">{q.topic}</p>
                    <p className="line-clamp-1 text-sm text-slate-400">{q.text}</p>
                  </div>
                  <span className="stat-num shrink-0 pl-3 text-sm font-semibold text-slate-400">{q.marks} marks</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate(`/exam/${result.paper.id}`)} className="btn-primary">
                <TimerIcon className="h-4 w-4" /> Start Paper (Exam Mode)
              </button>
              <button onClick={() => navigate(`/workspace/${result.paper.id}/${result.questions[0].id}`)} className="btn-secondary">
                <PenIcon className="h-4 w-4" /> Practice question-by-question
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
