import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { THEME_AUDIO_URL } from '../data/portfolioData'

export default function BackgroundAudio({ isCinemaPlaying = false }) {
  const audioRef = useRef(null)
  const [userMuted, setUserMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const userMutedRef = useRef(false)
  const isCinemaPlayingRef = useRef(isCinemaPlaying)

  useEffect(() => {
    userMutedRef.current = userMuted
  }, [userMuted])

  useEffect(() => {
    isCinemaPlayingRef.current = isCinemaPlaying
  }, [isCinemaPlaying])

  // Browser-safe autoplay with first-interaction fallback
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.3

    const removeInteractionListeners = () => {
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }

    const handleFirstInteraction = (e) => {
      if (e?.target?.closest?.('[data-audio-toggle="true"]')) {
        removeInteractionListeners()
        return
      }
      if (!userMutedRef.current && !isCinemaPlayingRef.current && audio.paused) {
        audio.volume = 0.3
        audio.play().catch(() => {})
      }
      removeInteractionListeners()
    }

    const startPromise = audio.play()
    if (startPromise && typeof startPromise.catch === 'function') {
      startPromise.catch(() => {
        window.addEventListener('click', handleFirstInteraction, { passive: true })
        window.addEventListener('touchstart', handleFirstInteraction, { passive: true })
        window.addEventListener('keydown', handleFirstInteraction, { passive: true })
      })
    }

    return () => {
      removeInteractionListeners()
    }
  }, [])

  // Smart video audio sync: pause while Cinema Lightbox is open, resume on close unless manually muted
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isCinemaPlaying) {
      audio.pause()
    } else if (!userMuted) {
      audio.volume = 0.3
      audio.play().catch(() => {})
    }
  }, [isCinemaPlaying, userMuted])

  const handleToggleMute = () => {
    const audio = audioRef.current
    const nextMuted = !userMuted
    setUserMuted(nextMuted)
    userMutedRef.current = nextMuted

    if (!audio) return

    if (nextMuted) {
      audio.pause()
    } else if (!isCinemaPlaying) {
      audio.volume = 0.3
      audio.play().catch(() => {})
    }
  }

  const showSoundOn = !userMuted && (isPlaying || isCinemaPlaying)

  return (
    <>
      <audio
        ref={audioRef}
        src={THEME_AUDIO_URL}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        data-audio-toggle="true"
        onClick={handleToggleMute}
        aria-label={userMuted ? 'Unmute background theme song' : 'Mute background theme song'}
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full border border-[rgba(231,226,217,0.18)] bg-[#17171A]/85 px-4 py-2.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E7E2D9] backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-200 hover:border-[#B48A5A] hover:text-[#C59B6D] cursor-pointer"
      >
        {userMuted ? (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#9E9A92]" />
            <span className="text-[#9E9A92]">MUTED</span>
          </>
        ) : (
          <>
            <span className="relative flex items-center gap-0.5 h-3" aria-hidden="true">
              <span
                className={`w-[2px] rounded-full bg-[#B48A5A] ${
                  showSoundOn ? 'h-2 animate-pulse' : 'h-1.5 opacity-60'
                }`}
              />
              <span
                className={`w-[2px] rounded-full bg-[#B48A5A] ${
                  showSoundOn ? 'h-3 animate-pulse [animation-delay:150ms]' : 'h-2 opacity-60'
                }`}
              />
              <span
                className={`w-[2px] rounded-full bg-[#B48A5A] ${
                  showSoundOn ? 'h-1.5 animate-pulse [animation-delay:300ms]' : 'h-1.5 opacity-60'
                }`}
              />
            </span>
            <Volume2 className="w-3.5 h-3.5 text-[#B48A5A]" />
            <span>{showSoundOn ? 'SOUND ON' : 'SOUND'}</span>
          </>
        )}
      </button>
    </>
  )
}
