import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import { person } from '../data/content.js'
import { LinkedinIcon, GithubIcon } from './Icons.jsx'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  // No backend: this opens the visitor's own email app with the message pre-filled.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${f.name}`)
    const body = encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`
  }

  return (
    <Section id="contact" title="Contact" intro="Open to data analyst, data science and AI/ML opportunities. The quickest way to reach me is email.">
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-4">
            <li><a href={`mailto:${person.email}`} className="card flex items-center gap-4 p-4 transition hover:border-brand/60"><Mail className="text-brand" /><span className="break-all">{person.email}</span></a></li>
            <li><a href={person.phoneHref} className="card flex items-center gap-4 p-4 transition hover:border-brand/60"><Phone className="text-brand" />{person.phone}</a></li>
            <li className="card flex items-center gap-4 p-4"><MapPin className="text-brand" />{person.location}</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${person.email}`} className="btn btn-primary"><Mail size={18} />Email Me</a>
            <a href={person.linkedin} {...ext} className="btn btn-ghost"><LinkedinIcon className="h-[18px] w-[18px]" />LinkedIn</a>
            <a href={person.github} {...ext} className="btn btn-ghost"><GithubIcon className="h-[18px] w-[18px]" />GitHub</a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="card space-y-4 p-6">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-neutral-400">Your name</label>
              <input id="name" required value={f.name} onChange={set('name')} className="field" placeholder="Jane Doe" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-neutral-400">Your email</label>
              <input id="email" type="email" required value={f.email} onChange={set('email')} className="field" placeholder="jane@company.com" autoComplete="email" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-neutral-400">Message</label>
              <textarea id="message" required rows={5} value={f.message} onChange={set('message')} className="field resize-none" placeholder="How can I help?" />
            </div>
            <button type="submit" className="btn btn-primary w-full">Open in my email app</button>
            <p className="text-sm text-neutral-500">This form has no server. It opens your email app with the message ready to send.</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
