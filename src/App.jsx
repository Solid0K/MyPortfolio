import { useState, useCallback } from 'react'
import BootScreen from './components/BootScreen'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import About     from './components/About'
import Skills    from './components/Skills'
import Projects  from './components/Projects'
import DSA       from './components/DSA'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

export default function App() {
  const [booted, setBooted] = useState(false)
  const handleBootDone = useCallback(() => setBooted(true), [])

  return (
    <>
      {/* Boot animation overlay */}
      {!booted && <BootScreen onDone={handleBootDone} />}

      {/* Main portfolio — fades in after boot */}
      <div className={`transition-opacity duration-500 ${booted ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <DSA />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}
