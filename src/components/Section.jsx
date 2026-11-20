import Reveal from './Reveal.jsx'

export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          {title}
          <span className="mt-3 block h-1 w-14 rounded bg-brand" />
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-neutral-400">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}
