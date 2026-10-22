import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import { heroSlides } from '../data/site'

const AUTOPLAY_MS = 7000

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((next) => {
    setIndex((current) => (next + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    const timer = setTimeout(() => goTo(index + 1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [index, paused, goTo])

  const slide = heroSlides[index]

  return (
    <section
      className="relative isolate overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Company highlights"
    >
      <div className="relative min-h-[34rem] sm:min-h-[38rem] lg:min-h-[42rem]">
        {heroSlides.map((item, itemIndex) => (
          <img
            key={item.image}
            src={item.image}
            alt={itemIndex === index ? item.title : ''}
            aria-hidden={itemIndex !== index}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
              itemIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/40" />

        <div className="site-container relative flex min-h-[34rem] items-center py-20 sm:min-h-[38rem] lg:min-h-[42rem] lg:py-24">
          <div className="max-w-2xl">
            <Reveal>
              <span className="eyebrow eyebrow-light">{slide.eyebrow}</span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[2.125rem] leading-[1.12] font-extrabold tracking-[-0.025em] text-white sm:text-[2.75rem] lg:text-[3.5rem]">
                {slide.title}
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.9] text-white/70 sm:text-[1.0625rem]">
                {slide.text}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/products" variant="primary" size="lg" withArrow>
                  Explore Our Products
                </Button>
                <Button to="/contact" variant="ghostOnDark" size="lg">
                  Contact Us
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* controls */}
        <div className="site-container absolute inset-x-0 bottom-7 flex items-end justify-between gap-6">
          <div className="flex items-center gap-3">
            {heroSlides.map((item, itemIndex) => (
              <button
                key={item.image}
                type="button"
                onClick={() => goTo(itemIndex)}
                aria-label={`Show slide ${itemIndex + 1}`}
                aria-current={itemIndex === index}
                className={`h-[3px] transition-all duration-500 ${
                  itemIndex === index
                    ? 'w-12 bg-white'
                    : 'w-6 bg-white/35 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              <ArrowLeft size={17} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
            >
              <ArrowRight size={17} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
