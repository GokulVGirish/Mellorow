import type { SVGProps } from 'react'

/** The continuous "Mw" line from the Mellorow logo, recreated as a single stroke path
 *  so it can be drawn on with GSAP (stroke-dashoffset). */
export const MW_PATH =
  'M368 722V545a45 45 0 0 1 90 0v109a46 46 0 0 0 92 0V526a46 46 0 0 1 92 0v314a45 45 0 0 0 90 0V731a45 45 0 0 1 90 0v109a45 45 0 0 0 91 0V668'

interface MarkProps extends SVGProps<SVGSVGElement> {
  stroke?: string
  arch?: string | null
}

/** Mw monogram, optionally sitting inside the brand arch */
export function LogoMark({ stroke = '#F2EBDB', arch = '#944D31', ...props }: MarkProps) {
  return (
    <svg viewBox={arch ? '230 360 820 600' : '330 455 620 470'} aria-hidden {...props}>
      {arch && <path d="M250 960V770a390 390 0 0 1 780 0v190z" fill={arch} />}
      <path
        className="mw-line"
        d={MW_PATH}
        fill="none"
        stroke={stroke}
        strokeWidth={46}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="mw-dot" cx="368" cy="785" r="23" fill={stroke} />
      <circle className="mw-dot" cx="913" cy="603" r="23" fill={stroke} />
    </svg>
  )
}

/** Four-point sparkle used throughout the brand board */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden {...props}>
      <path
        d="M0-50Q9-9 50 0Q9 9 0 50Q-9 9-50 0Q-9-9 0-50Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** "MELLOROW" wordmark, rendered via CSS mask so it inherits currentColor */
export function Wordmark({ className = '' }: { className?: string }) {
  return <span role="img" aria-label="Mellorow" className={`wordmark ${className}`} />
}
