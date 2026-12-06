import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Reveal from './Reveal.jsx'

const TABS = [
  { id: 'cafes', label: 'Cafés' },
  { id: 'doces', label: 'Doces' },
  { id: 'salgados', label: 'Salgados' },
]

const MENU = {
  cafes: [
    { name: 'Coado da Casa', price: '9', note: 'Mantiqueira, notas de caramelo e laranja', tag: 'o queridinho', color: 'var(--honey)' },
    { name: 'Espresso Lento', price: '7', note: 'Extração longa, corpo de chocolate amargo', color: 'var(--roast)' },
    { name: 'Cappuccino de Canela', price: '14', note: 'Canela em pau moída na hora', color: 'var(--terracotta)' },
    { name: 'Cortado', price: '10', note: 'Metade espresso, metade leite vaporizado', color: 'var(--sage)' },
    { name: 'Cold Brew Tônico', price: '16', note: '18 horas de infusão, tônica e casca de limão', tag: 'verão', color: 'var(--blush)' },
    { name: 'Café com Rapadura', price: '12', note: 'Do jeito que a vó fazia, só que coado', color: 'var(--honey)' },
  ],
  doces: [
    { name: 'Bolo de Fubá', price: '11', note: 'Com goiabada derretida no meio', tag: 'sai às 15h', color: 'var(--honey)' },
    { name: 'Rolinho de Doce de Leite', price: '15', note: 'Massa de canela, cobertura de doce de leite', color: 'var(--terracotta)' },
    { name: 'Brigadeiro de Café', price: '6', note: 'Feito com o nosso espresso', color: 'var(--roast)' },
    { name: 'Pudim de Tapioca', price: '12', note: 'Com calda de coco queimado', color: 'var(--blush)' },
  ],
  salgados: [
    { name: 'Pão de Queijo da Vó', price: '10', note: 'Três unidades, a cada meia hora', tag: 'imperdível', color: 'var(--honey)' },
    { name: 'Tostex Canastra', price: '18', note: 'Queijo canastra, pão de fermentação natural', color: 'var(--terracotta)' },
    { name: 'Torrada na Manteiga', price: '9', note: 'Manteiga de garrafa e flor de sal', color: 'var(--sage)' },
    { name: 'Quiche de Alho-poró', price: '19', note: 'Com salada de folhas da estação', color: 'var(--blush)' },
  ],
}

export default function Menu() {
  const [tab, setTab] = useState('cafes')
  const items = MENU[tab]

  return (
    <section id="cardapio" className="section menu">
      <Reveal className="section-head">
        <p className="eyebrow"><span className="dot" /> Cardápio</p>
        <h2>Pra pedir sem olhar o relógio.</h2>
      </Reveal>

      <div className="tabs" role="tablist" aria-label="Categorias do cardápio">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={`tab ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {tab === t.id && (
              <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
            )}
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </div>

      <motion.ul layout className="menu-grid">
        <AnimatePresence mode="popLayout">
          {items.map((it, i) => (
            <motion.li
              layout
              key={it.name}
              className="menu-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.06, type: 'spring', stiffness: 160, damping: 18 } }}
              exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
              whileHover={{ y: -6, rotate: i % 2 ? 0.8 : -0.8 }}
            >
              <motion.span
                className="menu-swatch"
                style={{ background: it.color }}
                whileHover={{ scale: 1.25, rotate: 90 }}
              />
              <div className="menu-row">
                <h3>{it.name}</h3>
                <span className="leader" />
                <span className="price"><small>R$</small>{it.price}</span>
              </div>
              <p>{it.note}</p>
              {it.tag && <span className="tag">{it.tag}</span>}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
