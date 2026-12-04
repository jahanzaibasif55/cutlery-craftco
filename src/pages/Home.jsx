import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import InstagramFeed from '../components/InstagramFeed'

const slides = [
  { u: 'https://unsplash.com/photos/e7A4f_gJvaI/download?w=1920', f: '/products/p3.jpg' },
  { u: 'https://unsplash.com/photos/ht1rS6vt7YM/download?w=1920', f: '/products/p7.jpg' },
  { u: 'https://unsplash.com/photos/QmtGwXAJVKc/download?w=1920', f: '/products/p6.jpg' },
]

const cats = [
  ['Hunting Knives', '/products/p4.jpg'],
  ['Swords', '/products/p6.jpg'],
  ['Kitchen Knives', '/products/p5.jpg'],
  ['Folding Knives', '/products/p3.jpg'],
]

const process = [
  ['Forge', 'Damascus and high-carbon steel is layered, heated and hammered by hand.'],
  ['Shape', 'The blade is ground, heat treated and brought to a razor edge.'],
  ['Handle', 'Rosewood, walnut or olive wood is fitted, pinned and polished.'],
  ['Finish', 'Every piece is paired with a hand-stitched leather sheath.'],
]

export default function Home() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 6500)
    return () => clearInterval(t)
  }, [])
  const featured = [4, 6, 5, 7].map((id) => products.find((p) => p.id === id))

  return (
    <>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] overflow-hidden flex items-end md:items-center">
        {slides.map((s, idx) => (
          <div key={idx} className={`absolute inset-0 transition-opacity duration-[2000ms] ${idx === i ? 'opacity-100' : 'opacity-0'}`}>
            <div
              key={idx === i ? 'on' : 'off'}
              className={`absolute inset-0 bg-cover bg-center ${idx === i ? 'animate-kenburns' : ''}`}
              style={{ backgroundImage: `url("${s.u}"), url("${s.f}")`, filter: 'grayscale(1) contrast(1.1) brightness(.75)' }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 w-full pb-24 md:pb-0">
          <p className="animate-fadeUp label !text-neutral-400">Handmade &nbsp;/&nbsp; Damascus &nbsp;/&nbsp; Custom</p>
          <h1 className="animate-fadeUp h-display text-5xl sm:text-6xl md:text-8xl mt-6 max-w-4xl" style={{ animationDelay: '.15s' }}>
            Steel with<br /><span className="italic text-neutral-400">a story.</span>
          </h1>
          <p className="animate-fadeUp mt-8 max-w-md text-neutral-400 leading-relaxed" style={{ animationDelay: '.3s' }}>
            Handmade knives, swords and axes. Forged from Damascus and high-carbon steel, finished in real wood and leather.
          </p>
          <div className="animate-fadeUp mt-10 flex flex-wrap gap-4" style={{ animationDelay: '.45s' }}>
            <Link to="/shop" className="btn">Shop Collection</Link>
            <Link to="/custom" className="btn-ghost">Build a Custom Blade</Link>
          </div>
        </div>
        <div className="absolute bottom-8 right-6 md:right-10 flex items-center gap-3 text-[11px] tracking-[.3em] text-neutral-400">
          <span>0{i + 1}</span><span className="w-12 h-px bg-white/30" /><span>0{slides.length}</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-white/10 py-5 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center font-serif text-2xl md:text-3xl text-neutral-600 italic">
              {['Damascus Steel', 'D2 Tool Steel', 'Handmade', 'Leather Sheath', 'Custom Engraving', 'Worldwide Shipping'].map((t) => (
                <span key={t + k} className="px-8 flex items-center gap-16">{t}<span className="text-neutral-800">&#9670;</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="label">Featured</p>
            <h2 className="h-display text-4xl md:text-6xl mt-4">Signature pieces</h2>
          </div>
          <Link to="/shop" className="text-[11px] uppercase tracking-[.3em] text-neutral-400 hover:text-white border-b border-white/30 pb-1 transition">View all</Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {featured.map((p, k) => <ProductCard key={p.id} p={p} delay={k * 100} />)}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <Reveal className="mb-14">
          <p className="label">Browse</p>
          <h2 className="h-display text-4xl md:text-6xl mt-4">By category</h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cats.map(([name, img], k) => (
            <Reveal key={name} delay={k * 90}>
              <Link to={`/shop?cat=${encodeURIComponent(name)}`} className="group relative block aspect-[3/4] overflow-hidden bg-steel">
                <img src={img} alt={name} loading="lazy" className="w-full h-full object-cover grayscale transition duration-[1200ms] group-hover:grayscale-0 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 md:p-7">
                  <p className="font-serif text-2xl md:text-3xl text-white">{name}</p>
                  <p className="text-[11px] uppercase tracking-[.3em] text-neutral-400 mt-2 group-hover:text-white transition">Explore &rarr;</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-coal border-y border-white/10 py-28">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="mb-16 max-w-2xl">
            <p className="label">The craft</p>
            <h2 className="h-display text-4xl md:text-6xl mt-4">Made slowly, made to last.</h2>
          </Reveal>
          <div className="grid md:grid-cols-4 gap-px bg-white/10">
            {process.map(([t, d], k) => (
              <Reveal key={t} delay={k * 100} className="bg-coal p-8 md:p-10">
                <span className="font-serif text-6xl text-neutral-800">0{k + 1}</span>
                <h3 className="font-serif text-3xl text-white mt-6">{t}</h3>
                <p className="text-sm text-neutral-500 mt-4 leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <InstagramFeed />

      {/* CUSTOM CTA */}
      <section className="relative overflow-hidden">
        <img src="/products/p6.jpg" alt="" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <Reveal className="relative max-w-7xl mx-auto px-6 py-32">
          <p className="label">Custom orders</p>
          <h2 className="h-display text-4xl md:text-7xl mt-4 max-w-3xl">Your design.<br /><span className="italic text-neutral-400">Our forge.</span></h2>
          <p className="text-neutral-400 mt-6 max-w-lg">Choose the steel, handle, size and engraving. We build it by hand and send you a quote within 24 hours.</p>
          <Link to="/custom" className="btn mt-10">Start your build</Link>
        </Reveal>
      </section>
    </>
  )
}