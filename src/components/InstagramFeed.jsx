import { STORE } from '../data/products'
import Reveal from './Reveal'

const tiles = ['/products/p4.jpg', '/products/p6.jpg', '/products/p5.jpg', '/products/p7.jpg', '/products/p3.jpg', '/products/p1.jpg']

const InstaIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export default function InstagramFeed() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-28">
      <Reveal className="text-center mb-14">
        <p className="label">Follow along</p>
        <h2 className="h-display text-4xl md:text-6xl mt-4">On Instagram</h2>
      </Reveal>

      <Reveal>
        <div className="border border-white/10 bg-coal">
          {/* profile header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 p-8 md:p-10 border-b border-white/10">
            <a href={STORE.instagram} target="_blank" rel="noreferrer" className="p-[3px] rounded-full bg-gradient-to-tr from-neutral-600 via-white to-neutral-500 shrink-0">
              <span className="block rounded-full bg-ink p-1">
                <img src="/products/p4.jpg" alt="Cutlery CraftCo" className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover grayscale" />
              </span>
            </a>
            <div className="text-center sm:text-left flex-1">
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <h3 className="text-xl text-white tracking-wide">cutlery_craftco</h3>
                <a href={STORE.instagram} target="_blank" rel="noreferrer" className="btn !py-2.5 !px-7">Follow</a>
              </div>
              <p className="text-white text-sm mt-5">Cutlery CraftCo</p>
              <p className="text-neutral-400 text-sm mt-1">Handmade knives, swords &amp; axes</p>
              <p className="text-neutral-500 text-sm">Damascus &bull; D2 &bull; Custom orders open</p>
              <a href={STORE.instagram} target="_blank" rel="noreferrer" className="inline-block mt-3 text-sm text-neutral-300 hover:text-white transition border-b border-white/20 pb-0.5">instagram.com/cutlery_craftco</a>
            </div>
          </div>

          {/* posts tab */}
          <div className="flex justify-center border-b border-white/10">
            <span className="flex items-center gap-2 py-4 -mb-px border-b border-white text-white text-[11px] uppercase tracking-[.3em]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /></svg>
              Posts
            </span>
          </div>

          {/* grid */}
          <div className="grid grid-cols-3 gap-px bg-white/10">
            {tiles.map((src, k) => (
              <a key={k} href={STORE.instagram} target="_blank" rel="noreferrer" className="group relative block aspect-square overflow-hidden bg-steel">
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover grayscale-[40%] transition duration-700 group-hover:scale-110 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white"><InstaIcon /></div>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}