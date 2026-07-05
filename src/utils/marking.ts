import type { AnswerBlock, MarkingBreakdownItem, MarkingResult, Question } from '../types'

const STOPWORDS = new Set([
  'the', 'a', 'an', 'to', 'of', 'and', 'in', 'for', 'with', 'on', 'is', 'are',
  'that', 'this', 'states', 'correctly', 'correct', 'identifies', 'describes',
  'explains', 'uses', 'calculates', 'provides', 'reaches', 'considers', 'draws',
  'gives', 'final', 'their', 'from', 'into', 'per', 'or', 'as', 'be', 'each',
])

function keywordsOf(label: string): string[] {
  return label
    .toLowerCase()
    .replace(/[().,'"]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w))
}

function hashString(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

function numbersOf(text: string): Set<string> {
  return new Set(text.match(/\d+(\.\d+)?/g) ?? [])
}

const FINAL_ANSWER_HINTS = /correct|final|calculat|substitut|answer/i

export function simulateMarking(question: Question, blocks: AnswerBlock[]): MarkingResult {
  const answerText = blocks
    .map((b) => b.content)
    .join(' ')
    .trim()
  const lower = answerText.toLowerCase()
  const tokens = lower.split(/[^a-z0-9.]+/).filter(Boolean)
  const words = new Set(tokens)
  const wordCount = tokens.length

  // A numeric match (e.g. the student's calculated value appears in the model
  // answer) is strong evidence the working is right even with no prose overlap.
  const numericOverlap = [...numbersOf(question.modelAnswer)].some((n) => numbersOf(lower).has(n))

  const pointCount = question.markingScheme.length || 1
  const perPoint = question.marks / pointCount

  let totalScore = 0
  const breakdown: MarkingBreakdownItem[] = question.markingScheme.map((mp) => {
    const keyTerms = keywordsOf(mp.label)
    const matches = keyTerms.filter((k) => words.has(k)).length
    const ratio = keyTerms.length ? matches / keyTerms.length : 0

    let status: MarkingBreakdownItem['status']
    if (wordCount === 0) {
      status = 'missing'
    } else if (ratio >= 0.5) {
      status = 'correct'
    } else if (ratio > 0) {
      status = 'partial'
    } else if (numericOverlap && FINAL_ANSWER_HINTS.test(mp.label)) {
      status = 'correct'
    } else {
      const effortRoll = hashString(mp.id + lower.slice(0, 24)) % 100
      const effortBonus = Math.min(wordCount * 9, 80) // a short but substantive answer still earns credit
      status = effortRoll < effortBonus ? 'partial' : 'missing'
    }

    if (status === 'correct') totalScore += perPoint
    else if (status === 'partial') totalScore += perPoint * 0.5

    return { pointId: mp.id, label: mp.label, status }
  })

  const score = Math.min(question.marks, Math.round(totalScore))
  const correctCount = breakdown.filter((b) => b.status === 'correct').length
  const partialCount = breakdown.filter((b) => b.status === 'partial').length
  const missingCount = breakdown.filter((b) => b.status === 'missing').length

  let feedback: string
  if (wordCount === 0) {
    feedback = `You didn't submit an answer for this question. Aim to address all ${pointCount} marking points — start with the key definition or formula, then build up your reasoning.`
  } else if (missingCount === 0) {
    feedback = `Excellent work — you've hit every marking point. Your answer is well structured and covers the required depth for ${question.marks} marks.`
  } else if (correctCount >= missingCount) {
    feedback = `Good progress — you covered ${correctCount} of ${pointCount} points solidly. Focus on the missing point(s) below, and try to use more precise SQA command-word language.`
  } else {
    feedback = `There's a good foundation here, but ${missingCount} of ${pointCount} points are missing. Compare your answer with the model answer below and note the specific terminology used.`
  }

  return {
    questionId: question.id,
    score,
    maxScore: question.marks,
    breakdown,
    modelAnswer: question.modelAnswer,
    feedback,
  }
}
