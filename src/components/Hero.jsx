import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import Bird from './Bird.jsx'
import Cup from './Cup.jsx'
import Bean from './Bean.jsx'

const WORDS = ['Café', 'sem', 'pressa.']

const BEANS = [
  { top: '8%', left: '6%', depth: 40, size: 30, rotate: -20 },
  { top: '70%', left: '2%', depth: -30, size: 22, rotate: 30 },
  { top: '16%', left: '84%', depth: 55, size: 26, rotate: 60, color: 'var(--terracotta)' },
  { top: '80%', left: '88%', depth: -45, size: 34, rotate: -40 },
  { top: '46%', left: '94%', depth: 25, size: 18, rotate: 10, color: 'var(--honey)' },
]

function FloatingBean({ mx, my, depth, top, left, size, rotate, color }) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div className="hero-bean" style={{ top, left, x, y, rotate }}>
      <motion.div
        animate={{ rotate: [0, 12, 0] }}
        transition={{ duration: 6 + depth / 20, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Bean size={size} color={color} />
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 50, damping: 14 })
  const my = useSpring(rawY, { stiffness: 50, damping: 14 })
  const tiltX = useTransform(my, (v) => v * -8)
  const tiltY = useTransform(mx, (v) => v * 10)

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  function onLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  let charIndex = 0

  return (
    <section id="topo" className="hero" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="dot" /> Torra própria · café de bairro
        </motion.p>

        <h1 className="hero-title" aria-label="Café sem pressa.">
          {WORDS.map((w, wi) => (
            <span key={wi} className={`word ${wi === 2 ? 'accent' : ''}`} aria-hidden="true">
              {[...w].map((c) => {
                const i = charIndex++
                return (
                  <motion.span
                    key={i}
                    className="char"
                    initial={{ y: '110%', rotate: 10 }}
                    animate={{ y: '0%', rotate: 0 }}
                    transition={{ delay: 0.25 + i * 0.045, type: 'spring', stiffness: 220, damping: 18 }}
                  >
                    {c}
                  </motion.span>
                )
              })}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          Um cantinho de esquina para gente que voa devagar. Grãos de pequenos produtores,
          torrados toda terça no fundo da loja, e pão de queijo saindo do forno a cada meia hora.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.6 }}
        >
          <motion.a href="#cardapio" className="btn" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
            Ver o cardápio
            <motion.span
              className="btn-arrow"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
          <motion.a href="#visita" className="btn btn-ghost" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
            Como chegar
          </motion.a>
        </motion.div>
      </div>

      <div className="hero-art">
        {BEANS.map((b, i) => (
          <FloatingBean key={i} mx={mx} my={my} {...b} />
        ))}

        <motion.div
          className="hero-blob"
          initial={{ scale: 0.6, opacity: 0, borderRadius: '50%' }}
          animate={{
            scale: 1,
            opacity: 1,
            borderRadius: [
              '42% 58% 62% 38% / 45% 40% 60% 55%',
              '58% 42% 38% 62% / 55% 60% 40% 45%',
              '42% 58% 62% 38% / 45% 40% 60% 55%',
            ],
          }}
          transition={{
            scale: { type: 'spring', stiffness: 80, damping: 14, delay: 0.3 },
            opacity: { duration: 0.4, delay: 0.3 },
            borderRadius: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
          }}
        />

        <motion.div
          className="hero-cup-wrap"
          style={{ rotateX: tiltX, rotateY: tiltY }}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 70, damping: 12, delay: 0.5 }}
        >
          <Cup className="hero-cup" />
          <motion.div
            className="hero-bird"
            initial={{ x: 220, y: -260, rotate: 25, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 60, damping: 11, delay: 1.2 }}
          >
            <Bird size={110} />
          </motion.div>
        </motion.div>

        <motion.div
          className="sticker"
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: -12 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 1.6 }}
          whileHover={{ rotate: 8, scale: 1.08 }}
        >
          <svg viewBox="0 0 120 120" className="sticker-ring">
            <defs>
              <path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <text>
              <textPath href="#circ">torrado toda terça · torrado toda terça ·</textPath>
            </text>
          </svg>
          <span className="sticker-core"><Bean size={26} color="var(--honey)" /></span>
        </motion.div>
      </div>
    </section>
  )
}
