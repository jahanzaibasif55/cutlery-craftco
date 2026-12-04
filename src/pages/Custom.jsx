import { useState } from 'react'
import { STORE } from '../data/products'
import { waLink, mailLink } from '../lib/send'

// ====== EDIT PRICES HERE (USD) - ye sirf starting estimate hai ======
const TYPES = [
  ['Hunting / Skinner Knife', 120, 'Fixed blade for outdoors'],
  ['Chef / Kitchen Knife', 150, 'Single knife or full set'],
  ['Folding Knife', 90, 'Pocket carry, liner lock'],
  ['Sword', 350, 'Longsword, katana, medieval'],
  ['Axe / Hatchet', 140, 'Camp and throwing axes'],
  ['Viking / Bowie Knife', 160, 'Large fixed blade'],
  ['Something else', 100, 'Tell us your idea'],
]
const STEELS = [
  ['Damascus Steel', 60, 'Layered pattern, hand forged'],
  ['D2 Tool Steel', 30, 'Outstanding edge retention'],
  ['1095 High Carbon', 20, 'Tough, easy to sharpen'],
  ['440C Stainless', 10, 'Corrosion resistant'],
]
const HANDLES = [
  ['Rosewood', 15, 'Deep red-brown grain'],
  ['Walnut', 15, 'Warm and smooth'],
  ['Olive Wood', 20, 'Light with bold figure'],
  ['Colored Wood', 10, 'Bright laminated pakka'],
  ['Black Micarta', 25, 'Grippy and durable'],
  ['Buffalo Horn', 30, 'Natural and unique'],
]
const LENGTHS = ['Under 6 in', '6 - 8 in', '8 - 12 in', '12 - 20 in', '20 in and above', 'Not sure yet']
const ENGRAVE_COST = 15
// ====================================================================

const steps = ['Blade', 'Steel', 'Handle', 'Details', 'Review']

function Option({ active, onClick, title, sub, price }) {
  return (
    <button type="button" onClick={onClick}
      className={`text-left p-6 border transition duration-300 ${active ? 'border-white bg-white/[.06]' : 'border-white/10 hover:border-white/40'}`}>
      <div className="flex justify-between items-start gap-4">
        <p className="font-serif text-2xl text-white leading-tight">{title}</p>
        <span className={`w-4 h-4 rounded-full border shrink-0 mt-1.5 ${active ? 'bg-white border-white' : 'border-white/30'}`} />
      </div>
      {sub && <p className="text-sm text-neutral-500 mt-2">{sub}</p>}
      {price !== undefined && <p className="text-[11px] uppercase tracking-[.2em] text-neutral-400 mt-4">{price > 0 ? `+ $${price}` : 'Included'}</p>}
    </button>
  )
}

