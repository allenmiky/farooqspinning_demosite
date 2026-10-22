import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import ProductGrid from '../components/ProductGrid'
import Lightbox from '../components/Lightbox'
import NotFound from './NotFound'
import { getProduct, relatedProducts } from '../data/products'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)
  const [activeImage, setActiveImage] = useState(null)

  if (!product) return <NotFound />

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const related = relatedProducts(product.slug)

  return (
    <>
      <PageBanner
        eyebrow={product.category}
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={[{ label: 'Products', to: '/products' }, { label: product.name }]}
      />

      {/* overview */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal className="media-zoom overflow-hidden bg-mist">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Overview"
              title={product.name}
              text={product.summary}
            />

            <Reveal delay={100}>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-[1.9] text-ink-500">
                {product.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={150}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center bg-accent-100 text-accent">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-[0.9rem] leading-relaxed text-ink-700">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button
                  to={`/contact?product=${product.slug}`}
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Enquire About This Product
                </Button>
                <Button to="/products" variant="outline" size="lg">
                  All Products
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* specification */}
      <section className="bg-mist py-16 sm:py-20 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Specification"
              title="Key product information."
              text="Final specifications are confirmed in writing against the approved sample for every order."
            />

            <Reveal delay={100}>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex flex-wrap gap-3 py-4 sm:gap-6">
                    <dt className="w-full font-display text-[0.8125rem] font-bold uppercase tracking-[0.1em] text-ink-300 sm:w-44">
                      {spec.label}
                    </dt>
                    <dd className="flex-1 text-[0.9375rem] text-ink-700">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {gallery.slice(0, 6).map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className="media-zoom group relative aspect-square overflow-hidden bg-white"
                  aria-label={`View ${product.name} image ${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`${product.name} sample ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* related */}
      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Related products" title="Other categories." />
              <Link
                to="/products"
                className="inline-flex items-center gap-2 font-display text-[0.875rem] font-bold text-accent transition-colors duration-300 hover:text-accent-600"
              >
                <ArrowLeft size={15} strokeWidth={2.2} className="rotate-180" />
                Back to products
              </Link>
            </div>

            <div className="mt-10">
              <ProductGrid products={related} columns={3} />
            </div>
          </div>
        </section>
      )}

      {activeImage !== null && (
        <Lightbox
          items={gallery.map((src, index) => ({
            src,
            title: `${product.name} — sample ${index + 1}`,
            category: product.category,
          }))}
          activeIndex={activeImage}
          onClose={() => setActiveImage(null)}
          onPrev={() =>
            setActiveImage((current) => (current - 1 + gallery.length) % gallery.length)
          }
          onNext={() => setActiveImage((current) => (current + 1) % gallery.length)}
        />
      )}
    </>
  )
}
