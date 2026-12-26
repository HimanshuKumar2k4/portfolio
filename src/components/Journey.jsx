import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { journey } from '../data/content.js'

export default function Journey() {
  return (
    <Section id="journey" title="Experience & learning" intro="Project-based learning and hands-on analytics practice.">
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

    </Section>
  )
}
