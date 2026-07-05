import { useMemo, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useSession } from '../../context/SessionContext'
import { useAuth } from '../../context/AuthContext'
import { xpForAnswer } from '../../utils/xp'
import type { AnswerBlock, AnswerBlockType } from '../../types'
import {
  ArrowLeftIcon,
  CrossIcon,
  LightbulbIcon,
  SparklesIcon,
} from '../ui/icons'
import MarkingResults from './MarkingResults'

let blockIdCounter = 0
function newBlock(type: AnswerBlockType): AnswerBlock {
  blockIdCounter += 1
  return { id: `block-${Date.now()}-${blockIdCounter}`, type, content: '' }
}

const blockLabels: Record<AnswerBlockType, string> = {
  paragraph: 'Paragraph',
  keypoint: 'Key point',
  formula: 'Formula',
}

const blockPlaceholders: Record<AnswerBlockType, string> = {
  paragraph: 'Write a full explanation in your own words…',
  keypoint: 'State a single key point concisely…',
  formula: 'e.g. F = ma',
}

type Phase = 'answering' | 'marking' | 'result'

export default function AnswerWorkspace() {
  const { paperId, questionId } = useParams()
  const navigate = useNavigate()
  const { getPaper, getQuestions, getQuestion, answers, setAnswerBlocks, submitAnswer, markingResults, resetAnswer } =
    useSession()
  const { recordQuestionAnswered } = useAuth()

  const paper = paperId ? getPaper(paperId) : undefined
  const question = questionId ? getQuestion(questionId) : undefined
  const questions = paperId ? getQuestions(paperId) : []

  const [phase, setPhase] = useState<Phase>('answering')
  const [showHint, setShowHint] = useState(false)
  const [showScheme, setShowScheme] = useState(false)
  const [savedNotice, setSavedNotice] = useState(false)

  const blocks = (questionId && answers[questionId]) || []

  if (!paper || !question) return <Navigate to="/papers" replace />

  const index = questions.findIndex((q) => q.id === question.id)

  function updateBlocks(next: AnswerBlock[]) {
    setAnswerBlocks(question!.id, next)
  }

  function addBlock(type: AnswerBlockType) {
    updateBlocks([...blocks, newBlock(type)])
  }

  function updateBlockContent(id: string, content: string) {
    updateBlocks(blocks.map((b) => (b.id === id ? { ...b, content } : b)))
  }

  function removeBlock(id: string) {
    updateBlocks(blocks.filter((b) => b.id !== id))
  }

  function handleSaveDraft() {
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 1800)
  }

  function handleSubmit() {
    setPhase('marking')
    window.setTimeout(() => {
      const result = submitAnswer(question!.id)
      recordQuestionAnswered(xpForAnswer(result.score, result.maxScore))
      setPhase('result')
    }, 1600)
  }

  function handleImprove() {
    setPhase('answering')
  }

  function goToQuestion(nextId: string) {
    navigate(`/workspace/${paper!.id}/${nextId}`)
    setPhase('answering')
    setShowHint(false)
    setShowScheme(false)
  }

  function handleTrySimilar() {
    const nextQuestion = questions[(index + 1) % questions.length]
    if (nextQuestion && nextQuestion.id !== question!.id) {
      resetAnswer(question!.id)
      goToQuestion(nextQuestion.id)
    }
  }

  const result = markingResults[question.id]

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink-950/60 px-4 py-3 backdrop-blur-xl md:px-8">
        <button
          onClick={() => navigate(`/papers/${paper.id}`)}
          className="flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-slate-200"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Exit workspace
        </button>
        <div className="text-sm font-semibold text-slate-300">
          Question {index + 1} of {questions.length}
        </div>
        <span className="badge !cursor-default border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{question.marks} marks</span>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-2 md:p-8">
        <motion.section
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="app-card flex flex-col p-6"
        >
          <span className="badge !cursor-default self-start border-brand-purple/30 bg-brand-purple/10 text-brand-purple">
            {question.topic}
          </span>
          <p className="mt-4 text-lg leading-relaxed text-slate-100">{question.text}</p>
          <p className="mt-3 text-sm font-semibold text-slate-400">Marks available: {question.marks}</p>

          <div className="mt-6">
            <button
              onClick={() => setShowHint((s) => !s)}
              className="flex items-center gap-1 text-sm font-medium text-brand-blue"
            >
              <LightbulbIcon className="h-4 w-4" /> {showHint ? 'Hide hint' : 'Show hint'}
            </button>
            <AnimatePresence>
              {showHint && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 overflow-hidden rounded-xl border border-brand-yellow/20 bg-brand-yellow/10 p-3 text-sm text-brand-yellow"
                >
                  {question.hint}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          className="app-card flex flex-col p-6"
        >
          <AnimatePresence mode="wait">
            {phase === 'answering' && (
              <motion.div key="answering" exit={{ opacity: 0 }} className="flex flex-col gap-4">
                <p className="font-display font-semibold text-white">Your answer</p>

                {blocks.length === 0 && (
                  <p className="rounded-xl border border-dashed border-white/15 p-6 text-center text-sm text-slate-400">
                    Add a block below to start your answer.
                  </p>
                )}

                {blocks.map((block) => (
                  <div key={block.id} className="relative rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {blockLabels[block.type]}
                      </span>
                      <button onClick={() => removeBlock(block.id)} className="text-slate-500 hover:text-rose-400">
                        <CrossIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <textarea
                      value={block.content}
                      onChange={(e) => updateBlockContent(block.id, e.target.value)}
                      placeholder={blockPlaceholders[block.type]}
                      rows={block.type === 'paragraph' ? 4 : 2}
                      className={`w-full resize-none rounded-lg border-0 bg-white/5 p-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40 ${
                        block.type === 'formula' ? 'font-mono' : ''
                      }`}
                    />
                  </div>
                ))}

                <div className="flex flex-wrap gap-2">
                  {(['paragraph', 'keypoint', 'formula'] as AnswerBlockType[]).map((type) => (
                    <button key={type} onClick={() => addBlock(type)} className="chip">
                      + {blockLabels[type]}
                    </button>
                  ))}
                </div>

                <div>
                  <button
                    onClick={() => setShowScheme((s) => !s)}
                    className="text-sm font-medium text-brand-blue"
                  >
                    {showScheme ? 'Hide marking scheme' : 'Show marking scheme'}
                  </button>
                  <AnimatePresence>
                    {showScheme && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 flex list-disc flex-col gap-1 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 pl-8 text-sm text-slate-300"
                      >
                        {question.markingScheme.map((mp) => (
                          <li key={mp.id}>{mp.label}</li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button onClick={handleSubmit} className="btn-primary">
                    Submit answer
                  </button>
                  <button onClick={handleSaveDraft} className="btn-secondary">
                    Save draft
                  </button>
                  {savedNotice && <span className="text-sm font-medium text-brand-green">Draft saved ✓</span>}
                </div>
              </motion.div>
            )}

            {phase === 'marking' && (
              <motion.div
                key="marking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="grid h-14 w-14 place-items-center rounded-full gradient-brand text-white"
                >
                  <SparklesIcon className="h-6 w-6" />
                </motion.div>
                <p className="font-display font-semibold text-white">AI is marking your answer…</p>
                <p className="text-sm text-slate-400">Comparing against the marking scheme and model answer.</p>
              </motion.div>
            )}

            {phase === 'result' && result && (
              <MarkingResults
                key="result"
                result={result}
                onImprove={handleImprove}
                onTrySimilar={questions.length > 1 ? handleTrySimilar : undefined}
              />
            )}
          </AnimatePresence>
        </motion.section>
      </div>
    </div>
  )
}
