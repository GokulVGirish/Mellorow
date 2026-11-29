import type { SVGProps } from 'react'
import type { Collection } from '../../types/catalog'

/** Hand-cut style icons from the collection cards */
export function CollectionIcon({
  icon,
  ...props
}: { icon: Collection['icon'] } & SVGProps<SVGSVGElement>) {
  switch (icon) {
    case 'vessel':
      return (
        <svg viewBox="0 0 100 100" aria-hidden {...props}>
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M44 8c0-3 12-3 12 0v14c16 4 30 18 30 36 0 22-16 36-36 36S14 80 14 58c0-18 14-32 30-36zM50 44c-10 0-16 6-16 13s7 11 16 11 15-5 15-12-6-12-15-12z"
          />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 100 100" aria-hidden {...props}>
          <path
            fill="currentColor"
            d="M44 96c2-12 4-26 2-40-10-2-22-8-26-16 10 0 20 4 26 10-1-10-8-18-18-24 12 0 20 8 22 18 2-12 0-24-6-34 10 6 14 18 12 32 6-8 16-12 26-12-6 8-16 14-26 16 8 0 18 2 24 8-10 2-20 0-26-4 2 14 0 30-6 46z"
          />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" aria-hidden {...props}>
          <circle cx="50" cy="50" r="22" fill="currentColor" />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x="48"
              y="8"
              width="4"
              height="11"
              rx="2"
              fill="currentColor"
              transform={`rotate(${i * 30 + (i % 2) * 6} 50 50)`}
            />
          ))}
        </svg>
      )
    case 'waves':
      return (
        <svg viewBox="0 0 100 100" aria-hidden {...props}>
          {[30, 50, 70].map((y) => (
            <path
              key={y}
              d={`M8 ${y}q10.5-12 21 0t21 0 21 0 21 0`}
              fill="none"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )
  }
}
