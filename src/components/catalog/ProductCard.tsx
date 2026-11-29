import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/motion'
import type { Product } from '../../types/catalog'
import { getCollection } from '../../data/collections'
import { formatPrice } from '../../data/site'

interface Props {
  product: Product
  index: number
  onOpen: (p: Product) => void
}

/**
 * Catalog card.
 *  • Works with any number of images (product.images)
 *  • Desktop: hover cycles through the photos with progress bars + 3D tilt
 *  • Touch: swipe left/right through the photos
 */
export function ProductCard({ product, index, onOpen }: Props) {
  const root = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const prev = useRef(0)
  const timer = useRef<number | null>(null)
  const touchX = useRef<number | null>(null)
  const collection = getCollection(product.collection)
  const total = product.images.length

  // Crossfade whenever the active image changes
  useGSAP(
    () => {
      const imgs = gsap.utils.toArray<HTMLElement>('.card-img')
      if (prev.current === active) {
        gsap.set(imgs, { autoAlpha: (i: number) => (i === active ? 1 : 0) })
        return
      }
      gsap.to(imgs[prev.current], { autoAlpha: 0, duration: 0.7, ease: 'power2.out' })
      gsap.fromTo(imgs[active], { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 1.1, ease: 'expo.out' })
      prev.current = active
    },
    { dependencies: [active], scope: root },
  )

  // Progress bars
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.card-bar').forEach((bar, i) => {
        gsap.to(bar, { scaleX: i < active ? 1 : i === active ? 1 : 0, duration: i === active ? 1.4 : 0.4, ease: i === active ? 'none' : 'power2.out' })
      })
    },
    { dependencies: [active], scope: root },
  )

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current)
    timer.current = null
  }
  useEffect(() => stop, [])

  const enter = () => {
    gsap.to(root.current!.querySelector('.card-meta'), { y: -4, duration: 0.6 })
    gsap.to(root.current!.querySelector('.card-bars'), { autoAlpha: 1, duration: 0.4 })
    if (total < 2) return
    setActive((a) => (a + 1) % total)
    timer.current = window.setInterval(() => setActive((a) => (a + 1) % total), 1400)
  }

  const leave = () => {
    stop()
    setActive(0)
    gsap.to(media.current, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1,0.5)' })
    gsap.to(root.current!.querySelector('.card-meta'), { y: 0, duration: 0.6 })
    gsap.to(root.current!.querySelector('.card-bars'), { autoAlpha: 0, duration: 0.4 })
  }

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = media.current!.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(media.current, { rotateY: x * 9, rotateX: -y * 9, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <article
      ref={root}
      className="product-card group"
      onMouseEnter={enter}
      onMouseLeave={leave}
      style={{ perspective: 1200 }}
    >
      <button
        onClick={() => onOpen(product)}
        className="block w-full text-left"
        data-cursor="View"
        aria-label={`View ${product.name}`}
      >
        <div
          ref={media}
          onPointerMove={tilt}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 40) {
              e.preventDefault()
              setActive((a) => (a + (dx < 0 ? 1 : -1) + total) % total)
            }
            touchX.current = null
          }}
          className="arch-full relative aspect-[4/5] overflow-hidden bg-sand [transform-style:preserve-3d]"
        >
          {product.images.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              loading={i === 0 && index < 3 ? 'eager' : 'lazy'}
              className="card-img absolute inset-0 h-full w-full object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          {product.badge && (
            <span className="absolute left-1/2 top-[14%] -translate-x-1/2 rounded-full bg-cream/90 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-terra backdrop-blur">
              {product.badge}
            </span>
          )}
          {product.available === false && (
            <span className="absolute inset-0 grid place-items-center bg-cream/50 font-display text-3xl italic text-ink">
              Sold out
            </span>
          )}

          {/* image progress */}
          {total > 1 && (
            <div className="card-bars invisible absolute inset-x-8 bottom-5 flex gap-1.5 opacity-0">
              {product.images.map((_, i) => (
                <span key={i} className="h-[2px] flex-1 overflow-hidden rounded-full bg-cream/35">
                  <span className="card-bar block h-full origin-left scale-x-0 bg-cream" />
                </span>
              ))}
            </div>
          )}
          {/* touch dots */}
          {total > 1 && (
            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 [@media(hover:hover)]:hidden">
              {product.images.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full bg-cream transition-all duration-500 ${i === active ? 'w-5' : 'w-1.5 opacity-60'}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="card-meta mt-6 flex items-start justify-between gap-4 px-1">
          <div>
            <span className="mb-2 flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-ink/55">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: collection.color }} />
              {collection.name}
            </span>
            <h3 className="font-display text-[1.9rem] font-normal leading-tight text-ink transition-colors duration-500 group-hover:text-terra">
              {product.name}
            </h3>
            <p className="mt-1 font-sans text-[13px] text-ink/60">{product.tagline}</p>
          </div>
          <div className="shrink-0 pt-6 text-right">
            {product.priceNote && (
              <span className="block font-sans text-[10px] uppercase tracking-[0.2em] text-ink/50">{product.priceNote}</span>
            )}
            <span className="font-display text-2xl text-terra">{formatPrice(product.price)}</span>
          </div>
        </div>
      </button>
    </article>
  )
}
