import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../lib/motion'
import { Sparkle } from './ui/Brand'

const words = ['Slow down', 'Breathe', 'Create', 'Hand-poured', 'Made with warmth', 'Quiet moments']

/**
 * Infinite ribbon whose speed and skew react to scroll velocity,
 * and which reverses direction when you scroll up.
 */
export function Marquee({ tone = 'terra' }: { tone?: 'terra' | 'cream' }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const track = root.current!.querySelector<HTMLElement>('.mq-track')!
      const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 })
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.6, ease: 'power3' })

      let settle: gsap.core.Tween | null = null
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const v = self.getVelocity()
          const dir = self.direction
          settle?.kill()
          gsap.to(loop, {
            timeScale: dir * Math.min(1 + Math.abs(v) / 300, 6),
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              settle = gsap.to(loop, { timeScale: dir, duration: 1.2, ease: 'power2.out' })
            },
          })
          skew(gsap.utils.clamp(-8, 8, v / -250))
          gsap.delayedCall(0.15, () => skew(0))
        },
      })
    },
    { scope: root },
  )

  const dark = tone === 'terra'
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className={`px-8 font-display text-[clamp(2.4rem,6vw,5.5rem)] font-light italic ${dark ? 'text-cream' : 'text-terra'}`}>{w}</span>
          <Sparkle className={`w-6 md:w-9 ${dark ? 'text-ochre' : 'text-terra/70'}`} />
        </span>
      ))}
    </div>
  )

  return (
    <div ref={root} className={`overflow-hidden py-8 md:py-10 ${dark ? 'texture-terra' : 'bg-sand'}`}>
      <div className="mq-track flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  )
}
