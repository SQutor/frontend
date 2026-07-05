import type { Level, Paper, Question, Subject } from '../types'
import { questionBank } from './questionBank'

const levels: Level[] = ['National 5', 'Higher', 'Advanced Higher']
const years = [2022, 2023, 2024]

function slug(...parts: (string | number)[]) {
  return parts.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

function buildLibrary(): { papers: Paper[]; questions: Question[] } {
  const papers: Paper[] = []
  const questions: Question[] = []

  ;(Object.keys(questionBank) as Subject[]).forEach((subject) => {
    const bank = questionBank[subject]
    levels.forEach((level, levelIdx) => {
      years.forEach((year, yearIdx) => {
        const paperId = slug('paper', subject, level, year)
        const offset = (levelIdx + yearIdx) % bank.length
        const count = Math.min(bank.length, subject === 'History' || subject === 'Modern Studies' ? 1 : 4)
        const picked = Array.from({ length: count }, (_, i) => bank[(offset + i) % bank.length])

        const questionIds: string[] = []
        picked.forEach((template, qIdx) => {
          const qId = slug(paperId, 'q', qIdx + 1)
          questionIds.push(qId)
          questions.push({
            id: qId,
            paperId,
            number: qIdx + 1,
            topic: template.topic,
            text: template.text,
            marks: template.marks,
            hint: template.hint,
            markingScheme: template.markingScheme.map((label, i) => ({
              id: slug(qId, 'mp', i + 1),
              label,
            })),
            modelAnswer: template.modelAnswer,
          })
        })

        const totalMarks = questionIds.reduce((sum, id) => sum + questions.find((q) => q.id === id)!.marks, 0)

        papers.push({
          id: paperId,
          subject,
          level,
          year,
          title: `${subject} ${level} ${year}`,
          totalMarks,
          durationMins: level === 'National 5' ? 60 : level === 'Higher' ? 90 : 120,
          questionIds,
        })
      })
    })
  })

  return { papers, questions }
}

const { papers: builtPapers, questions: builtQuestions } = buildLibrary()

export const papers: Paper[] = builtPapers
export const questions: Question[] = builtQuestions

export const questionsById: Record<string, Question> = Object.fromEntries(
  questions.map((q) => [q.id, q]),
)

export function getPaper(id: string): Paper | undefined {
  return papers.find((p) => p.id === id)
}

export function getQuestionsForPaper(paperId: string): Question[] {
  const paper = getPaper(paperId)
  if (!paper) return []
  return paper.questionIds.map((id) => questionsById[id]).filter(Boolean)
}

export const subjects: Subject[] = Object.keys(questionBank) as Subject[]
export { levels, years }
