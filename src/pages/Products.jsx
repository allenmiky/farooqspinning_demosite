import { Link } from 'react-router-dom'
import { ArrowRight, PackageCheck, Ruler, Palette, Truck } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { products } from '../data/products'

import aboutPlant from '../assets/images/about-plant.jpg'

const services = [
  {
    icon: Palette,
    title: 'Colour & branding',
    text: 'Custom colourways, jacquard patterns, logos and woven branding developed to match your brand.',
  },
  {
    icon: Ruler,
    title: 'Sizing & spec',
    text: 'Size charts, yarn selection and construction agreed in writing before the first sample.',
  },
  {
    icon: PackageCheck,
    title: 'Quality control',
    text: 'Documented checks at every stage, from raw material inspection to final packing.',
  },
  {
    icon: Truck,
    title: 'Packing & delivery',
    text: 'Folded, labelled and carton-packed in-house, ready for bulk dispatch to your destination.',
  },
]

export default function Products() {
  return (
    <>
      <PageBanner
        eyebrow="Our products"
        title="A product range developed around your requirement."
        subtitle="Men socks, women socks, sports socks, children socks and terry towel articles — all customisable and produced under one roof."
        breadcrumbs={[{ label: 'Products' }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            eyebrow="Product categories"
            title="Choose a category to explore."
            text="Every category below can be tailored with your own colours, patterns, logos and packaging. Open a product page for the full description and specification."
          />

          <div className="mt-14">
            <ProductGrid products={products} columns={3} />
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="media-zoom overflow-hidden bg-white">
            <img
              src={aboutPlant}
              alt="Farooq Enterprises production facility"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="What is included"
              title="More than a product — a complete supply programme."
              text="From the first brief to the packed carton, the same team stays on your order. It is why repeat buyers tell us our value is in the consistency, not only the price."
            />

            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {services.map((service, index) => (
                <Reveal key={service.title} delay={index * 80}>
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center bg-accent-100 text-accent">
                      <service.icon size={20} strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-[0.9375rem] font-bold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-[1.75] text-ink-500">
                      {service.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Product enquiry"
            title="Looking for something specific?"
            text="Send us your design, sizes, colours and quantities — we will come back with a specification, samples and a quotation."
          />

          <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-accent px-7 py-3.5 font-display text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:bg-accent-600"
            >
              Request a Quotation
              <ArrowRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/manufacturing"
              className="inline-flex items-center gap-2.5 border border-line px-7 py-3.5 font-display text-[0.9375rem] font-semibold text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Our Manufacturing
            </Link>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  )
}
