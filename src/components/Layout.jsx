import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { STORE } from '../data/products'
import { useCart } from '../context/CartContext'
import { waLink } from '../lib/send'

const links = [['Home', '/'], ['Shop', '/shop'], ['Custom Order', '/custom'], ['About', '/about'], ['Contact', '/contact']]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled || open ? 'bg-ink/90 backdrop-blur-md border-b border-white/10 py-4' : 'py-7'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="font-serif text-xl md:text-2xl tracking-[.3em] text-white uppercase">
          Cutlery <span className="text-neutral-500">CraftCo</span>
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {links.map(([t, h]) => (
            <NavLink key={t} to={h} end={h === '/'} className={({ isActive }) => `text-[11px] uppercase tracking-[.3em] transition ${isActive ? 'text-white' : 'text-neutral-500 hover:text-white'}`}>{t}</NavLink>
          ))}
          <Link to="/cart" className="relative text-white" aria-label="cart">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 016 0v2" /></svg>
            {count > 0 && <span className="absolute -top-2 -right-3 bg-white text-black text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">{count}</span>}
          </Link>
        </nav>
        <div className="md:hidden flex items-center gap-5">
          <Link to="/cart" className="relative text-white">
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 016 0v2" /></svg>
            {count > 0 && <span className="absolute -top-2 -right-3 bg-white text-black text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">{count}</span>}
          </Link>
          <button className="text-white" onClick={() => setOpen(!open)} aria-label="menu">
            <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-6 pt-6 pb-4 flex flex-col gap-5 animate-pop">
          {links.map(([t, h]) => (
            <NavLink key={t} to={h} end={h === '/'} className="font-serif text-3xl text-white">{t}</NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl text-white tracking-[.25em] uppercase">Cutlery <span className="text-neutral-500">CraftCo</span></p>
          <p className="text-neutral-500 text-sm mt-5 max-w-sm leading-relaxed">Handmade knives, swords and axes. Damascus and high-carbon steel, real wood handles, hand-stitched leather.</p>
        </div>
        <div>
          <p className="label mb-5">Explore</p>
          <ul className="space-y-3 text-sm">
            {links.map(([t, h]) => <li key={t}><Link to={h} className="text-neutral-400 hover:text-white transition">{t}</Link></li>)}
            <li><Link to="/cart" className="text-neutral-400 hover:text-white transition">Cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="label mb-5">Contact</p>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li><a href={`tel:${STORE.phone.replace(/\s/g, '')}`} className="hover:text-white transition">{STORE.phone}</a></li>
            <li><a href={`mailto:${STORE.email}`} className="hover:text-white transition break-all">{STORE.email}</a></li>
            <li><a href={STORE.instagram} target="_blank" rel="noreferrer" className="hover:text-white transition">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-[11px] tracking-[.2em] uppercase text-neutral-600">
        &copy; {new Date().getFullYear()} Cutlery CraftCo. All rights reserved.
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <a href={waLink('Hello Cutlery CraftCo, I want to know about your knives.')} target="_blank" rel="noreferrer" aria-label="WhatsApp"
         className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl shadow-black hover:scale-110 transition">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 12a9 9 0 01-13.4 7.8L3 21l1.3-4.4A9 9 0 1121 12z" /><path d="M9 9.5c.5 2.500 2.500 4.500 5.500 5.500l1.200-1.200-2-1-.8.800c-.8-.4-1.600-1.200-2-2l.8-.8-1-2L9 9.500z" fill="currentColor" stroke="none" /></svg>
      </a>
    </>
  )
}