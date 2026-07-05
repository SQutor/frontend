import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { commonMistakes, flashcards } from '../../data/progress'
import { subjects } from '../../data/papers'
import { subjectTopics } from '../../data/questionBank'
import { useCommunity } from '../../context/CommunityContext'
import type { Attachment, Subject } from '../../types'
import { CardsIcon, FileIcon, RefreshIcon, SparklesIcon, UsersIcon } from '../ui/icons'
import AttachmentPicker from './AttachmentPicker'

type Tab = 'flashcards' | 'community-flashcards' | 'mistakes' | 'notes' | 'community-notes'

const tabs: { id: Tab; label: string }[] = [
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'community-flashcards', label: 'Community flashcards' },
  { id: 'mistakes', label: 'Common mistakes' },
  { id: 'notes', label: 'AI summary notes' },
  { id: 'community-notes', label: 'Community notes' },
]

export default function RevisionMode() {
  const [tab, setTab] = useState<Tab>('flashcards')
  const [subject, setSubject] = useState<Subject>(subjects[0])

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <CardsIcon className="h-6 w-6 text-brand-purple" /> Revision Mode
        </h1>
        <p className="text-slate-400">Flashcards, shared community resources, common mistakes and AI summary notes.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {subjects.map((s) => (
          <button key={s} onClick={() => setSubject(s)} className={`chip ${subject === s ? 'chip-active' : ''}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-white/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`relative shrink-0 px-4 py-2.5 text-sm font-semibold transition ${
              tab === t.id ? 'text-brand-pink' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {t.label}
            {tab === t.id && (
              <motion.span layoutId="revision-tab" className="absolute inset-x-2 -bottom-px h-0.5 gradient-brand" />
            )}
          </button>
        ))}
      </div>

      {tab === 'flashcards' && <FlashcardDeck subject={subject} />}
      {tab === 'community-flashcards' && <CommunityFlashcards subject={subject} />}
      {tab === 'mistakes' && <MistakesList subject={subject} />}
      {tab === 'notes' && <SummaryNotes subject={subject} />}
      {tab === 'community-notes' && <CommunityNotes subject={subject} />}
    </div>
  )
}

function FlashcardDeck({ subject }: { subject: Subject }) {
  const deck = useMemo(() => {
    const subjectCards = flashcards.filter((c) => c.subject === subject)
    return subjectCards.length ? subjectCards : flashcards
  }, [subject])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = deck[index % deck.length]

  function next() {
    setFlipped(false)
    setIndex((i) => (i + 1) % deck.length)
  }

  return (
    <div className="flex flex-col items-center gap-5 py-4">
      <button
        onClick={() => setFlipped((f) => !f)}
        className="app-card relative h-64 w-full max-w-md cursor-pointer p-8 [perspective:1200px] sm:h-72"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center [backface-visibility:hidden]">
            <span className="badge !cursor-default border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{card.topic}</span>
            <p className="font-display text-lg font-semibold text-white">{card.front}</p>
            <p className="mt-2 text-xs text-slate-500">Tap to reveal answer</p>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-base leading-relaxed text-slate-200">{card.back}</p>
          </div>
        </motion.div>
      </button>

      <div className="flex items-center gap-3">
        <span className="stat-num text-sm text-slate-400">
          {(index % deck.length) + 1} / {deck.length}
        </span>
        <button onClick={next} className="btn-primary">
          <RefreshIcon className="h-4 w-4" /> Next card
        </button>
      </div>
    </div>
  )
}

function MistakesList({ subject }: { subject: Subject }) {
  const mistakes = commonMistakes[subject]
  return (
    <div className="app-card flex flex-col gap-3 p-6">
      <h2 className="font-display font-semibold text-white">Common mistakes in {subject}</h2>
      <ul className="flex flex-col gap-2">
        {mistakes.map((m) => (
          <li key={m} className="flex items-start gap-2 rounded-lg border border-brand-yellow/20 bg-brand-yellow/10 px-3 py-2 text-sm text-brand-yellow">
            <span className="mt-0.5">⚠</span> {m}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SummaryNotes({ subject }: { subject: Subject }) {
  const topics = subjectTopics[subject]
  const fullText = useMemo(
    () =>
      `Focus your revision on ${topics.join(', ')}. For ${subject}, examiners consistently reward answers that use precise command-word language, show full working, and directly reference the source material or formula sheet. Aim to practise at least one past-paper question per topic this week, prioritising ${topics[topics.length - 1]} where mastery tends to be lowest.`,
    [subject, topics],
  )
  const [typed, setTyped] = useState('')
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    setTyped('')
  }, [subject])

  function generate() {
    setGenerating(true)
    setTyped('')
    let i = 0
    const id = window.setInterval(() => {
      i += 3
      setTyped(fullText.slice(0, i))
      if (i >= fullText.length) {
        window.clearInterval(id)
        setGenerating(false)
      }
    }, 12)
  }

  return (
    <div className="app-card flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display flex items-center gap-1.5 font-semibold text-white">
          <SparklesIcon className="h-4 w-4 text-brand-purple" /> AI summary notes — {subject}
        </h2>
        <button onClick={generate} disabled={generating} className="btn-primary">
          {generating ? 'Writing…' : 'Generate summary'}
        </button>
      </div>
      <div className="min-h-[120px] rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-200">
        {typed || <span className="text-slate-500">Click "Generate summary" for an AI-style revision note.</span>}
        {generating && <span className="animate-pulse">▍</span>}
      </div>
    </div>
  )
}

function AttachmentThumbs({ attachments }: { attachments: Attachment[] }) {
  if (attachments.length === 0) return null
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {attachments.map((a) =>
        a.kind === 'image' ? (
          <img key={a.id} src={a.dataUrl} alt={a.name} className="h-16 w-16 rounded-lg object-cover" />
        ) : (
          <a
            key={a.id}
            href={a.dataUrl}
            download={a.name}
            className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-slate-200"
          >
            <FileIcon className="h-5 w-5" />
            <span className="max-w-[56px] truncate text-[9px]">{a.name}</span>
          </a>
        ),
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: 'pending' | 'approved' | 'rejected' }) {
  if (status === 'approved') return <span className="badge border-emerald-400/25 bg-emerald-400/10 text-emerald-300">Approved</span>
  if (status === 'rejected') return <span className="badge border-rose-400/25 bg-rose-400/10 text-rose-300">Rejected</span>
  return <span className="badge border-brand-yellow/25 bg-brand-yellow/10 text-brand-yellow">Pending review</span>
}

function CommunityFlashcards({ subject }: { subject: Subject }) {
  const { approvedFlashcards, myFlashcards, submitFlashcard } = useCommunity()
  const [showForm, setShowForm] = useState(false)
  const [topic, setTopic] = useState('')
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [attachments, setAttachments] = useState<Attachment[]>([])

  const approved = approvedFlashcards(subject)
  const mine = myFlashcards()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!topic.trim() || !front.trim() || !back.trim()) return
    submitFlashcard({ subject, topic: topic.trim(), front: front.trim(), back: back.trim(), attachments })
    setTopic('')
    setFront('')
    setBack('')
    setAttachments([])
    setShowForm(false)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-sm text-slate-400">
          <UsersIcon className="h-4 w-4" /> Shared by other students — checked by the mod team before going public.
        </p>
        <button onClick={() => setShowForm((s) => !s)} className="btn-primary !py-2 text-sm">
          {showForm ? 'Cancel' : 'Share a flashcard'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="app-card flex flex-col gap-3 p-5">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            placeholder={`Topic (e.g. a ${subject} topic)`}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <textarea
            value={front}
            onChange={(e) => setFront(e.target.value)}
            required
            rows={2}
            placeholder="Front — the question"
            className="resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <textarea
            value={back}
            onChange={(e) => setBack(e.target.value)}
            required
            rows={2}
            placeholder="Back — the answer"
            className="resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <AttachmentPicker attachments={attachments} onChange={setAttachments} />
          <button type="submit" className="btn-primary w-fit">
            Submit for review
          </button>
        </form>
      )}

      {mine.length > 0 && (
        <div className="app-card flex flex-col gap-2 p-5">
          <p className="text-sm font-semibold text-slate-300">My submissions</p>
          {mine.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
              <span className="truncate text-slate-200">{c.front}</span>
              <StatusBadge status={c.status} />
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {approved.map((c) => (
          <div key={c.id} className="app-card p-4">
            <div className="flex items-center justify-between">
              <span className="badge border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{c.topic}</span>
              <span className="text-xs text-slate-500">@{c.authorUsername}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white">{c.front}</p>
            <p className="mt-1 text-sm text-slate-400">{c.back}</p>
            <AttachmentThumbs attachments={c.attachments} />
          </div>
        ))}
        {approved.length === 0 && <p className="text-sm text-slate-500">No shared flashcards for {subject} yet — be the first!</p>}
      </div>
    </div>
  )
}

function CommunityNotes({ subject }: { subject: Subject }) {
  const { approvedNotes, myNotes, submitNote } = useCommunity()
  const [showForm, setShowForm] = useState(false)
  const [topic, setTopic] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [attachments, setAttachments] = useState<Attachment[]>([])

  const approved = approvedNotes(subject)
  const mine = myNotes()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!topic.trim() || !title.trim() || !body.trim()) return
    submitNote({ subject, topic: topic.trim(), title: title.trim(), body: body.trim(), attachments })
    setTopic('')
    setTitle('')
    setBody('')
    setAttachments([])
    setShowForm(false)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-sm text-slate-400">
          <UsersIcon className="h-4 w-4" /> Shared notes — checked by the mod team before going public.
        </p>
        <button onClick={() => setShowForm((s) => !s)} className="btn-primary !py-2 text-sm">
          {showForm ? 'Cancel' : 'Share a note'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="app-card flex flex-col gap-3 p-5">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            placeholder={`Topic (e.g. a ${subject} topic)`}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Note title"
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={4}
            placeholder="Write your note…"
            className="resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
          />
          <AttachmentPicker attachments={attachments} onChange={setAttachments} />
          <button type="submit" className="btn-primary w-fit">
            Submit for review
          </button>
        </form>
      )}

      {mine.length > 0 && (
        <div className="app-card flex flex-col gap-2 p-5">
          <p className="text-sm font-semibold text-slate-300">My submissions</p>
          {mine.map((n) => (
            <div key={n.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
              <span className="truncate text-slate-200">{n.title}</span>
              <StatusBadge status={n.status} />
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {approved.map((n) => (
          <div key={n.id} className="app-card p-4">
            <div className="flex items-center justify-between">
              <span className="badge border-brand-blue/30 bg-brand-blue/10 text-brand-blue">{n.topic}</span>
              <span className="text-xs text-slate-500">@{n.authorUsername}</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-white">{n.title}</p>
            <p className="mt-1 text-sm text-slate-400">{n.body}</p>
            <AttachmentThumbs attachments={n.attachments} />
          </div>
        ))}
        {approved.length === 0 && <p className="text-sm text-slate-500">No shared notes for {subject} yet — be the first!</p>}
      </div>
    </div>
  )
}
