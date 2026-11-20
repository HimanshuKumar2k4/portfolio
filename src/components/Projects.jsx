import { ExternalLink, FileText, Image as ImageIcon, Cloud } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { projects, finalProject } from '../data/content.js'
import { GithubIcon } from './Icons.jsx'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function ProjectCard({ p }) {
  return (
    <div className="card flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-glow">
      <h3 className="text-xl font-bold text-white">{p.title}</h3>
      <p className="mt-3 text-neutral-400">{p.summary}</p>
      <ul className="mt-4 space-y-2 text-[15px] text-neutral-300">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{pt}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <a href={p.github} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><GithubIcon className="h-4 w-4" />GitHub</a>
        {p.demo && <a href={p.demo} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><ExternalLink size={16} />Live demo</a>}
      </div>
    </div>
  )
}

const Placeholder = ({ children }) => <span className="italic text-neutral-500">{children}</span>

function Block({ label, value, hint }) {
  return (
    <div className="rounded-xl border border-ink-line bg-ink/60 p-4">
      <h4 className="text-sm font-semibold text-brand">{label}</h4>
      <p className="mt-1.5 text-[15px] text-neutral-300">{value || <Placeholder>{hint}</Placeholder>}</p>
    </div>
  )
}

function FinalYear() {
  const f = finalProject
  return (
    <div className="card relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative">
        <span className="rounded-full bg-brand px-3 py-1 text-sm font-semibold text-black">{f.badge}</span>
        <h3 className="mt-4 flex items-center gap-3 text-2xl font-bold text-white sm:text-3xl"><Cloud className="text-brand" />{f.title}</h3>
        <p className="mt-3 max-w-3xl text-neutral-400">{f.intro}</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Block label="Project overview" value={f.overview} hint="Add a short overview of the project." />
          <Block label="Problem statement" value={f.problem} hint="Add the problem this project addresses." />
          <Block label="Objectives" value={f.objectives} hint="Add the project objectives." />
          <Block label="System architecture" value={f.architecture} hint="Add architecture details or a diagram." />
          <Block label="AI chatbot functionality" value={f.chatbot} hint="Describe what the chatbot does." />
          <Block label="Cloud computing implementation" value={f.cloud} hint="Describe the cloud implementation." />
        </div>

        <div className="mt-5">
          <h4 className="text-sm font-semibold text-brand">Technologies used</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {f.tech.length ? f.tech.map((t) => <span key={t} className="tag">{t}</span>) : <Placeholder>Technologies will be added here.</Placeholder>}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="text-sm font-semibold text-brand">Screenshots</h4>
          {f.screenshots.length ? (
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {f.screenshots.map((s) => <img key={s} src={s} alt={`${f.title} screenshot`} loading="lazy" className="rounded-lg border border-ink-line" />)}
            </div>
          ) : (
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex aspect-video items-center justify-center rounded-lg border border-dashed border-ink-line text-neutral-600"><ImageIcon size={26} /></div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {f.documentation ? <a href={f.documentation} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><FileText size={16} />Documentation</a> : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true"><FileText size={16} />Documentation soon</span>}
          {f.github ? <a href={f.github} {...ext} className="btn btn-ghost !px-4 !py-2 text-sm"><GithubIcon className="h-4 w-4" />GitHub</a> : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true"><GithubIcon className="h-4 w-4" />Repository soon</span>}
          {f.demo ? <a href={f.demo} {...ext} className="btn btn-primary !px-4 !py-2 text-sm"><ExternalLink size={16} />Live demo</a> : <span className="btn btn-ghost !px-4 !py-2 cursor-not-allowed text-sm opacity-50" aria-disabled="true"><ExternalLink size={16} />Demo soon</span>}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Things I've built to practice analytics, machine learning and software development.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => <Reveal key={p.title} delay={i * 0.08}><ProjectCard p={p} /></Reveal>)}
      </div>
      <Reveal className="mt-6"><FinalYear /></Reveal>
    </Section>
  )
}
