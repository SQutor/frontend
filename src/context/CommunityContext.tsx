import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Attachment, CommunityFlashcard, CommunityNote, Subject } from '../types'
import { communityFlashcardSeed, communityNoteSeed } from '../data/communitySeed'
import { useAuth } from './AuthContext'

const STORAGE_KEY = 'sqa-tutor-community'

interface CommunityStore {
  flashcards: CommunityFlashcard[]
  notes: CommunityNote[]
}

function loadStore(): CommunityStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as CommunityStore
  } catch {
    // fall through to seed
  }
  return { flashcards: communityFlashcardSeed, notes: communityNoteSeed }
}

interface CommunityState {
  approvedFlashcards: (subject?: Subject) => CommunityFlashcard[]
  approvedNotes: (subject?: Subject) => CommunityNote[]
  myFlashcards: () => CommunityFlashcard[]
  myNotes: () => CommunityNote[]
  submitFlashcard: (input: {
    subject: Subject
    topic: string
    front: string
    back: string
    attachments: Attachment[]
  }) => void
  submitNote: (input: {
    subject: Subject
    topic: string
    title: string
    body: string
    attachments: Attachment[]
  }) => void
}

const CommunityContext = createContext<CommunityState | null>(null)

export function CommunityProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth()
  const [store, setStore] = useState<CommunityStore>(() => loadStore())

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(store)), [store])

  const approvedFlashcards = useCallback<CommunityState['approvedFlashcards']>(
    (subject) =>
      store.flashcards
        .filter((f) => f.status === 'approved' && (!subject || f.subject === subject))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [store.flashcards],
  )

  const approvedNotes = useCallback<CommunityState['approvedNotes']>(
    (subject) =>
      store.notes
        .filter((n) => n.status === 'approved' && (!subject || n.subject === subject))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [store.notes],
  )

  const myFlashcards = useCallback<CommunityState['myFlashcards']>(() => {
    if (!currentUser) return []
    return store.flashcards
      .filter((f) => f.authorUsername.toLowerCase() === currentUser.username.toLowerCase())
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [store.flashcards, currentUser])

  const myNotes = useCallback<CommunityState['myNotes']>(() => {
    if (!currentUser) return []
    return store.notes
      .filter((n) => n.authorUsername.toLowerCase() === currentUser.username.toLowerCase())
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }, [store.notes, currentUser])

  const submitFlashcard = useCallback<CommunityState['submitFlashcard']>(
    (input) => {
      if (!currentUser) return
      const card: CommunityFlashcard = {
        id: crypto.randomUUID(),
        authorUsername: currentUser.username,
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...input,
      }
      setStore((prev) => ({ ...prev, flashcards: [card, ...prev.flashcards] }))
    },
    [currentUser],
  )

  const submitNote = useCallback<CommunityState['submitNote']>(
    (input) => {
      if (!currentUser) return
      const note: CommunityNote = {
        id: crypto.randomUUID(),
        authorUsername: currentUser.username,
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...input,
      }
      setStore((prev) => ({ ...prev, notes: [note, ...prev.notes] }))
    },
    [currentUser],
  )

  const value = useMemo<CommunityState>(
    () => ({ approvedFlashcards, approvedNotes, myFlashcards, myNotes, submitFlashcard, submitNote }),
    [approvedFlashcards, approvedNotes, myFlashcards, myNotes, submitFlashcard, submitNote],
  )

  return <CommunityContext.Provider value={value}>{children}</CommunityContext.Provider>
}

export function useCommunity() {
  const ctx = useContext(CommunityContext)
  if (!ctx) throw new Error('useCommunity must be used within CommunityProvider')
  return ctx
}
