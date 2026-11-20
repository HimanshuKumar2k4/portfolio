import { Code2, LineChart, BarChart3, Layers, Database, Globe, Wrench, Brain } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { skills } from '../data/content.js'

const icons = { code: Code2, chart: LineChart, bar: BarChart3, layers: Layers, db: Database, globe: Globe, tool: Wrench, brain: Brain }

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Grouped by what I use them for. I list tools I work with, without ratings.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <Reveal key={s.group} delay={(i % 3) * 0.07}>
              <div className="card group h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-glow">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-black">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{s.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((it) => <span key={it} className="tag">{it}</span>)}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
