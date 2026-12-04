import { useState } from 'react'
import { STORE } from '../data/products'
import { waLink, mailLink } from '../lib/send'
import Reveal from '../components/Reveal'

const faqs = [
  ['How do I place an order?', 'Add products to your cart and send the order on WhatsApp or email. We confirm availability, shipping cost and payment details with you directly.'],
  ['Do you make custom knives?', 'Yes. Use the Custom Order page to choose the blade, steel, handle, size and engraving. We reply with a quote within 24 hours.'],
  ['How long does delivery take?', 'Delivery time depends on your country and whether the piece is in stock or made to order. We confirm it when we confirm your order.'],
  ['How do I care for my knife?', 'Keep it dry after every use, wipe it clean, and apply a thin coat of oil if you store it for a long time. Keep fingers clear of the edge and store away from children.'],
  ['What if something is wrong with my order?', 'Message us on WhatsApp with photos or a short video and we will sort it out.'],
]

export default function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', message: '' })
  const [err, setErr] = useState('')
  const [open, setOpen] = useState(0)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const text = () => `*Message - Cutlery CraftCo*\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email || '-'}\n\n${f.message}`
  const ok = () => { if (!f.name.trim() || !f.message.trim()) { setErr('Please add your name and message.'); return false } setErr(''); return true }

  return (
    <section className="max-w-7xl mx-auto px-6 pt-40 pb-28">
      <Reveal>
        <p className="label">Contact</p>
        <h1 className="h-display text-5xl md:text-7xl mt-4">Let's talk steel.</h1>
      </Reveal>

      <div className="grid lg:grid-cols-5 gap-16 mt-16">
        <div className="lg:col-span-2 space-y-10">
          {[
            ['Phone / WhatsApp', STORE.phone, `tel:${STORE.phone.replace(/\s/g, '')}`],
            ['Email', STORE.email, `mailto:${STORE.email}`],
            ['Instagram', '@cutlery_craftco', STORE.instagram],
          ].map(([l, v, h]) => (
            <div key={l} className="border-b border-white/10 pb-6">
              <p className="label">{l}</p>
              <a href={h} target={l === 'Instagram' ? '_blank' : undefined} rel="noreferrer" className="font-serif text-2xl md:text-3xl text-white hover:text-neutral-400 transition break-all block mt-2">{v}</a>
            </div>
          ))}
        </div>
        <div className="lg:col-span-3 bg-coal border border-white/10 p-8 md:p-10">
          <h2 className="font-serif text-3xl text-white mb-6">Send a message</h2>
          <div className="space-y-5">
            <input className="input" placeholder="Name *" value={f.name} onChange={set('name')} />
            <div className="grid sm:grid-cols-2 gap-5">
              <input className="input" placeholder="Phone" value={f.phone} onChange={set('phone')} />
              <input className="input" type="email" placeholder="Email" value={f.email} onChange={set('email')} />
            </div>
            <textarea className="input" rows="4" placeholder="Your message *" value={f.message} onChange={set('message')} />
          </div>
          {err && <p className="text-red-400 text-sm mt-4">{err}</p>}
          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            <button onClick={() => ok() && window.open(waLink(text()), '_blank')} className="btn">Send on WhatsApp</button>
            <button onClick={() => ok() && (window.location.href = mailLink('Message from website', text()))} className="btn-ghost">Send by email</button>
          </div>
        </div>
      </div>

      <div className="mt-28 max-w-3xl">
        <p className="label">FAQ</p>
        <h2 className="h-display text-4xl md:text-5xl mt-4 mb-10">Good to know</h2>
        {faqs.map(([q, a], k) => (
          <div key={q} className="border-t border-white/10 last:border-b">
            <button onClick={() => setOpen(open === k ? -1 : k)} className="w-full flex justify-between items-center gap-6 py-6 text-left">
              <span className="font-serif text-xl md:text-2xl text-white">{q}</span>
              <span className="text-2xl text-neutral-500">{open === k ? '\u2212' : '+'}</span>
            </button>
            {open === k && <p className="text-neutral-500 text-sm leading-relaxed pb-6 animate-pop">{a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}