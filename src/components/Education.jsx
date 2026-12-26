import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-6">
        {education.map((e) => (
        <Reveal key={e.degree}>
        <div className="relative border-l-2 border-ink-line pl-8">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-brand shadow-glow" />
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-brand">{e.years}</p>
              {e.percentage && <span className="tag !text-brand font-semibold">{e.percentage} aggregate</span>}
            </div>
            <h3 className="mt-1 text-xl font-bold text-white">{e.degree}</h3>
            <p className="mt-1 text-neutral-300">{e.school}</p>
            <ul className="mt-4 space-y-2 text-[15px] text-neutral-400">
              {e.details.map((d) => <li key={d} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{d}</li>)}
            </ul>
          </div>
        </div>
        </Reveal>
        ))}
      </div>
    </Section>
  )
}
