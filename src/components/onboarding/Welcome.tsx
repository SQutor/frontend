import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { levels, subjects } from '../../data/papers'
import type { Level, Subject } from '../../types'
import Mascot, { type MascotExpression } from '../ui/Mascot'
import { ChevronRightIcon } from '../ui/icons'

type Step = 'greet' | 'level' | 'subjects' | 'done'

const expressionForStep: Record<Step, MascotExpression> = {
  greet: 'happy',
  level: 'thinking',
  subjects: 'curious',
  done: 'celebrating',
}

function SpeechBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-center">
      <p className="text-base leading-relaxed text-slate-100">{children}</p>
      <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-[#0e0e1c]" />
    </div>
  )
}

export default function Welcome() {
  const { currentUser, completeOnboarding } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('greet')
  const [level, setLevel] = useState<Level>('Higher')
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([])

  if (!currentUser) return <Navigate to="/login" replace />
  if (currentUser.hasOnboarded) return <Navigate to="/dashboard" replace />

  function toggleSubject(s: Subject) {
    setSelectedSubjects((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  function finish() {
    completeOnboarding(level, selectedSubjects)
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="app-card w-full max-w-lg p-8"
      >
        <div className="mx-auto -mt-20 mb-2 h-40 w-40">
          <Mascot
            className="h-full w-full drop-shadow-[0_8px_24px_rgba(255,46,136,0.35)]"
            expression={expressionForStep[step]}
            wave={step === 'greet'}
            lively
          />
        </div>

        <AnimatePresence mode="wait">
          {step === 'greet' && (
            <motion.div
              key="greet"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <SpeechBubble>
                Hiya <span className="font-semibold text-white">{currentUser.username}</span>! I'm Squtor, your SQA
                study buddy. Let's get your revision plan set up — it only takes a minute.
              </SpeechBubble>
              <button onClick={() => setStep('level')} className="btn-primary">
                Let's go <ChevronRightIcon className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {step === 'level' && (
            <motion.div
              key="level"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <SpeechBubble>What level are you studying this year?</SpeechBubble>
              <div className="flex flex-wrap justify-center gap-2">
                {levels.map((l) => (
                  <button key={l} onClick={() => setLevel(l)} className={`chip ${level === l ? 'chip-active' : ''}`}>
                    {l}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep('subjects')} className="btn-primary">
                Continue <ChevronRightIcon className="h-4 w-4" />
              </button>
            </motion.div>
          )}

          {step === 'subjects' && (
            <motion.div
              key="subjects"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <SpeechBubble>Which subjects are you taking? Pick as many as you like.</SpeechBubble>
              <div className="flex flex-wrap justify-center gap-2">
                {subjects.map((s) => (
                  <button
                    key={s}
                    onClick={() => toggleSubject(s)}
                    className={`chip ${selectedSubjects.includes(s) ? 'chip-active' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep('done')}
                disabled={selectedSubjects.length === 0}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue <ChevronRightIcon className="h-4 w-4" />
              </button>
              {selectedSubjects.length === 0 && (
                <p className="text-xs text-slate-500">Pick at least one subject to continue.</p>
              )}
            </motion.div>
          )}

          {step === 'done' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col items-center gap-5 text-center"
            >
              <SpeechBubble>You're all set! Here's your revision plan:</SpeechBubble>
              <div className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Level</p>
                <p className="font-display font-semibold text-white">{level}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Subjects</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedSubjects.map((s) => (
                    <span key={s} className="badge border-brand-blue/30 bg-brand-blue/10 text-brand-blue">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <button onClick={finish} className="btn-primary">
                Take me to my dashboard <ChevronRightIcon className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
