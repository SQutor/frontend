import { useMemo } from 'react'

const COLORS = ['rgba(255, 46, 136, 0.7)', 'rgba(168, 85, 247, 0.7)', 'rgba(63, 215, 255, 0.7)']

export default function Meteors({ count = 16, className = '' }: { count?: number; className?: string }) {
  const meteors = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 5,
        color: COLORS[i % COLORS.length],
      })),
    [count],
  )

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {meteors.map((m) => (
        <span
          key={m.id}
          className="meteor"
          style={
            {
              left: `${m.left}%`,
              animationDelay: `${m.delay}s`,
              animationDuration: `${m.duration}s`,
              '--meteor-color': m.color,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
