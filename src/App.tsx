import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Ecosystem } from './components/Ecosystem'
import { FoldBand } from './components/FoldBand'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Roadmap } from './components/Roadmap'
import { SmoothScroll } from './components/SmoothScroll'
import { Ventures } from './components/Ventures'
import { IntroProvider } from './hooks/useIntro'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <SmoothScroll>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Preloader />
          <Navbar />
          <main id="main" tabIndex={-1}>
            <Hero />
            <About />
            <FoldBand />
            <Ventures />
            <Capabilities />
            <Roadmap />
            <Ecosystem />
            <Contact />
          </main>
          <Footer />
        </SmoothScroll>
      </IntroProvider>
    </MotionConfig>
  )
}
