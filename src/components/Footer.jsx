import { person } from '../data/content.js'
import { LinkedinIcon, GithubIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-ink-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-neutral-500 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {person.name}. Built with React, Vite and Tailwind CSS.</p>
        <div className="flex gap-4">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-brand"><LinkedinIcon className="h-5 w-5" /></a>
          <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-brand"><GithubIcon className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  )
}
