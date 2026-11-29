import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { Sparkle } from './ui/Brand'

const definition =
  'From “mellow” + “row” — like quietly rowing through still waters. A state of gentle living; moving through life slowly, with warmth, softness, and ease. A reminder to breathe, create, and find beauty in quiet moments.'

/** Dictionary-style brand definition; words ink in as you scroll. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.def-head > *', {
        yPercent: 100,
        autoAlpha: 0,
        stagger: 0.12,
        scrollTrigger: { trigger: '.def-head', start: 'top 80%' },
      })
      gsap.from('.def-rule', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 2,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.def-rule', start: 'top 85%' },
      })
      gsap.from('.def-spark', {
        scale: 0,
        rotate: 180,
        stagger: 0.2,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.def-rule', start: 'top 85%' },
      })
      gsap.fromTo(
        '.def-word',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.def-body', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-[1100px]">
        <div className="def-head flex flex-wrap items-baseline gap-x-6 overflow-hidden">
          <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-normal leading-none text-terra">Mellorow</h2>
          <span className="font-display text-2xl italic text-terra/70 md:text-3xl">/ˈmelərəʊ/ noun</span>
        </div>

        <div className="relative my-10 md:my-14">
          <div className="def-rule h-px w-full bg-terra/50" />
          <Sparkle className="def-spark absolute -left-3 -top-3 w-6 text-terra" />
          <Sparkle className="def-spark absolute -top-8 right-[18%] w-5 text-terra" />
        </div>

        <p className="def-body font-display text-[clamp(1.7rem,3.6vw,3.2rem)] font-light leading-[1.22] text-ink">
          {definition.split(' ').map((w, i) => (
            <span key={i} className="def-word">
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
