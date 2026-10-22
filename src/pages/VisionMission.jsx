import { Eye, Target, Sparkles } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import CTASection from '../components/CTASection'
import { quickSteps } from '../data/operations'

import aboutTeam from '../assets/images/about-team.jpg'
import mfgProcessing1 from '../assets/images/mfg-processing-1.jpg'

export default function VisionMission() {
  return (
    <>
      <PageBanner
        eyebrow="Vision & mission"
        title="A clear direction for every order we take on."
        subtitle="Our vision and mission describe what we are building towards — and the practical, three-step process we follow with every customer."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Vision & Mission' }]}
      />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="site-container grid gap-6 lg:grid-cols-2">
          <Reveal className="group border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 sm:p-10">
            <span className="inline-flex h-14 w-14 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
              <Eye size={26} strokeWidth={1.7} />
            </span>
            <h2 className="mt-7 font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-ink">
              Vision
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.9] text-ink-500">
              To empower athletes with socks that offer unmatched comfort, support
              and durability, helping them perform at their best on the field and
              feel confident every step of the way.
            </p>
          </Reveal>

          <Reveal
            delay={100}
            className="group border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 sm:p-10"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
              <Target size={26} strokeWidth={1.7} />
            </span>
            <h2 className="mt-7 font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-ink">
              Mission
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.9] text-ink-500">
              To design and craft innovative, high-performance socks that prioritise
              comfort, durability and support, enabling athletes to perform at their
              peak while ensuring every step is backed by quality and care.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24 lg:py-28">
        <div className="site-container">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Three quick steps to place your custom teamwear order."
            text="A simple, structured process keeps every order moving on schedule and removes surprises from production."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {quickSteps.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 90}
                className="group relative border border-line bg-white p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_50px_-34px_rgba(11,26,43,0.45)]"
              >
                <span className="absolute top-0 right-0 bg-ink px-4 py-2 font-display text-[0.75rem] font-bold uppercase tracking-[0.14em] text-white">
                  {step.step}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center bg-accent-100 text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <Sparkles size={22} strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-display text-[1.125rem] font-bold tracking-[-0.01em] text-ink">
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

      <section className="bg-white py-20 sm:py-24">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="media-zoom overflow-hidden bg-mist">
            <img
              src={mfgProcessing1}
              alt="Sample and design review"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Your brand, our craft"
              title="Customise your colour socks with your logo and design."
              text="Whether you are ordering for a school, a sports club or a retail brand, we develop the colourway, pattern and branding with you — then produce it to the same standard every time you reorder."
            />
            <Reveal delay={120}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/contact" variant="primary" size="lg" withArrow>
                  Start a Project
                </Button>
                <Button to="/products" variant="outline" size="lg">
                  View Products
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection image={aboutTeam} />
    </>
  )
}
