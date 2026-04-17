import { motion } from 'framer-motion'
import { profile } from '../data'
import SectionLabel from './SectionLabel'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'in/abhishek-kumar-pandey', href: profile.linkedin },
  { label: 'GitHub', value: '@Apandey8802', href: profile.github },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 lg:py-44">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionLabel index="§ 04">Contact</SectionLabel>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance mt-12 max-w-4xl font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.98] tracking-tight"
        >
          Have a problem worth solving?{' '}
          <a
            href={`mailto:${profile.email}`}
            className="italic text-ink-dim underline decoration-line decoration-1 underline-offset-[0.15em] transition-colors hover:text-ink hover:decoration-ink"
          >
            Let's talk.
          </a>
        </motion.h2>

        <div className="mt-20 grid grid-cols-1 gap-px bg-line sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group flex flex-col gap-2 bg-paper px-6 py-8 transition-colors hover:bg-paper-raised"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {c.label}
              </span>
              <span className="flex items-center justify-between text-[15px] text-ink">
                {c.value}
                <span aria-hidden className="text-ink-dim transition-transform group-hover:translate-x-0.5">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
