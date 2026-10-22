import Reveal from './Reveal'
import { stats } from '../data/operations'

export default function StatBand({ light = false }) {
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4 ${
        light ? 'bg-white/10' : 'bg-line'
      }`}
    >
      {stats.map((stat, index) => (
        <Reveal
          key={stat.label}
          delay={index * 80}
          className={`px-5 py-8 text-center sm:px-6 sm:py-10 ${
            light ? 'bg-ink' : 'bg-white'
          }`}
        >
          <p
            className={`font-display text-[1.75rem] font-extrabold tracking-[-0.02em] sm:text-[2.125rem] ${
              light ? 'text-white' : 'text-accent'
            }`}
          >
            {stat.value}
          </p>
          <p
            className={`mt-2 font-display text-[0.8125rem] font-bold uppercase tracking-[0.13em] ${
              light ? 'text-white/80' : 'text-ink'
            }`}
          >
            {stat.label}
          </p>
          <p
            className={`mt-1.5 text-[0.75rem] leading-relaxed ${
              light ? 'text-white/45' : 'text-ink-500'
            }`}
          >
            {stat.note}
          </p>
        </Reveal>
      ))}
    </div>
  )
}
