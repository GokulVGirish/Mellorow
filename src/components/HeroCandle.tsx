import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'

/**
 * A live, flickering arch candle drawn in SVG.
 * The flame breathes with randomised GSAP tweens, the glow pulses with it.
 */
export function HeroCandle({ className = '' }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const flicker = () => {
        gsap.to('.flame', {
          scaleY: gsap.utils.random(0.86, 1.12),
          scaleX: gsap.utils.random(0.9, 1.06),
          skewX: gsap.utils.random(-5, 5),
          duration: gsap.utils.random(0.12, 0.35),
          ease: 'sine.inOut',
          transformOrigin: '50% 100%',
          onComplete: flicker,
        })
      }
      flicker()
      gsap.to('.glow', {
        opacity: 0.75,
        scale: 0.94,
        transformOrigin: '50% 50%',
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('.smoke', {
        y: -40,
        opacity: 0,
        duration: 3,
        repeat: -1,
        stagger: 1,
        ease: 'sine.out',
      })
    },
    { scope: root },
  )

  const ribs = 9
  const x = 110
  const w = 180
  const base = 560
  const h = 340
  const r = w / 2
  const top = base - h + r
  const arch = `M${x},${base} V${top} A${r},${r} 0 0 1 ${x + w},${top} V${base} Z`
  const fx = x + r
  const fy = base - h - 16

  return (
    <svg ref={root} viewBox="0 0 400 600" className={className} aria-hidden>
      <defs>
        <clipPath id="hc-clip">
          <path d={arch} />
        </clipPath>
        <linearGradient id="hc-rib" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".18" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <linearGradient id="hc-side" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".38" />
          <stop offset=".35" stopColor="#000" stopOpacity="0" />
          <stop offset=".65" stopColor="#fff" stopOpacity=".06" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <radialGradient id="hc-top" cx="50%" cy="0%" r="75%">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-glow">
          <stop offset="0" stopColor="#ffd58a" stopOpacity=".7" />
          <stop offset=".4" stopColor="#ffb35c" stopOpacity=".22" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-flame" cx="50%" cy="75%" r="65%">
          <stop offset="0" stopColor="#fffbe9" />
          <stop offset=".35" stopColor="#ffe3a1" />
          <stop offset=".75" stopColor="#ffa646" />
          <stop offset="1" stopColor="#e2672a" stopOpacity=".15" />
        </radialGradient>
      </defs>

      <circle className="glow" cx={fx} cy={fy - 40} r="230" fill="url(#hc-glow)" />

      <ellipse cx={fx} cy={base + 6} rx={r * 1.15} ry="14" fill="#000" opacity=".22" />
      <g clipPath="url(#hc-clip)">
        <rect x={x} y={base - h} width={w} height={h} fill="#B9623F" />
        {Array.from({ length: ribs }).map((_, i) => (
          <rect key={i} x={x + (i * w) / ribs} y={base - h} width={w / ribs} height={h} fill="url(#hc-rib)" />
        ))}
        <rect x={x} y={base - h} width={w} height={h} fill="url(#hc-side)" />
        <rect x={x} y={base - h} width={w} height={h * 0.7} fill="url(#hc-top)" />
      </g>

      <path d={`M${fx},${base - h + 2} q3,-12 -1,-24`} stroke="#2a1d16" strokeWidth="4" fill="none" strokeLinecap="round" />

      <g className="flame">
        <path
          d={`M${fx},${fy - 84} C${fx + 22},${fy - 50} ${fx + 22},${fy - 16} ${fx},${fy} C${fx - 22},${fy - 16} ${fx - 22},${fy - 50} ${fx},${fy - 84} Z`}
          fill="url(#hc-flame)"
        />
        <ellipse cx={fx} cy={fy - 16} rx="5" ry="10" fill="#5b7bd6" opacity=".18" />
      </g>

      {[0, 1, 2].map((i) => (
        <circle key={i} className="smoke" cx={fx + (i - 1) * 4} cy={fy - 100} r="3" fill="#F2EBDB" opacity=".25" />
      ))}
    </svg>
  )
}
