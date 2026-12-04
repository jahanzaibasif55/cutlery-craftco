import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { waLink, mailLink } from '../lib/send'

const empty = { name: '', phone: '', email: '', country: '', city: '', address: '', notes: '' }

export default function Cart() {
  const { items, setQty, remove, clear } = useCart()
  const [f, setF] = useState(empty)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const lines = items.map((i) => ({ ...i, p: products.find((p) => p.id === i.id) })).filter((l) => l.p)
  const total = lines.reduce((a, l) => a + l.p.price * l.qty, 0)

  const message = () =>
    `*New Order - Cutlery CraftCo*\n\n` +
    lines.map((l, k) => `${k + 1}. ${l.p.name} x${l.qty} = $${l.p.price * l.qty}`).join('\n') +
    `\n\n*Subtotal: $${total}* (shipping to be confirmed)\n\n` +
    `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email || '-'}\n` +
    `Country: ${f.country}\nCity: ${f.city || '-'}\nAddress: ${f.address}\nNotes: ${f.notes || '-'}`

  const ok = () => {
    if (!f.name.trim() || !f.phone.trim() || !f.country.trim() || !f.address.trim()) {
      setErr('Please fill name, phone, country and address.')
      return false
    }
    setErr('')
    return true
  }
  const wa = () => ok() && window.open(waLink(message()), '_blank')
  const mail = () => ok() && (window.location.href = mailLink('New Order - Cutlery CraftCo', message()))

  if (lines.length === 0) return (
    <section className="pt-48 pb-40 text-center px-6">
      <p className="label">Your cart</p>
      <h1 className="h-display text-5xl md:text-7xl mt-4">It's empty.</h1>
      <p className="text-neutral-500 mt-6">Find something sharp in the collection.</p>
      <Link to="/shop" className="btn mt-10">Go to shop</Link>
    </section>
  )

  return (
    <section className="max-w-7xl mx-auto px-6 pt-40 pb-28">
      <p className="label">Checkout</p>
      <h1 className="h-display text-5xl md:text-7xl mt-4 mb-14">Your order</h1>
      <div className="grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-3">
          {lines.map((l) => (
            <div key={l.id} className="flex gap-5 py-6 border-b border-white/10">
              <Link to={`/product/${l.id}`} className="w-24 h-28 bg-steel shrink-0 overflow-hidden"><img src={l.p.image} alt="" className="w-full h-full object-cover" /></Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${l.id}`} className="font-serif text-xl text-white leading-tight block">{l.p.name}</Link>
                <p className="text-neutral-500 text-sm mt-1">${l.p.price} each</p>
                <div className="mt-4 flex items-center gap-5">
                  <div className="flex items-center border border-white/20 text-white">
                    <button onClick={() => setQty(l.id, l.qty - 1)} className="w-9 h-9 hover:bg-white/10">&minus;</button>
                    <span className="w-8 text-center text-sm">{l.qty}</span>
                    <button onClick={() => setQty(l.id, l.qty + 1)} className="w-9 h-9 hover:bg-white/10">+</button>
                  </div>
                  <button onClick={() => remove(l.id)} className="text-[11px] uppercase tracking-[.2em] text-neutral-500 hover:text-white">Remove</button>
                </div>
              </div>
              <p className="text-white">${l.p.price * l.qty}</p>
            </div>
          ))}
          <div className="flex justify-between items-center py-8">
            <span className="label">Subtotal</span>
            <span className="font-serif text-4xl text-white">${total}</span>
          </div>
          <p className="text-xs text-neutral-600">Shipping charges and delivery time are confirmed on WhatsApp after you place the order.</p>
          <button onClick={clear} className="mt-6 text-[11px] uppercase tracking-[.2em] text-neutral-500 hover:text-white">Clear cart</button>
        </div>

        <div className="lg:col-span-2 bg-coal border border-white/10 p-8 h-fit">
          <h2 className="font-serif text-3xl text-white mb-6">Delivery details</h2>
          <div className="space-y-5">
            <input className="input" placeholder="Full name *" value={f.name} onChange={set('name')} />
            <input className="input" placeholder="Phone / WhatsApp *" value={f.phone} onChange={set('phone')} />
            <input className="input" type="email" placeholder="Email" value={f.email} onChange={set('email')} />
            <div className="grid grid-cols-2 gap-5">
              <input className="input" placeholder="Country *" value={f.country} onChange={set('country')} />
              <input className="input" placeholder="City" value={f.city} onChange={set('city')} />
            </div>
            <textarea className="input" rows="2" placeholder="Full address *" value={f.address} onChange={set('address')} />
            <textarea className="input" rows="2" placeholder="Notes (optional)" value={f.notes} onChange={set('notes')} />
          </div>
          {err && <p className="text-red-400 text-sm mt-5">{err}</p>}
          <div className="mt-8 grid gap-3">
            <button onClick={wa} className="btn">Place order on WhatsApp</button>
            <button onClick={mail} className="btn-ghost">Place order by email</button>
          </div>
        </div>
      </div>
    </section>
  )
}