import { BookOpen, FileText, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { research as r } from '../data/content.js'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const Ph = ({ v, hint }) => v ? <>{v}</> : <span className="italic text-neutral-500">{hint}</span>

function Row({ label, children }) {
  return (
    <div className="grid gap-1 border-b border-ink-line py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-neutral-400">{label}</dt>
      <dd className="text-neutral-200">{children}</dd>
    </div>
  )
}

export default function Research() {
  return (
    <Section id="research" title="Research & publications">
      <Reveal>
        <article className="card p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><BookOpen size={24} /></div>
            <div>
              <h3 className="font-serif text-xl text-white sm:text-2xl"><Ph v={r.title} hint="Research paper title" /></h3>
              {!r.title && <p className="mt-1 text-sm text-neutral-500">Research details will be added here.</p>}
            </div>
          </div>
          <dl className="mt-6">
            <Row label="Abstract"><Ph v={r.abstract} hint="Abstract" /></Row>
            <Row label="Research area"><Ph v={r.area} hint="Research area" /></Row>
            <Row label="Authors"><Ph v={r.authors} hint="Authors" /></Row>
            <Row label="Published in"><Ph v={r.venue} hint="Publication, conference or journal" /></Row>
            <Row label="Publication date"><Ph v={r.date} hint="Publication date" /></Row>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {r.pdf ? <a href={r.pdf} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><FileText size={16} />Paper PDF</a>
              : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true"><FileText size={16} />Paper PDF soon</span>}
            {r.link ? <a href={r.link} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><ExternalLink size={16} />DOI / publication link</a>
              : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true"><ExternalLink size={16} />DOI link soon</span>}
          </div>
        </article>
      </Reveal>
    </Section>
  )
}
