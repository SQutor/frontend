import { motion } from 'framer-motion'

export type MascotExpression = 'happy' | 'excited' | 'thinking' | 'curious' | 'celebrating'

interface MascotProps {
  className?: string
  expression?: MascotExpression
  wave?: boolean
  animated?: boolean
  lively?: boolean
}

const openSmile = 'M82 136 Q100 160 118 136 Q100 150 82 136 Z'
const gentleSmile = 'M85 140 Q100 152 115 140'
const flatSmile = 'M90 142 Q100 138 110 142'

export default function Mascot({
  className = '',
  expression = 'happy',
  wave = false,
  animated = true,
  lively = false,
}: MascotProps) {
  const closedEyes = expression === 'celebrating'
  const bigEyes = expression === 'curious' || expression === 'excited'
  const eyeRadius = bigEyes ? 15.5 : 14

  const mouthPath = expression === 'excited' || expression === 'celebrating' ? openSmile : expression === 'thinking' ? flatSmile : gentleSmile
  const mouthIsFilled = mouthPath === openSmile

  const bopAnimation = animated
    ? lively
      ? { y: [0, -14, 0, -6, 0], rotate: [0, -3, 0, 3, 0], scale: [1, 1.03, 1, 1.02, 1] }
      : { y: [0, -8, 0] }
    : undefined
  const bopTransition = animated
    ? lively
      ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const }
    : undefined

  return (
    <motion.svg viewBox="0 0 200 200" className={className} animate={bopAnimation} transition={bopTransition}>
      <defs>
        <linearGradient id="mascot-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff2e88" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#3fd7ff" />
        </linearGradient>
      </defs>

      {expression === 'celebrating' && (
        <g stroke="#ffcf4d" strokeWidth="3" strokeLinecap="round" opacity="0.9">
          <motion.path
            d="M30 40 L30 26 M22 33 L38 33"
            animate={animated ? { opacity: [0.3, 1, 0.3] } : undefined}
            transition={animated ? { duration: 1.6, repeat: Infinity, delay: 0.1 } : undefined}
          />
          <motion.path
            d="M172 70 L172 58 M165 64 L179 64"
            animate={animated ? { opacity: [0.3, 1, 0.3] } : undefined}
            transition={animated ? { duration: 1.6, repeat: Infinity, delay: 0.6 } : undefined}
          />
        </g>
      )}

      {/* ears */}
      <circle cx="55" cy="48" r="20" fill="url(#mascot-body)" />
      <circle cx="145" cy="48" r="20" fill="url(#mascot-body)" />

      {/* body */}
      <ellipse cx="100" cy="115" rx="72" ry="68" fill="url(#mascot-body)" />

      {/* face plate */}
      <ellipse cx="100" cy="122" rx="46" ry="40" fill="#0c0c1a" opacity="0.18" />

      {(expression === 'thinking' || expression === 'curious') && (
        <path
          d={expression === 'thinking' ? 'M74 92 Q80 86 88 90' : 'M112 88 Q120 82 128 88'}
          stroke="#0c0c1a"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      )}

      {/* eyes */}
      {closedEyes ? (
        <g stroke="#0c0c1a" strokeWidth="4" strokeLinecap="round" fill="none">
          <path d="M72 114 Q80 104 88 114" />
          <path d="M112 114 Q120 104 128 114" />
        </g>
      ) : (
        <>
          <circle cx="80" cy="112" r={eyeRadius} fill="white" />
          <circle cx="120" cy="112" r={eyeRadius} fill="white" />
          <motion.circle
            cx={expression === 'thinking' ? 84 : 82}
            cy={expression === 'thinking' ? 110 : 114}
            r="6"
            fill="#0c0c1a"
            animate={animated ? { scaleY: [1, 1, 0.1, 1, 1] } : undefined}
            transition={animated ? { duration: 3.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] } : undefined}
          />
          <motion.circle
            cx={expression === 'thinking' ? 124 : 122}
            cy={expression === 'thinking' ? 110 : 114}
            r="6"
            fill="#0c0c1a"
            animate={animated ? { scaleY: [1, 1, 0.1, 1, 1] } : undefined}
            transition={animated ? { duration: 3.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] } : undefined}
          />
        </>
      )}

      {/* blush */}
      <ellipse cx="66" cy="132" rx="9" ry="6" fill="#ff2e88" opacity={expression === 'excited' || expression === 'celebrating' ? 0.75 : 0.5} />
      <ellipse cx="134" cy="132" rx="9" ry="6" fill="#ff2e88" opacity={expression === 'excited' || expression === 'celebrating' ? 0.75 : 0.5} />

      {/* mouth */}
      {mouthIsFilled ? (
        <path d={mouthPath} fill="#0c0c1a" opacity="0.85" />
      ) : (
        <path d={mouthPath} stroke="#0c0c1a" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}

      {/* arm wave */}
      {wave && (
        <motion.g
          animate={animated ? { rotate: [0, 24, 0, 24, 0] } : undefined}
          transition={animated ? { duration: 1.4, repeat: Infinity, repeatDelay: 0.6 } : undefined}
          style={{ transformOrigin: '168px 122px' }}
        >
          <circle cx="182" cy="108" r="13" fill="url(#mascot-body)" stroke="#07070f" strokeWidth="2.5" />
        </motion.g>
      )}
    </motion.svg>
  )
}
