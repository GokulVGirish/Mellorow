import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'
import { LogoMark, Sparkle, Wordmark } from './ui/Brand'

/**
 * Opening sequence: the Mw line draws itself like a slow brushstroke,
 * the wordmark rises, then the cream curtain lifts away in an arch.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const line = root.current!.querySelector<SVGPathElement>('.mw-line')!
      const len = line.getTotalLength()
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len })
      gsap.set('.mw-dot', { scale: 0, transformOrigin: 'center', transformBox: 'fill-box' })
      gsap.set('.pre-arch', { scaleY: 0, transformOrigin: 'bottom' })

      const fast = prefersReducedMotion()
      const count = { v: 0 }
      const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: onDone })
      if (fast) tl.timeScale(4)

      tl.to('.pre-arch', { scaleY: 1, duration: 1.1 })
        .to(line, { strokeDashoffset: 0, duration: 1.9, ease: 'power2.inOut' }, '-=0.5')
        .to('.mw-dot', { scale: 1, duration: 0.6, stagger: 0.25, ease: 'back.out(3)' }, '-=0.6')
        .to(count, {
          v: 100,
          duration: 2.6,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, '0')
          },
        }, 0)
        .fromTo('.pre-word', { yPercent: 110 }, { yPercent: 0, duration: 1 }, '-=0.6')
        .fromTo('.pre-spark', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.9, stagger: 0.1, ease: 'back.out(2)' }, '<')
        .to('.pre-content', { y: -60, autoAlpha: 0, duration: 0.9, ease: 'expo.in' }, '+=0.35')
        .to(root.current, {
          clipPath: 'inset(0% 0% 100% 0% round 0 0 50% 50%)',
          duration: 1.3,
          ease: 'expo.inOut',
        }, '-=0.25')
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[90] grid place-items-center bg-cream"
      style={{ clipPath: 'inset(0% 0% 0% 0% round 0 0 0% 0%)' }}
    >
      <div className="pre-content flex flex-col items-center">
        <div className="relative w-[min(46vw,240px)]">
          <div className="pre-arch absolute inset-x-[2.5%] bottom-0 top-[3%] arch texture-terra" />
          <LogoMark arch={null} className="relative w-full" style={{ padding: '14% 10% 6%' }} />
          <Sparkle className="pre-spark absolute -right-8 top-2 w-6 text-terra" />
          <Sparkle className="pre-spark absolute -left-6 bottom-10 w-4 text-terra" />
        </div>
        <div className="mt-6 overflow-hidden">
          <Wordmark className="pre-word w-[min(52vw,260px)] text-terra" />
        </div>
      </div>
      <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between font-sans text-[11px] uppercase tracking-[0.3em] text-terra/70">
        <span>Handmade · Slow living</span>
        <span ref={counter} className="font-display text-5xl tracking-normal text-terra">000</span>
      </div>
    </div>
  )
}
