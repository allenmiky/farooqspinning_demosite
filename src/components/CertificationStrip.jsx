import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { certifications } from '../data/media'
import Reveal from './Reveal'

export default function CertificationStrip({ withHeading = false }) {
  return (
    <section className={withHeading ? 'py-16 sm:py-20' : 'py-14'}>
      <div className="site-container">
        {withHeading && (
          <Reveal className="mb-10 text-center">
            <span className="eyebrow">Standards &amp; compliance</span>
            <h2 className="mx-auto mt-5 max-w-2xl text-[1.625rem] font-extrabold tracking-[-0.02em] text-ink sm:text-[2rem]">
              Certifications that support every order
            </h2>
          </Reveal>
        )}

        <div className="grid gap-6 sm:grid-cols-3">
          {certifications.map((cert, index) => (
            <Reveal
              key={cert.name}
              delay={index * 90}
              className="group flex items-start gap-5 border border-line bg-white p-6 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_20px_44px_-32px_rgba(11,26,43,0.4)]"
            >
              <img
                src={cert.logo}
                alt={cert.name}
                loading="lazy"
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <h3 className="font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-ink">
                  {cert.name}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.75] text-ink-500">
                  {cert.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {withHeading && (
          <Reveal className="mt-9 text-center">
            <Link
              to="/certification"
              className="group inline-flex items-center gap-2 font-display text-[0.875rem] font-bold text-accent transition-colors duration-300 hover:text-accent-600"
            >
              View certification details
              <ArrowRight
                size={16}
                strokeWidth={2.2}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}
