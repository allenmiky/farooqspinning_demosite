import Reveal from './Reveal'

/**
 * Consistent section heading block: eyebrow, title, optional lead paragraph.
 */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
  light = false,
  action = null,
  className = '',
}) {
  const centered = align === 'center'

  return (
    <Reveal
      className={`flex flex-col gap-5 ${
        centered ? 'items-center text-center' : 'items-start'
      } ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
      )}

      <h2
        className={`max-w-3xl text-[1.75rem] leading-[1.18] font-extrabold tracking-[-0.02em] sm:text-[2.125rem] lg:text-[2.5rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      {text && (
        <p
          className={`max-w-2xl text-[0.9375rem] leading-[1.8] sm:text-base ${
            light ? 'text-white/70' : 'text-ink-500'
          }`}
        >
          {text}
        </p>
      )}

      {action && <div className="pt-2">{action}</div>}
    </Reveal>
  )
}
