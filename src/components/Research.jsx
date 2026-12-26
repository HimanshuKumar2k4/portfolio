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
    <Section id="research" title="Academic research">
      <Reveal>
        <article className="card p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand"><BookOpen size={24} /></div>
            <div>
              <h3 className="font-serif text-xl text-white sm:text-2xl"><Ph v={r.title} hint="Research paper title" /></h3>
              {!r.venue && <p className="mt-1 text-sm text-neutral-400">Academic research topic; publication status and citation not yet verified.</p>}
            </div>
          </div>
          <dl className="mt-6">
            {[["Abstract",r.abstract],["Research area",r.area],["Authors",r.authors],["Published in",r.venue],["Publication date",r.date]].filter(([,value])=>value).map(([label,value])=><Row key={label} label={label}>{value}</Row>)}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {r.pdf && <a href={r.pdf} {...ext} className="btn btn-primary">Paper PDF</a>}
            {r.link && <a href={r.link} {...ext} className="btn btn-ghost">Publication link</a>}
          </div>
        </article>
      </Reveal>
    </Section>
  )
}
