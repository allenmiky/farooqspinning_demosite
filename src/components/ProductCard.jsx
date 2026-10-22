import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function ProductCard({ product, index = 0, compact = false }) {
  return (
    <Reveal delay={index * 80} className="group h-full">
      <Link
        to={`/products/${product.slug}`}
        className="flex h-full flex-col overflow-hidden border border-line bg-white transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
      >
        <div
          className={`media-zoom relative overflow-hidden bg-mist ${
            compact ? 'aspect-[4/3]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="absolute top-0 left-0 bg-ink/85 px-3 py-1.5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white">
            {product.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-[1.125rem] font-bold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-accent">
            {product.name}
          </h3>
          <p className="mt-1.5 text-[0.8125rem] font-medium text-accent">
            {product.tagline}
          </p>
          <p className="mt-3.5 flex-1 text-[0.9rem] leading-[1.8] text-ink-500">
            {product.summary}
          </p>

          <span className="mt-6 inline-flex items-center gap-2 font-display text-[0.8125rem] font-bold tracking-wide text-ink transition-colors duration-300 group-hover:text-accent">
            View Details
            <ArrowRight
              size={15}
              strokeWidth={2.2}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}
