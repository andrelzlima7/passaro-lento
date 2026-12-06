import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Bird from './Bird.jsx'

export default function Footer() {
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    // TODO: ligar a um serviço de newsletter (Buttondown, Mailchimp, etc.)
    setSent(true)
  }

  return (
    <footer className="footer">
      <motion.div
        className="footer-bird"
        initial={{ x: '-20vw' }}
        whileInView={{ x: '110vw' }}
        viewport={{ once: false }}
        transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <Bird size={54} flap />
      </motion.div>

      <div className="footer-news">
        <h2>Uma cartinha por mês.</h2>
        <p>Lotes novos, receita do bolo da vez e quando o pão de queijo sai. Só isso.</p>
        <form onSubmit={onSubmit} className="news-form">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.p
                key="ok"
                className="news-ok"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                Anotado! Até a próxima cartinha. ✉︎
              </motion.p>
            ) : (
              <motion.div key="form" className="news-fields" exit={{ opacity: 0, y: -10 }}>
                <label htmlFor="email" className="sr-only">Seu e-mail</label>
                <input id="email" type="email" required placeholder="seu@email.com" />
                <motion.button type="submit" className="btn" whileTap={{ scale: 0.95 }}>Quero</motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>

      <p className="wordmark" aria-hidden="true">Pássaro Lento</p>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Pássaro Lento · café sem pressa</span>
        <span>
          <a href="#topo">voltar ao topo ↑</a>
        </span>
      </div>
    </footer>
  )
}
