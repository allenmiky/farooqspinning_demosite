import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-600 border border-accent hover:border-accent-600',
  dark: 'bg-ink text-white hover:bg-ink-700 border border-ink hover:border-ink-700',
  outline:
    'bg-transparent text-ink border border-line hover:border-accent hover:text-accent',
  onDark:
    'bg-white text-ink border border-white hover:bg-accent-50 hover:border-accent hover:text-accent',
  ghostOnDark:
    'bg-transparent text-white border border-white/35 hover:border-white hover:bg-white/10',
}

const sizes = {
  sm: 'px-5 py-2.5 text-[0.8125rem]',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-[0.9375rem]',
}

/**
 * A single button style used across the site.
 * Renders a react-router <Link> for internal routes and an <a> for anything else.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `group inline-flex items-center justify-center gap-2.5 font-display font-semibold tracking-[0.01em] transition-colors duration-300 ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          size={17}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  )
}
