import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { levels, papers, subjects, years } from '../../data/papers'
import { BookIcon } from '../ui/icons'
import type { Level, Subject } from '../../types'

const gridTemplate = 'grid-cols-[4rem_1fr_3.5rem] sm:grid-cols-[4.5rem_1fr_3.5rem_3rem_3.5rem_3.5rem]'

export default function PastPaperLibrary() {
  const [subject, setSubject] = useState<Subject | 'All'>('All')
  const [level, setLevel] = useState<Level | 'All'>('All')
  const [year, setYear] = useState<number | 'All'>('All')

  const filtered = useMemo(
    () =>
      papers.filter(
        (p) =>
          (subject === 'All' || p.subject === subject) &&
          (level === 'All' || p.level === level) &&
          (year === 'All' || p.year === year),
      ),
    [subject, level, year],
  )

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Past Papers Library</h1>
        <p className="text-slate-400">Filter by subject, level and year to find the paper you need.</p>
      </div>

      <div className="app-card flex flex-col gap-4 p-4 md:p-5">
        <FilterRow
          label="Subject"
          value={subject}
          options={['All', ...subjects]}
          onChange={(v) => setSubject(v as Subject | 'All')}
        />
        <FilterRow
          label="Level"
          value={level}
          options={['All', ...levels]}
          onChange={(v) => setLevel(v as Level | 'All')}
        />
        <FilterRow
          label="Year"
          value={year === 'All' ? 'All' : String(year)}
          options={['All', ...years.map(String)]}
          onChange={(v) => setYear(v === 'All' ? 'All' : Number(v))}
        />
      </div>

      <p className="text-sm text-slate-400">{filtered.length} papers found</p>

      <div className="app-card overflow-hidden">
        <div className={`grid ${gridTemplate} items-center gap-2 border-b border-white/[0.06] px-4 py-2.5`}>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Level</span>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            <BookIcon className="mr-1 inline h-3 w-3" /> Paper
          </span>
          <span className="hidden text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:block">Year</span>
          <span className="hidden text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:block">Qs</span>
          <span className="stat-num text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Marks</span>
          <span className="hidden text-right text-xs font-semibold uppercase tracking-wide text-slate-500 sm:block">Time</span>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.06]">
          {filtered.map((paper, i) => (
            <motion.div key={paper.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: Math.min(i, 12) * 0.015 }}>
              <Link
                to={`/papers/${paper.id}`}
                className={`grid ${gridTemplate} items-center gap-2 px-4 py-3 transition hover:bg-white/[0.04]`}
              >
                <span className="badge w-fit !cursor-default border-brand-blue/30 bg-brand-blue/10 text-brand-blue">
                  {paper.level === 'National 5' ? 'N5' : paper.level === 'Advanced Higher' ? 'AH' : 'H'}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-white">{paper.title}</p>
                  <p className="text-xs text-slate-500">{paper.subject}</p>
                </div>
                <span className="hidden stat-num text-right text-sm text-slate-400 sm:block">{paper.year}</span>
                <span className="hidden stat-num text-right text-sm text-slate-400 sm:block">{paper.questionIds.length}</span>
                <span className="stat-num text-right text-sm font-semibold text-white">{paper.totalMarks}</span>
                <span className="hidden stat-num text-right text-sm text-slate-400 sm:block">{paper.durationMins}m</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FilterRow<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: T[]
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="w-24 shrink-0 text-sm font-semibold text-slate-400">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`chip ${value === opt ? 'chip-active' : ''}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}
