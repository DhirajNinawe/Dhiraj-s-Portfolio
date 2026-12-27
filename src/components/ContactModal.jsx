import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, X } from 'lucide-react'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  GMAIL_COMPOSE_URL,
  WHATSAPP_URL,
} from '../data/portfolioData'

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

export default function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#111113]/88 backdrop-blur-xl p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            className="relative w-full max-w-lg overflow-hidden rounded-md border border-[rgba(231,226,217,0.18)] bg-[#17171A]/95 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle Warm Gold Top Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#B48A5A]/15 blur-3xl"
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[rgba(231,226,217,0.12)] px-6 py-5">
              <div>
                <span className="font-condensed text-[11px] tracking-[0.22em] uppercase text-[#B48A5A] block">
                  DIRECT CONTACT
                </span>
                <h2
                  id="contact-modal-title"
                  className="font-display text-3xl sm:text-4xl tracking-tight uppercase text-[#E7E2D9] mt-0.5"
                >
                  LET&apos;S WORK TOGETHER
                </h2>
                <p className="mt-1 text-xs text-[#9E9A92]">
                  Choose a channel below to start a project conversation immediately.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact modal"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(231,226,217,0.18)] bg-[#111113]/85 text-[#E7E2D9] hover:border-[#B48A5A] hover:text-[#C59B6D] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Clickable Contact Action Cards */}
            <div className="relative z-10 p-6 space-y-3.5">
              {/* WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-sm border border-[rgba(231,226,217,0.14)] bg-[#111113]/90 px-4 py-4 transition-all duration-200 hover:border-[#B48A5A] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/50 bg-[#17171A] text-[#B48A5A] group-hover:bg-[#B48A5A] group-hover:text-[#111113] transition-colors">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#B48A5A]">
                      WHATSAPP
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors truncate">
                      {CONTACT_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-[#9E9A92] group-hover:text-[#B48A5A] transition-colors" />
              </a>

              {/* Email (Gmail Compose Only) */}
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-sm border border-[rgba(231,226,217,0.14)] bg-[#111113]/90 px-4 py-4 transition-all duration-200 hover:border-[#B48A5A] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/50 bg-[#17171A] text-[#B48A5A] group-hover:bg-[#B48A5A] group-hover:text-[#111113] transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#B48A5A]">
                      EMAIL (GMAIL)
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors truncate">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-[#9E9A92] group-hover:text-[#B48A5A] transition-colors" />
              </a>

              {/* Phone Call */}
              <a
                href={CONTACT_PHONE_TEL}
                className="group flex items-center justify-between gap-4 rounded-sm border border-[rgba(231,226,217,0.14)] bg-[#111113]/90 px-4 py-4 transition-all duration-200 hover:border-[#B48A5A] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-[#B48A5A]/50 bg-[#17171A] text-[#B48A5A] group-hover:bg-[#B48A5A] group-hover:text-[#111113] transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#B48A5A]">
                      PHONE CALL
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#E7E2D9] group-hover:text-[#C59B6D] transition-colors truncate">
                      {CONTACT_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 flex-shrink-0 text-[#9E9A92] group-hover:text-[#B48A5A] transition-colors" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
