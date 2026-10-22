import { useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item = items[activeIndex]

  const handleKey = useCallback(
    (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext],
  )

  useEffect(() => {
    const onKeyDown = (event) => handleKey(event)
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-ink/94 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
      >
        <X size={20} strokeWidth={2} />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
            className="absolute left-3 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:left-8"
          >
            <ChevronLeft size={22} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
            className="absolute right-3 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:right-8"
          >
            <ChevronRight size={22} strokeWidth={2} />
          </button>
        </>
      )}

      <figure
        className="relative max-h-full w-full max-w-4xl"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.title}
          className="mx-auto max-h-[75vh] w-auto max-w-full object-contain"
        />
        <figcaption className="mt-5 text-center">
          <p className="font-display text-[0.9375rem] font-semibold text-white">
            {item.title}
          </p>
          <p className="mt-1 text-[0.8125rem] text-white/50">
            {item.category} · {activeIndex + 1} of {items.length}
          </p>
        </figcaption>
      </figure>
    </div>
  )
}
