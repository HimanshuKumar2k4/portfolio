import { Award, ExternalLink, BadgeCheck } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { certificates } from '../data/content.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Cert({ c }) {
  return (
    <div className="card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand/60">
      {c.image ? (
        <a href={c.image} {...ext} aria-label={`Open full-size ${c.title} certificate`} className="group relative block aspect-[4/3] w-full overflow-hidden bg-neutral-900 p-2 focus-visible:outline-brand">
          <img src={c.image} alt={`${c.title} certificate issued by ${c.issuer}`} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white shadow-lg"><ExternalLink size={13} />Full view</span>
        </a>
      ) : (
        <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-800 via-neutral-900 to-ink px-5 pb-9 pt-5">
          <div aria-hidden="true" className="relative flex aspect-[1.48] w-full max-w-[290px] flex-col items-center justify-center overflow-hidden rounded-sm border border-stone-300 bg-[#f5f1e9] px-5 shadow-xl shadow-black/30">
            <div className="pointer-events-none absolute inset-2 rounded-sm border border-[#a89273]" />
            <div className="absolute left-0 top-0 h-10 w-10 border-b border-r border-[#c4b59b] bg-[#d9cdbb]" />
            <div className="absolute bottom-0 right-0 h-10 w-10 border-l border-t border-[#c4b59b] bg-[#d9cdbb]" />
            <Award className="mb-2 h-9 w-9 text-[#95713e]" strokeWidth={1.5} />
            <div className="font-serif text-lg font-bold tracking-[0.08em] text-stone-700 sm:text-base xl:text-lg">CERTIFICATE</div>
            <div className="mt-2 h-px w-14 bg-[#b6a17f]" />
            <div className="mt-3 h-1.5 w-2/3 rounded-full bg-stone-300" />
            <div className="mt-2 h-1.5 w-1/2 rounded-full bg-stone-300" />
            <div className="mt-4 flex w-2/3 justify-between gap-6"><span className="h-px flex-1 bg-[#b6a17f]"/><span className="h-px flex-1 bg-[#b6a17f]"/></div>
          </div>
          <span className="absolute bottom-3 text-center text-[11px] font-medium text-neutral-300">Illustrative preview · Original not uploaded</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{c.title}</h3>
        <p className="mt-1 text-sm text-neutral-500">{c.issuer}{c.date ? ` • ${c.date}` : ''}</p>
        <p className="mt-3 text-[15px] text-neutral-400">{c.summary}</p>
        <div className="mt-3 flex flex-wrap gap-2">{c.skills.map((s) => <span key={s} className="tag !py-0.5 text-xs">{s}</span>)}</div>
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {c.image ? <a href={c.image} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><ExternalLink size={16} />View certificate</a>
            : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true">Certificate image not uploaded</span>}
          {c.link && <a href={c.link} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><ExternalLink size={16} />LinkedIn post</a>}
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
      </div>
    </Section>
  )
}
