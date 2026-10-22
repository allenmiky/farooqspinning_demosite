import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye, HeartHandshake } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTASection from '../components/CTASection'
import { company } from '../data/site'
import { stats } from '../data/operations'

import aboutFactory from '../assets/images/about-factory.jpg'
import aboutUnit from '../assets/images/about-unit.jpg'
import mfgKnitting from '../assets/images/mfg-knitting.jpg'
import mfgPacking2 from '../assets/images/mfg-packing-2.jpg'
import quality1 from '../assets/images/quality-1.jpg'

const pillars = [
  {
    icon: Target,
    title: 'Vision',
    text: 'To empower athletes with socks that offer unmatched comfort, support and durability, helping them perform at their best on the field and feel confident every step of the way.',
  },
  {
    icon: Eye,
    title: 'Mission',
    text: 'To design and craft innovative, high-performance socks that prioritise comfort, durability and support, enabling athletes to perform at their peak while ensuring every step is backed by quality and care.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer focus',
    text: 'We build long-term relationships through responsive communication and a commitment to understanding the needs of every customer.',
  },
]

export default function About({ variant = 'about' }) {
  const isProfile = variant === 'profile'

  return (
    <>
      <PageBanner
        eyebrow={isProfile ? 'Company profile' : 'About us'}
        title={
          isProfile
            ? 'Company Profile'
            : 'Built in Faisalabad. Trusted by buyers across markets.'
        }
        subtitle={
          isProfile
            ? 'A third-generation textile family business, operating as a proud subsidiary of Caprico Sports since 2015.'
            : company.introduction
        }
        breadcrumbs={[
          { label: 'About Us', to: '/about' },
          ...(isProfile ? [{ label: 'Company Profile' }] : []),
        ]}
      />

      {/* overview */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A textile business built around craftsmanship and consistency."
            />

            <Reveal delay={100}>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-[1.9] text-ink-500">
                <p>
                  Farooq Enterprises has served as a proud subsidiary of Caprico
                  Sports since 2015, located in the heart of Faisalabad, Pakistan.
                  With a firm commitment to delivering exceptional quality, we
                  specialise in producing a diverse range of high-quality,
                  custom-designed socks tailored to meet the specific needs of our
                  clients.
                </p>
                <p>
                  Our portfolio includes an extensive selection of socks — sports
                  socks, casual socks, crew socks, mid-calf socks and ankle socks —
                  along with terry towel articles, all crafted with precision and
                  attention to detail. We supply schools, sports clubs, brands and
                  wholesale distributors.
                </p>
                <p>
                  One of our hallmarks is the ability to deliver customised products
                  that align with the distinct preferences of each customer. From
                  vibrant colour schemes to unique patterns, logos and branding, our
                  design team works to turn a vision into a finished product.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {[
                  'Premium yarns and materials',
                  'Comfort, support and breathability',
                  'Timely delivery and consistent quality',
                  'Flexible, creative customisation',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 inline-flex h-4 w-4 shrink-0 items-center justify-center bg-accent-100 text-accent">
                      <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none">
                        <path
                          d="M4 10.5l4 4 8-9"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[0.9rem] leading-relaxed text-ink-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/products" variant="dark" withArrow>
                  Explore Our Products
                </Button>
                <Button to="/manufacturing" variant="outline">
                  Our Manufacturing
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="grid gap-5 sm:grid-cols-2">
            <div className="media-zoom overflow-hidden bg-mist sm:col-span-2">
              <img
                src={aboutUnit}
                alt="Farooq Enterprises unit"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="media-zoom overflow-hidden bg-mist">
              <img
                src={mfgKnitting}
                alt="Knitting machines"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="media-zoom overflow-hidden bg-mist">
              <img
                src={aboutFactory}
                alt="Product detail"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* numbers */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="site-container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80}>
                <div className="border-l-2 border-accent pl-5">
                  <p className="font-display text-[2rem] font-extrabold tracking-[-0.02em] text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 font-display text-[0.8125rem] font-bold uppercase tracking-[0.13em] text-accent">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-500">
                    {stat.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* pillars */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Vision & mission"
            title="What we are working towards."
            text="Our vision and mission shape how we design products, run production and support the customers who place their orders with us."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={index * 90}
                className="group border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <pillar.icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-[1.125rem] font-bold tracking-[-0.01em] text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.8] text-ink-500">
                  {pillar.text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <Link
              to="/vision-mission"
              className="group inline-flex items-center gap-2 font-display text-[0.875rem] font-bold text-accent transition-colors duration-300 hover:text-accent-600"
            >
              Read our vision &amp; mission
              <ArrowRight
                size={16}
                strokeWidth={2.2}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* quality commitment */}
      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="media-zoom order-2 overflow-hidden bg-white lg:order-1">
            <img
              src={quality1}
              alt="Quality assurance checks"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Quality commitment"
              title="Quality is not a final check — it is the way we work."
              text="From raw material inspection to packaging and labelling, every pair passes through a documented sequence of checks before it is released. We build long-term relationships by being predictable: the same specification, the same finish, order after order."
            />

            <Reveal delay={120}>
              <ul className="mt-9 space-y-4">
                {[
                  'Premium yarns and materials selected for each order',
                  'Engineering for maximum comfort, support and breathability',
                  'Total quality management applied across the process',
                  'Timely delivery with consistent, repeatable quality',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9">
                <Button to="/quality" variant="dark" withArrow>
                  Quality Control
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* promise */}
      <section className="bg-white py-20 sm:py-24">
        <div className="site-container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Our promise</span>
            <p className="mt-6 font-display text-[1.375rem] leading-[1.55] font-bold tracking-[-0.015em] text-ink sm:text-[1.625rem]">
              “If you are looking for a reliable partner to meet your sock needs, look
              no further. We offer a combination of craftsmanship, innovation and
              customisation for your brand.”
            </p>
            <p className="mt-6 text-[0.875rem] font-semibold uppercase tracking-[0.14em] text-ink-300">
              Farooq Enterprises
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        image={mfgPacking2}
        secondary={{ label: 'View Products', to: '/products' }}
      />
    </>
  )
}
