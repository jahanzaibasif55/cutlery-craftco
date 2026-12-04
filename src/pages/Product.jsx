import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { waLink } from '../lib/send'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const nav = useNavigate()
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const p = products.find((x) => String(x.id) === id)

  if (!p) return (
    <section className="pt-48 pb-32 text-center">
      <h1 className="h-display text-5xl">Product not found</h1>
      <Link to="/shop" className="btn mt-10">Back to shop</Link>
    </section>
  )

  const related = products.filter((x) => x.id !== p.id).slice(0, 3)
  const addNow = () => { add(p.id, qty); setAdded(true); setTimeout(() => setAdded(false), 1800) }

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 pt-36 pb-24">
        <p className="text-[11px] uppercase tracking-[.25em] text-neutral-600 mb-10">
          <Link to="/" className="hover:text-white">Home</Link> / <Link to="/shop" className="hover:text-white">Shop</Link> / <span className="text-neutral-400">{p.name}</span>
        </p>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="relative bg-steel overflow-hidden lg:sticky lg:top-28 self-start">
            <img src={p.image} alt={p.name} className="w-full object-cover" />
            {p.badge && <span className="absolute top-5 left-5 bg-black/70 backdrop-blur text-white text-[10px] uppercase tracking-[.25em] px-3 py-1.5">{p.badge}</span>}
          </div>
          <div>
            <p className="label">{p.category}</p>
            <h1 className="h-display text-4xl md:text-6xl mt-4">{p.name}</h1>
            <p className="text-3xl text-white mt-6">${p.price}</p>
            <p className="text-neutral-400 leading-relaxed mt-8">{p.description}</p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center border border-white/20">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 h-12 text-white hover:bg-white/10">&minus;</button>
                <span className="w-10 text-center text-white">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-12 h-12 text-white hover:bg-white/10">+</button>
              </div>
              <button onClick={addNow} className="btn flex-1 min-w-[180px]">{added ? 'Added \u2713' : 'Add to cart'}</button>
            </div>
            <div className="mt-4 flex flex-wrap gap-4">
              <button onClick={() => { add(p.id, qty); nav('/cart') }} className="btn-ghost">Buy now</button>
              <a href={waLink(`Hello, I want to ask about: ${p.name} ($${p.price})`)} target="_blank" rel="noreferrer" className="btn-ghost">Ask on WhatsApp</a>
            </div>

            <dl className="mt-12 border-t border-white/10">
              {p.specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-4 border-b border-white/10 text-sm">
                  <dt className="text-neutral-500 uppercase tracking-[.2em] text-[11px]">{k}</dt>
                  <dd className="text-neutral-200 text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-neutral-600 mt-6 leading-relaxed">Shipping charges and delivery time are confirmed with you after your order. Keep the blade dry after use.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-28">
        <h2 className="h-display text-3xl md:text-5xl mb-12">You may also like</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {related.map((r, k) => <ProductCard key={r.id} p={r} delay={k * 90} />)}
        </div>
      </section>
    </>
  )
}