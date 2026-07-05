import type { Avatar as AvatarData } from '../../types'
import { presetById } from '../../data/avatarPresets'

const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
} as const

function initialsOf(username: string) {
  const clean = username.trim()
  if (!clean) return '?'
  const parts = clean.split(/[\s._-]+/).filter(Boolean)
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return clean.slice(0, 2).toUpperCase()
}

function hashOf(str: string) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

export default function Avatar({
  avatar,
  username,
  size = 'md',
  shape = 'full',
  className = '',
}: {
  avatar?: AvatarData
  username: string
  size?: keyof typeof sizeClasses
  shape?: 'full' | 'square'
  className?: string
}) {
  const roundedClass = shape === 'full' ? 'rounded-full' : 'rounded-2xl'
  const base = `stat-num grid shrink-0 place-items-center overflow-hidden font-bold text-white ${sizeClasses[size]} ${roundedClass} ${className}`

  if (avatar?.type === 'upload' && avatar.value) {
    return (
      <div className={base}>
        <img src={avatar.value} alt={username} className="h-full w-full object-cover" />
      </div>
    )
  }

  if (avatar?.type === 'preset' && avatar.value) {
    const preset = presetById(avatar.value)
    const h = hashOf(preset.id)
    return (
      <div
        className={`${base} relative`}
        style={{ background: `linear-gradient(${preset.angle}deg, ${preset.from}, ${preset.to})` }}
      >
        <span
          className="absolute rounded-full bg-white/25"
          style={{ width: '55%', height: '55%', top: `${h % 40}%`, left: `${(h >> 3) % 40}%` }}
        />
        <span
          className="absolute rounded-full bg-black/10"
          style={{ width: '40%', height: '40%', bottom: `${(h >> 5) % 30}%`, right: `${(h >> 7) % 30}%` }}
        />
      </div>
    )
  }

  return <div className={`${base} gradient-brand`}>{initialsOf(username)}</div>
}
