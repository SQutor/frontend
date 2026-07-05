export interface AvatarPreset {
  id: string
  from: string
  to: string
  angle: number
}

export const avatarPresets: AvatarPreset[] = [
  { id: 'preset-pink-purple', from: '#ff2e88', to: '#a855f7', angle: 135 },
  { id: 'preset-purple-cyan', from: '#a855f7', to: '#3fd7ff', angle: 135 },
  { id: 'preset-cyan-green', from: '#3fd7ff', to: '#39e6a5', angle: 120 },
  { id: 'preset-green-yellow', from: '#39e6a5', to: '#ffcf4d', angle: 120 },
  { id: 'preset-yellow-pink', from: '#ffcf4d', to: '#ff2e88', angle: 110 },
  { id: 'preset-indigo-pink', from: '#6366f1', to: '#ff2e88', angle: 135 },
  { id: 'preset-teal-indigo', from: '#14b8a6', to: '#6366f1', angle: 140 },
  { id: 'preset-orange-purple', from: '#fb923c', to: '#a855f7', angle: 130 },
  { id: 'preset-red-orange', from: '#f87171', to: '#fb923c', angle: 115 },
  { id: 'preset-lime-cyan', from: '#a3e635', to: '#3fd7ff', angle: 125 },
  { id: 'preset-blue-lime', from: '#3fd7ff', to: '#a3e635', angle: 100 },
  { id: 'preset-purple-red', from: '#a855f7', to: '#f87171', angle: 145 },
]

export function presetById(id: string): AvatarPreset {
  return avatarPresets.find((p) => p.id === id) ?? avatarPresets[0]
}

export function presetForUsername(username: string): AvatarPreset {
  let hash = 0
  for (let i = 0; i < username.length; i++) hash = (hash * 31 + username.charCodeAt(i)) >>> 0
  return avatarPresets[hash % avatarPresets.length]
}