export default function Custom() {
  const [step, setStep] = useState(0)
  const [err, setErr] = useState('')
  const [s, setS] = useState({
    type: null, steel: null, handle: null,
    length: '', qty: 1, sheath: true, engrave: '',
    name: '', phone: '', email: '', country: '', address: '', deadline: '', notes: '',
  })
  const set = (k, v) => setS((p) => ({ ...p, [k]: v }))

  const base = s.type !== null ? TYPES[s.type][1] : 0
  const steel = s.steel !== null ? STEELS[s.steel][1] : 0
  const handle = s.handle !== null ? HANDLES[s.handle][1] : 0
  const engrave = s.engrave.trim() ? ENGRAVE_COST : 0
  const estimate = (base + steel + handle + engrave) * (Number(s.qty) || 1)

  const canNext = [s.type !== null, s.steel !== null, s.handle !== null, true][step]

  const message = () =>
    `*Custom Order Request - Cutlery CraftCo*\n\n` +
    `Blade type: ${TYPES[s.type][0]}\nSteel: ${STEELS[s.steel][0]}\nHandle: ${HANDLES[s.handle][0]}\n` +
    `Blade size: ${s.length || 'Not sure'}\nQuantity: ${s.qty}\nLeather sheath: ${s.sheath ? 'Yes' : 'No'}\n` +
    `Engraving: ${s.engrave.trim() || 'None'}\nNeeded by: ${s.deadline || 'Flexible'}\n` +
    `Starting estimate: $${estimate}\n\n` +
    `Name: ${s.name}\nPhone: ${s.phone}\nEmail: ${s.email || '-'}\nCountry: ${s.country}\nAddress: ${s.address || '-'}\n` +
    `Notes: ${s.notes || '-'}`

  const ok = () => {
    if (!s.name.trim() || !s.phone.trim() || !s.country.trim()) { setErr('Please fill name, phone and country.'); return false }
    setErr(''); return true
  }
  const wa = () => ok() && window.open(waLink(message()), '_blank')
  const mail = () => ok() && (window.location.href = mailLink('Custom Order Request', message()))

  return (
    <section className="max-w-6xl mx-auto px-6 pt-40 pb-28">
      <p className="label">Custom orders</p>
      <h1 className="h-display text-5xl md:text-7xl mt-4">Build your blade.</h1>
      <p className="text-neutral-500 mt-6 max-w-xl">Five quick steps. We review your build and reply with a final quote and timeline within 24 hours. Send reference photos on WhatsApp after you submit.</p>

      {/* progress */}
      <div className="mt-14 grid grid-cols-5 gap-2">
        {steps.map((t, k) => (
          <button key={t} onClick={() => k <= step && setStep(k)} className="text-left">
            <div className={`h-px ${k <= step ? 'bg-white' : 'bg-white/15'} transition`} />
            <p className={`mt-3 text-[10px] md:text-[11px] uppercase tracking-[.25em] ${k === step ? 'text-white' : 'text-neutral-600'}`}>0{k + 1} {t}</p>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-12 mt-14">
        <div className="lg:col-span-2 min-h-[380px]">
          {step === 0 && (
            <div className="grid sm:grid-cols-2 gap-4 animate-pop">
              {TYPES.map(([t, , sub], k) => <Option key={t} active={s.type === k} onClick={() => set('type', k)} title={t} sub={sub} />)}
            </div>
          )}
          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4 animate-pop">
              {STEELS.map(([t, p, sub], k) => <Option key={t} active={s.steel === k} onClick={() => set('steel', k)} title={t} sub={sub} price={p} />)}
            </div>
          )}
          {step === 2 && (
            <div className="grid sm:grid-cols-2 gap-4 animate-pop">
              {HANDLES.map(([t, p, sub], k) => <Option key={t} active={s.handle === k} onClick={() => set('handle', k)} title={t} sub={sub} price={p} />)}
            </div>
          )}
          {step === 3 && (
            <div className="space-y-10 animate-pop">
              <div>
                <p className="label mb-4">Approximate blade size</p>
                <div className="flex flex-wrap gap-3">
                  {LENGTHS.map((l) => (
                    <button key={l} onClick={() => set('length', l)} className={`px-5 py-3 text-xs uppercase tracking-[.15em] border transition ${s.length === l ? 'bg-white text-black border-white' : 'border-white/20 text-neutral-400 hover:border-white'}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-10">
                <div>
                  <p className="label mb-2">Quantity</p>
                  <input className="input" type="number" min="1" value={s.qty} onChange={(e) => set('qty', e.target.value)} />
                </div>
                <div>
                  <p className="label mb-4">Leather sheath</p>
                  <div className="flex gap-3">
                    {[[true, 'Yes, include'], [false, 'No sheath']].map(([v, t]) => (
                      <button key={t} onClick={() => set('sheath', v)} className={`px-5 py-3 text-xs uppercase tracking-[.15em] border transition ${s.sheath === v ? 'bg-white text-black border-white' : 'border-white/20 text-neutral-400 hover:border-white'}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <p className="label mb-2">Engraving text (+${ENGRAVE_COST})</p>
                <input className="input" placeholder="Name, date or a short message (optional)" value={s.engrave} onChange={(e) => set('engrave', e.target.value)} />
              </div>
              <div>
                <p className="label mb-2">Needed by</p>
                <input className="input" placeholder="e.g. before 25 December, or flexible" value={s.deadline} onChange={(e) => set('deadline', e.target.value)} />
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-5 animate-pop">
              <p className="label">Your contact details</p>
              <input className="input" placeholder="Full name *" value={s.name} onChange={(e) => set('name', e.target.value)} />
              <div className="grid sm:grid-cols-2 gap-5">
                <input className="input" placeholder="Phone / WhatsApp *" value={s.phone} onChange={(e) => set('phone', e.target.value)} />
                <input className="input" type="email" placeholder="Email" value={s.email} onChange={(e) => set('email', e.target.value)} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <input className="input" placeholder="Country *" value={s.country} onChange={(e) => set('country', e.target.value)} />
                <input className="input" placeholder="City / address" value={s.address} onChange={(e) => set('address', e.target.value)} />
              </div>
              <textarea className="input" rows="3" placeholder="Anything else? Describe your idea, shape, pattern, reference links..." value={s.notes} onChange={(e) => set('notes', e.target.value)} />
              {err && <p className="text-red-400 text-sm">{err}</p>}
              <div className="grid sm:grid-cols-2 gap-3 pt-4">
                <button onClick={wa} className="btn">Send on WhatsApp</button>
                <button onClick={mail} className="btn-ghost">Send by email</button>
              </div>
            </div>
          )}

          <div className="mt-12 flex justify-between">
            <button onClick={() => setStep(step - 1)} disabled={step === 0} className="btn-ghost">Back</button>
            {step < 4 && <button onClick={() => setStep(step + 1)} disabled={!canNext} className="btn">Next step</button>}
          </div>
        </div>

        {/* summary */}
        <aside className="bg-coal border border-white/10 p-8 h-fit lg:sticky lg:top-28">
          <p className="label">Your build</p>
          <dl className="mt-6 space-y-4 text-sm">
            {[
              ['Blade', s.type !== null ? TYPES[s.type][0] : '-'],
              ['Steel', s.steel !== null ? STEELS[s.steel][0] : '-'],
              ['Handle', s.handle !== null ? HANDLES[s.handle][0] : '-'],
              ['Size', s.length || '-'],
              ['Quantity', s.qty],
              ['Sheath', s.sheath ? 'Leather' : 'None'],
              ['Engraving', s.engrave.trim() || '-'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-neutral-500">{k}</dt><dd className="text-white text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="label mt-8">Starting estimate</p>
          <p className="font-serif text-5xl text-white mt-2">${estimate}</p>
          <p className="text-xs text-neutral-600 mt-3 leading-relaxed">Final price depends on size and design. We confirm it before any work starts. Questions? {STORE.phone}</p>
        </aside>
      </div>
    </section>
  )
}