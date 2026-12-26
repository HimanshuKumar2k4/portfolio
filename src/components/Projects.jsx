import { ExternalLink, FileText } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects } from '../data/content.js'
import { GithubIcon } from './Icons.jsx'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function ProjectCard({ p }) {
  return (
    <div className="card flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-glow">
      {p.image && <img src={p.image} alt={p.title + " chart"} className="mb-5 w-full rounded-lg" loading="lazy" />}<h3 className="text-xl font-bold text-white">{p.title}</h3>
      <p className="mt-3 text-neutral-400">{p.summary}</p>
      <ul className="mt-4 space-y-2 text-[15px] text-neutral-300">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{pt}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        {p.github && <a href={p.github} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><GithubIcon className="h-4 w-4" />GitHub</a>}
        {p.download && <a href={p.download} download className="btn btn-ghost !px-4 !py-2 text-sm"><FileText size={16} />{p.downloadLabel || 'Excel dashboard'}</a>}
        {p.demo && <a href={p.demo} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><ExternalLink size={16} />View report</a>}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="AI-assisted, reproducible analytics case studies using synthetic data, plus earlier technical projects. These are portfolio demonstrations, not client work.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => <Reveal key={p.title} delay={i * 0.08}><ProjectCard p={p} /></Reveal>)}
      </div>
    </Section>
  )
}
