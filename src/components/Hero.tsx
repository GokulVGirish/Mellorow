import { useRef } from 'react'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { SplitText } from './ui/SplitText'
import { MagneticButton } from './ui/MagneticButton'
import { Sparkle } from './ui/Brand'
import { HeroCandle } from './HeroCandle'

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ready) return

      // ── Intro timeline (plays right after the preloader lifts)
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.6 } })
      tl.from('.hero-arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)', duration: 1.8, ease: 'expo.inOut' })
        .from('.hero-outline', { scale: 0.9, autoAlpha: 0, duration: 2 }, '-=1')
        .from('.hero-candle', { yPercent: 30, autoAlpha: 0, duration: 1.8 }, '-=1.8')
        .from('.hero-title .char', { yPercent: 115, rotate: 6, stagger: 0.025, duration: 1.4 }, 0.5)
        .from('.hero-fade', { y: 30, autoAlpha: 0, stagger: 0.1 }, '-=1')
        .from('.hero-spark', { scale: 0, rotate: -120, stagger: 0.12, ease: 'back.out(2)' }, '-=1.4')

      // ── Idle motion
      gsap.to('.hero-spark', { rotate: 90, repeat: -1, yoyo: true, duration: 6, ease: 'sine.inOut', stagger: 1 })
      gsap.to('.scroll-line', { scaleY: 0, transformOrigin: 'bottom', repeat: -1, duration: 1.6, ease: 'expo.inOut' })

      // ── Scroll: the arch drifts and the headline lifts away
      gsap.to('.hero-visual', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-copy', {
        yPercent: -30,
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 20%', scrub: true },
      })

      // ── Mouse parallax on desktop
      const mm = gsap.matchMedia()
      mm.add('(hover: hover) and (min-width: 768px)', () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]')
        const setters = layers.map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
          y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }),
        }))
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          setters.forEach((s) => {
            s.x(nx * s.depth)
            s.y(ny * s.depth)
          })
        }
        window.addEventListener('pointermove', move)
        return () => window.removeEventListener('pointermove', move)
      })
    },
    { dependencies: [ready], scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 md:px-10"
      style={{ visibility: ready ? 'visible' : 'hidden' }}
    >
      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-8">
        {/* Copy */}
        <div className="hero-copy relative z-10 order-2 md:order-1">
          <p className="hero-fade mb-8 flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-terra">
            <span className="h-px w-10 bg-terra/60" />
            Hand-poured candles &amp; craft
          </p>

          <h1 className="hero-title font-display text-[clamp(3.4rem,9vw,9.5rem)] font-light leading-[0.88] tracking-[-0.02em] text-ink">
            <SplitText text="Little pieces" className="block" />
            <span className="block">
              <SplitText text="for" /> <SplitText text="slower" className="italic text-terra" />
            </span>
            <SplitText text="days." className="block" />
          </h1>

          <p className="hero-fade mt-8 max-w-md font-sans text-[15px] leading-relaxed text-ink/70">
            Handmade candle art and crafted objects that make your days feel softer, warmer and more intentional —
            each one shaped slowly, by hand.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => scrollToTarget('#catalog', -40)}>
              Explore the catalog
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v12M1 7l6 6 6-6" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </MagneticButton>
            <MagneticButton variant="outline" onClick={() => scrollToTarget('#custom', -40)}>
              Custom orders
            </MagneticButton>
          </div>
        </div>

        {/* Visual */}
        <div className="hero-visual relative order-1 mx-auto w-full max-w-[min(300px,70vw)] md:order-2 md:max-w-[520px]">
          <div data-depth="-14" className="hero-outline arch absolute -inset-4 border border-terra/40 md:-inset-6" />
          <div data-depth="10" className="hero-arch arch texture-terra relative aspect-[4/5.4] overflow-hidden shadow-[0_60px_120px_-50px_rgba(122,61,38,0.7)]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,200,130,0.28),transparent_60%)]" />
            <div className="absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-black/20 to-transparent" />
            <div data-depth="22" className="hero-candle absolute inset-x-0 bottom-[3%] mx-auto w-[82%]">
              <HeroCandle className="w-full" />
            </div>
          </div>
          <Sparkle data-depth="-30" className="hero-spark absolute -right-6 top-[18%] w-10 text-terra md:-right-12" />
          <Sparkle data-depth="-20" className="hero-spark absolute -left-5 bottom-[22%] w-7 text-terra md:-left-10" />
          <Sparkle data-depth="25" className="hero-spark absolute right-[14%] top-[8%] w-4 text-cream" />
        </div>
      </div>

      <div className="hero-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-ink/50">Scroll to slow down</span>
        <span className="relative h-12 w-px overflow-hidden bg-ink/10">
          <span className="scroll-line absolute inset-0 bg-terra" />
        </span>
      </div>
    </section>
  )
}
