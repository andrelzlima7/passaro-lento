import { motion } from 'motion/react'

const ITEMS = [
  'coado na hora',
  'pão de queijo quentinho',
  'torra da casa',
  'bolo de fubá com goiabada',
  'wi-fi lento de propósito',
  'cachorros bem-vindos',
  'leite vegetal sem taxa',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-label={ITEMS.join(', ')}>
      <motion.div
        className="marquee-track"
        aria-hidden="true"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t} <span className="marquee-star">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
