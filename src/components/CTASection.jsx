import Button from './Button'
import Reveal from './Reveal'

export default function CTASection({
  title = "Let's Build a Stronger Business Partnership.",
  text = 'Tell us about your requirement — product type, sizes, colours and quantities — and our team will respond with a specification, samples and a quotation.',
  primary = { label: 'Contact Us', to: '/contact' },
  secondary,
  image,
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/70" />
        </>
      )}
      {!image && (
        <div className="absolute inset-0 bg-[radial-gradient(110%_130%_at_85%_10%,rgba(29,90,150,0.4),transparent_62%)]" />
      )}

      <div className="site-container relative py-16 sm:py-20 lg:py-24">
        <Reveal className="max-w-3xl">
          <span className="eyebrow eyebrow-light">Work with us</span>
          <h2 className="mt-5 text-[1.75rem] leading-[1.18] font-extrabold tracking-[-0.02em] text-white sm:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.85] text-white/65 sm:text-base">
            {text}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button to={primary.to} variant="primary" size="lg" withArrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button to={secondary.to} variant="ghostOnDark" size="lg">
                {secondary.label}
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
