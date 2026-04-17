import { motion } from 'framer-motion'
import { experience } from '../data'
import SectionLabel from './SectionLabel'

export default function Experience() {
  return (
    <section id="experience" className="py-28 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionLabel index="§ 03">Experience</SectionLabel>

        <div className="mt-16 grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="text-balance font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05] tracking-tight">
              Four years of building in-house, end-to-end.
            </h2>
          </div>

          <ol className="col-span-12 lg:col-span-8 lg:border-l hairline lg:pl-10">
            {experience.map((role, i) => (
              <motion.li
                key={`${role.company}-${role.period}`}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-15%' }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-12 gap-6 border-b hairline py-8 last:border-b-0"
              >
                <div className="col-span-12 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-dim md:col-span-3">
                  {role.period}
                </div>
                <div className="col-span-12 md:col-span-9">
                  <p className="text-[17px] font-medium">{role.role}</p>
                  <p className="mt-1 text-[13px] text-ink-muted">{role.company}</p>
                  <p className="text-pretty mt-3 text-[14px] leading-relaxed text-ink-dim">
                    {role.note}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
