import { Route, Routes } from 'react-router-dom'
import Shell from './components/layout/Shell'
import Home from './components/home/Home'
import Team from './components/team/Team'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import TwoFactorSetup from './components/auth/TwoFactorSetup'
import TwoFactorVerify from './components/auth/TwoFactorVerify'
import RequireAuth from './components/auth/RequireAuth'
import Welcome from './components/onboarding/Welcome'
import Dashboard from './components/dashboard/Dashboard'
import PastPaperLibrary from './components/library/PastPaperLibrary'
import PaperViewer from './components/library/PaperViewer'
import AIExamGenerator from './components/generator/AIExamGenerator'
import AnswerWorkspace from './components/workspace/AnswerWorkspace'
import ExamMode from './components/exam/ExamMode'
import ProgressTracker from './components/progress/ProgressTracker'
import RevisionMode from './components/revision/RevisionMode'
import Profile from './components/profile/Profile'
import Leaderboard from './components/leaderboard/Leaderboard'
import Settings from './components/settings/Settings'
import CalendarPage from './components/calendar/Calendar'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/team" element={<Team />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/2fa-verify" element={<TwoFactorVerify />} />

      <Route element={<RequireAuth />}>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/2fa-setup" element={<TwoFactorSetup />} />

        <Route element={<Shell />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/papers" element={<PastPaperLibrary />} />
          <Route path="/papers/:paperId" element={<PaperViewer />} />
          <Route path="/generate" element={<AIExamGenerator />} />
          <Route path="/progress" element={<ProgressTracker />} />
          <Route path="/revision" element={<RevisionMode />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/calendar" element={<CalendarPage />} />
        </Route>
        <Route path="/workspace/:paperId/:questionId" element={<AnswerWorkspace />} />
        <Route path="/exam/:paperId" element={<ExamMode />} />
      </Route>
    </Routes>
  )
}
