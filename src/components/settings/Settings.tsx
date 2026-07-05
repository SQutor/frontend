import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { levels, subjects } from '../../data/papers'
import { avatarPresets } from '../../data/avatarPresets'
import type { Level, Subject } from '../../types'
import Avatar from '../ui/Avatar'
import { CheckIcon, SettingsIcon, ShieldIcon, UploadIcon } from '../ui/icons'

const MAX_UPLOAD_BYTES = 500 * 1024

export default function Settings() {
  const { currentUser, updateAvatar, updateStudyDetails, disableTwoFactor } = useAuth()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [level, setLevel] = useState<Level>(currentUser?.homeLevel ?? 'Higher')
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>(currentUser?.subjects ?? [])
  const [savedNotice, setSavedNotice] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [confirmingDisable, setConfirmingDisable] = useState(false)

  if (!currentUser) return null

  function toggleSubject(s: Subject) {
    setSelectedSubjects((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]))
  }

  function saveStudyDetails() {
    updateStudyDetails(level, selectedSubjects)
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 1800)
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadError('')
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose an image file.')
      return
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Image must be under 500KB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateAvatar({ type: 'upload', value: reader.result })
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="font-display flex items-center gap-2 text-2xl font-bold text-white">
          <SettingsIcon className="h-6 w-6 text-brand-pink" /> Settings
        </h1>
        <p className="text-slate-400">Manage your profile picture, study details and account security.</p>
      </div>

      <div className="app-card flex flex-col gap-5 p-6">
        <div>
          <h2 className="font-display font-semibold text-white">Profile picture</h2>
          <p className="text-sm text-slate-400">Pick a preset avatar or upload your own image.</p>
        </div>

        <div className="flex items-center gap-4">
          <Avatar avatar={currentUser.avatar} username={currentUser.username} size="xl" shape="square" />
          <div className="flex flex-col gap-2">
            <button onClick={() => fileInputRef.current?.click()} className="btn-secondary">
              <UploadIcon className="h-4 w-4" /> Upload image
            </button>
            <button
              onClick={() => updateAvatar({ type: 'initials', value: '' })}
              className="text-sm text-slate-500 hover:text-slate-300"
            >
              Reset to initials
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </div>
        </div>
        {uploadError && <p className="text-sm text-rose-400">{uploadError}</p>}

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Or choose a preset</p>
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
            {avatarPresets.map((preset) => {
              const active = currentUser.avatar.type === 'preset' && currentUser.avatar.value === preset.id
              return (
                <button
                  key={preset.id}
                  onClick={() => updateAvatar({ type: 'preset', value: preset.id })}
                  className={`relative grid aspect-square place-items-center rounded-xl transition ${
                    active ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-900' : 'hover:scale-105'
                  }`}
                  style={{ background: `linear-gradient(${preset.angle}deg, ${preset.from}, ${preset.to})` }}
                >
                  {active && <CheckIcon className="h-4 w-4 text-white drop-shadow" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="app-card flex flex-col gap-5 p-6">
        <div>
          <h2 className="font-display font-semibold text-white">Study details</h2>
          <p className="text-sm text-slate-400">Used for your exam countdown, calendar and leaderboard.</p>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Level</p>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button key={l} onClick={() => setLevel(l)} className={`chip ${level === l ? 'chip-active' : ''}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-slate-300">Subjects</p>
          <div className="flex flex-wrap gap-2">
            {subjects.map((s) => (
              <button
                key={s}
                onClick={() => toggleSubject(s)}
                className={`chip ${selectedSubjects.includes(s) ? 'chip-active' : ''}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={saveStudyDetails} className="btn-primary">
            Save changes
          </button>
          {savedNotice && <span className="text-sm font-medium text-brand-green">Saved ✓</span>}
        </div>
      </div>

      <div className="app-card flex flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display flex items-center gap-1.5 font-semibold text-white">
              <ShieldIcon className="h-4 w-4 text-brand-pink" /> Two-factor authentication
            </h2>
            <p className="text-sm text-slate-400">
              {currentUser.twoFactorEnabled
                ? 'Enabled — a code from your authenticator app is required at login.'
                : 'Optional extra security for your account.'}
            </p>
          </div>
          {currentUser.twoFactorEnabled ? (
            <span className="badge border-emerald-400/25 bg-emerald-400/10 text-emerald-300">On</span>
          ) : (
            <span className="badge border-white/10 bg-white/5 text-slate-400">Off</span>
          )}
        </div>

        {currentUser.twoFactorEnabled ? (
          confirmingDisable ? (
            <div className="flex items-center gap-3 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3">
              <p className="flex-1 text-sm text-rose-300">Are you sure? You'll only need your password to log in.</p>
              <button
                onClick={() => {
                  disableTwoFactor()
                  setConfirmingDisable(false)
                }}
                className="btn-secondary !border-rose-400/30 !bg-rose-400/10 !text-rose-300"
              >
                Disable
              </button>
              <button onClick={() => setConfirmingDisable(false)} className="text-sm text-slate-400">
                Cancel
              </button>
            </div>
          ) : (
            <button onClick={() => setConfirmingDisable(true)} className="btn-secondary w-fit">
              Disable 2FA
            </button>
          )
        ) : (
          <button onClick={() => navigate('/2fa-setup')} className="btn-primary w-fit">
            Enable 2FA
          </button>
        )}
      </div>
    </div>
  )
}
