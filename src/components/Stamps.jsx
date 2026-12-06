import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Reveal from './Reveal.jsx'
import Bean from './Bean.jsx'
import Bird from './Bird.jsx'

const TOTAL = 10

export default function Stamps() {
  const [count, setCount] = useState(3)
  const done = count >= TOTAL

  // ângulos fixos para cada carimbo e para a chuva de grãos
  const tilts = useMemo(() => Array.from({ length: TOTAL }, () => Math.random() * 40 - 20), [])
  const burst = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3
        const d = 140 + Math.random() * 160
        return { x: Math.cos(a) * d, y: Math.sin(a) * d - 60, r: Math.random() * 720 - 360, s: 14 + Math.random() * 14 }
      }),
    [],
  )

  return (
    <section id="fidelidade" className="section stamps">
      <Reveal className="section-head">
        <p className="eyebrow"><span className="dot" /> Cartão fidelidade</p>
        <h2>Dez cafés, e o próximo voa por nossa conta.</h2>
        <p className="section-sub">Experimenta: clica no próximo círculo pra carimbar.</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="card-loyalty">
          <div className="card-loyalty-head">
            <Bird size={56} flap={done} />
            <div>
              <strong>Pássaro Lento</strong>
              <span>cartão de {TOTAL} carimbos</span>
            </div>
            <span className="card-count">{Math.min(count, TOTAL)}/{TOTAL}</span>
          </div>

          <ul className="stamp-grid">
            {Array.from({ length: TOTAL }, (_, i) => {
              const filled = i < count
              const next = i === count
              return (
                <li key={i}>
                  <motion.button
                    className={`stamp-slot ${next ? 'is-next' : ''}`}
                    onClick={() => next && setCount((c) => c + 1)}
                    disabled={!next}
                    aria-label={filled ? `Carimbo ${i + 1} feito` : next ? `Carimbar ${i + 1}` : `Carimbo ${i + 1}`}
                    whileHover={next ? { scale: 1.08 } : undefined}
                    whileTap={next ? { scale: 0.9 } : undefined}
                  >
                    <AnimatePresence>
                      {filled && (
                        <motion.span
                          className="stamp"
                          initial={{ scale: 2.4, opacity: 0, rotate: tilts[i] - 40 }}
                          animate={{ scale: 1, opacity: 1, rotate: tilts[i] }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                        >
                          <Bean size={20} color="var(--terracotta)" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {!filled && <span className="stamp-n">{i + 1}</span>}
                  </motion.button>
                </li>
              )
            })}
          </ul>

          <AnimatePresence>
            {done && (
              <motion.div
                className="reward"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <div className="burst" aria-hidden="true">
                  {burst.map((b, i) => (
                    <motion.span
                      key={i}
                      className="burst-bean"
                      initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                      animate={{ x: b.x, y: [0, b.y, b.y + 220], opacity: [1, 1, 0], rotate: b.r }}
                      transition={{ duration: 1.6, ease: 'easeOut' }}
                    >
                      <Bean size={b.s} color={i % 3 ? 'var(--roast)' : 'var(--honey)'} />
                    </motion.span>
                  ))}
                </div>
                <p>Cartão completo! O próximo café é por nossa conta. ☕︎</p>
                <button className="btn btn-small" onClick={() => setCount(0)}>Começar outro cartão</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
