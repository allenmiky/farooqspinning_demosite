import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import logo from '../assets/images/logo.png'
import { company } from '../data/site'
import { navigation, utilityLinks } from '../data/navigation'

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <NavLink
        to={item.to}
        onFocus={() => setOpen(true)}
        className={({ isActive }) =>
          `flex items-center gap-1.5 py-2 font-display text-[0.9rem] font-semibold tracking-[0.01em] transition-colors duration-200 ${
            isActive || open ? 'text-accent' : 'text-ink hover:text-accent'
          }`
        }
      >
        {item.label}
        <ChevronDown
          size={15}
          strokeWidth={2.2}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </NavLink>

      <div
        className={`absolute left-0 top-full z-50 w-60 origin-top border border-line bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(11,26,43,0.45)] transition-all duration-200 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-1 opacity-0'
        }`}
      >
        {item.children.map((child) => (
          <NavLink
            key={child.to}
            to={child.to}
            className={({ isActive }) =>
              `block border-l-2 px-4 py-2.5 text-sm transition-all duration-200 ${
                isActive
                  ? 'border-accent bg-accent-50 font-semibold text-accent'
                  : 'border-transparent font-medium text-ink-700 hover:border-accent hover:bg-mist hover:text-accent'
              }`
            }
          >
            {child.label}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function MobileAccordion({ item, onNavigate }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-line/70">
      <div className="flex items-center justify-between">
        <NavLink
          to={item.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex-1 py-4 font-display text-[0.95rem] font-semibold ${
              isActive ? 'text-accent' : 'text-ink'
            }`
          }
        >
          {item.label}
        </NavLink>
        {item.children && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={`Toggle ${item.label} submenu`}
            className="ml-3 rounded-sm p-2 text-ink-500 transition-colors hover:text-accent"
          >
            <ChevronDown
              size={18}
              strokeWidth={2.2}
              className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      {item.children && (
        <div
          className={`grid transition-all duration-300 ease-out ${
            open ? 'grid-rows-[1fr] pb-3' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div className="ml-3 space-y-0.5 border-l border-line pl-4">
              {item.children.map((child) => (
                <NavLink
                  key={child.to}
                  to={child.to}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `block py-2 text-sm ${
                      isActive ? 'font-semibold text-accent' : 'text-ink-500'
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* utility strip */}
      <div className="hidden border-b border-white/10 bg-ink text-white/70 lg:block">
        <div className="site-container flex h-10 items-center justify-between text-[0.78rem]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin size={13} strokeWidth={2} className="text-accent-100/70" />
              {company.address}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail size={13} strokeWidth={2} className="text-accent-100/70" />
              {company.email}
            </a>
            <a
              href={`tel:${company.phones[0].replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={13} strokeWidth={2} className="text-accent-100/70" />
              {company.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div
        className={`border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled
            ? 'border-line shadow-[0_10px_30px_-24px_rgba(11,26,43,0.55)]'
            : 'border-transparent'
        }`}
      >
        <div className="site-container flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link to="/" className="shrink-0" aria-label="Farooq Enterprises home">
            <img
              src={logo}
              alt="Farooq Enterprises"
              className="h-8 w-auto lg:h-11"
              width={1816}
              height={347}
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navigation.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-2 font-display text-[0.9rem] font-semibold tracking-[0.01em] transition-colors duration-200 ${
                      isActive ? 'text-accent' : 'text-ink hover:text-accent'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center gap-2 bg-accent px-5 py-3 font-display text-[0.8125rem] font-bold tracking-wide text-white transition-colors duration-300 hover:bg-accent-600 sm:inline-flex"
            >
              Send Inquiry
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
            >
              <Menu size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-60 lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-ink/55 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />

        <div
          className={`absolute right-0 top-0 flex h-full w-[min(23rem,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <img src={logo} alt="Farooq Enterprises" className="h-8 w-auto" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-4">
            {navigation.map((item) => (
              <MobileAccordion
                key={item.label}
                item={item}
                onNavigate={() => setMobileOpen(false)}
              />
            ))}

            <div className="mt-4 border-t border-line pt-4">
              {utilityLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 text-sm font-medium ${
                      isActive ? 'text-accent' : 'text-ink-500'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="border-t border-line px-5 py-5">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center bg-accent px-5 py-3.5 font-display text-sm font-bold text-white transition-colors hover:bg-accent-600"
            >
              Send Inquiry
            </Link>

            <div className="mt-4 space-y-2 text-[0.8rem] text-ink-500">
              <a
                href={`tel:${company.phones[0].replace(/\s/g, '')}`}
                className="flex items-center gap-2"
              >
                <Phone size={13} strokeWidth={2} className="text-accent" />
                {company.phones[0]}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2"
              >
                <Mail size={13} strokeWidth={2} className="text-accent" />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
