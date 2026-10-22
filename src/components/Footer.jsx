import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import logo from '../assets/images/logo.png'
import { company } from '../data/site'
import { navigation } from '../data/navigation'
import { products } from '../data/products'
import { utilityLinks } from '../data/navigation'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white/70">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="site-container grid gap-8 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-16">
          <div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-white sm:text-[2rem]">
              Ready to build your next order with us?
            </h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-white/60">
              Share your design, sizes and quantities and our team will prepare a
              specification, samples and a quotation for your review.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-accent px-7 py-3.5 font-display text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:bg-accent-600"
            >
              Contact Us
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2.5 border border-white/25 px-7 py-3.5 font-display text-[0.9375rem] font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white/5"
            >
              View Products
            </Link>
          </div>
        </div>
      </div>

      {/* main footer */}
      <div className="site-container grid gap-12 py-14 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-10 lg:py-16">
        <div>
          <img
            src={logo}
            alt="Farooq Enterprises"
            className="h-10 w-auto brightness-0 invert"
            loading="lazy"
          />
          <p className="mt-5 max-w-sm text-[0.9rem] leading-[1.85] text-white/55">
            {company.legalName} manufactures custom designed socks and terry towel
            articles in Faisalabad, Pakistan — supplying schools, sports clubs,
            brands and wholesale distributors.
          </p>
          <p className="mt-5 text-[0.8125rem] text-white/45">
            {company.group}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Company
          </h3>
          <ul className="mt-5 space-y-3">
            {navigation
              .filter((item) => item.to !== '/contact')
              .map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[0.9rem] transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Our Products
          </h3>
          <ul className="mt-5 space-y-3">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  to={`/products/${product.slug}`}
                  className="text-[0.9rem] transition-colors duration-200 hover:text-white"
                >
                  {product.name}
                </Link>
              </li>
            ))}
            {utilityLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[0.9rem] transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
            Head Office
          </h3>
          <ul className="mt-5 space-y-4 text-[0.9rem]">
            <li className="flex gap-3">
              <MapPin size={17} strokeWidth={1.8} className="mt-0.5 shrink-0 text-accent-100/70" />
              <span className="leading-relaxed">{company.address}</span>
            </li>
            {company.phones.map((phone) => (
              <li key={phone} className="flex gap-3">
                <Phone size={17} strokeWidth={1.8} className="shrink-0 text-accent-100/70" />
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail size={17} strokeWidth={1.8} className="shrink-0 text-accent-100/70" />
              <a
                href={`mailto:${company.email}`}
                className="break-all transition-colors hover:text-white"
              >
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="site-container flex flex-col items-center justify-between gap-3 py-6 text-[0.8rem] text-white/45 sm:flex-row">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>
            Frontend design demonstration — content subject to final client approval.
          </p>
        </div>
      </div>
    </footer>
  )
}
