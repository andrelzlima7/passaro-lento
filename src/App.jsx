import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Menu from './components/Menu.jsx'
import Process from './components/Process.jsx'
import Stamps from './components/Stamps.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Menu />
        <Process />
        <Stamps />
        <Visit />
      </main>
      <Footer />
    </>
  )
}
