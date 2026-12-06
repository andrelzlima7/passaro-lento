import { motion } from 'motion/react'
import Reveal from './Reveal.jsx'

const HOURS = [
  ['Terça a sexta', '7h – 19h'],
  ['Sábado', '8h – 18h'],
  ['Domingo', '8h – 14h'],
  ['Segunda', 'o pássaro descansa'],
]

function Map() {
  return (
    <svg viewBox="0 0 400 300" className="map" role="img" aria-label="Mapa ilustrado até o café">
      <rect width="400" height="300" rx="28" fill="var(--cream)" />
      {/* quarteirões */}
      {[[30, 30], [150, 30], [270, 30], [30, 170], [150, 170], [270, 170]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="100" height="100" rx="14" fill="var(--paper)" stroke="var(--espresso)" strokeOpacity=".08" />
      ))}
      {/* praça */}
      <rect x="150" y="30" width="100" height="100" rx="14" fill="var(--sage)" opacity=".45" />
      <circle cx="180" cy="70" r="12" fill="var(--sage)" />
      <circle cx="215" cy="95" r="9" fill="var(--sage)" />
      {/* rio */}
      <path d="M0 150 C80 130 120 170 200 150 S330 130 400 150" stroke="#9EC1C4" strokeWidth="14" fill="none" opacity=".6" />
      {/* caminho */}
      <motion.path
        d="M50 280 C60 220 110 230 140 160 S240 120 300 110"
        fill="none"
        stroke="var(--terracotta)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 10"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      />
      <circle cx="50" cy="280" r="6" fill="var(--espresso)" />
      {/* pin */}
      <motion.g
        initial={{ y: -40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 300, damping: 10 }}
      >
        <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 1.8, repeat: Infinity, delay: 2.4 }}>
          <path d="M300 112 C286 92 284 84 284 78 A16 16 0 0 1 316 78 C316 84 314 92 300 112 Z" fill="var(--terracotta)" stroke="var(--espresso)" strokeWidth="2.5" />
          <circle cx="300" cy="78" r="6" fill="var(--cream)" />
        </motion.g>
      </motion.g>
      <text x="300" y="138" textAnchor="middle" className="map-label">Pássaro Lento</text>
    </svg>
  )
}

export default function Visit() {
  return (
    <section id="visita" className="section visit">
      <Reveal className="visit-info">
        <p className="eyebrow"><span className="dot" /> Visite</p>
        <h2>Na esquina da praça, do lado da padaria antiga.</h2>
        <address>
          Rua das Andorinhas, 42<br />
          Centro · sua cidade
        </address>
        <dl className="hours">
          {HOURS.map(([d, h], i) => (
            <motion.div
              key={d}
              className="hours-row"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08 }}
            >
              <dt>{d}</dt>
              <span className="leader" />
              <dd>{h}</dd>
            </motion.div>
          ))}
        </dl>
      </Reveal>
      <Reveal delay={0.15} className="visit-map">
        <Map />
      </Reveal>
    </section>
  )
}
