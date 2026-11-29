import { useRef } from 'react'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { LogoMark, Sparkle, Wordmark } from './ui/Brand'
import { instagramLink, site, whatsappLink } from '../data/site'

export function Footer() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.ft-word', {
        yPercent: 100,
        duration: 1.8,
        scrollTrigger: { trigger: root.current, start: 'top 60%' },
      })
      gsap.from('.ft-reveal', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      const line = root.current!.querySelector<SVGPathElement>('.mw-line')!
      const len = line.getTotalLength()
      gsap.fromTo(
        line,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: root.current, start: 'top 70%' } },
      )
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink px-5 pb-8 pt-24 text-cream md:px-10 md:pt-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-16 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="ft-reveal">
            <LogoMark arch="#944D31" className="mb-8 w-24" />
            <p className="max-w-sm font-display text-3xl font-light italic leading-snug text-cream/90">
              A reminder to breathe, create, and find beauty in quiet moments.
            </p>
          </div>

          <div className="ft-reveal">
            <h4 className="mb-6 font-sans text-[11px] uppercase tracking-[0.3em] text-cream/45">Explore</h4>
            <ul className="space-y-3 font-display text-2xl">
              {[
                ['Collections', '#collections'],
                ['Catalog', '#catalog'],
                ['Our story', '#story'],
                ['Custom orders', '#custom'],
              ].map(([l, h]) => (
                <li key={h}>
                  <a
                    href={h}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToTarget(h, -40)
                    }}
                    className="transition-colors duration-300 hover:text-ochre"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ft-reveal">
            <h4 className="mb-6 font-sans text-[11px] uppercase tracking-[0.3em] text-cream/45">Say hello</h4>
            <ul className="space-y-3 font-display text-2xl">
              <li>
                <a href={instagramLink} target="_blank" rel="noreferrer" className="hover:text-ochre">Instagram</a>
              </li>
              <li>
                <a href={whatsappLink('Hi Mellorow!')} target="_blank" rel="noreferrer" className="hover:text-ochre">WhatsApp</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-ochre">{site.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-24 overflow-hidden">
          <Wordmark className="ft-word w-full text-terra" />
        </div>

        <div className="ft-reveal mt-8 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 font-sans text-[11px] uppercase tracking-[0.25em] text-cream/45 md:flex-row">
          <span>© {new Date().getFullYear()} Mellorow</span>
          <span className="flex items-center gap-3">
            <Sparkle className="w-3 text-ochre" /> {site.location} <Sparkle className="w-3 text-ochre" />
          </span>
          <button onClick={() => scrollToTarget('#top')} className="uppercase tracking-[0.25em] hover:text-cream">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
