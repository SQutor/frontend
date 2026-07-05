import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { MarkingResult } from '../../types'
import Mascot, { type MascotExpression } from '../ui/Mascot'
import { AlertIcon, CheckIcon, CrossIcon, RefreshIcon, SparklesIcon } from '../ui/icons'

const statusStyles: Record<MarkingResult['breakdown'][number]['status'], { icon: JSX.Element; classes: string; label: string }> = {
  correct: {
    icon: <CheckIcon className="h-4 w-4" />,
    classes: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/25',
    label: 'Correct',
  },
  partial: {
    icon: <AlertIcon className="h-4 w-4" />,
    classes: 'bg-amber-400/10 text-amber-300 border-amber-400/25',
    label: 'Partial credit',
  },
  missing: {
    icon: <CrossIcon className="h-4 w-4" />,
    classes: 'bg-rose-400/10 text-rose-300 border-rose-400/25',
    label: 'Missing',
  },
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 260,
        rotate: Math.random() * 360,
        color: ['#ff2e88', '#a855f7', '#3fd7ff', '#ffcf4d'][i % 4],
        delay: Math.random() * 0.15,
      })),
    [],
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
          animate={{ opacity: 0, y: 160, x: p.x, rotate: p.rotate }}
          transition={{ duration: 1.1, delay: p.delay, ease: 'easeOut' }}
          className="absolute left-1/2 top-6 block h-2.5 w-2.5 rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  )
}

export default function MarkingResults({
  result,
  onImprove,
  onTrySimilar,
}: {
  result: MarkingResult
  onImprove: () => void
  onTrySimilar?: () => void
}) {
  const pct = result.maxScore ? result.score / result.maxScore : 0
  const expression: MascotExpression = pct >= 0.8 ? 'celebrating' : pct >= 0.5 ? 'happy' : 'thinking'
  const [showConfetti, setShowConfetti] = useState(pct >= 0.8)

  useEffect(() => {
    if (showConfetti) {
      const t = window.setTimeout(() => setShowConfetti(false), 1300)
      return () => window.clearTimeout(t)
    }
  }, [showConfetti])

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative flex flex-col gap-5"
    >
      {showConfetti && <Confetti />}

      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="h-14 w-14 shrink-0">
          <Mascot className="h-full w-full" expression={expression} wave={pct >= 0.8} lively={pct >= 0.8} />
        </div>
        <div className="stat-num grid h-14 w-14 shrink-0 place-items-center rounded-full gradient-brand text-base font-bold text-white shadow-glow-pink">
          {result.score}/{result.maxScore}
        </div>
        <div className="min-w-0">
          <p className="font-display font-semibold text-white">
            {pct >= 0.8 ? 'Excellent work!' : pct >= 0.5 ? 'Solid attempt' : 'Room to improve'}
          </p>
          <p className="text-sm text-slate-400">{result.feedback}</p>
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-slate-300">Marking breakdown</p>
        <ul className="flex flex-col gap-2">
          {result.breakdown.map((item) => {
            const style = statusStyles[item.status]
            return (
              <li
                key={item.pointId}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${style.classes}`}
              >
                {style.icon}
                <span className="flex-1">{item.label}</span>
                <span className="text-xs font-semibold uppercase tracking-wide">{style.label}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="rounded-xl border border-brand-blue/25 bg-brand-blue/10 p-4">
        <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
          <SparklesIcon className="h-4 w-4" /> Model answer
        </p>
        <p className="text-sm leading-relaxed text-slate-200">{result.modelAnswer}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button onClick={onImprove} className="btn-primary">
          Improve answer
        </button>
        {onTrySimilar && (
          <button onClick={onTrySimilar} className="btn-secondary">
            <RefreshIcon className="h-4 w-4" /> Try similar question
          </button>
        )}
      </div>
    </motion.div>
  )
}
