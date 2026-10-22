import { FileCheck2 } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { certifications } from '../data/media'

import aboutTeam from '../assets/images/about-team.jpg'

export default function Certification() {
  return (
    <>
      <PageBanner
        eyebrow="Certification"
        title="Standards that back every order."
        subtitle="Our quality and compliance credentials, and what they mean for the products we manufacture."
        breadcrumbs={[{ label: 'Certification' }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Our credentials"
            title="Certification for quality, safety and compliance."
            text="The certifications below are held by the group and support the way we design, produce and pack every order."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <Reveal
                key={cert.name}
                delay={index * 90}
                className="group flex flex-col border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
              >
                <div className="flex items-center justify-between">
                  <img
                    src={cert.logo}
                    alt={cert.name}
                    loading="lazy"
                    className="h-20 w-20 object-contain"
                  />
                  <FileCheck2
                    size={24}
                    strokeWidth={1.6}
                    className="text-accent-100 transition-colors duration-500 group-hover:text-accent"
                  />
                </div>
                <h3 className="mt-7 font-display text-[1.25rem] font-extrabold tracking-[-0.015em] text-ink">
                  {cert.name}
                </h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-[1.85] text-ink-500">
                  {cert.text}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="border-l-2 border-accent bg-mist p-7">
              <p className="font-display text-[0.9375rem] font-semibold text-ink">
                Note for this demonstration build
              </p>
              <p className="mt-2 text-[0.875rem] leading-[1.8] text-ink-500">
                Certificate copies, reference numbers and validity dates are
                displayed here once verified by the client, so that buyers can
                request the correct documents at the time of enquiry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection image={aboutTeam} secondary={{ label: 'Our Quality', to: '/quality' }} />
    </>
  )
}
