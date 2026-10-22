import Breadcrumb from './Breadcrumb'

/**
 * Inner page banner with an optional background image.
 */
export default function PageBanner({
  title,
  subtitle,
  eyebrow,
  image,
  breadcrumbs = [],
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        </>
      )}
      {!image && (
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_0%,rgba(29,90,150,0.45),transparent_60%)]" />
      )}

      <div className="site-container relative py-16 sm:py-20 lg:py-24">
        {eyebrow && (
          <span className="eyebrow eyebrow-light mb-5">{eyebrow}</span>
        )}
        <h1 className="max-w-3xl text-[2rem] leading-[1.15] font-extrabold tracking-[-0.02em] text-white sm:text-[2.5rem] lg:text-[3rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.85] text-white/65 sm:text-base">
            {subtitle}
          </p>
        )}
        <div className="mt-8">
          <Breadcrumb items={breadcrumbs} light />
        </div>
      </div>
    </section>
  )
}
