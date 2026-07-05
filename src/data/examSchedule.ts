import type { ExamEvent, Level, Subject } from '../types'
import { levels, subjects } from './papers'

function hashOf(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

function buildSchedule(): ExamEvent[] {
  const now = new Date()
  const events: ExamEvent[] = []
  subjects.forEach((subject) => {
    levels.forEach((level) => {
      const dayOffset = 18 + (hashOf(subject + level) % 105) // 18-122 days out
      const date = new Date(now)
      date.setDate(date.getDate() + dayOffset)
      events.push({
        id: `exam-${subject}-${level}`,
        subject,
        level,
        date: date.toISOString().slice(0, 10),
      })
    })
  })
  return events
}

export const examSchedule: ExamEvent[] = buildSchedule()

export interface UpcomingExam extends ExamEvent {
  daysLeft: number
}

export function upcomingExamsFor(userSubjects: Subject[], level: Level): UpcomingExam[] {
  const pool = userSubjects.length
    ? examSchedule.filter((e) => userSubjects.includes(e.subject) && e.level === level)
    : examSchedule.filter((e) => e.level === level)

  const todayMidnight = new Date()
  todayMidnight.setHours(0, 0, 0, 0)

  return pool
    .map((e) => ({
      ...e,
      daysLeft: Math.round((new Date(e.date).getTime() - todayMidnight.getTime()) / 86_400_000),
    }))
    .filter((e) => e.daysLeft >= 0)
    .sort((a, b) => a.daysLeft - b.daysLeft)
}
