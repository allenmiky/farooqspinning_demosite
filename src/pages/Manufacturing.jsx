import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTASection from '../components/CTASection'
import { manufacturingSteps, orderSteps } from '../data/operations'

import mfgStitching from '../assets/images/mfg-stitching.jpg'
import mfgDyeing from '../assets/images/mfg-dyeing.jpg'
import mfgProcessing2 from '../assets/images/mfg-processing-2.jpg'
import mfgProcessing3 from '../assets/images/mfg-processing-3.jpg'
import mfgProcessing4 from '../assets/images/mfg-processing-4.jpg'

export default function Manufacturing() {
  return (
    <>
      <PageBanner
        eyebrow="Our manufacturing"
        title="Step into comfort with our premium quality socks."
        subtitle="From knitting to boarding and packing, the complete production cycle runs inside our own facility — so quality, colour and finish stay consistent on every order."
        image={mfgStitching}
        breadcrumbs={[{ label: 'Manufacturing' }]}
      />

      {/* intro */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Manufacturing"
              title="A complete, in-house production cycle."
              text="Farooq Enterprises operates as a vertically integrated manufacturer. Knitting, stitching, dyeing, boarding, packing and product development all take place within the same organisation, which means one team is accountable for the finished article."
            />

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-[1.9] text-ink-500">
                <p>
                  The knitting team includes highly skilled and trained
                  professionals, including qualified engineers. Under their
                  supervision a dedicated knitting training section develops
                  skilled manpower for ongoing expansion programmes.
                </p>
                <p>
                  We work with our customers like partners and fulfil our
                  commitments — timely deliveries, careful sampling and consistent
                  quality on every repeat order.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/quality" variant="dark" withArrow>
                  Quality Control
                </Button>
                <Button to="/contact" variant="outline">
                  Request Samples
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="grid grid-cols-2 gap-4">
            <div className="media-zoom overflow-hidden bg-mist">
              <img
                src={mfgProcessing3}
                alt="Production line"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="media-zoom mt-8 overflow-hidden bg-mist">
              <img
                src={mfgProcessing4}
                alt="Batch handling"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* six steps */}
      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            eyebrow="Production stages"
            title="Six stages that shape every finished pair."
            text="Each stage is owned by a specialist team, and each one feeds a documented handover into the next."
          />

          <div className="mt-14 space-y-px bg-line">
            {manufacturingSteps.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 60}
                className="group grid gap-8 bg-white p-7 transition-colors duration-500 hover:bg-accent-50/60 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:p-10"
              >
                <div className="media-zoom overflow-hidden bg-mist">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div>
                  <span className="font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.14em] text-accent">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-display text-[1.375rem] font-extrabold tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3.5 text-[0.9375rem] leading-[1.85] text-ink-500">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* order process */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Order process"
            title="Our working process in three steps."
            text="The order is divided into three major stages after receiving the client's brief, so the project is completed on time with accuracy and quality."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {orderSteps.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 90}
                className="border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
              >
                <span className="font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-accent-100">
                  {step.step}
                </span>
                <h3 className="mt-5 font-display text-[1.125rem] font-bold tracking-[-0.01em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.8] text-ink-500">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        image={mfgDyeing}
        secondary={{ label: 'Our Products', to: '/products' }}
      />
    </>
  )
}
