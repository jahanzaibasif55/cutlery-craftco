import { STORE } from '../data/products'

export const waLink = (text) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`
export const mailLink = (subject, body) =>
  `mailto:${STORE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\*/g, ''))}`