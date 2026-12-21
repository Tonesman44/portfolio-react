import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import CutProvider from './components/Cut.jsx'
import ReadyProvider from './components/ReadyProvider.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Spotlight from './components/Spotlight.jsx'
import Ticker from './components/Ticker.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import Resume from './sections/Resume.jsx'
import Contact from './sections/Contact.jsx'
import { scrollToId } from './lib/scroll.js'
import '@fontsource/big-shoulders-display/latin-800'
import '@fontsource/big-shoulders-display/latin-900'
import './styles/base.css'
import './styles/components.css'
import './styles/mocks.css'
import './styles/pages.css'

// Browsers restore the old scroll position on reload; the intro wipe expects to start at the top.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

export default function App() {
  // Deep links like /#projects still land on the right section.
  useEffect(() => {
    const id = window.location.hash.replace('#', '')
    if (id && id !== 'top') {
      const t = setTimeout(() => scrollToId(id, { instant: true }), 80)
      return () => clearTimeout(t)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <ReadyProvider>
        <CutProvider>
          <a className="skip" href="#main">Skip to content</a>
          <Spotlight />
          <Nav />
          <main id="main">
            <Hero />
            <Ticker />
            <About />
            <Projects />
            <Ticker tone="bone" reverse />
            <Experience />
            <Skills />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </CutProvider>
      </ReadyProvider>
    </MotionConfig>
  )
}
