import { Award, ExternalLink, BadgeCheck, Plus } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { certificates } from '../data/content.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Cert({ c }) {
  return (
    <div className="card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand/60">
      {c.image ? (
        <img src={c.image} alt={`${c.title} preview`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand/10 to-transparent text-brand/70"><Award size={52} /></div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{c.title}</h3>
        <p className="mt-1 text-sm text-neutral-500">{c.issuer || 'Issuing organization: add later'}{c.date ? ` • ${c.date}` : ''}</p>
        <p className="mt-3 text-[15px] text-neutral-400">{c.summary}</p>
        <div className="mt-3 flex flex-wrap gap-2">{c.skills.map((s) => <span key={s} className="tag !py-0.5 text-xs">{s}</span>)}</div>
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {c.link ? <a href={c.link} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><ExternalLink size={16} />View certificate</a>
            : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true">Certificate link soon</span>}
          {c.verify && <a href={c.verify} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><BadgeCheck size={16} />Verify</a>}
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  return (
    <Section id="certificates" title="Certificates & certifications">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => <Reveal key={c.title}><Cert c={c} /></Reveal>)}
        {[0, 1].map((i) => (
          <Reveal key={i} delay={0.08}>
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-ink-line p-6 text-center text-neutral-500">
              <Plus size={28} />
              <p>More certificates will be added here</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
