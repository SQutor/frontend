import type { Paper, Question, Subject } from '../types'
import { questionBank } from '../data/questionBank'

let generatedCounter = 0

export interface GeneratorParams {
  subject: Subject
  level: Paper['level']
  difficulty: number // 1-5
  topics: string[] // empty = all topics
}

function slug(...parts: (string | number)[]) {
  return parts.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export function generatePaper(params: GeneratorParams): { paper: Paper; questions: Question[] } {
  generatedCounter += 1
  const bank = questionBank[params.subject]
  const pool = params.topics.length
    ? bank.filter((q) => params.topics.includes(q.topic))
    : bank
  const source = pool.length ? pool : bank

  const questionCount = Math.min(source.length, 3 + Math.round(params.difficulty / 2))
  const paperId = slug('ai-paper', params.subject, params.level, Date.now(), generatedCounter)

  const difficultyMultiplier = 0.85 + params.difficulty * 0.08

  const questions: Question[] = Array.from({ length: questionCount }, (_, i) => {
    const template = source[i % source.length]
    const qId = slug(paperId, 'q', i + 1)
    const marks = Math.max(2, Math.round(template.marks * difficultyMultiplier))
    return {
      id: qId,
      paperId,
      number: i + 1,
      topic: template.topic,
      text: template.text,
      marks,
      hint: template.hint,
      markingScheme: template.markingScheme.map((label, mi) => ({
        id: slug(qId, 'mp', mi + 1),
        label,
      })),
      modelAnswer: template.modelAnswer,
    }
  })

  const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0)

  const paper: Paper = {
    id: paperId,
    subject: params.subject,
    level: params.level,
    year: new Date().getFullYear(),
    title: `AI Generated: ${params.subject} ${params.level}`,
    totalMarks,
    durationMins: Math.round(totalMarks * 1.5),
    questionIds: questions.map((q) => q.id),
    aiGenerated: true,
    topics: params.topics.length ? params.topics : ['Mixed topics'],
    difficulty: params.difficulty,
  }

  return { paper, questions }
}
