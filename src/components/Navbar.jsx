import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/content.js'

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'bg-ink/85 backdrop-blur-md border-b border-ink-line' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="text-xl font-extrabold tracking-tight text-brand">Himanshu<span className="text-white">.</span></a>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={`relative py-1 text-[15px] transition hover:text-white ${active === n.id ? 'text-brand' : 'text-neutral-400'}`}>
                {n.label}
                <span className={`absolute -bottom-0.5 left-0 h-0.5 rounded bg-brand transition-all duration-300 ${active === n.id ? 'w-full' : 'w-0'}`} />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn-primary hidden !py-2 lg:inline-flex">Hire Me</a>

        <button className="rounded-md p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-line bg-ink/95 px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-md px-2 py-3 text-lg ${active === n.id ? 'text-brand' : 'text-neutral-300'}`}>{n.label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-3 w-full">Hire Me</a>
        </div>
      )}
    </header>
  )
}
