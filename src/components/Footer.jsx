import { useState } from 'react'
import { ArrowRight, Check, Copy, Mail, MapPin, Sparkles } from 'lucide-react'
import {
  CONTACT_EMAIL,
  GMAIL_COMPOSE_URL,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from '../data/portfolioData'

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  )
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  )
}

const SOCIAL_ICON_MAP = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  YouTube: YouTubeIcon,
}

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.open(GMAIL_COMPOSE_URL, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <footer id="contact" className="relative w-full bg-[#111113] pt-16 sm:pt-20 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-14 border-b border-[rgba(231,226,217,0.12)]">
          {/* Left Column: Bold Headline & Direct Contact CTAs */}
          <div className="lg:col-span-4 space-y-5">
            <div className="relative inline-block">
              <h2 className="font-display uppercase leading-[0.88] tracking-tight text-5xl sm:text-6xl text-[#E7E2D9]">
                LET&apos;S WORK
                <br />
                TOGETHER
              </h2>
              <Sparkles
                aria-hidden="true"
                className="w-5 h-5 text-[#B48A5A] absolute -right-7 top-9"
              />
            </div>

            <p className="text-xs sm:text-sm text-[#9E9A92] leading-relaxed max-w-xs">
              Currently open for brand campaigns, sports broadcast edits, and high-retention UGC
              collaborations worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B48A5A] px-4 py-2.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C59B6D]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Me</span>
              </a>

              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-sm border border-[rgba(231,226,217,0.2)] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E7E2D9] transition-colors hover:border-[#B48A5A] hover:text-[#C59B6D]"
              >
                <span>Email Directly</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B48A5A] transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Middle Column: Direct Email, Location & Social Links */}
          <div className="lg:col-span-4 space-y-4">
            {/* Email with Copy Action */}
            <div className="flex items-center justify-between gap-3 border-b border-[rgba(231,226,217,0.12)] pb-4">
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/45 bg-[#17171A] text-[#B48A5A] group-hover:bg-[#B48A5A]/15 transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#9E9A92]">EMAIL</p>
                  <p className="text-xs sm:text-sm font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors truncate">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="flex-shrink-0 rounded-sm border border-[rgba(231,226,217,0.12)] bg-[#17171A] px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#9E9A92] hover:border-[#B48A5A] hover:text-[#E7E2D9] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#B48A5A]" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5 border-b border-[rgba(231,226,217,0.12)] pb-4">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/45 bg-[#17171A] text-[#B48A5A]">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#9E9A92]">LOCATION</p>
                <p className="text-xs sm:text-sm font-medium text-[#E7E2D9]">
                  Nagpur, India • Available Worldwide
                </p>
              </div>
            </div>

            {/* Social & Direct Messaging Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.name]
                if (social.comingSoon || !social.url) {
                  return (
                    <div
                      key={social.name}
                      aria-disabled="true"
                      className="flex items-center gap-3 rounded-sm border border-[rgba(231,226,217,0.08)] bg-[#17171A]/60 px-3 py-2.5 text-[#9E9A92] cursor-not-allowed select-none"
                    >
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(231,226,217,0.12)] bg-[#111113] text-[#9E9A92]">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#9E9A92] leading-tight">
                          {social.name}
                        </p>
                        <span className="mt-1 inline-block rounded-xs border border-[rgba(231,226,217,0.12)] bg-[#111113] px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.1em] uppercase text-[#B48A5A]">
                          Coming soon
                        </span>
                      </div>
                    </div>
                  )
                }

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-sm border border-[rgba(231,226,217,0.12)] bg-[#17171A] px-3 py-2.5 transition-colors hover:border-[#B48A5A]"
                  >
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/45 bg-[#111113] text-[#B48A5A] group-hover:bg-[#B48A5A]/15 transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors leading-tight">
                        {social.name}
                      </p>
                      <p className="text-[10px] text-[#9E9A92] truncate mt-0.5">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                )
              })}

              {/* WhatsApp Social / Direct Card */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-sm border border-[rgba(231,226,217,0.12)] bg-[#17171A] px-3 py-2.5 transition-colors hover:border-[#B48A5A]"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/45 bg-[#111113] text-[#B48A5A] group-hover:bg-[#B48A5A]/15 transition-colors">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors leading-tight">
                    WhatsApp
                  </p>
                  <p className="text-[10px] text-[#9E9A92] truncate mt-0.5">Direct chat</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Subtle Dark Studio Visual Card */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-md border border-[rgba(231,226,217,0.12)] bg-[#17171A] p-5 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#B48A5A]/14 blur-2xl pointer-events-none" />

              {/* Mini NLE Studio Header */}
              <div className="flex items-center justify-between border-b border-[rgba(231,226,217,0.12)] pb-3 text-[10px] tracking-[0.16em] uppercase text-[#9E9A92]">
                <span className="inline-flex items-center gap-1.5 text-[#E7E2D9]">
                  <span className="w-2 h-2 rounded-full bg-[#B48A5A]" />
                  FRAMEFLOW STUDIOS
                </span>
                <span>TIMELINE READY</span>
              </div>

              {/* Editorial Card Copy */}
              <div className="py-5">
                <p className="font-condensed text-2xl sm:text-3xl leading-[0.95] tracking-wide uppercase text-[#E7E2D9]">
                  WE CRAFT
                  <br />
                  <span className="text-[#B48A5A]">HIGH-RETENTION</span>
                  <br />
                  VISUAL STORIES
                </p>
              </div>

              {/* Stylized NLE Track Bars */}
              <div className="space-y-1.5 pt-2 border-t border-[rgba(231,226,217,0.12)]">
                <div className="flex gap-1.5 h-2">
                  <span className="w-1/4 rounded-xs bg-[#B48A5A]" />
                  <span className="w-2/4 rounded-xs bg-[rgba(231,226,217,0.14)]" />
                  <span className="w-1/4 rounded-xs bg-[#B48A5A]/55" />
                </div>
                <div className="flex gap-1.5 h-2">
                  <span className="w-2/5 rounded-xs bg-[rgba(231,226,217,0.08)]" />
                  <span className="w-1/5 rounded-xs bg-[#C59B6D]/80" />
                  <span className="w-2/5 rounded-xs bg-[rgba(231,226,217,0.14)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.16em] uppercase text-[#9E9A92]">
          <p>&copy; {new Date().getFullYear()} DHIRAJ S NINAWE. ALL RIGHTS RESERVED.</p>
          <p className="text-[#9E9A92]/60">VIDEO EDITOR • CREATIVE DIRECTOR</p>
        </div>
      </div>
    </footer>
  )
}
