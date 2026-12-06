import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import Reveal from './Reveal.jsx'

const Leaf = () => (
  <svg viewBox="0 0 48 48"><path d="M10 38 C10 18 24 8 40 8 C40 26 30 38 10 38 Z" fill="var(--sage)" /><path d="M12 36 L32 16" stroke="var(--espresso)" strokeWidth="2.5" strokeLinecap="round" /></svg>
)
const Flame = () => (
  <svg viewBox="0 0 48 48"><path d="M24 4 C28 14 38 18 38 30 A14 14 0 0 1 10 30 C10 22 16 20 18 12 C20 18 24 18 24 4 Z" fill="var(--terracotta)" /><path d="M24 22 C26 27 30 28 30 33 A6 6 0 0 1 18 33 C18 29 22 28 24 22 Z" fill="var(--honey)" /></svg>
)
const Grinder = () => (
  <svg viewBox="0 0 48 48"><rect x="12" y="18" width="24" height="24" rx="4" fill="var(--roast)" /><path d="M14 18 L18 8 H30 L34 18 Z" fill="var(--honey)" /><path d="M24 8 V4 H36" stroke="var(--espresso)" strokeWidth="2.5" strokeLinecap="round" fill="none" /><circle cx="37" cy="4" r="2.5" fill="var(--espresso)" /><rect x="18" y="28" width="12" height="8" rx="2" fill="var(--cream)" /></svg>
)
const MiniCup = () => (
  <svg viewBox="0 0 48 48"><path d="M8 18 H36 V30 A10 10 0 0 1 26 40 H18 A10 10 0 0 1 8 30 Z" fill="var(--blush)" /><path d="M36 22 H40 A4 4 0 0 1 40 30 H36" fill="none" stroke="var(--espresso)" strokeWidth="2.5" /><path d="M16 12 Q14 8 17 5 M24 12 Q22 8 25 5" stroke="var(--roast)" strokeWidth="2" strokeLinecap="round" fill="none" /></svg>
)

const STEPS = [
  { n: '01', title: 'Colheita', text: 'Compramos direto de seis sítios na Mantiqueira. A gente conhece o nome de cada produtor.', Icon: Leaf },
  { n: '02', title: 'Torra', text: 'Toda terça, em lotes de cinco quilos, no torrador do fundo da loja. Dá pra sentir o cheiro da rua.', Icon: Flame },
  { n: '03', title: 'Moagem', text: 'Moído na hora, na medida certa pra cada método: coado, prensa ou espresso.', Icon: Grinder },
  { n: '04', title: 'Xícara', text: 'Servido devagar, em louça de verdade. Senta, fica. Ninguém vai te apressar.', Icon: MiniCup },
]

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const pathLength = useSpring(scrollYProgress, { stiffness: 70, damping: 20 })

  return (
    <section id="processo" className="section process" ref={ref}>
      <Reveal className="section-head">
        <p className="eyebrow"><span className="dot" /> Do pé à xícara</p>
        <h2>Quatro passos, nenhum atalho.</h2>
      </Reveal>

      <div className="process-track">
        <svg className="process-line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60 C150 0 250 120 400 60 S650 0 800 60 S950 120 1000 60" className="process-line-bg" />
          <motion.path d="M0 60 C150 0 250 120 400 60 S650 0 800 60 S950 120 1000 60" className="process-line-fg" style={{ pathLength }} />
        </svg>

        <ol className="process-steps">
          {STEPS.map(({ n, title, text, Icon }, i) => (
            <motion.li
              key={n}
              className="step"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 90, damping: 16 }}
            >
              <motion.div
                className="step-icon"
                whileHover={{ rotate: [0, -10, 10, -6, 0], scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <Icon />
              </motion.div>
              <span className="step-n">{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
