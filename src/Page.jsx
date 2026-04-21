import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ─────────────────────────────────────────────
   Assets
───────────────────────────────────────────── */
const LOGO = '/assets/9339f0_9084047e1ca74ce69a1a2e0f6ed296a4~mv2.avif'
const EMBLEM = '/assets/9339f0_eef409cd7ec84e5b909bf6abc1296aa2~mv2.avif'
const VIDEO_DESKTOP = '/assets/herosection1.mp4'
const VIDEO_MOBILE = '/assets/mobielreviewherosection.mp4'

/* ─────────────────────────────────────────────
   Cycling text slides — each has its own position
───────────────────────────────────────────── */
const slides = [
  {
    id: 0,
    heading: "Celebrating India's\nBotanical Heritage",
    body: "At Hymns & Herbs, we believe in preserving the natural fragrance of India's finest flowers. Our mission is to share the richness of Indian flora with the world while supporting sustainable farming practices and ethical communities.",
    position: 'top-[12%] right-[4%] md:right-[6%] max-w-[30%] md:max-w-[16%] text-right',
  },
  {
    id: 1,
    heading: 'Pure Indian\nBotanical Absolutes',
    body: "Hymns & Herbs brings India's finest flowers to the world. Our carefully curated blooms are distilled into exquisite absolutes and essential oils, capturing nature's purest essence.",
    position: 'bottom-[14%] left-[4%] md:left-[6%] max-w-[30%] md:max-w-[16%] text-left',
  },
]

const SLIDE_DURATION = 8000

/* ─────────────────────────────────────────────
   Contact items
───────────────────────────────────────────── */
const contactItems = [
  { icon: 'call', text: '+44-7776681468', href: 'tel:+447776681468' },
  // { icon: 'language',    text: 'hymnsandherbs.com',           href: 'https://hymnsandherbs.com' },
  { icon: 'mail', text: 'girish@hymnsandherbs.com', href: 'mailto:girish@hymnsandherbs.com' },
  { icon: 'location_on', text: 'Uncle Apartments, 3 Park Lane, Wembley - HA9 7FG, UK.', href: null },
]

/* ─────────────────────────────────────────────
   Fade variants
───────────────────────────────────────────── */
const fadeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 2.5, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0, y: -8,
    transition: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] },
  },
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function Page() {
  const [current, setCurrent] = useState(0)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, SLIDE_DURATION)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-screen max-w-full bg-[#0a0c0a] text-[#e2e3df] antialiased overflow-x-hidden">

      {/* ══════════════════════════════════════
          SECTION 1 — Full-screen video
      ══════════════════════════════════════ */}
      <section className="relative h-[100dvh] overflow-hidden">

        {/* Mobile video */}
        <video
          src={VIDEO_MOBILE}
          autoPlay loop muted playsInline
          className="absolute inset-0 w-full h-full object-cover object-center md:hidden"
        />
        {/* Desktop video */}
        <video
          src={VIDEO_DESKTOP}
          autoPlay loop muted playsInline
          onPlaying={() => setTimeout(() => setVideoReady(true), 800)}
          className="absolute inset-0 w-full h-full object-cover hidden md:block"
        />

        {/* Cycling text overlay — desktop only, shown after video loads */}
        <div className="hidden md:block">
          <AnimatePresence mode="sync">
            {videoReady && <motion.div
              key={current}
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`absolute z-10 ${slides[current].position}`}
            >
              {slides[current].heading && (
                <h2
                  className="text-[#FFD26D] text-2xl sm:text-3xl md:text-4xl leading-tight mb-2 drop-shadow-lg"
                  style={{ fontFamily: "'Pinyon Script', cursive" }}
                >
                  {slides[current].heading.split('\n').map((line, i) => (
                    <span key={i} className="block whitespace-nowrap">{line}</span>
                  ))}
                </h2>
              )}
              {slides[current].body && (
                <p className="font-serif italic text-[#e8dcc8]/90 text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-md text-justify">
                  {slides[current].body}
                </p>
              )}
            </motion.div>}
          </AnimatePresence>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${i === current ? 'bg-[#FFD26D] w-4' : 'bg-[#FFD26D]/30'
                }`}
            />
          ))}
        </div>

        {/* Bottom fade into footer */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-10" />

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="material-symbols-outlined text-[#FFD26D]/50 text-xl"
          >
            keyboard_arrow_down
          </motion.span>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          SECTION 2 — Footer on scroll
      ══════════════════════════════════════ */}
      <section className="relative bg-black flex flex-col justify-end min-h-[70vh] md:min-h-[40vh] px-6 md:px-14 pb-8 md:pb-10">

        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black pointer-events-none" />

        {/* Contact + Emblem */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between gap-8 md:gap-6 z-10">

          {/* Contact list + copyright — bottom on mobile, left on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 md:order-1 w-full md:w-auto"
          >
            <ul className="space-y-3 md:space-y-4 mb-4">
              {contactItems.map(({ icon, text, href }) => (
                <li key={text} className="flex items-start gap-2 md:gap-3 justify-center md:justify-start">
                  <span
                    className="material-symbols-outlined text-[#FFD26D] shrink-0 mt-0.5"
                    style={{ fontSize: '14px' }}
                  >
                    {icon}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      className="font-serif italic text-[#FFD26D] text-xs md:text-sm hover:text-[#FFD26D]/70 transition-colors leading-snug"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="font-serif italic text-[#FFD26D] text-xs md:text-sm leading-snug max-w-[240px] md:max-w-xs text-left">
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="font-serif text-[#e8dcc8]/40 text-[10px] md:text-xs tracking-wide text-center md:text-left">
              © 2026 Hymns and Herbs – All Rights Reserved
            </p>
          </motion.div>

          {/* Emblem + brand name — top on mobile, right on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="order-1 md:order-2 flex flex-col items-center gap-1 shrink-0"
          >
            <img
              src={EMBLEM}
              alt="Hymns & Herbs emblem"
              className="h-20 sm:h-24 md:h-32 w-auto object-contain"
            />
            <p
              className="text-[#FFD26D] text-lg sm:text-xl md:text-2xl"
              style={{ fontFamily: "'Pinyon Script', cursive" }}
            >
              Hymns &amp; Herbs
            </p>
          </motion.div>

        </div>
      </section>

    </div>
  )
}
