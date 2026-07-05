import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { generateTwoFactorSecret } from '../../utils/hash'
import { ShieldIcon } from '../ui/icons'
import AuthLayout from './AuthLayout'
import PseudoQr from './PseudoQr'

export default function TwoFactorSetup() {
  const { currentUser, confirmEnableTwoFactor } = useAuth()
  const navigate = useNavigate()
  const [secret] = useState(() => generateTwoFactorSecret())
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  if (!currentUser) return <Navigate to="/login" replace />
  if (currentUser.twoFactorEnabled) return <Navigate to="/settings" replace />

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = confirmEnableTwoFactor(secret, code)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate('/settings')
  }

  return (
    <AuthLayout
      title="Set up two-factor authentication"
      subtitle={`Add an extra layer of security to ${currentUser.username}'s account.`}
      icon={<ShieldIcon className="h-6 w-6" />}
      wide
    >
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-6">
        <PseudoQr seed={secret} />
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-sm text-slate-400">
            Scan this code with Google Authenticator, Authy or similar — or enter the setup key manually.
          </p>
          <div className="stat-num rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center text-sm tracking-widest text-slate-200">
            {secret}
          </div>

          <form onSubmit={handleSubmit} className="mt-1 flex flex-col gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-slate-300">6-digit code</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                className="stat-num rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-center text-lg tracking-[0.4em] text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-pink/40"
                placeholder="000000"
              />
            </label>
            {error && <p className="text-sm text-rose-400">{error}</p>}
            <div className="flex gap-3">
              <button type="submit" className="btn-primary flex-1 justify-center">
                Confirm and enable
              </button>
              <button type="button" onClick={() => navigate('/settings')} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </AuthLayout>
  )
}
