import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { collections } from '../data/collections'
import { products } from '../data/products'
import type { CollectionId } from '../types/catalog'
import { CollectionIcon } from './ui/CollectionIcon'
import { SplitText } from './ui/SplitText'

/**
 * The four collections as half-arch ribbons, exactly like the brand board.
 * Clicking one filters the catalog below.
 */
export function Collections({ onSelect }: { onSelect: (id: CollectionId) => void }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.col-title .char', {
        yPercent: 110,
        stagger: 0.02,
        scrollTrigger: { trigger: '.col-title', start: 'top 80%' },
      })
      gsap.utils.toArray<HTMLElement>('.col-card').forEach((card, i) => {
        gsap.from(card, {
          xPercent: i % 2 ? 40 : -40,
          clipPath: 'inset(0 100% 0 0 round 0 999px 999px 0)',
          duration: 1.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        })
        gsap.from(card.querySelector('.col-icon'), {
          rotate: -160,
          scale: 0,
          duration: 1.6,
          ease: 'back.out(1.6)',
          scrollTrigger: { trigger: card, start: 'top 85%' },
        })
      })
    },
    { scope: root },
  )

  const hover = (el: HTMLElement, on: boolean) => {
    gsap.to(el.querySelector('.col-icon'), { rotate: on ? 25 : 0, scale: on ? 1.15 : 1, duration: 0.9, ease: 'elastic.out(1,0.5)' })
    gsap.to(el.querySelector('.col-desc'), { autoAlpha: on ? 1 : 0, y: on ? 0 : 10, duration: 0.5 })
    gsap.to(el.querySelector('.col-arrow'), { x: on ? 0 : -16, autoAlpha: on ? 1 : 0, duration: 0.5 })
  }

  return (
    <section ref={root} id="collections" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-col justify-between gap-6 md:mb-24 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-terra">— 02 · Collections</p>
            <h2 className="col-title font-display text-[clamp(2.8rem,6.5vw,6rem)] font-light leading-[0.95] text-terra">
              <SplitText text="The Mellorow" className="block" />
              <SplitText text="Collections" className="block italic" />
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[15px] leading-relaxed text-ink/70">
            Four moods, four palettes. Each collection is a small world of its own — choose one to see its pieces.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {collections.map((c, i) => {
            const count = products.filter((p) => p.collection === c.id).length
            return (
              <button
                key={c.id}
                onClick={() => onSelect(c.id)}
                onMouseEnter={(e) => hover(e.currentTarget, true)}
                onMouseLeave={(e) => hover(e.currentTarget, false)}
                className="col-card group relative flex min-h-[170px] items-center justify-between overflow-hidden rounded-r-full px-8 py-8 text-left text-cream md:min-h-[220px] md:px-12"
                style={{ backgroundColor: c.color, clipPath: 'inset(0 0% 0 0 round 0 999px 999px 0)' }}
                data-cursor="View"
              >
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(255,255,255,0.14),transparent_55%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative">
                  <span className="mb-3 block font-sans text-[10px] uppercase tracking-[0.3em] text-cream/60">
                    0{i + 1} · {c.mood}
                  </span>
                  <span className="block font-deco text-[clamp(2.2rem,4.2vw,3.6rem)] uppercase leading-none tracking-[0.06em]">
                    {c.name}
                  </span>
                  <span className="mt-2 block font-sans text-[10px] uppercase tracking-[0.35em] text-cream/80">
                    · by Mellorow ·
                  </span>
                  <span className="col-desc invisible mt-4 block max-w-xs font-sans text-[13px] leading-relaxed text-cream/85 opacity-0">
                    {c.description}
                  </span>
                </div>
                <div className="relative flex items-center gap-4">
                  <span className="col-arrow invisible flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] opacity-0">
                    {count} {count === 1 ? 'piece' : 'pieces'} →
                  </span>
                  <CollectionIcon icon={c.icon} className="col-icon w-20 text-cream md:w-28" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
