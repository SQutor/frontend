import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'
import { examSchedule } from '../../data/examSchedule'
import type { Subject } from '../../types'
import { ArrowLeftIcon, CalendarIcon, ChevronRightIcon, CrossIcon } from '../ui/icons'

const EVENT_COLORS = ['#ff2e88', '#3fd7ff', '#a855f7', '#39e6a5', '#ffcf4d', '#fb923c']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function hashOf(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

function colorForSubject(subject: string) {
  return EVENT_COLORS[hashOf(subject) % EVENT_COLORS.length]
}

function buildMonthGrid(year: number, month: number) {
  const firstOfMonth = new Date(year, month, 1)
  const startOffset = firstOfMonth.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells: { date: Date; inMonth: boolean }[] = []

  for (let i = startOffset - 1; i >= 0; i--) {
    const d = new Date(year, month, 1 - (i + 1))
    cells.push({ date: d, inMonth: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), inMonth: true })
  }
  let next = 1
  while (cells.length < 42) {
    cells.push({ date: new Date(year, month + 1, next), inMonth: false })
    next += 1
  }
  return cells
}

export default function Calendar() {
  const { currentUser, addCalendarEvent, removeCalendarEvent } = useAuth()
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [formDate, setFormDate] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState<Subject | ''>('')
  const [color, setColor] = useState(EVENT_COLORS[0])

  const cells = useMemo(() => buildMonthGrid(viewYear, viewMonth), [viewYear, viewMonth])

  const examsByDate = useMemo(() => {
    if (!currentUser) return new Map<string, typeof examSchedule>()
    const relevant = examSchedule.filter(
      (e) =>
        e.level === currentUser.homeLevel &&
        (currentUser.subjects.length === 0 || currentUser.subjects.includes(e.subject)),
    )
    const map = new Map<string, typeof examSchedule>()
    relevant.forEach((e) => {
      const list = map.get(e.date) ?? []
      list.push(e)
      map.set(e.date, list)
    })
    return map
  }, [currentUser])

  const customByDate = useMemo(() => {
    const map = new Map<string, NonNullable<typeof currentUser>['customEvents']>()
    currentUser?.customEvents.forEach((ev) => {
      const list = map.get(ev.date) ?? []
      list.push(ev)
      map.set(ev.date, list)
    })
    return map
  }, [currentUser])

  if (!currentUser) return null

  function changeMonth(delta: number) {
    let m = viewMonth + delta
    let y = viewYear
    if (m < 0) {
      m = 11
      y -= 1
    } else if (m > 11) {
      m = 0
      y += 1
    }
    setViewMonth(m)
    setViewYear(y)
  }

  function openForm(key: string) {
    setFormDate(key)
    setTitle('')
    setSubject('')
    setColor(EVENT_COLORS[0])
  }

  function submitEvent(e: React.FormEvent) {
    e.preventDefault()
    if (!formDate || !title.trim()) return
    addCalendarEvent({
      date: formDate,
      title: title.trim(),
      subject: subject || undefined,
      color: subject ? colorForSubject(subject) : color,
    })
    setFormDate(null)
  }

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <CalendarIcon className="h-6 w-6 text-brand-pink" /> Calendar
        </h1>
        <p className="text-slate-400">Your exam dates plus any revision reminders you add.</p>
      </div>

      <div className="app-card flex items-center justify-between p-4">
        <button onClick={() => changeMonth(-1)} className="btn-secondary !px-3 !py-2">
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        <p className="font-display font-semibold text-white">{monthLabel}</p>
        <button onClick={() => changeMonth(1)} className="btn-secondary !px-3 !py-2">
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="app-card overflow-hidden p-3 sm:p-4">
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
          {WEEKDAYS.map((d) => (
            <div key={d} className="py-1.5">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map(({ date, inMonth }) => {
            const key = dateKey(date)
            const exams = examsByDate.get(key) ?? []
            const customEvents = customByDate.get(key) ?? []
            const isToday = key === dateKey(today)
            return (
              <div
                key={key}
                className={`group relative flex min-h-[92px] flex-col gap-1 rounded-lg border p-1.5 text-left ${
                  inMonth ? 'border-white/10 bg-white/[0.02]' : 'border-transparent bg-transparent opacity-40'
                } ${isToday ? 'border-brand-pink/40' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`stat-num text-xs ${isToday ? 'font-bold text-brand-pink' : 'text-slate-400'}`}>
                    {date.getDate()}
                  </span>
                  {inMonth && (
                    <button
                      onClick={() => openForm(key)}
                      className="text-slate-600 opacity-0 transition group-hover:opacity-100 hover:text-brand-pink"
                      title="Add event"
                    >
                      +
                    </button>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  {exams.map((exam) => (
                    <span
                      key={exam.id}
                      className="badge w-full justify-start truncate border-transparent bg-brand-pink/15 text-[10px] text-brand-pink"
                      title={`${exam.subject} exam`}
                    >
                      {exam.subject}
                    </span>
                  ))}
                  {customEvents.map((ev) => (
                    <span
                      key={ev.id}
                      className="group/ev flex items-center gap-1 truncate rounded-md px-1.5 py-0.5 text-[10px] text-white"
                      style={{ backgroundColor: `${ev.color}33`, color: ev.color }}
                    >
                      <span className="truncate">{ev.title}</span>
                      <button
                        onClick={() => removeCalendarEvent(ev.id)}
                        className="ml-auto shrink-0 opacity-0 transition group-hover/ev:opacity-100"
                      >
                        <CrossIcon className="h-2.5 w-2.5" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-pink" /> Exam
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-white/30" /> Your custom event
        </span>
      </div>

      <AnimatePresence>
        {formDate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 px-4"
            onClick={() => setFormDate(null)}
          >
            <motion.form
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={submitEvent}
              className="app-card w-full max-w-sm p-6"
            >
              <h2 className="font-display font-semibold text-white">Add event — {formDate}</h2>
              <label className="mt-4 flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-300">Title</span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  required
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
                  placeholder="e.g. Revise quadratics"
                />
              </label>

              <label className="mt-4 flex flex-col gap-1.5">
                <span className="text-sm font-medium text-slate-300">Subject (optional)</span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as Subject | '')}
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
                >
                  <option value="">General</option>
                  {currentUser.subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              {!subject && (
                <div className="mt-4">
                  <span className="text-sm font-medium text-slate-300">Colour</span>
                  <div className="mt-1.5 flex gap-2">
                    {EVENT_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`h-7 w-7 rounded-full transition ${color === c ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-900' : ''}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 flex gap-3">
                <button type="submit" className="btn-primary flex-1 justify-center">
                  Add event
                </button>
                <button type="button" onClick={() => setFormDate(null)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
