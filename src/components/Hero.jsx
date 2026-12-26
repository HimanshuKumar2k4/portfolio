import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Download } from 'lucide-react'
import { person, heroFacts } from '../data/content.js'
import { LinkedinIcon, GithubIcon } from './Icons.jsx'
import ParticleBg from './ParticleBg.jsx'

const social = [
  { label: 'LinkedIn', href: person.linkedin, Icon: LinkedinIcon, ext: true },
  { label: 'GitHub', href: person.github, Icon: GithubIcon, ext: true },
  { label: 'Email', href: `mailto:${person.email}`, Icon: Mail }
]

function Photo() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative mx-auto aspect-square w-[78%] max-w-[420px]">
      <div className="absolute inset-0 rounded-full bg-[#1b1b1b] ring-1 ring-ink-line" />
      <div className="absolute -inset-3 rounded-full border border-brand/25" />
      <div className="absolute inset-0 rounded-full shadow-glow opacity-60" />
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center rounded-full text-8xl font-extrabold text-brand/80" role="img" aria-label="Profile photo placeholder">HK</div>
      ) : (
        <img
          src={person.photo}
          alt={`Portrait of ${person.name}`}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full rounded-full object-cover object-top"
          fetchPriority="high"
        />
      )}
    </div>
  )
}

export default function Hero() {
  const fade = (i) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay: 0.1 + i * 0.1, ease: 'easeOut' } })

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-14">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(255,107,0,.10),transparent_55%)]" />
      <ParticleBg />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.p {...fade(0)} className="text-xl text-neutral-400">Hi, I'm</motion.p>
          <motion.h1 {...fade(1)} className="mt-1 text-2xl font-medium text-neutral-200 sm:text-3xl">{person.name}</motion.h1>
          <motion.p {...fade(2)} className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] text-brand sm:text-6xl lg:text-[4.2rem]">
            Turning data into insights.
          </motion.p>
          <motion.p {...fade(3)} className="mt-2 text-[2.1rem] font-bold leading-[1.1] text-white sm:text-5xl lg:text-[3.2rem]">
            Helping businesses make informed decisions.
          </motion.p>
          <motion.p {...fade(4)} className="mt-5 text-lg font-medium text-neutral-300">{person.title}</motion.p>
          <motion.p {...fade(5)} className="mt-3 max-w-xl text-neutral-400">
            SQL, Python, Excel and business intelligence — exploring data quality, customer behavior and performance reporting.
          </motion.p>

          <motion.div {...fade(6)} className="mt-7 flex gap-3">
            {social.map(({ label, href, Icon, ext }) => (
              <a key={label} href={href} aria-label={label} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-line bg-white/[.03] text-neutral-300 transition hover:-translate-y-0.5 hover:border-brand hover:text-brand">
                <Icon className="h-5 w-5" size={20} />
              </a>
            ))}
          </motion.div>

          <motion.div {...fade(7)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore My Projects</a>
            <a href={person.resume} download="Himanshu_Kumar_Resume.pdf" className="btn btn-ghost"><Download size={18} />Download Resume</a>
            <a href="#contact" className="btn btn-ghost">Contact Me</a>
          </motion.div>

          <motion.dl {...fade(8)} className="mt-10 inline-flex divide-x divide-ink-line rounded-xl border border-ink-line bg-ink-panel/70 backdrop-blur-sm">
            {heroFacts.map((f) => (
              <div key={f.label} className="px-5 py-4 sm:px-7">
                <dd className="text-2xl font-bold text-brand">{f.value}</dd>
                <dt className="text-sm text-neutral-300">{f.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.25 }} className="order-first lg:order-none">
          <Photo />
        </motion.div>
      </div>
    </section>
  )
}
