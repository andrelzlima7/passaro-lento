import { motion } from 'motion/react'

const STEAM = [
  'M104 100 C92 82 116 72 104 54 C94 40 112 30 106 14',
  'M130 96 C118 78 142 68 130 50 C120 36 138 26 132 8',
  'M156 100 C144 82 168 72 156 54 C146 40 164 30 158 14',
]

/** Xícara com vapor que sobe em loop. */
export default function Cup({ className = '' }) {
  return (
    <svg viewBox="0 0 260 240" className={className} aria-hidden="true">
      {STEAM.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--roast)"
          strokeOpacity="0.32"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0, y: 12 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0], y: [12, -4, -22] }}
          transition={{ duration: 3.4, repeat: Infinity, delay: i * 1.1, ease: 'easeInOut' }}
        />
      ))}

      {/* pires */}
      <ellipse cx="130" cy="214" rx="108" ry="18" fill="var(--roast)" opacity="0.18" />
      <ellipse cx="130" cy="208" rx="104" ry="18" fill="var(--cream)" stroke="var(--espresso)" strokeWidth="3" />
      <ellipse cx="130" cy="206" rx="60" ry="8" fill="none" stroke="var(--espresso)" strokeOpacity="0.15" strokeWidth="2" />

      {/* alça */}
      <path d="M194 132 C244 126 242 186 186 180" fill="none" stroke="var(--espresso)" strokeWidth="16" strokeLinecap="round" />
      <path d="M194 132 C244 126 242 186 186 180" fill="none" stroke="var(--sage)" strokeWidth="9" strokeLinecap="round" />

      {/* corpo */}
      <path d="M58 118 Q60 202 130 206 Q200 202 202 118 Z" fill="var(--sage)" stroke="var(--espresso)" strokeWidth="3" />
      <path d="M70 150 Q130 168 190 150" fill="none" stroke="var(--cream)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />

      {/* borda + café */}
      <ellipse cx="130" cy="118" rx="72" ry="16" fill="var(--cream)" stroke="var(--espresso)" strokeWidth="3" />
      <ellipse cx="130" cy="120" rx="62" ry="11" fill="var(--roast)" />
      {/* latte art: coraçãozinho */}
      <path d="M130 127 C118 120 118 112 125 112 C128 112 130 115 130 115 C130 115 132 112 135 112 C142 112 142 120 130 127 Z" fill="var(--cream)" opacity="0.9" />
    </svg>
  )
}
