import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Reveal from './Reveal'

export default function ProductCard({ p, delay = 0 }) {
  const { add } = useCart()
  return (
    <Reveal delay={delay}>
      <article className="group">
        <Link to={`/product/${p.id}`} className="relative block overflow-hidden aspect-[4/5] bg-steel">
          <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover saturate-[.85] transition duration-[1200ms] group-hover:scale-105 group-hover:saturate-100" />
          {p.badge && <span className="absolute top-4 left-4 bg-black/70 backdrop-blur text-white text-[10px] uppercase tracking-[.25em] px-3 py-1.5">{p.badge}</span>}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
        </Link>
        <div className="pt-5">
          <p className="label">{p.category}</p>
          <Link to={`/product/${p.id}`}><h3 className="font-serif text-2xl text-white mt-2 leading-tight hover:text-neutral-400 transition">{p.name}</h3></Link>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-lg text-white">${p.price}</span>
            <button onClick={() => add(p.id)} className="text-[11px] uppercase tracking-[.25em] text-neutral-400 hover:text-white transition">+ Add to cart</button>
          </div>
        </div>
      </article>
    </Reveal>
  )
}