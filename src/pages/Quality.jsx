import { ClipboardCheck, ShieldCheck } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTASection from '../components/CTASection'
import { qualityChecks } from '../data/operations'

import qualityControl from '../assets/images/quality-control.png'
import quality1 from '../assets/images/quality-1.jpg'
import quality2 from '../assets/images/quality-2.jpg'
import quality3 from '../assets/images/quality-3.jpg'

export default function Quality() {
  return (
    <>
      <PageBanner
        eyebrow="Quality control"
        title="Quality control at every stage of production."
        subtitle="Our quality control unit is an integral part of the manufacturing process, ensuring that every order matches the approved sample before it leaves the facility."
        image={quality3}
        breadcrumbs={[{ label: 'Quality' }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our approach"
              title="Total quality management, applied in practice."
              text="Farooq Enterprises follows a total quality management philosophy. The concept leads us to manage people and business processes so that complete customer satisfaction is achieved at every stage, with zero tolerance in the product quality profile."
            />

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 text-[0.95rem] leading-[1.9] text-ink-500">
                <p>
                  Checks begin with the incoming raw material — yarn, dye and trim are
                  verified against the approved specification before they reach the
                  line. Throughout production the machinery settings, batch records
                  and process parameters are monitored continuously.
                </p>
                <p>
                  After boarding and finishing, every piece is checked once more
                  before packing. The final stage verifies folding, labelling,
                  carton marking and the packing list, so the shipment is received in
                  the order it was produced.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/certification" variant="dark" withArrow>
                  Certifications
                </Button>
                <Button to="/contact" variant="outline">
                  Quality Enquiry
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="media-zoom overflow-hidden bg-mist">
            <img
              src={qualityControl}
              alt="Quality control unit"
              loading="lazy"
              className="w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            eyebrow="Checkpoints"
            title="Seven checkpoints on every order."
            text="Each checkpoint is a defined task with a clear owner, so nothing is left to chance between the first inspection and the packed carton."
          />

          <div className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {qualityChecks.map((check, index) => (
              <Reveal
                key={check.title}
                delay={index * 70}
                className="group bg-white p-8 transition-colors duration-500 hover:bg-accent-50"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <ClipboardCheck size={19} strokeWidth={1.9} />
                  </span>
                  <span className="font-display text-[0.75rem] font-extrabold uppercase tracking-[0.14em] text-ink-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-ink">
                  {check.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.8] text-ink-500">
                  {check.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="site-container">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Inspection"
                title="Documentation that travels with your order."
                text="Batch records, shade approvals and inspection results are maintained for every production lot, which gives buyers the traceability they need when the goods arrive."
              />
              <Reveal delay={120}>
                <ul className="mt-8 space-y-3">
                  {[
                    'Shade and colour approval against a sealed reference sample',
                    'Size verification against the customer size chart',
                    'Needle detection and thread trimming before packing',
                    'Correct labelling, folding and carton marking',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-700"
                    >
                      <ShieldCheck
                        size={17}
                        strokeWidth={1.9}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="media-zoom overflow-hidden bg-mist">
                <img
                  src={quality1}
                  alt="Sample review"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="media-zoom mt-8 overflow-hidden bg-mist">
                <img
                  src={quality2}
                  alt="Inspection in progress"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
