import { GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { journey, training } from '../data/content.js'

export default function Journey() {
  return (
    <Section id="journey" title="Experience & learning" intro="Project-based learning and current training. This is learning, not employment.">
      <div className="grid gap-6 lg:grid-cols-2">
        {journey.map((j, i) => (
          <Reveal key={j.title} delay={i * 0.08}>
            <div className="card h-full p-6">
              <h3 className="text-lg font-semibold text-white">{j.title}</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {j.items.map((it) => (
                  <li key={it} className="flex gap-2 text-[15px] text-neutral-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{it}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <div className="card flex flex-col gap-4 border-brand/40 p-6 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><GraduationCap size={28} /></div>
          <div className="flex-1">
            <p className="text-sm text-neutral-400">Current training</p>
            <h3 className="text-xl font-bold text-white">{training.course}</h3>
            <p className="text-neutral-300">{training.org}</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/50 px-4 py-1.5 text-sm text-brand">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />{training.status}
          </span>
        </div>
      </Reveal>
    </Section>
  )
}
