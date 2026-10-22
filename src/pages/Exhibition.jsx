import { CalendarDays, MapPin } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import GalleryGrid from '../components/GalleryGrid'
import CTASection from '../components/CTASection'
import { exhibitionHighlights } from '../data/media'

import heimtextile from '../assets/images/exhibition-heimtextile.jpg'
import exhibitionCatalog from '../assets/images/exhibition-catalog.jpg'

const exhibitionImages = [
  { src: exhibitionCatalog, title: 'Aspen Textile catalogue', category: 'Events' },
  { src: heimtextile, title: 'Heimtextil Fair Frankfurt', category: 'Events' },
]

export default function Exhibition() {
  return (
    <>
      <PageBanner
        eyebrow="Exhibition"
        title="Meeting the textile world at international trade fairs."
        subtitle="We exhibit at leading textile fairs to show our current range, meet existing buyers and develop new partnerships."
        breadcrumbs={[{ label: 'Exhibition' }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Where to find us"
            title="Recent and upcoming exhibitions."
            text="Our team is available for meetings, sample discussions and new enquiries at these events."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {exhibitionHighlights.map((event, index) => (
              <Reveal
                key={event.name}
                delay={index * 90}
                className="group overflow-hidden border border-line bg-white transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
              >
                <div className="media-zoom overflow-hidden bg-mist">
                  <img
                    src={event.image}
                    alt={event.name}
                    loading="lazy"
                    className="aspect-[16/7] w-full object-cover"
                  />
                </div>
                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-ink px-3 py-1.5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-white">
                      {event.year}
                    </span>
                    <span className="font-display text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-accent">
                      {event.name}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-[1.25rem] font-extrabold tracking-[-0.015em] text-ink">
                    {event.name}
                  </h3>

                  <ul className="mt-4 space-y-2 text-[0.9rem] text-ink-500">
                    <li className="flex items-center gap-2.5">
                      <CalendarDays size={15} strokeWidth={1.9} className="shrink-0 text-accent" />
                      {event.dates}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <MapPin size={15} strokeWidth={1.9} className="shrink-0 text-accent" />
                      {event.location}
                    </li>
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="Event gallery"
            title="From the exhibition floor."
          />
          <div className="mt-12">
            <GalleryGrid images={exhibitionImages} showFilters={false} columns={2} />
          </div>
        </div>
      </section>

      <CTASection
        secondary={{ label: 'Contact Us', to: '/contact' }}
      />
    </>
  )
}
