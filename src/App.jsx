import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StarBackground from './components/StarBackground'

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col bg-space-950 text-white selection:bg-nebula-500/30">
      <StarBackground />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
