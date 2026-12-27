import { useEffect, useState } from 'react'
import Hero from './components/Hero'
import SelectedWorks from './components/SelectedWorks'
import SkillsProcess from './components/SkillsProcess'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import BackgroundAudio from './components/BackgroundAudio'

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isCinemaPlaying, setIsCinemaPlaying] = useState(false)

  useEffect(() => {
    // Support direct hash navigation on initial load (e.g. /#work, /#works, /#services, /#about)
    const hash = window.location.hash
    if (!hash || hash.length < 2) return

    if (hash === '#contact') {
      setIsContactOpen(true)
      return
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)

    return () => window.clearTimeout(timer)
  }, [])

  const openContact = () => setIsContactOpen(true)
  const closeContact = () => setIsContactOpen(false)

  return (
    <main className="min-h-screen w-full bg-[#111113] text-[#E7E2D9]">
      <Hero onOpenContact={openContact} />
      <SelectedWorks
        onOpenContact={openContact}
        onCinemaStateChange={setIsCinemaPlaying}
      />
      <SkillsProcess onOpenContact={openContact} />
      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
      <BackgroundAudio isCinemaPlaying={isCinemaPlaying} />
    </main>
  )
}
