import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AuthUser, Avatar, CalendarEvent, Level, StoredAccount, Subject } from '../types'
import { generateTwoFactorSecret, hashPassword } from '../utils/hash'

const ACCOUNTS_KEY = 'sqa-tutor-accounts'
const SESSION_KEY = 'sqa-tutor-session'

// Fills in defaults for any fields missing from accounts saved by an older
// version of the schema, so stale localStorage data never crashes a render
// that assumes a field (e.g. subjects, avatar, customEvents) exists.
function normalizeUser(user: Partial<AuthUser> & Pick<AuthUser, 'id' | 'username'>): AuthUser {
  return {
    id: user.id,
    username: user.username,
    homeLevel: user.homeLevel ?? 'Higher',
    subjects: user.subjects ?? [],
    hasOnboarded: user.hasOnboarded ?? true,
    avatar: user.avatar ?? { type: 'initials', value: '' },
    twoFactorEnabled: user.twoFactorEnabled ?? false,
    twoFactorSecret: user.twoFactorSecret ?? generateTwoFactorSecret(),
    xpTotal: user.xpTotal ?? 0,
    questionsAnswered: user.questionsAnswered ?? 0,
    streakDays: user.streakDays ?? 0,
    lastActiveDate: user.lastActiveDate ?? null,
    joinedAt: user.joinedAt ?? new Date().toISOString(),
    customEvents: user.customEvents ?? [],
  }
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StoredAccount[]
    return parsed.map((a) => ({ ...a, user: normalizeUser(a.user) }))
  } catch {
    return []
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

function todayKey(): string {
  return new Date().toDateString()
}

function bumpStreak(user: AuthUser): AuthUser {
  const today = todayKey()
  if (user.lastActiveDate === today) return user
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const wasYesterday = user.lastActiveDate === yesterday.toDateString()
  return {
    ...user,
    streakDays: user.lastActiveDate === null ? 1 : wasYesterday ? user.streakDays + 1 : 1,
    lastActiveDate: today,
  }
}

type AuthResult = { ok: true } | { ok: false; error: string }
type LoginResult = { ok: true; requiresTwoFactor: boolean } | { ok: false; error: string }

interface AuthState {
  currentUser: AuthUser | null
  pendingUser: AuthUser | null
  signup: (username: string, password: string) => Promise<AuthResult>
  login: (username: string, password: string) => Promise<LoginResult>
  verifyTwoFactorCode: (code: string) => AuthResult
  cancelPendingAuth: () => void
  logout: () => void
  addXp: (amount: number) => void
  recordQuestionAnswered: (xpGained: number) => void
  completeOnboarding: (homeLevel: Level, subjects: Subject[]) => void
  updateStudyDetails: (homeLevel: Level, subjects: Subject[]) => void
  updateAvatar: (avatar: Avatar) => void
  confirmEnableTwoFactor: (secret: string, code: string) => AuthResult
  disableTwoFactor: () => void
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void
  removeCalendarEvent: (eventId: string) => void
  getAccountByUsername: (username: string) => AuthUser | null
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<StoredAccount[]>(() => loadAccounts())
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : localStorage.getItem(SESSION_KEY),
  )
  const [pendingUser, setPendingUser] = useState<AuthUser | null>(null)

  useEffect(() => saveAccounts(accounts), [accounts])

  useEffect(() => {
    if (currentUserId) localStorage.setItem(SESSION_KEY, currentUserId)
    else localStorage.removeItem(SESSION_KEY)
  }, [currentUserId])

  const currentUser = useMemo(
    () => accounts.find((a) => a.user.id === currentUserId)?.user ?? null,
    [accounts, currentUserId],
  )

  const updateUser = useCallback((userId: string, updater: (u: AuthUser) => AuthUser) => {
    setAccounts((prev) => prev.map((a) => (a.user.id === userId ? { ...a, user: updater(a.user) } : a)))
  }, [])

  const signup = useCallback<AuthState['signup']>(
    async (username, password) => {
      const clean = username.trim()
      if (clean.length < 3) return { ok: false, error: 'Username must be at least 3 characters.' }
      if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' }
      if (accounts.some((a) => a.user.username.toLowerCase() === clean.toLowerCase())) {
        return { ok: false, error: 'That username is already taken.' }
      }

      const passwordHash = await hashPassword(password)
      const newUser: AuthUser = {
        id: crypto.randomUUID(),
        username: clean,
        homeLevel: 'Higher',
        subjects: [],
        hasOnboarded: false,
        avatar: { type: 'initials', value: '' },
        twoFactorEnabled: false,
        twoFactorSecret: generateTwoFactorSecret(),
        xpTotal: 0,
        questionsAnswered: 0,
        streakDays: 0,
        lastActiveDate: null,
        joinedAt: new Date().toISOString(),
        customEvents: [],
      }
      setAccounts((prev) => [...prev, { user: newUser, passwordHash }])
      const withStreak = bumpStreak(newUser)
      setAccounts((prev) => prev.map((a) => (a.user.id === newUser.id ? { ...a, user: withStreak } : a)))
      setCurrentUserId(newUser.id)
      return { ok: true }
    },
    [accounts],
  )

  const completeLogin = useCallback(
    (user: AuthUser) => {
      updateUser(user.id, (u) => bumpStreak(u))
      setCurrentUserId(user.id)
      setPendingUser(null)
    },
    [updateUser],
  )

  const login = useCallback<AuthState['login']>(
    async (username, password) => {
      const clean = username.trim()
      const account = accounts.find((a) => a.user.username.toLowerCase() === clean.toLowerCase())
      if (!account) return { ok: false, error: 'No account found with that username.' }
      const passwordHash = await hashPassword(password)
      if (passwordHash !== account.passwordHash) return { ok: false, error: 'Incorrect password.' }

      if (account.user.twoFactorEnabled) {
        setPendingUser(account.user)
        return { ok: true, requiresTwoFactor: true }
      }
      completeLogin(account.user)
      return { ok: true, requiresTwoFactor: false }
    },
    [accounts, completeLogin],
  )

  const verifyTwoFactorCode = useCallback<AuthState['verifyTwoFactorCode']>(
    (code) => {
      if (!pendingUser) return { ok: false, error: 'No login in progress.' }
      if (!/^\d{6}$/.test(code.trim())) return { ok: false, error: 'Enter the 6-digit code from your app.' }
      completeLogin(pendingUser)
      return { ok: true }
    },
    [pendingUser, completeLogin],
  )

  const cancelPendingAuth = useCallback(() => setPendingUser(null), [])

  const logout = useCallback(() => setCurrentUserId(null), [])

  const addXp = useCallback(
    (amount: number) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({ ...u, xpTotal: u.xpTotal + amount }))
    },
    [currentUserId, updateUser],
  )

  const recordQuestionAnswered = useCallback(
    (xpGained: number) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => bumpStreak({ ...u, xpTotal: u.xpTotal + xpGained, questionsAnswered: u.questionsAnswered + 1 }))
    },
    [currentUserId, updateUser],
  )

  const completeOnboarding = useCallback<AuthState['completeOnboarding']>(
    (homeLevel, subjects) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({ ...u, homeLevel, subjects, hasOnboarded: true }))
    },
    [currentUserId, updateUser],
  )

  const updateStudyDetails = useCallback<AuthState['updateStudyDetails']>(
    (homeLevel, subjects) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({ ...u, homeLevel, subjects }))
    },
    [currentUserId, updateUser],
  )

  const updateAvatar = useCallback<AuthState['updateAvatar']>(
    (avatar) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({ ...u, avatar }))
    },
    [currentUserId, updateUser],
  )

  const confirmEnableTwoFactor = useCallback<AuthState['confirmEnableTwoFactor']>(
    (secret, code) => {
      if (!currentUserId) return { ok: false, error: 'No 2FA setup in progress.' }
      if (!/^\d{6}$/.test(code.trim())) return { ok: false, error: 'Enter the 6-digit code from your app.' }
      updateUser(currentUserId, (u) => ({ ...u, twoFactorEnabled: true, twoFactorSecret: secret }))
      return { ok: true }
    },
    [currentUserId, updateUser],
  )

  const disableTwoFactor = useCallback(() => {
    if (!currentUserId) return
    updateUser(currentUserId, (u) => ({ ...u, twoFactorEnabled: false }))
  }, [currentUserId, updateUser])

  const addCalendarEvent = useCallback<AuthState['addCalendarEvent']>(
    (event) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({
        ...u,
        customEvents: [...u.customEvents, { ...event, id: crypto.randomUUID() }],
      }))
    },
    [currentUserId, updateUser],
  )

  const removeCalendarEvent = useCallback<AuthState['removeCalendarEvent']>(
    (eventId) => {
      if (!currentUserId) return
      updateUser(currentUserId, (u) => ({ ...u, customEvents: u.customEvents.filter((e) => e.id !== eventId) }))
    },
    [currentUserId, updateUser],
  )

  const getAccountByUsername = useCallback<AuthState['getAccountByUsername']>(
    (username) => accounts.find((a) => a.user.username.toLowerCase() === username.toLowerCase())?.user ?? null,
    [accounts],
  )

  const value = useMemo<AuthState>(
    () => ({
      currentUser,
      pendingUser,
      signup,
      login,
      verifyTwoFactorCode,
      cancelPendingAuth,
      logout,
      addXp,
      recordQuestionAnswered,
      completeOnboarding,
      updateStudyDetails,
      updateAvatar,
      confirmEnableTwoFactor,
      disableTwoFactor,
      addCalendarEvent,
      removeCalendarEvent,
      getAccountByUsername,
    }),
    [
      currentUser,
      pendingUser,
      signup,
      login,
      verifyTwoFactorCode,
      cancelPendingAuth,
      logout,
      addXp,
      recordQuestionAnswered,
      completeOnboarding,
      updateStudyDetails,
      updateAvatar,
      confirmEnableTwoFactor,
      disableTwoFactor,
      addCalendarEvent,
      removeCalendarEvent,
      getAccountByUsername,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
