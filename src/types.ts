export type Level = 'National 5' | 'Higher' | 'Advanced Higher'

export type Subject =
  | 'Maths'
  | 'English'
  | 'Physics'
  | 'Chemistry'
  | 'Biology'
  | 'History'
  | 'Modern Studies'
  | 'Computing Science'

export interface Paper {
  id: string
  subject: Subject
  level: Level
  year: number
  title: string
  totalMarks: number
  durationMins: number
  questionIds: string[]
  aiGenerated?: boolean
  topics?: string[]
  difficulty?: number
}

export interface MarkPoint {
  id: string
  label: string
}

export interface Question {
  id: string
  paperId: string
  number: number
  topic: string
  text: string
  marks: number
  hint: string
  markingScheme: MarkPoint[]
  modelAnswer: string
}

export type AnswerBlockType = 'paragraph' | 'keypoint' | 'formula'

export interface AnswerBlock {
  id: string
  type: AnswerBlockType
  content: string
}

export type MarkPointStatus = 'correct' | 'partial' | 'missing'

export interface MarkingBreakdownItem {
  pointId: string
  label: string
  status: MarkPointStatus
}

export interface MarkingResult {
  questionId: string
  score: number
  maxScore: number
  breakdown: MarkingBreakdownItem[]
  modelAnswer: string
  feedback: string
}

export interface TopicMastery {
  subject: Subject
  topic: string
  mastery: number // 0-100
  questionsAttempted: number
}

export interface ProgressStats {
  streakDays: number
  gradeEstimate: string
  topicMastery: TopicMastery[]
  weakTopics: string[]
}

export interface Flashcard {
  id: string
  subject: Subject
  topic: string
  front: string
  back: string
}

export type AvatarType = 'initials' | 'preset' | 'upload'

export interface Avatar {
  type: AvatarType
  value: string // preset id, or a data URL for uploads, unused for 'initials'
}

export interface CalendarEvent {
  id: string
  date: string // yyyy-mm-dd
  title: string
  subject?: Subject
  color: string
}

export interface AuthUser {
  id: string
  username: string
  homeLevel: Level
  subjects: Subject[]
  hasOnboarded: boolean
  avatar: Avatar
  twoFactorEnabled: boolean
  twoFactorSecret: string
  xpTotal: number
  questionsAnswered: number
  streakDays: number
  lastActiveDate: string | null
  joinedAt: string
  customEvents: CalendarEvent[]
}

export interface StoredAccount {
  user: AuthUser
  passwordHash: string
}

export interface LeaderboardEntry {
  id: string
  username: string
  level: Level
  xpTotal: number
  streakDays: number
  questionsAnswered: number
  isCurrentUser?: boolean
}

export type LeaderboardFilter = 'xp' | 'streak' | 'questions'

export interface ExamEvent {
  id: string
  subject: Subject
  level: Level
  date: string // yyyy-mm-dd
}

export type ModerationStatus = 'pending' | 'approved' | 'rejected'

export interface Attachment {
  id: string
  name: string
  kind: 'image' | 'pdf'
  dataUrl: string
}

export interface CommunityFlashcard {
  id: string
  authorUsername: string
  subject: Subject
  topic: string
  front: string
  back: string
  attachments: Attachment[]
  status: ModerationStatus
  createdAt: string
}

export interface CommunityNote {
  id: string
  authorUsername: string
  subject: Subject
  topic: string
  title: string
  body: string
  attachments: Attachment[]
  status: ModerationStatus
  createdAt: string
}

export interface TeamSocials {
  github?: string
  discord?: string
  website?: string
}

export interface TeamMember {
  name: string
  role: string
  comment?: string
  status?: 'online' | 'offline'
  avatarPreset?: string
  socials?: TeamSocials
}

export interface TeamSection {
  section: string
  description?: string
  members: TeamMember[]
}

export interface CreditEntry {
  label: string
  detail: string
}
