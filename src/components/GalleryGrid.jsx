import { useMemo, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'
import Reveal from './Reveal'

export default function GalleryGrid({
  images,
  categories = ['All'],
  showFilters = true,
  columns = 3,
}) {
  const [filter, setFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const visible = useMemo(
    () => (filter === 'All' ? images : images.filter((img) => img.category === filter)),
    [images, filter],
  )

  const gridClass =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 4
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : 'sm:grid-cols-2 lg:grid-cols-3'

  const openAt = (index) => setActiveIndex(index)
  const close = () => setActiveIndex(null)
  const prev = () =>
    setActiveIndex((current) => (current - 1 + visible.length) % visible.length)
  const next = () => setActiveIndex((current) => (current + 1) % visible.length)

  return (
    <>
      {showFilters && categories.length > 1 && (
        <div className="no-scrollbar mb-9 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`shrink-0 border px-4 py-2 font-display text-[0.8125rem] font-semibold transition-all duration-300 ${
                filter === category
                  ? 'border-accent bg-accent text-white'
                  : 'border-line bg-white text-ink-500 hover:border-accent/50 hover:text-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-4 sm:gap-5 ${gridClass}`}>
        {visible.map((image, index) => (
          <Reveal key={`${image.src}-${index}`} delay={(index % 6) * 60} className="group">
            <button
              type="button"
              onClick={() => openAt(index)}
              className="media-zoom relative block aspect-[4/3] w-full overflow-hidden bg-mist text-left"
              aria-label={`Open ${image.title}`}
            >
              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent px-4 pt-8 pb-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span>
                  <span className="block font-display text-[0.8125rem] font-semibold text-white">
                    {image.title}
                  </span>
                  <span className="block text-[0.6875rem] uppercase tracking-[0.14em] text-white/60">
                    {image.category}
                  </span>
                </span>
                <Maximize2 size={15} strokeWidth={2} className="shrink-0 text-white" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={visible}
          activeIndex={activeIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}
