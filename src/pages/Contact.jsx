import { useSearchParams } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { company } from '../data/site'
import { getProduct } from '../data/products'

import aboutUnit from '../assets/images/about-unit.jpg'

const mapQuery = encodeURIComponent(
  'Small Industrial Estate Road, Opposite Sitara Sapna City, Faisalabad, Pakistan',
)

export default function Contact() {
  const [searchParams] = useSearchParams()
  const productSlug = searchParams.get('product')
  const selectedProduct = productSlug ? getProduct(productSlug) : null

  const contactCards = [
    {
      icon: MapPin,
      label: 'Head Office',
      lines: [company.address],
      href: null,
    },
    {
      icon: Phone,
      label: 'Telephone',
      lines: company.phones,
      href: (line) => `tel:${line.replace(/\s/g, '')}`,
    },
    {
      icon: Mail,
      label: 'Email',
      lines: [company.email],
      href: (line) => `mailto:${line}`,
    },
    {
      icon: Clock,
      label: 'Working hours',
      lines: ['Monday – Saturday', '9:00 AM – 6:00 PM (PKT)'],
      href: null,
    },
  ]

  return (
    <>
      <PageBanner
        eyebrow="Contact us"
        title="Get in touch."
        subtitle="If you have any questions, please do not hesitate to send us a message — we reply within 24 hours."
        image={aboutUnit}
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* details */}
          <div>
            <SectionHeading
              eyebrow="Contact info"
              title="Speak to the team directly."
              text="For quotations, samples and order updates, reach us by phone or email — or send a message using the form and we will come back to you."
            />

            <div className="mt-10 grid gap-px bg-line sm:grid-cols-2">
              {contactCards.map((card, index) => (
                <Reveal key={card.label} delay={index * 70} className="bg-white p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center bg-accent-100 text-accent">
                    <card.icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 font-display text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-ink-300">
                    {card.label}
                  </h3>
                  <div className="mt-3 space-y-1.5">
                    {card.lines.map((line) =>
                      card.href ? (
                        <a
                          key={line}
                          href={card.href(line)}
                          className="block text-[0.9375rem] leading-relaxed text-ink-700 transition-colors duration-200 hover:text-accent"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-[0.9375rem] leading-relaxed text-ink-700">
                          {line}
                        </p>
                      ),
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-8 overflow-hidden border border-line">
                <iframe
                  title="Farooq Enterprises location"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0"
                />
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={100}>
            <ContactForm initialProduct={selectedProduct?.name ?? ''} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
