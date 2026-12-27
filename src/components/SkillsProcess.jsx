import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Layers, Scissors, Search, Send, Sparkles } from 'lucide-react'
import { EXPERIENCES, SKILLS, WORK_PROCESS } from '../data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  Search,
  Sparkles,
  Scissors,
  Layers,
  Send,
}

export default function SkillsProcess({ onOpenContact }) {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const progressLineRef = useRef(null)
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-linked vertical progress line inside the 5-step process timeline
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: true,
          },
        }
      )

      // Subtle step reveal on scroll
      gsap.fromTo(
        '.process-step-item',
        { x: 18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full bg-[#111113] border-b border-[rgba(231,226,217,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT COLUMN: Experience & Interactive Skills */}
        <div
          id="about"
          className="lg:col-span-4 px-6 sm:px-8 lg:px-10 py-14 sm:py-16 border-b lg:border-b-0 lg:border-r border-[rgba(231,226,217,0.12)] flex flex-col justify-between gap-10"
        >
          <div>
            <h2 className="font-condensed text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#E7E2D9]">
              EXPERIENCE &amp; SKILLS
            </h2>

            {/* Experience Highlights */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B48A5A] mb-5">
                EXPERIENCE
              </p>

              <div className="space-y-5">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.company}
                    className="group border-b border-[rgba(231,226,217,0.12)] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm sm:text-[15px] font-semibold text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors">
                          {exp.role} — {exp.company}
                        </h3>
                        <p className="mt-1 text-xs text-[#9E9A92] leading-relaxed">
                          {exp.detail}
                        </p>
                      </div>
                      <span className="flex-shrink-0 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#B48A5A] pt-0.5">
                        {exp.period.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Skill Pills */}
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B48A5A] mb-4">
              SKILLS &amp; STACK
            </p>

            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => {
                const isActive = selectedSkill.name === skill.name
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    className={`px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.13em] uppercase rounded-xs border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#B48A5A] bg-[#B48A5A]/15 text-[#E7E2D9] shadow-[0_0_16px_rgba(180,138,90,0.18)]'
                        : 'border-[rgba(231,226,217,0.12)] bg-[#17171A] text-[#9E9A92] hover:border-[#B48A5A]/60 hover:text-[#E7E2D9]'
                    }`}
                  >
                    {skill.name}
                  </button>
                )
              })}
            </div>

            {/* Active Skill Readout */}
            <div className="mt-4 rounded-sm border border-[rgba(231,226,217,0.12)] bg-[#17171A] px-3.5 py-2.5">
              <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-[#B48A5A]">
                {selectedSkill.name}:
              </span>{' '}
              <span className="text-xs text-[#9E9A92]">{selectedSkill.detail}</span>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: 5-Step Vertical Work Process */}
        <div
          id="services"
          className="lg:col-span-5 px-6 sm:px-8 lg:px-10 py-14 sm:py-16 border-b lg:border-b-0 lg:border-r border-[rgba(231,226,217,0.12)]"
        >
          <h2 className="font-condensed text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#E7E2D9]">
            WORK PROCESS
          </h2>

          <div ref={timelineRef} className="relative mt-8 pl-2">
            {/* Static track line + Scroll-linked animated progress line */}
            <div
              aria-hidden="true"
              className="absolute left-[50px] sm:left-[56px] top-4 bottom-6 w-[1px] bg-[rgba(231,226,217,0.12)]"
            />
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className="absolute left-[50px] sm:left-[56px] top-4 bottom-6 w-[2px] -ml-[0.5px] bg-gradient-to-b from-[#C59B6D] via-[#B48A5A] to-[#B48A5A]/50 shadow-[0_0_10px_rgba(180,138,90,0.4)]"
            />

            <div className="space-y-7">
              {WORK_PROCESS.map((item) => {
                const IconComponent = ICON_MAP[item.icon] || Sparkles
                return (
                  <div
                    key={item.step}
                    className="process-step-item relative flex items-start gap-4 sm:gap-5 group"
                  >
                    {/* Step Index */}
                    <span className="font-condensed text-base sm:text-lg tracking-wider text-[#B48A5A] w-6 flex-shrink-0 pt-2">
                      {item.step}
                    </span>

                    {/* Circular Icon Node */}
                    <div className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/50 bg-[#17171A] text-[#E7E2D9] transition-all duration-300 group-hover:border-[#C59B6D] group-hover:bg-[#B48A5A]/15 group-hover:shadow-[0_0_16px_rgba(180,138,90,0.28)]">
                      <IconComponent className="w-4 h-4 text-[#B48A5A]" />
                    </div>

                    {/* Step Text */}
                    <div className="pt-0.5">
                      <h3 className="font-condensed text-lg sm:text-xl tracking-[0.06em] uppercase text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#9E9A92] max-w-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Elevated Editorial Quote & Signature Card */}
        <div className="lg:col-span-3 bronze-card-gradient relative overflow-hidden px-6 sm:px-8 py-14 sm:py-16 flex flex-col justify-between min-h-[420px]">
          {/* Subtle warm bronze radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#B48A5A]/14 blur-3xl"
          />

          <div className="relative z-10">
            <span
              aria-hidden="true"
              className="font-display text-6xl leading-none text-[#B48A5A]/45 select-none block -mb-2"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 text-lg sm:text-xl font-medium leading-snug text-[#E7E2D9]">
              Great editing isn&apos;t just about cuts and transitions—it&apos;s about pacing
              emotion until every frame earns attention.
            </blockquote>

            {/* Stylized Script Signature */}
            <div className="mt-8">
              <p className="font-script text-4xl sm:text-5xl text-[#E7E2D9] -rotate-2 inline-block">
                Dhiraj
              </p>
              <div className="mt-1 h-[1.5px] w-28 bg-gradient-to-r from-[#B48A5A] to-transparent" />
            </div>
          </div>

          {/* Bottom CTA Trigger */}
          <div className="relative z-10 pt-10">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E9A92] leading-relaxed">
              LET&apos;S CREATE SOMETHING GREAT TOGETHER.
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-4 inline-flex items-center gap-2 rounded-sm bg-[#B48A5A] px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C59B6D] cursor-pointer"
            >
              <span>BOOK AN EDIT</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
