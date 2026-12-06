import { motion } from 'motion/react'

/** O mascote: um passarinho redondo, sem pressa nenhuma. */
export default function Bird({ size = 120, flap = false, className = '', style }) {
  return (
    <motion.svg
      viewBox="0 0 120 100"
      width={size}
      height={(size * 100) / 120}
      className={className}
      style={style}
      aria-hidden="true"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* rabo */}
      <path d="M22 58 L3 47 L7 68 Z" fill="var(--roast)" />
      {/* corpo */}
      <ellipse cx="55" cy="58" rx="38" ry="32" fill="var(--terracotta)" />
      {/* barriga */}
      <ellipse cx="62" cy="68" rx="24" ry="18" fill="var(--blush)" />
      {/* topete */}
      <path d="M58 28 Q60 14 70 16 Q63 21 66 28 Z" fill="var(--roast)" />
      {/* asa */}
      <motion.path
        d="M36 52 Q50 38 68 54 Q52 74 34 62 Z"
        fill="var(--roast)"
        style={{ transformBox: 'fill-box', originX: 0.1, originY: 0.4 }}
        animate={{ rotate: flap ? [0, -28, 0] : [0, -10, 0] }}
        transition={{ duration: flap ? 0.28 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* bico */}
      <path d="M90 47 L105 52 L90 58 Z" fill="var(--honey)" />
      {/* olho que pisca */}
      <motion.ellipse
        cx="78"
        cy="46"
        rx="4"
        ry="4.6"
        fill="var(--espresso)"
        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
        animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
      />
      <circle cx="79.6" cy="44.4" r="1.3" fill="#fff" />
      {/* bochecha */}
      <circle cx="83" cy="58" r="4.5" fill="var(--blush)" />
      {/* perninhas */}
      <path d="M50 88 v8 M62 88 v8" stroke="var(--espresso)" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  )
}
