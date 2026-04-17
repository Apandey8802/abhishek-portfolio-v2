import { motion } from 'framer-motion'
import { work } from '../data'
import SectionLabel from './SectionLabel'

export default function Work() {
  return (
    <section id="work" className="py-28 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <SectionLabel index="§ 01">Selected work</SectionLabel>

        <h2 className="mt-10 max-w-3xl text-balance font-display text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-tight">
          A short list of things I've shipped and am proud of.
        </h2>

        <ul className="mt-20 divide-y divide-line border-y hairline">
          {work.map((item, i) => (
            <WorkRow key={item.index} item={item} delay={i * 0.05} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function WorkRow({ item, delay }) {
  const Content = (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-12 gap-6 py-10 transition-colors hover:bg-paper-raised/40 lg:py-14"
    >
      <div className="col-span-12 flex items-center gap-4 text-ink-dim md:col-span-2">
        <span className="font-mono text-[11px] tracking-[0.2em]">{item.index}</span>
        <span className="font-mono text-[11px] tracking-[0.2em]">{item.year}</span>
      </div>

      <div className="col-span-12 md:col-span-5">
        <h3 className="font-display text-2xl tracking-tight transition-transform group-hover:-translate-x-0.5 md:text-3xl">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] text-ink-muted">{item.client}</p>
      </div>

      <div className="col-span-12 md:col-span-5">
        <p className="text-pretty text-[15px] leading-relaxed text-ink-dim">{item.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.15em] text-ink-muted">
          <span>{item.role}</span>
          <span aria-hidden>·</span>
          <span>{item.stack.join(' · ')}</span>
          {item.href && (
            <>
              <span aria-hidden>·</span>
              <span className="text-ink underline-offset-4 group-hover:underline">View ↗</span>
            </>
          )}
        </div>
      </div>
    </motion.article>
  )

  return (
    <li>
      {item.href ? (
        <a href={item.href} target="_blank" rel="noreferrer" className="block focus:outline-none">
          {Content}
        </a>
      ) : (
        Content
      )}
    </li>
  )
}
