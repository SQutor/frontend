import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { AnswerBlock, MarkingResult, Paper, ProgressStats, Question } from '../types'
import { getPaper as getStaticPaper, getQuestionsForPaper, questionsById } from '../data/papers'
import { initialProgress } from '../data/progress'
import { simulateMarking } from '../utils/marking'

interface SessionState {
  getPaper: (id: string) => Paper | undefined
  getQuestions: (paperId: string) => Question[]
  getQuestion: (id: string) => Question | undefined
  addGeneratedPaper: (paper: Paper, questions: Question[]) => void
  answers: Record<string, AnswerBlock[]>
  setAnswerBlocks: (questionId: string, blocks: AnswerBlock[]) => void
  markingResults: Record<string, MarkingResult>
  submitAnswer: (questionId: string) => MarkingResult
  resetAnswer: (questionId: string) => void
  progress: ProgressStats
}

const SessionContext = createContext<SessionState | null>(null)

export function SessionProvider({ children }: { children: ReactNode }) {
  const [generatedPapers, setGeneratedPapers] = useState<Record<string, Paper>>({})
  const [generatedQuestions, setGeneratedQuestions] = useState<Record<string, Question>>({})
  const [answers, setAnswers] = useState<Record<string, AnswerBlock[]>>({})
  const [markingResults, setMarkingResults] = useState<Record<string, MarkingResult>>({})
  const [progress, setProgress] = useState<ProgressStats>(initialProgress)

  const getPaper = useCallback(
    (id: string) => generatedPapers[id] ?? getStaticPaper(id),
    [generatedPapers],
  )

  const getQuestion = useCallback(
    (id: string) => generatedQuestions[id] ?? questionsById[id],
    [generatedQuestions],
  )

  const getQuestions = useCallback(
    (paperId: string) => {
      const paper = getPaper(paperId)
      if (!paper) return []
      if (generatedPapers[paperId]) {
        return paper.questionIds.map((id) => generatedQuestions[id]).filter(Boolean)
      }
      return getQuestionsForPaper(paperId)
    },
    [getPaper, generatedPapers, generatedQuestions],
  )

  const addGeneratedPaper = useCallback((paper: Paper, questions: Question[]) => {
    setGeneratedPapers((prev) => ({ ...prev, [paper.id]: paper }))
    setGeneratedQuestions((prev) => {
      const next = { ...prev }
      questions.forEach((q) => {
        next[q.id] = q
      })
      return next
    })
  }, [])

  const setAnswerBlocks = useCallback((questionId: string, blocks: AnswerBlock[]) => {
    setAnswers((prev) => ({ ...prev, [questionId]: blocks }))
  }, [])

  const submitAnswer = useCallback(
    (questionId: string) => {
      const question = getQuestion(questionId)
      if (!question) throw new Error(`Unknown question: ${questionId}`)
      const blocks = answers[questionId] ?? []
      const result = simulateMarking(question, blocks)
      setMarkingResults((prev) => ({ ...prev, [questionId]: result }))

      setProgress((prev) => {
        const pct = result.maxScore ? result.score / result.maxScore : 0
        const delta = Math.round((pct - 0.5) * 6)
        const topicMastery = prev.topicMastery.map((tm) =>
          tm.subject === question.paperId.split('-')[0] || tm.topic === question.topic
            ? {
                ...tm,
                mastery: Math.max(0, Math.min(100, tm.mastery + delta)),
                questionsAttempted: tm.questionsAttempted + 1,
              }
            : tm,
        )
        return { ...prev, topicMastery }
      })

      return result
    },
    [answers, getQuestion],
  )

  const resetAnswer = useCallback((questionId: string) => {
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[questionId]
      return next
    })
    setMarkingResults((prev) => {
      const next = { ...prev }
      delete next[questionId]
      return next
    })
  }, [])

  const value = useMemo<SessionState>(
    () => ({
      getPaper,
      getQuestions,
      getQuestion,
      addGeneratedPaper,
      answers,
      setAnswerBlocks,
      markingResults,
      submitAnswer,
      resetAnswer,
      progress,
    }),
    [getPaper, getQuestions, getQuestion, addGeneratedPaper, answers, setAnswerBlocks, markingResults, submitAnswer, resetAnswer, progress],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used within SessionProvider')
  return ctx
}
