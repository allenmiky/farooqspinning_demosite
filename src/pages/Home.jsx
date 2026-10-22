import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Headset,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ProductGrid from '../components/ProductGrid'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import StatBand from '../components/StatBand'
import CertificationStrip from '../components/CertificationStrip'
import CTASection from '../components/CTASection'
import GalleryGrid from '../components/GalleryGrid'
import { products } from '../data/products'
import { orderSteps, qualityChecks } from '../data/operations'
import { company } from '../data/site'
import { galleryImages } from '../data/media'

import aboutFactory from '../assets/images/about-factory.jpg'
import aboutPlant from '../assets/images/about-plant.jpg'
import mfgStitching from '../assets/images/mfg-stitching.jpg'
import qualityControl from '../assets/images/quality-control.png'
import quality3 from '../assets/images/quality-3.jpg'
import aboutTeam from '../assets/images/about-team.jpg'
import mfgPacking2 from '../assets/images/mfg-packing-2.jpg'
import ceoMessage from '../assets/images/ceo-message.png'

const values = [
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    text: 'Consistent quality is maintained throughout the manufacturing process, from yarn selection and knitting through to the finished, packed pair.',
  },
  {
    icon: Layers,
    title: 'Flexible Selection',
    text: 'A broad product and colour range gives customers the flexibility to find the right specification for their own market and customer base.',
  },
  {
    icon: BadgeCheck,
    title: 'Customer Commitment',
    text: 'Long-term relationships are built through responsive communication and a commitment to understanding the needs of every customer.',
  },
  {
    icon: Headset,
    title: 'Professional Service',
    text: 'A dedicated team guides each order from the first brief through sampling, production and delivery.',
  },
]

