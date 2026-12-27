import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Play, Volume2, X } from 'lucide-react'
import {
  DOCUMENTARY_SECTION,
  EDUCATION_REELS,
  SELECTED_WORKS,
  SPORTS_SUB_PROJECTS,
  UGC_REELS,
} from '../data/portfolioData'

function getBillboardPreviewUrl(url) {
  if (!url) return ''
  if (url.includes('/upload/f_auto,q_auto/')) {
    return url.replace(
      '/upload/f_auto,q_auto/',
      '/upload/so_0,du_6,w_480,ac_none,f_auto,q_auto:eco/'
    )
  }
  return url.replace('/upload/', '/upload/so_0,du_6,w_480,ac_none,f_auto,q_auto:eco/')
}

function ThumbnailPlaceholder({ project }) {
  if (project.mediaPlaceholder) {
    return (
      <img
        src={project.mediaPlaceholder}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    )
  }

  // Card 01: Consolidated SPORTS category card
  if (project.id === '01') {
    return (
      <div className="relative w-full h-full bg-[#17171A] overflow-hidden flex flex-col justify-between p-5 transition-transform duration-700 ease-out group-hover:scale-105">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(180,138,90,0.2),transparent_60%)]" />
        <div className="absolute inset-0 bg-film-grain opacity-60" />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#9E9A92]">
          <span className="text-[#B48A5A] font-semibold">• SPORTS &amp; BROADCAST</span>
          <span>4 PROJECTS</span>
        </div>
        <div className="relative z-10 my-auto">
          <p className="font-condensed text-3xl sm:text-4xl leading-none tracking-wide text-[#E7E2D9]">
            SPORTS
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#9E9A92]">
            LEAGUES, HIGHLIGHTS &amp; SPORTS BRANDS
          </p>
        </div>
        {/* Audio / edit waveform bars */}
        <div className="relative z-10 flex items-end gap-1 h-6 opacity-80">
          {[35, 70, 50, 95, 65, 85, 40, 100, 75, 55, 90, 45, 80, 60, 40].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-xs ${
                i % 3 === 0 ? 'bg-[#B48A5A]' : 'bg-[rgba(231,226,217,0.22)]'
              }`}
            />
          ))}
        </div>
      </div>
    )
  }

  // Card 02: Existing DOCUMENTARY card
  if (project.id === '02') {
    return (
      <div className="relative w-full h-full bg-[#17171A] overflow-hidden flex flex-col justify-between p-5 transition-transform duration-700 ease-out group-hover:scale-105">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(180,138,90,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-film-grain opacity-60" />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#9E9A92]">
          <span className="text-[#B48A5A] font-semibold">• PARALLAX &amp; NARRATIVE</span>
          <span>16:9 / 9:16</span>
        </div>
        <div className="relative z-10 my-auto">
          <p className="font-condensed text-3xl sm:text-4xl leading-none tracking-wide text-[#E7E2D9]">
            DOCUMENTARY
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#9E9A92]">
            STORYTELLING &amp; PARALLAX EDITS
          </p>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#9E9A92] border-t border-[rgba(231,226,217,0.12)] pt-2.5">
          <span className="text-[#B48A5A]">4 FEATURED CUTS</span>
          <span>WATCH COLLECTION</span>
        </div>
      </div>
    )
  }

  // Card 03: Influencer Marketing (UGC)
  if (project.id === '03') {
    return (
      <div className="relative w-full h-full bg-[#17171A] overflow-hidden flex flex-col justify-between p-5 transition-transform duration-700 ease-out group-hover:scale-105">
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#B48A5A]/15 blur-2xl" />
        <div className="absolute inset-0 bg-film-grain opacity-60" />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#9E9A92]">
          <span className="text-[#B48A5A] font-semibold">• BRAND UGC &amp; CREATOR</span>
          <span>9:16 REELS</span>
        </div>
        <div className="relative z-10 my-auto">
          <p className="font-condensed text-2xl sm:text-3xl leading-[0.95] tracking-wide text-[#E7E2D9]">
            INFLUENCER MARKETING
            <span className="block text-[#B48A5A]">(UGC)</span>
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#9E9A92]">
            HOOK-DRIVEN STORYTELLING &amp; ADS
          </p>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#9E9A92] border-t border-[rgba(231,226,217,0.12)] pt-2.5">
          <span className="text-[#B48A5A]">4 FEATURED REELS</span>
          <span>WATCH COLLECTION</span>
        </div>
      </div>
    )
  }

  // Card 04: Education
  return (
    <div className="relative w-full h-full bg-[#17171A] overflow-hidden flex flex-col justify-between p-5 transition-transform duration-700 ease-out group-hover:scale-105">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(180,138,90,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-film-grain opacity-60" />
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#9E9A92]">
        <span className="text-[#B48A5A] font-semibold">• ED-TECH &amp; INSTITUTES</span>
        <span>9:16 REELS</span>
      </div>
      <div className="relative z-10 my-auto">
        <p className="font-condensed text-3xl sm:text-4xl leading-none tracking-wide text-[#E7E2D9]">
          EDUCATION
        </p>
        <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#9E9A92]">
          COURSE PROMOS &amp; FOUNDER STORIES
        </p>
      </div>
      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-[#9E9A92] border-t border-[rgba(231,226,217,0.12)] pt-2.5">
        <span className="text-[#B48A5A]">3 FEATURED REELS</span>
        <span>WATCH COLLECTION</span>
      </div>
    </div>
  )
}

function BillboardVideoCard({
  item,
  eyebrow,
  aspectClass,
  isFeatured = false,
  isCinemaOpen,
  onOpenCinema,
}) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isVisible && !isCinemaOpen) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [isVisible, isCinemaOpen])

  const previewUrl = getBillboardPreviewUrl(item.videoUrl)

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={() => onOpenCinema({ ...item, eyebrow, isFeatured })}
      aria-label={`Play ${item.title} with sound`}
      className="group relative flex flex-col text-left w-full focus:outline-none cursor-pointer"
    >
      <div
        className={`relative ${aspectClass} w-full overflow-hidden rounded-sm border border-[rgba(231,226,217,0.14)] bg-[#111113] transition-colors duration-300 group-hover:border-[#B48A5A]/80`}
      >
        <video
          ref={videoRef}
          src={previewUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover bg-[#111113] pointer-events-none"
        />

        {/* Subtle Dark Bottom Gradient & Glassmorphism Tap-for-Sound Badge */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111113]/95 via-[#111113]/20 to-transparent" />

        {/* Top-Right Minimal Glassmorphism Badge */}
        <div className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[rgba(231,226,217,0.2)] bg-[#111113]/65 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#E7E2D9] backdrop-blur-md transition-all duration-300 group-hover:border-[#B48A5A] group-hover:bg-[#B48A5A] group-hover:text-[#111113]">
          <Volume2 className="w-3 h-3 text-[#B48A5A] transition-colors group-hover:text-[#111113]" />
          <span>Tap for Sound</span>
        </div>

        {/* Bottom Gradient Label Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="font-condensed text-[10px] tracking-[0.2em] uppercase text-[#B48A5A] block">
              {eyebrow}
            </span>
            <h4
              className={`font-condensed tracking-[0.05em] uppercase text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors truncate ${
                isFeatured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {item.title}
            </h4>
            <p className="text-[10px] tracking-[0.12em] uppercase text-[#9E9A92] mt-0.5">
              {item.tag}
            </p>
          </div>

          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(231,226,217,0.24)] bg-[#17171A]/75 text-[#E7E2D9] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#B48A5A] group-hover:bg-[#B48A5A] group-hover:text-[#111113]">
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          </span>
        </div>
      </div>
    </button>
  )
}

function CinemaLightbox({ item, onClose }) {
  const playerRef = useRef(null)

  useEffect(() => {
    const video = playerRef.current
    if (!video || !item) return

    video.currentTime = 0
    video.muted = false
    video.play().catch(() => {})

    return () => {
      video.pause()
    }
  }, [item])

  if (!item) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111113]/94 backdrop-blur-2xl p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center w-full max-w-5xl max-h-[94vh]"
      >
        {/* Top Lightbox Header */}
        <div className="w-full flex items-center justify-between gap-4 mb-3 px-1">
          <div className="min-w-0">
            <span className="font-condensed text-[11px] tracking-[0.2em] uppercase text-[#B48A5A] block">
              {item.eyebrow}
            </span>
            <h3 className="font-condensed text-xl sm:text-2xl tracking-[0.05em] uppercase text-[#E7E2D9] truncate">
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cinema player"
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(231,226,217,0.22)] bg-[#17171A]/90 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Full-Quality Audio Cinema Stage (max-h-85vh, zero cropping) */}
        <div
          className={`relative overflow-hidden rounded-md border border-[rgba(231,226,217,0.18)] bg-[#111113] shadow-[0_30px_90px_rgba(0,0,0,0.85)] ${
            item.isFeatured
              ? 'w-full aspect-video max-h-[85vh]'
              : 'aspect-[9/16] h-[78vh] sm:h-[82vh] max-h-[85vh] max-w-[92vw]'
          }`}
        >
          <video
            ref={playerRef}
            src={item.videoUrl}
            autoPlay
            playsInline
            controls
            className="h-full w-full object-contain bg-[#111113]"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function SelectedWorks({ onOpenContact, onCinemaStateChange }) {
  const [activeProject, setActiveProject] = useState(null)
  const [activeSportsProjectId, setActiveSportsProjectId] = useState(null)
  const [cinemaItem, setCinemaItem] = useState(null)

  const closeCinema = useCallback(() => {
    setCinemaItem(null)
  }, [])

  const closeModal = useCallback(() => {
    setCinemaItem(null)
    setActiveSportsProjectId(null)
    setActiveProject(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return
      if (cinemaItem) {
        closeCinema()
      } else if (activeProject) {
        closeModal()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [cinemaItem, activeProject, closeCinema, closeModal])

  const openModal = (project) => {
    setCinemaItem(null)
    setActiveSportsProjectId(null)
    setActiveProject(project)
  }

  const handleBackToSports = () => {
    setCinemaItem(null)
    setActiveSportsProjectId(null)
  }

  const isSportsModal = activeProject?.id === '01'
  const isDocumentaryModal = activeProject?.id === '02'
  const isUgcModal = activeProject?.id === '03'
  const isEducationModal = activeProject?.id === '04'
  const activeSportsProject = isSportsModal
    ? SPORTS_SUB_PROJECTS.find((item) => item.id === activeSportsProjectId) || null
    : null
  const isCinemaOpen = Boolean(cinemaItem)

  useEffect(() => {
    onCinemaStateChange?.(isCinemaOpen)
  }, [isCinemaOpen, onCinemaStateChange])

  return (
    <section
      id="works"
      className="relative w-full bg-[#111113] border-b border-[rgba(231,226,217,0.12)] py-14 sm:py-20"
    >
      {/* Secondary anchor alias so both /#work and /#works resolve smoothly */}
      <span id="work" className="absolute top-0 left-0 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[rgba(231,226,217,0.12)]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#B48A5A] inline-block" />
            <h2 className="font-condensed text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#E7E2D9]">
              SELECTED WORKS
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="group inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E9A92] hover:text-[#C59B6D] transition-colors cursor-pointer"
          >
            <span>REQUEST FULL SHOWREEL</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#B48A5A] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Balanced 2x2 Showcase Grid on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 pt-8">
          {SELECTED_WORKS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => openModal(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openModal(project)
                }
              }}
              className="group cursor-pointer flex flex-col focus:outline-none"
            >
              {/* Hover-Zoom Thumbnail Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[rgba(231,226,217,0.12)] bg-[#17171A] transition-colors duration-300 group-hover:border-[#B48A5A]/70">
                <ThumbnailPlaceholder project={project} />

                {/* Hover Overlay CTA */}
                <div className="absolute inset-0 bg-[#111113]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#B48A5A] bg-[#17171A]/95 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E7E2D9] shadow-[0_0_24px_rgba(180,138,90,0.25)]">
                    <Play className="w-3.5 h-3.5 fill-[#B48A5A] text-[#B48A5A]" />
                    {project.id === '01'
                      ? 'EXPLORE SPORTS PROJECTS'
                      : project.id === '02'
                      ? 'OPEN DOCUMENTARY REELS'
                      : project.id === '03'
                      ? 'OPEN UGC REELS'
                      : 'OPEN EDUCATION REELS'}
                  </span>
                </div>
              </div>

              {/* Card Footer Metadata */}
              <div className="mt-4 flex items-start justify-between gap-3 pt-1">
                <div className="flex items-start gap-3.5">
                  <span className="font-display text-3xl sm:text-4xl leading-none text-[#B48A5A]">
                    {project.id}
                  </span>
                  <div>
                    <h3 className="font-condensed text-lg sm:text-xl tracking-[0.04em] uppercase text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs tracking-[0.08em] uppercase text-[#9E9A92] mt-0.5">
                      {project.category}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#9E9A92]/60 flex-shrink-0 mt-1.5 transition-all duration-300 group-hover:text-[#B48A5A] group-hover:translate-x-1" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* TWO-LEVEL SPORTS MODAL (Card 01) */}
      <AnimatePresence>
        {isSportsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#111113]/92 backdrop-blur-xl p-4 sm:p-8 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-5xl rounded-md border border-[rgba(231,226,217,0.16)] bg-[#17171A]/95 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(231,226,217,0.12)] px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {activeSportsProject ? (
                    <button
                      type="button"
                      onClick={handleBackToSports}
                      className="inline-flex items-center gap-2 rounded-sm border border-[rgba(231,226,217,0.18)] bg-[#111113]/85 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer flex-shrink-0"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-[#B48A5A]" />
                      <span>Back to Sports</span>
                    </button>
                  ) : (
                    <span className="font-display text-2xl sm:text-3xl text-[#B48A5A] leading-none">
                      01
                    </span>
                  )}

                  <div className="min-w-0">
                    <h3 className="font-condensed text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E7E2D9] truncate">
                      {activeSportsProject ? activeSportsProject.title : 'SPORTS'}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#9E9A92] truncate">
                      {activeSportsProject
                        ? activeSportsProject.subtitle
                        : 'LEAGUES, HIGHLIGHTS & SPORTS BRANDS'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close sports modal"
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(231,226,217,0.18)] bg-[#111113]/80 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body: Level 1 (4 Sub-Cards) <-> Level 2 (Billboard Loops Grid) */}
              <div className="p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  {!activeSportsProject ? (
                    <motion.div
                      key="sports-level-1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
                    >
                      {SPORTS_SUB_PROJECTS.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setActiveSportsProjectId(sub.id)}
                          className="group relative flex flex-col justify-between text-left rounded-sm border border-[rgba(231,226,217,0.14)] bg-[#111113] p-6 min-h-[190px] overflow-hidden transition-all duration-300 hover:border-[#B48A5A] cursor-pointer focus:outline-none"
                        >
                          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(180,138,90,0.14),transparent_60%)] opacity-70 group-hover:opacity-100 transition-opacity" />

                          <div className="relative z-10 flex items-center justify-between gap-3 w-full">
                            <span className="font-display text-2xl text-[#B48A5A] leading-none">
                              {sub.index}
                            </span>
                            <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#9E9A92] border border-[rgba(231,226,217,0.14)] rounded-sm px-2.5 py-1">
                              {sub.tag}
                            </span>
                          </div>

                          <div className="relative z-10 my-5">
                            <h4 className="font-condensed text-2xl sm:text-3xl tracking-[0.05em] uppercase text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors">
                              {sub.title}
                            </h4>
                            <p className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#9E9A92]">
                              {sub.subtitle}
                            </p>
                          </div>

                          <div className="relative z-10 flex items-center justify-between border-t border-[rgba(231,226,217,0.1)] pt-3 w-full">
                            <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#B48A5A]">
                              <Play className="w-3 h-3 fill-[#B48A5A]" />
                              VIEW REELS
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#9E9A92] transition-transform duration-300 group-hover:text-[#B48A5A] group-hover:translate-x-1" />
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`sports-level-2-${activeSportsProject.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className={`grid grid-cols-1 ${activeSportsProject.columnsClass} gap-6`}
                    >
                      {activeSportsProject.reels.map((reel) => (
                        <BillboardVideoCard
                          key={reel.id}
                          item={reel}
                          eyebrow={activeSportsProject.title}
                          aspectClass="aspect-[9/16]"
                          isCinemaOpen={isCinemaOpen}
                          onOpenCinema={setCinemaItem}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXISTING DOCUMENTARY MODAL (Card 02) */}
      <AnimatePresence>
        {isDocumentaryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#111113]/92 backdrop-blur-xl p-4 sm:p-8 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-5xl rounded-md border border-[rgba(231,226,217,0.16)] bg-[#17171A]/95 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(231,226,217,0.12)] px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-2xl sm:text-3xl text-[#B48A5A] leading-none">
                    02
                  </span>
                  <div>
                    <h3 className="font-condensed text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E7E2D9]">
                      DOCUMENTARY
                    </h3>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#9E9A92]">
                      PARALLAX ANIMATION &amp; NARRATIVE CUTS
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close documentary modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(231,226,217,0.18)] bg-[#111113]/80 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Documentary Showcase Content */}
              <div className="p-5 sm:p-7 space-y-8">
                <BillboardVideoCard
                  item={DOCUMENTARY_SECTION.featured}
                  eyebrow="DOCUMENTARY"
                  aspectClass="aspect-video"
                  isFeatured
                  isCinemaOpen={isCinemaOpen}
                  onOpenCinema={setCinemaItem}
                />

                <div className="border-t border-[rgba(231,226,217,0.12)] pt-7">
                  <p className="font-condensed text-sm tracking-[0.16em] uppercase text-[#B48A5A] mb-5">
                    PARALLAX DOCUMENTARY REELS
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {DOCUMENTARY_SECTION.reels.map((reel) => (
                      <BillboardVideoCard
                        key={reel.id}
                        item={reel}
                        eyebrow="DOCUMENTARY"
                        aspectClass="aspect-[9/16]"
                        isCinemaOpen={isCinemaOpen}
                        onOpenCinema={setCinemaItem}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INFLUENCER MARKETING (UGC) MODAL (Card 03) */}
      <AnimatePresence>
        {isUgcModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#111113]/92 backdrop-blur-xl p-4 sm:p-8 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-5xl rounded-md border border-[rgba(231,226,217,0.16)] bg-[#17171A]/95 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(231,226,217,0.12)] px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-2xl sm:text-3xl text-[#B48A5A] leading-none">
                    03
                  </span>
                  <div>
                    <h3 className="font-condensed text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E7E2D9]">
                      INFLUENCER MARKETING (UGC)
                    </h3>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#9E9A92]">
                      GDG NAGPUR, DIGISEVAKS &amp; TAJSHREE HONDA
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close UGC modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(231,226,217,0.18)] bg-[#111113]/80 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 2x2 Grid of 9:16 UGC Reels on Desktop, Stacked on Mobile */}
              <div className="p-5 sm:p-7">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {UGC_REELS.map((reel) => (
                    <BillboardVideoCard
                      key={reel.id}
                      item={reel}
                      eyebrow="INFLUENCER MARKETING (UGC)"
                      aspectClass="aspect-[9/16]"
                      isCinemaOpen={isCinemaOpen}
                      onOpenCinema={setCinemaItem}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EDUCATION MODAL (Card 04) */}
      <AnimatePresence>
        {isEducationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#111113]/92 backdrop-blur-xl p-4 sm:p-8 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-5xl rounded-md border border-[rgba(231,226,217,0.16)] bg-[#17171A]/95 shadow-[0_30px_90px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(231,226,217,0.12)] px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3.5">
                  <span className="font-display text-2xl sm:text-3xl text-[#B48A5A] leading-none">
                    04
                  </span>
                  <div>
                    <h3 className="font-condensed text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E7E2D9]">
                      EDUCATION
                    </h3>
                    <p className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#9E9A92]">
                      CALIBERS NOVA &amp; ED-TECH REELS
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close education modal"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(231,226,217,0.18)] bg-[#111113]/80 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 3-Column Grid of 9:16 Education Reels on Desktop, Stacked on Mobile */}
              <div className="p-5 sm:p-7">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {EDUCATION_REELS.map((reel) => (
                    <BillboardVideoCard
                      key={reel.id}
                      item={reel}
                      eyebrow="EDUCATION"
                      aspectClass="aspect-[9/16]"
                      isCinemaOpen={isCinemaOpen}
                      onOpenCinema={setCinemaItem}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL AUDIO CINEMA LIGHTBOX PLAYER */}
      <AnimatePresence>
        {cinemaItem && <CinemaLightbox item={cinemaItem} onClose={closeCinema} />}
      </AnimatePresence>
    </section>
  )
}
