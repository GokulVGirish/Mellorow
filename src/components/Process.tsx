import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { SplitText } from './ui/SplitText'
import { MagneticButton } from './ui/MagneticButton'
import { whatsappLink } from '../data/site'

const steps = [
  {
    title: 'Share your idea',
    body: 'Tell us the colours, scent, size or occasion you have in mind — a birthday, a wedding favour, a gift for yourself.',
  },
  {
    title: 'We shape it by hand',
    body: 'Each piece is poured, sculpted and finished slowly in small batches. We’ll share progress along the way.',
  },
  {
    title: 'Wrapped with care',
    body: 'Packed thoughtfully and sent to your door, ready to light, gift, or simply sit and look lovely.',
  },
]

export function Process() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.proc-title .char', {
        yPercent: 110,
        stagger: 0.02,
        scrollTrigger: { trigger: '.proc-title', start: 'top 80%' },
      })
      gsap.from('.proc-line', {
        scaleX: 0,
        transformOrigin: 'left',
        ease: 'none',
        scrollTrigger: { trigger: '.proc-steps', start: 'top 75%', end: 'bottom 60%', scrub: true },
      })
      gsap.utils.toArray<HTMLElement>('.proc-step').forEach((step, i) => {
        gsap.from(step.querySelectorAll('.proc-anim'), {
          y: 60,
          autoAlpha: 0,
          stagger: 0.1,
          delay: i * 0.12,
          scrollTrigger: { trigger: '.proc-steps', start: 'top 75%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="custom" className="relative px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <p className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-terra">— 05 · Custom orders</p>
        <h2 className="proc-title mb-20 max-w-4xl font-display text-[clamp(2.8rem,6.5vw,6rem)] font-light leading-[0.95] text-ink">
          <SplitText text="Something made" className="block" />
          <SplitText text="just for you." className="block italic text-terra" />
        </h2>

        <div className="proc-steps relative">
          <div className="absolute left-0 right-0 top-[3.2rem] hidden h-px bg-terra/15 md:block">
            <div className="proc-line h-full bg-terra" />
          </div>
          <div className="grid gap-14 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <div key={s.title} className="proc-step relative">
                <div className="proc-anim relative mb-8 grid h-[6.4rem] w-[5rem] place-items-center rounded-t-full bg-cream ring-1 ring-terra/30">
                  <span className="font-display text-5xl font-light italic text-terra">{i + 1}</span>
                </div>
                <h3 className="proc-anim font-display text-3xl text-ink">{s.title}</h3>
                <p className="proc-anim mt-4 max-w-sm font-sans text-[15px] leading-relaxed text-ink/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <MagneticButton href={whatsappLink('Hi Mellorow! I would like to place a custom order.')} target="_blank">
            Start a custom order
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