export default function Home() {
  const previewImages = [
    galleryImages[0],
    galleryImages[5],
    galleryImages[6],
    galleryImages[12],
    galleryImages[19],
    galleryImages[20],
  ]

  return (
    <>
      <Hero />

      {/* ---------------------------------------------------------- stats */}
      <section className="border-b border-line bg-white">
        <div className="site-container py-0">
          <StatBand />
        </div>
      </section>

      {/* --------------------------------------------------- introduction */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A custom sock and towel manufacturer built on consistent quality."
              text={company.introduction}
            />

            <Reveal delay={120}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Custom colours, patterns and branding',
                  'Samples approved before production',
                  'In-house knitting, dyeing and packing',
                  'Built for schools, clubs and distributors',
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

            <Reveal delay={180}>
              <div className="mt-9">
                <Button to="/about" variant="dark" size="lg" withArrow>
                  Learn More
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="relative pb-12 sm:pb-16">
            <div className="media-zoom overflow-hidden bg-mist">
              <img
                src={aboutPlant}
                alt="Farooq Enterprises production facility"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="media-zoom absolute bottom-0 left-4 w-28 overflow-hidden border-4 border-white bg-mist shadow-[0_26px_50px_-30px_rgba(11,26,43,0.55)] sm:left-8 sm:w-40 lg:w-52">
              <img
                src={aboutFactory}
                alt="Sock manufacturing detail"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- products */}
      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Our products"
              title="A product range built around real customer requirements."
              text="From everyday men and women socks to performance teamwear and terry towel articles — every style is developed with the customer before production begins."
            />
            <Reveal delay={100}>
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 font-display text-[0.875rem] font-bold text-accent transition-colors duration-300 hover:text-accent-600"
              >
                View all products
                <ArrowRight
                  size={16}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12">
            <ProductGrid products={products} columns={3} />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- process */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="media-zoom relative overflow-hidden bg-mist">
            <img
              src={mfgStitching}
              alt="Sock stitching line"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="How we work"
              title="Our working process in three steps."
              text="Every order is broken into three clear stages so that the project is completed on time, with accuracy and quality."
            />

            <div className="mt-10 space-y-7">
              {orderSteps.map((step, index) => (
                <Reveal
                  key={step.title}
                  delay={index * 90}
                  className="flex gap-5 border-l-2 border-line pl-6 transition-colors duration-300 hover:border-accent"
                >
                  <span className="font-display text-[0.8125rem] font-extrabold tracking-[0.12em] text-accent">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-[1.8] text-ink-500">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-10">
                <Button to="/manufacturing" variant="outline" size="lg" withArrow>
                  See Our Manufacturing
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- quality */}
      <section className="relative isolate overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(110%_110%_at_85%_0%,rgba(29,90,150,0.32),transparent_60%)]" />
        <div className="site-container relative grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Quality control"
              title="Quality checks built into every stage of production."
              text="The quality control unit is an integral part of the manufacturing process, ensuring that every pair and every article matches the approved sample."
            />

            <Reveal delay={120}>
              <ul className="mt-9 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {qualityChecks.map((check) => (
                  <li key={check.title} className="flex items-start gap-2.5">
                    <BadgeCheck
                      size={17}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-accent-100"
                    />
                    <span className="text-[0.875rem] leading-relaxed text-white/75">
                      {check.title}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10">
                <Button to="/quality" variant="onDark" size="lg" withArrow>
                  Quality Control Details
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="media-zoom overflow-hidden border border-white/10 bg-white/5">
            <img
              src={qualityControl}
              alt="Quality control unit"
              loading="lazy"
              className="w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------- why choose us */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Why choose us"
            title="Textile solutions for buyers who value consistency."
            text="Reliable materials, disciplined production and a team that responds — the reasons customers continue to order from Farooq Enterprises."
          />

          <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal
                key={value.title}
                delay={index * 80}
                className="group bg-white p-8 transition-colors duration-500 hover:bg-accent-50"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <value.icon size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.8] text-ink-500">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal className="media-zoom overflow-hidden bg-mist lg:col-span-2">
              <img
                src={quality3}
                alt="Quality assurance in production"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
            </Reveal>
            <Reveal delay={100} className="flex flex-col justify-between gap-6 bg-mist p-8">
              <div>
                <Sparkles size={26} strokeWidth={1.6} className="text-accent" />
                <h3 className="mt-5 font-display text-[1.25rem] font-bold tracking-[-0.015em] text-ink">
                  Made to your specification
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.8] text-ink-500">
                  Share your colours, logo and design and our team turns it into a
                  production-ready specification with samples for approval.
                </p>
              </div>
              <Button to="/vision-mission" variant="dark" withArrow>
                How we work with you
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- certifications */}
      <CertificationStrip withHeading />

      {/* ----------------------------------------------------- ceo message */}
      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="media-zoom overflow-hidden bg-white">
            <img
              src={ceoMessage}
              alt="Leadership of Farooq Enterprises"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Visionary management"
              title="A commitment to service, quality and long-term growth."
            />
            <Reveal delay={100}>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-[1.9] text-ink-500">
                <p>
                  We are proud of the fact that in the pursuit of achieving
                  excellence, the management and production teams have put in their
                  best skills to bring continuous success to the company — and with
                  that we will continue to make the future full of achievements.
                </p>
                <p>
                  Our vision is to grow into value-added products and to meet and
                  exceed the expectations of all our valuable customers, to whom we
                  are committed to provide the finest possible service and value.
                </p>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Button to="/company-profile" variant="outline" withArrow>
                  Company Profile
                </Button>
                <span className="inline-flex items-center gap-2 font-display text-[0.8125rem] font-semibold text-ink-500">
                  <CalendarCheck size={16} strokeWidth={2} className="text-accent" />
                  {company.group}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- gallery */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Gallery"
              title="Inside the facility."
              text="Production floors, machinery, quality checks and finished products — a visual record of how we work."
            />
            <Reveal delay={100}>
              <Link
                to="/gallery"
                className="group inline-flex items-center gap-2 font-display text-[0.875rem] font-bold text-accent transition-colors duration-300 hover:text-accent-600"
              >
                View full gallery
                <ArrowRight
                  size={16}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:translate-x-1.5"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12">
            <GalleryGrid images={previewImages} showFilters={false} columns={3} />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- cta */}
      <CTASection
        image={aboutTeam}
        secondary={{ label: 'Explore Products', to: '/products' }}
      />
    </>
  )
}
