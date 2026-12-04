import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

const values = [
  ['Honest materials', 'Damascus, D2 and high-carbon steel with real wood, brass and leather. No shortcuts.'],
  ['Made by hand', 'Every blade is shaped, ground and finished by hand, so no two pieces are exactly alike.'],
  ['Built to be used', 'Our knives are made for camps, kitchens and collections, and to last for years.'],
]

export default function About() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="label">About us</p>
          <h1 className="h-display text-5xl md:text-7xl mt-4">Crafted, not<br /><span className="italic text-neutral-400">manufactured.</span></h1>
          <p className="text-neutral-400 leading-relaxed mt-8">Cutlery CraftCo is a handmade knife brand. We make hunting knives, chef sets, folding knives, swords and axes, with a focus on Damascus and high-carbon steel, real wood handles and hand-stitched leather sheaths.</p>
          <p className="text-neutral-400 leading-relaxed mt-5">Started on Instagram, we now bring the full collection online so you can order directly, or ask for a custom piece made exactly the way you want it.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/shop" className="btn">Shop collection</Link>
            <Link to="/custom" className="btn-ghost">Custom order</Link>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="grid grid-cols-2 gap-4">
            <img src="/products/p7.jpg" alt="" className="w-full aspect-[3/4] object-cover grayscale" />
            <img src="/products/p4.jpg" alt="" className="w-full aspect-[3/4] object-cover grayscale mt-10" />
          </div>
        </Reveal>
      </section>

      <section className="bg-coal border-y border-white/10 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-px bg-white/10">
          {values.map(([t, d], k) => (
            <Reveal key={t} delay={k * 100} className="bg-coal p-10">
              <span className="font-serif text-5xl text-neutral-800">0{k + 1}</span>
              <h3 className="font-serif text-3xl text-white mt-6">{t}</h3>
              <p className="text-neutral-500 text-sm mt-4 leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-28 text-center">
        <Reveal>
          <h2 className="h-display text-4xl md:text-6xl">Have a design in mind?</h2>
          <p className="text-neutral-500 mt-6">Tell us the steel, handle and size. We build it.</p>
          <Link to="/custom" className="btn mt-10">Start a custom build</Link>
        </Reveal>
      </section>
    </>
  )
}