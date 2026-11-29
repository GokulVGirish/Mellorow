import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, lockScroll } from '../../lib/motion'
import type { Product } from '../../types/catalog'
import { getCollection } from '../../data/collections'
import { formatPrice, whatsappLink, instagramLink } from '../../data/site'
import { Sparkle } from '../ui/Brand'
import { MagneticButton } from '../ui/MagneticButton'

interface Props {
  product: Product
  onClose: () => void
}

/**
 * Full-screen product view with a multi-image gallery:
 * arch-wipe transitions, thumbnails, arrows, keyboard (← → Esc) and swipe.
 */
export function ProductModal({ product, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [variant, setVariant] = useState(product.variants?.[0]?.name)
  const prevIndex = useRef(0)
  const closing = useRef(false)
  const touchX = useRef<number | null>(null)
  const collection = getCollection(product.collection)
  const total = product.images.length

  // ── Open animation
  useGSAP(
    () => {
      lockScroll(true)
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(root.current, { clipPath: 'inset(100% 0% 0% 0% round 50% 50% 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0 0)', duration: 1.2, ease: 'expo.inOut' })
        .from('.pm-stage', { yPercent: 12, scale: 0.92, autoAlpha: 0, duration: 1.4 }, '-=0.5')
        .from('.pm-reveal', { y: 40, autoAlpha: 0, stagger: 0.06, duration: 1.2 }, '-=1.1')
        .from('.pm-thumb', { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.8 }, '-=1')
      return () => lockScroll(false)
    },
    { scope: root },
  )

  const close = useCallback(() => {
    if (closing.current) return
    closing.current = true
    gsap
      .timeline({ onComplete: onClose })
      .to('.pm-reveal, .pm-stage, .pm-thumb', { y: -30, autoAlpha: 0, stagger: 0.02, duration: 0.5, ease: 'power3.in' })
      .to(root.current, { clipPath: 'inset(0% 0% 100% 0% round 0 0 50% 50%)', duration: 1, ease: 'expo.inOut' }, '-=0.25')
  }, [onClose])

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + total) % total), [total])

  // ── Gallery transition: the next photo wipes in through an arch-shaped window
  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>('.pm-slide')
      if (prevIndex.current === index) {
        gsap.set(slides, { autoAlpha: (i: number) => (i === index ? 1 : 0), zIndex: (i: number) => (i === index ? 2 : 1) })
        return
      }
      const forward = index > prevIndex.current
      const incoming = slides[index]
      const outgoing = slides[prevIndex.current]
      gsap.set(slides, { zIndex: 1 })
      gsap.set(outgoing, { zIndex: 2 })
      gsap.set(incoming, { zIndex: 3, autoAlpha: 1 })
      gsap.fromTo(
        incoming,
        { clipPath: forward ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' },
      )
      gsap.fromTo(incoming.querySelector('img'), { scale: 1.3, xPercent: forward ? 10 : -10 }, { scale: 1, xPercent: 0, duration: 1.4, ease: 'expo.out' })
      gsap.to(outgoing.querySelector('img'), { xPercent: forward ? -12 : 12, duration: 1.1, ease: 'expo.inOut' })
      gsap.set(outgoing, { autoAlpha: 0, delay: 1.1 })
      gsap.set(outgoing.querySelector('img'), { xPercent: 0, delay: 1.1 })
      gsap.fromTo('.pm-count', { yPercent: forward ? 100 : -100 }, { yPercent: 0, duration: 0.8 })
      prevIndex.current = index
    },
    { dependencies: [index], scope: root },
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, go])

  const enquiry = `Hi Mellorow! I'm interested in the ${product.name}${variant ? ` (${variant})` : ''}. Could you share more details?`

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] overflow-y-auto bg-cream md:overflow-hidden"
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        onClick={close}
        className="pm-reveal fixed right-5 top-5 z-20 flex items-center gap-3 rounded-full bg-ink/90 py-2.5 pl-5 pr-2.5 font-sans text-[11px] uppercase tracking-[0.25em] text-cream backdrop-blur md:right-10 md:top-8"
        data-cursor-hover
      >
        Close
        <span className="relative grid h-7 w-7 place-items-center rounded-full bg-cream/15">
          <span className="absolute h-px w-3 rotate-45 bg-cream" />
          <span className="absolute h-px w-3 -rotate-45 bg-cream" />
        </span>
      </button>

      <div className="grid min-h-full md:h-full md:grid-cols-[1.1fr_0.9fr]">
        {/* ── Gallery */}
        <div className="relative flex flex-col justify-center gap-5 px-5 pb-6 pt-20 md:h-full md:px-12 md:py-12">
          <div
            className="pm-stage arch-full relative mx-auto aspect-[4/5] w-full max-w-[min(560px,calc((100svh-200px)*0.8))] overflow-hidden bg-sand"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
              touchX.current = null
            }}
          >
            {product.images.map((img, i) => (
              <div key={img.src} className="pm-slide absolute inset-0 overflow-hidden" style={{ opacity: i === 0 ? 1 : 0 }}>
                <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
              </div>
            ))}

            {total > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  className="absolute left-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/80 text-terra backdrop-blur transition-transform duration-500 hover:scale-110"
                  aria-label="Previous image"
                  data-cursor-hover
                >
                  ←
                </button>
                <button
                  onClick={() => go(1)}
                  className="absolute right-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/80 text-terra backdrop-blur transition-transform duration-500 hover:scale-110"
                  aria-label="Next image"
                  data-cursor-hover
                >
                  →
                </button>
                <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1 overflow-hidden rounded-full bg-cream/85 px-4 py-1.5 font-sans text-[11px] tracking-[0.2em] text-ink backdrop-blur">
                  <span className="inline-block overflow-hidden">
                    <span className="pm-count inline-block">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <span className="text-ink/40">/ {String(total).padStart(2, '0')}</span>
                </div>
              </>
            )}
          </div>

          {total > 1 && (
            <div className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <span key={img.src} className="pm-thumb block shrink-0 p-1">
                  <button
                    onClick={() => setIndex(i)}
                    className={`arch relative block h-20 w-16 overflow-hidden transition-[opacity,box-shadow] duration-500 md:h-24 md:w-20 ${
                      i === index ? 'opacity-100 ring-2 ring-terra ring-offset-2 ring-offset-cream' : 'opacity-50 hover:opacity-90'
                    }`}
                    aria-label={`Show image ${i + 1}`}
                    data-cursor-hover
                  >
                    <img src={img.src} alt="" className="h-full w-full object-cover" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Details */}
        <div className="relative overflow-y-auto px-6 pb-16 md:h-full md:px-12 md:py-24 lg:px-16" data-lenis-prevent>
          <div className="mx-auto max-w-lg">
            <span
              className="pm-reveal inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-cream"
              style={{ backgroundColor: collection.color }}
            >
              {collection.name} · by Mellorow
            </span>

            <h2 className="pm-reveal mt-6 font-display text-[clamp(2.8rem,5vw,4.6rem)] font-light leading-[0.95] text-ink">
              {product.name}
            </h2>
            <p className="pm-reveal mt-3 font-display text-xl italic text-terra">{product.tagline}</p>

            <div className="pm-reveal mt-8 flex items-baseline gap-3">
              {product.priceNote && <span className="font-sans text-xs uppercase tracking-[0.2em] text-ink/50">{product.priceNote}</span>}
              <span className="font-display text-4xl text-terra">{formatPrice(product.price)}</span>
            </div>

            <div className="pm-reveal my-8 flex items-center gap-3">
              <span className="h-px flex-1 bg-terra/25" />
              <Sparkle className="w-3 text-terra" />
              <span className="h-px flex-1 bg-terra/25" />
            </div>

            <p className="pm-reveal font-sans text-[15px] leading-[1.8] text-ink/75">{product.description}</p>

            {product.variants && product.variants.length > 0 && (
              <div className="pm-reveal mt-10">
                <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-ink/55">
                  Colour — <span className="text-ink">{variant}</span>
                </span>
                <div className="mt-4 flex gap-3">
                  {product.variants.map((v) => (
                    <button
                      key={v.name}
                      onClick={() => setVariant(v.name)}
                      className={`arch h-12 w-9 transition-all duration-500 ${
                        v.name === variant ? 'scale-110 ring-2 ring-terra ring-offset-2 ring-offset-cream' : 'hover:-translate-y-1'
                      }`}
                      style={{ backgroundColor: v.swatch }}
                      aria-label={v.name}
                      data-cursor-hover
                    />
                  ))}
                </div>
              </div>
            )}

            <dl className="pm-reveal mt-10 divide-y divide-terra/15 border-y border-terra/15">
              {product.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-6 py-3.5">
                  <dt className="font-sans text-[11px] uppercase tracking-[0.25em] text-ink/50">{d.label}</dt>
                  <dd className="text-right font-sans text-sm text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>

            {product.customizable && (
              <p className="pm-reveal mt-6 flex items-start gap-3 rounded-2xl bg-sand/70 p-4 font-sans text-[13px] leading-relaxed text-ink/75">
                <Sparkle className="mt-0.5 w-3.5 shrink-0 text-terra" />
                Made to order — colours, scents and personal touches can be customised. Just mention it in your enquiry.
              </p>
            )}

            <div className="pm-reveal mt-10 flex flex-wrap gap-3">
              {product.available === false ? (
                <span className="rounded-full bg-ink/10 px-8 py-4 font-sans text-[13px] uppercase tracking-[0.18em] text-ink/50">
                  Sold out
                </span>
              ) : (
                <MagneticButton href={whatsappLink(enquiry)} target="_blank">
                  Enquire on WhatsApp
                </MagneticButton>
              )}
              <MagneticButton href={instagramLink} target="_blank" variant="outline">
                Instagram
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
