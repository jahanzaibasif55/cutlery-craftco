import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext()
export const useCart = () => useContext(Ctx)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cc_cart')) || [] } catch { return [] }
  })
  useEffect(() => {
    try { localStorage.setItem('cc_cart', JSON.stringify(items)) } catch {}
  }, [items])

  const add = (id, qty = 1) =>
    setItems((p) => (p.find((i) => i.id === id) ? p.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...p, { id, qty }]))
  const setQty = (id, qty) => setItems((p) => p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)))
  const remove = (id) => setItems((p) => p.filter((i) => i.id !== id))
  const clear = () => setItems([])
  const count = items.reduce((a, i) => a + i.qty, 0)

  return <Ctx.Provider value={{ items, add, setQty, remove, clear, count }}>{children}</Ctx.Provider>
}