import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'All'
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('default')
  const cats = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

  let list = products.filter((p) => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase()))
  if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)

  const setCat = (c) => (c === 'All' ? setParams({}) : setParams({ cat: c }))

  return (
    <section className="max-w-7xl mx-auto px-6 pt-40 pb-28">
      <Reveal>
        <p className="label">Collection</p>
        <h1 className="h-display text-5xl md:text-7xl mt-4">The Shop</h1>
      </Reveal>

      <div className="mt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-white/10 pb-6">
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`text-[11px] uppercase tracking-[.25em] pb-1 border-b transition ${cat === c ? 'text-white border-white' : 'text-neutral-500 border-transparent hover:text-white'}`}>{c}</button>
          ))}
        </div>
        <div className="flex gap-6 items-end">
          <input className="input !py-2 w-40 md:w-52" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="input !py-2 w-40 bg-ink" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="text-neutral-500 py-24 text-center">No products found.</p>
      ) : (
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-14">
          {list.map((p, k) => <ProductCard key={p.id} p={p} delay={(k % 4) * 80} />)}
        </div>
      )}
    </section>
  )
}