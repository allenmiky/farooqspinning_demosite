import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(110%_120%_at_80%_0%,rgba(29,90,150,0.4),transparent_60%)]" />

      <div className="site-container relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center border border-white/20 text-white/70">
          <Compass size={28} strokeWidth={1.6} />
        </span>

        <p className="mt-8 font-display text-[4.5rem] font-extrabold leading-none tracking-[-0.04em] text-white/15 sm:text-[6rem]">
          404
        </p>

        <h1 className="mt-2 font-display text-[1.625rem] font-extrabold tracking-[-0.02em] text-white sm:text-[2rem]">
          We could not find that page
        </h1>

        <p className="mt-4 max-w-lg text-[0.9375rem] leading-[1.85] text-white/60">
          The page you are looking for may have been moved or the link may be
          incorrect. Use the navigation above, or head back to the homepage.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary" size="lg" withArrow>
            Back to Home
          </Button>
          <Link
            to="/products"
            className="inline-flex items-center gap-2.5 border border-white/25 px-7 py-3.5 font-display text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            View Products
          </Link>
        </div>
      </div>
    </section>
  )
}
