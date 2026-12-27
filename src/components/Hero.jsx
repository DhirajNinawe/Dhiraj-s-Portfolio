import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Globe } from 'lucide-react'
import { HERO_STATS } from '../data/portfolioData'
import dhirajPortrait from '../../image/Gemini_Generated_Image_12d505772eddbc00.png'

gsap.registerPlugin(ScrollTrigger)

const BG_LETTERS = 'DHIRAJ'.split('')

const NAV_LINKS = [
  { label: 'Work', href: '#works' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function splitStatValue(value) {
  if (value.endsWith('+')) {
    return { main: value.slice(0, -1), suffix: '+' }
  }
  return { main: value, suffix: '' }
}

export default function Hero({ onOpenContact }) {
  const heroRef = useRef(null)
  const bgTitleRef = useRef(null)
  const portraitRef = useRef(null)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Editorial staggered letter reveal & hero entrance (zero y/scale shift on portrait)
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.hero-letter',
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.05,
        }
      )
        .fromTo(
          portraitRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.85, ease: 'power2.out' },
          '-=0.72'
        )
        .fromTo(
          '.hero-stagger-left',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.075, ease: 'power3.out' },
          '-=0.68'
        )
        .fromTo(
          '.hero-stagger-right',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power3.out' },
          '-=0.62'
        )

      // 2. Subtle background-only ScrollTrigger parallax; portrait remains locked in size & position
      gsap.to(bgTitleRef.current, {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#111113] flex flex-col justify-between border-b border-[rgba(231,226,217,0.12)]"
    >
      {/* Subtle, soft warm studio radial glow behind center portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(180,138,90,0.13)_0%,rgba(180,138,90,0.04)_34%,rgba(17,17,19,0)_68%)]"
      />

      {/* Top Navigation Bar (z-40) */}
      <header className="relative z-40 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-5 sm:pt-7 pb-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Clean Role Tag */}
          <p className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#E7E2D9]">
            <span>VIDEO EDITOR</span>
            <span className="text-[#B48A5A]">•</span>
            <span>CREATIVE DIRECTOR</span>
          </p>

          {/* Right: Direct Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((link) =>
              link.label === 'Contact' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onOpenContact}
                  className="text-[13px] font-medium tracking-[0.06em] text-[#9E9A92] hover:text-[#B48A5A] transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13px] font-medium tracking-[0.06em] text-[#9E9A92] hover:text-[#B48A5A] transition-colors duration-200"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Mobile / Tablet Compact Navigation */}
        <nav
          aria-label="Mobile Navigation"
          className="mt-3 pt-2.5 border-t border-[rgba(231,226,217,0.12)] flex md:hidden items-center justify-between gap-4"
        >
          {NAV_LINKS.map((link) =>
            link.label === 'Contact' ? (
              <button
                key={link.label}
                type="button"
                onClick={onOpenContact}
                className="text-xs font-medium tracking-[0.06em] text-[#9E9A92] hover:text-[#B48A5A] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium tracking-[0.06em] text-[#9E9A92] hover:text-[#B48A5A] transition-colors"
              >
                {link.label}
              </a>
            )
          )}
        </nav>
      </header>

      {/* Main 3-Layer Editorial Hero Stage */}
      <div className="relative flex-1 w-full flex flex-col justify-end pb-10 sm:pb-12 lg:pb-14 pt-4 sm:pt-6">
        {/* LAYER 1 (z-10): Subtle Low-Opacity Editorial "DHIRAJ" Backdrop */}
        <div
          ref={bgTitleRef}
          aria-hidden="true"
          className="pointer-events-none select-none relative lg:absolute lg:inset-x-0 lg:top-4 xl:top-2 z-10 w-full flex justify-center items-start overflow-hidden px-2 sm:px-4"
        >
          <h2 className="font-display uppercase leading-[0.92] tracking-[0.01em] text-[26vw] sm:text-[25vw] lg:text-[24vw] xl:text-[23.5vw] text-center whitespace-nowrap flex">
            {BG_LETTERS.map((letter, idx) => (
              <span key={idx} className="inline-block overflow-hidden py-[0.04em]">
                <span className="hero-letter inline-block portfolio-editorial-text will-change-transform">
                  {letter}
                </span>
              </span>
            ))}
          </h2>
        </div>

        {/* LAYER 2 (z-20): Locked Center Portrait Cutout overlapping background text */}
        <div
          ref={portraitRef}
          className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-20 flex justify-center items-end pointer-events-none -mt-8 sm:-mt-14 lg:mt-0"
        >
          <div className="relative inline-flex items-end justify-center max-w-full px-2 sm:px-4">
            {!imgFailed ? (
              <img
                src={dhirajPortrait}
                alt="Dhiraj — Video Editor & Creative Director"
                onError={() => setImgFailed(true)}
                style={{
                  maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                }}
                className="block h-[44vh] sm:h-[52vh] lg:h-[66vh] xl:h-[70vh] max-h-[660px] max-w-full w-auto object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.7)] select-none"
              />
            ) : (
              <div className="h-[44vh] sm:h-[52vh] lg:h-[66vh] xl:h-[70vh] max-h-[660px] aspect-[4/5] flex items-end justify-center">
                <svg
                  viewBox="0 0 320 400"
                  className="w-4/5 h-auto text-[#1C1C20] drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
                  fill="currentColor"
                  aria-label="Portrait Silhouette Placeholder"
                >
                  <circle cx="160" cy="95" r="52" />
                  <path d="M55 395 C55 245, 95 190, 160 190 C225 190, 265 245, 265 395 Z" />
                </svg>
              </div>
            )}

            {/* Smooth bottom gradient overlay inside the same non-shifting wrapper */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-[#111113] via-[#111113]/85 to-transparent" />
          </div>
        </div>

        {/* LAYER 3 (z-30): Symmetrical 3-Column Foreground Grid */}
        <div className="relative z-30 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-9 lg:gap-6 mt-4 lg:mt-[18vh] xl:mt-[20vh]">
          {/* Left Column: Compact Identity, Subtitle, Tight Bio & CTAs */}
          <div className="relative lg:col-span-4 overflow-visible">
            {/* Soft dark radial vignette for crisp contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute -inset-x-10 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_at_35%_55%,rgba(17,17,19,0.92)_0%,rgba(17,17,19,0.72)_50%,rgba(17,17,19,0)_82%)]"
            />

            <div className="relative space-y-2.5 overflow-visible max-w-[340px]">
              <p className="hero-stagger-left font-script text-3xl sm:text-4xl text-[#E7E2D9]/95 leading-none mb-0.5 pl-0.5 pr-3">
                Hello, I&apos;m
              </p>

              <h1 className="hero-stagger-left font-display uppercase leading-[0.95] tracking-[0.01em] text-6xl sm:text-7xl xl:text-[84px] text-[#E7E2D9] py-0.5 pr-2">
                DHIRAJ
              </h1>

              <p className="hero-stagger-left font-condensed uppercase text-lg sm:text-xl tracking-[0.09em] text-[#B48A5A] pt-0.5">
                VIDEO EDITOR • CREATIVE DIRECTOR
              </p>

              <p className="hero-stagger-left font-normal text-sm leading-[1.55] text-[#D6D1C7] pt-1">
                Crafting high-retention edits, broadcast motion graphics, and UGC narratives for
                brands, pro sports leagues, and agencies worldwide.
              </p>

              {/* Primary CTA Button */}
              <div className="hero-stagger-left flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#B48A5A] px-6 py-3 text-xs sm:text-[13px] font-bold tracking-[0.08em] uppercase text-[#111113] shadow-[0_10px_28px_rgba(180,138,90,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C59B6D] cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Spacer for Portrait Cutout */}
          <div className="hidden lg:block lg:col-span-4" />

          {/* Right Column: Balanced Editorial Metrics + Anchored Location Badge */}
          <div className="relative lg:col-span-4 flex flex-col items-start lg:items-end justify-center overflow-visible">
            {/* Soft dark radial vignette for crisp contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute -inset-x-8 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_at_65%_55%,rgba(17,17,19,0.92)_0%,rgba(17,17,19,0.72)_50%,rgba(17,17,19,0)_82%)]"
            />

            <div className="w-full max-w-md lg:max-w-[300px] grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-0">
              {HERO_STATS.map((stat, index) => {
                const { main, suffix } = splitStatValue(stat.value)
                return (
                  <div
                    key={stat.label}
                    className={`hero-stagger-right flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1.5 lg:gap-4 py-2 lg:py-3.5 ${
                      index !== HERO_STATS.length - 1
                        ? 'lg:border-b lg:border-[rgba(231,226,217,0.14)]'
                        : ''
                    }`}
                  >
                    <span className="font-display text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] leading-none text-[#E7E2D9] tracking-tight lg:text-right">
                      {main}
                      {suffix && <span className="text-[#B48A5A]">{suffix}</span>}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-[#9E9A92] leading-tight lg:w-28 lg:text-left">
                      {stat.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Location Badge Anchored Below 3rd Stat */}
            <div className="hero-stagger-right pt-4 lg:pt-5 flex items-center lg:justify-end gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#9E9A92]">
              <Globe className="w-3.5 h-3.5 text-[#9E9A92] flex-shrink-0" />
              <span>NAGPUR, INDIA • AVAILABLE WORLDWIDE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
