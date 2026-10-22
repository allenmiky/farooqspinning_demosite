import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumb({ items = [], light = false }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[0.8125rem]">
        <li>
          <Link
            to="/"
            className={`transition-colors duration-200 ${
              light ? 'text-white/60 hover:text-white' : 'text-ink-500 hover:text-accent'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-2">
              <ChevronRight
                size={13}
                strokeWidth={2}
                className={light ? 'text-white/35' : 'text-ink-300'}
              />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors duration-200 ${
                    light ? 'text-white/60 hover:text-white' : 'text-ink-500 hover:text-accent'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={light ? 'text-white' : 'text-ink'}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
