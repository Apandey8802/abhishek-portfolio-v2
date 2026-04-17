import { motion } from 'framer-motion'
import { intro, practice } from '../data'
import SectionLabel from './SectionLabel'

export default function About() {
  return (
    <section id="about" className="relative py-28 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionLabel index="§ 02">About</SectionLabel>

        <div className="mt-16 grid grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-7"
          >
            <p className="text-balance font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.15] tracking-tight">
              {intro.lede}
            </p>
            <p className="text-pretty mt-8 max-w-xl text-[15px] leading-relaxed text-ink-dim">
              {intro.body}
            </p>
            <p className="text-pretty mt-6 max-w-xl text-[15px] leading-relaxed text-ink-dim">
              My favourite work sits just below the surface — the scheduler that
              runs at 9am without anyone noticing, the form that gets filled the
              first time, the interface that doesn't need a training session.
            </p>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-5 lg:pl-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Practice
            </p>
            <ul className="mt-5 space-y-3">
              {practice.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b hairline pb-3 text-[14px] text-ink"
                >
                  <span aria-hidden className="text-ink-muted">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
