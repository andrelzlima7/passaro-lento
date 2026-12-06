import { useState } from 'react'
import { motion, useScroll, useSpring, useMotionValueEvent } from 'motion/react'
import Bird from './Bird.jsx'

const LINKS = [
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#processo', label: 'Do pé à xícara' },
  { href: '#fidelidade', label: 'Fidelidade' },
  { href: '#visita', label: 'Visite' },
]

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240)
    setScrolled(y > 24)
  })

  return (
    <motion.header
      className={`nav ${scrolled ? 'is-scrolled' : ''}`}
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="nav-inner">
        <a href="#topo" className="logo" aria-label="Pássaro Lento, início">
          <Bird size={40} />
          <span>Pássaro Lento</span>
        </a>
        <nav className="nav-links" aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <motion.a href="#visita" className="btn btn-small" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          Vem tomar um
        </motion.a>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: progress }} />
    </motion.header>
  )
}
