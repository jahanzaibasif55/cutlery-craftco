import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <section className="pt-48 pb-40 text-center px-6">
      <p className="label">Error 404</p>
      <h1 className="h-display text-6xl md:text-8xl mt-4">Lost the edge.</h1>
      <p className="text-neutral-500 mt-6">This page does not exist.</p>
      <Link to="/" className="btn mt-10">Back home</Link>
    </section>
  )
}