import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { LogoMark, Sparkle } from './ui/Brand'

const paragraphs = [
  'When I decided to start something of my own, I wanted to create a space that feels calm and comforting — something that reminds people to slow down and enjoy the little things.',
  'I’ve always loved finding joy in quiet moments — lighting a candle, writing down my thoughts, or simply sitting with a cup of coffee and letting the world slow down for a bit.',
  'That’s what Mellorow is about — creating little pieces that make your days feel softer, warmer, and more intentional.',
]

/**
 * Pinned scene: a small arch grows until it fills the screen,
 * then the founder's note writes itself in, paragraph by paragraph.
 */
export function Story() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        { desktop: '(min-width: 768px)', any: '(min-width: 0px)' },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean }
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: desktop ? '+=260%' : '+=200%',
              scrub: 1,
              pin: true,
            },
          })
          tl.fromTo(
            '.story-arch',
            { clipPath: 'inset(28% 34% 0% 34% round 999px 999px 0 0)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'power2.inOut', duration: 1 },
          )
            .fromTo('.story-intro', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -80, duration: 0.4 }, 0)
            .from('.story-outline', { scale: 0.6, autoAlpha: 0, duration: 0.6 }, 0.6)
            .from('.story-mark', { scale: 0.4, autoAlpha: 0, duration: 0.5 }, 0.75)
            .from('.story-heading', { yPercent: 100, autoAlpha: 0, duration: 0.5 }, 0.85)
          gsap.utils.toArray<HTMLElement>('.story-p').forEach((p, i) => {
            tl.from(p.querySelectorAll('.story-w'), { autoAlpha: 0.08, y: 8, stagger: 0.012, duration: 0.3 }, 1.1 + i * 0.55)
          })
          tl.to('.story-spark', { rotate: 180, scale: 1.3, duration: 1.5 }, 0.6)
        },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} id="story" className="relative h-[100svh] overflow-hidden">
      <div className="story-intro pointer-events-none absolute inset-x-0 top-[10%] z-10 text-center">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-terra">— 04 · Our story</p>
        <p className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-light italic text-ink">Step inside…</p>
      </div>

      <div className="story-arch absolute inset-0 texture-terra">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,210,150,0.18),transparent_60%)]" />

        <div className="relative flex h-full items-center justify-center px-5 py-16">
          <div className="story-outline relative w-full max-w-[640px] rounded-t-full border border-cream/60 p-3 md:p-4">
            <Sparkle className="story-spark absolute -right-5 top-1/2 w-8 text-cream md:-right-6 md:w-10" />
            <Sparkle className="story-spark absolute -left-4 bottom-[18%] w-6 text-cream md:-left-5" />
            <div className="arch-full max-h-[82svh] overflow-hidden bg-cream px-7 pb-10 pt-14 text-center md:px-16 md:pb-14 md:pt-20">
              <LogoMark className="story-mark mx-auto mb-6 w-20 md:w-24" />
              <h2 className="story-heading font-display text-[clamp(2.4rem,4.5vw,3.8rem)] font-light italic leading-none text-terra">
                Where it begins…
              </h2>
              <div className="mt-6 space-y-4 text-left md:mt-8 md:space-y-5">
                {paragraphs.map((p, i) => (
                  <p key={i} className="story-p font-display text-[1.05rem] leading-[1.55] text-terra-deep md:text-[1.3rem]">
                    {p.split(' ').map((w, j) => (
                      <span key={j} className="story-w inline-block">
                        {w}&nbsp;
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
