import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data'

export default function Hero() {
  const spot = useRef(null)

  useEffect(() => {
    const el = spot.current
    if (!el) return
    const onMove = (e) => {
      const { innerWidth: w, innerHeight: h } = window
      const x = (e.clientX / w) * 100
      const y = (e.clientY / h) * 100
      el.style.setProperty('--x', `${x}%`)
      el.style.setProperty('--y', `${y}%`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section id="top" className="relative isolate overflow-hidden pt-40 pb-28 lg:pt-56 lg:pb-40">
      <div
        ref={spot}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(600px circle at var(--x, 50%) var(--y, 30%), rgba(245,245,242,0.07), transparent 55%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim"
        >
          <span className="h-px w-8 bg-ink-muted" />
          {profile.location} · {profile.company}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-tight"
        >
          I build <em className="italic">quiet,</em>
          <br />
          dependable software<br />
          for <span className="text-ink-dim">enterprise teams.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-pretty mt-10 max-w-xl text-[15px] leading-relaxed text-ink-dim"
        >
          Tech consultant at Boston Consulting Group. I work at the seam between
          operations and engineering — turning manual processes into systems that
          run themselves, and rough internal tools into products people actually
          want to use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center gap-4 text-sm"
        >
          <a
            href="#work"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink px-5 py-2.5 font-medium text-paper transition-transform hover:-translate-y-0.5"
          >
            Selected work
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-3 rounded-full border hairline px-5 py-2.5 text-ink-dim transition-colors hover:border-ink hover:text-ink"
          >
            Say hello
          </a>
        </motion.div>
      </div>

      <div aria-hidden className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted md:block">
        scroll
      </div>
    </section>
  )
}
