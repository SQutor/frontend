import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ShieldIcon } from '../ui/icons'
import AuthLayout from './AuthLayout'

export default function TwoFactorVerify() {
  const { pendingUser, verifyTwoFactorCode, cancelPendingAuth } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  if (!pendingUser) return <Navigate to="/login" replace />

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = verifyTwoFactorCode(code)
    if (!result.ok) {
      setError(result.error)
      return
    }
    const from = (location.state as { from?: string } | null)?.from
    navigate(from ?? '/dashboard', { replace: true })
  }

  return (
    <AuthLayout
      title="Two-factor verification"
      subtitle={`Enter the 6-digit code from your authenticator app for ${pendingUser.username}.`}
      icon={<ShieldIcon className="h-6 w-6" />}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-slate-300">6-digit code</span>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            required
            className="stat-num rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-center text-lg tracking-[0.4em] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
            placeholder="000000"
          />
        </label>

        {error && <p className="text-sm text-rose-400">{error}</p>}

        <button type="submit" className="btn-primary justify-center">
          Verify
        </button>
        <button
          type="button"
          onClick={() => {
            cancelPendingAuth()
            navigate('/login')
          }}
          className="text-sm text-slate-500 hover:text-slate-300"
        >
          Back to login
        </button>
      </form>
    </AuthLayout>
  )
}
