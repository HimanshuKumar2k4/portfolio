import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { about, interests } from '../data/content.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal className="space-y-4 text-lg leading-relaxed text-neutral-300">
          {about.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="card p-6">
          <h3 className="text-lg font-semibold text-white">What I'm interested in</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {interests.map((i) => <span key={i} className="tag">{i}</span>)}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
