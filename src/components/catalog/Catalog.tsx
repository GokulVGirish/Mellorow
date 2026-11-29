import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, Flip, ScrollTrigger } from '../../lib/motion'
import { products } from '../../data/products'
import { categories, collections } from '../../data/collections'
import type { CategoryId, CollectionId, Product } from '../../types/catalog'
import { ProductCard } from './ProductCard'
import { SplitText } from '../ui/SplitText'
import { Sparkle } from '../ui/Brand'
import { whatsappLink, instagramLink, site } from '../../data/site'

type CollectionFilter = 'all' | CollectionId
type CategoryFilter = 'all' | CategoryId

/** Other components can filter the catalog by dispatching this event. */
export const FILTER_EVENT = 'mellorow:filter'

export function Catalog({ onOpen }: { onOpen: (p: Product) => void }) {
  const root = useRef<HTMLElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const [collection, setCollection] = useState<CollectionFilter>('all')
  const [category, setCategory] = useState<CategoryFilter>('all')

  const visible = useMemo(
    () =>
      products.filter(
        (p) => (collection === 'all' || p.collection === collection) && (category === 'all' || p.category === category),
      ),
    [collection, category],
  )

  // Only show category chips that actually have products (keeps the UI honest as the catalog grows)
  const usedCategories = categories.filter((c) => products.some((p) => p.category === c.id))

  const gridRef = useRef<HTMLDivElement>(null)
  const prevHeight = useRef(0)

  const capture = () => {
    flipState.current = Flip.getState('.flip-item')
    prevHeight.current = gridRef.current?.offsetHeight ?? 0
  }
  const changeCollection = (c: CollectionFilter) => {
    capture()
    setCollection(c)
  }
  const changeCategory = (c: CategoryFilter) => {
    capture()
    setCategory(c)
  }

  useEffect(() => {
    const handler = (e: Event) => changeCollection((e as CustomEvent<CollectionId>).detail)
    window.addEventListener(FILTER_EVENT, handler)
    return () => window.removeEventListener(FILTER_EVENT, handler)
  }, [])

  // Animate grid re-layout with GSAP Flip
  useLayoutEffect(() => {
    if (!flipState.current) return
    const grid = gridRef.current!
    // Keep the grid's height steady while cards move, so the sections below
    // (and their pinned ScrollTriggers) never jump up into view.
    const newHeight = grid.offsetHeight
    gsap.fromTo(
      grid,
      { height: prevHeight.current },
      { height: newHeight, duration: 1, ease: 'expo.inOut', clearProps: 'height' },
    )
    Flip.from(flipState.current, {
      duration: 1,
      ease: 'expo.inOut',
      stagger: 0.04,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 60, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1, stagger: 0.06, delay: 0.2 }),
      // Page height may have changed → recalculate scroll-trigger positions
      onComplete: () => ScrollTrigger.refresh(),
    })
    flipState.current = null
  }, [collection, category])

  // Pill indicator slides between filter chips
  useLayoutEffect(() => {
    const activeChip = root.current?.querySelector<HTMLElement>('.chip[data-active="true"]')
    const pill = root.current?.querySelector<HTMLElement>('.chip-pill')
    if (!activeChip || !pill) return
    gsap.to(pill, {
      x: activeChip.offsetLeft,
      width: activeChip.offsetWidth,
      backgroundColor: collection === 'all' ? '#3B2A22' : collections.find((c) => c.id === collection)!.color,
      duration: 0.8,
      ease: 'expo.out',
    })
  }, [collection])

  useGSAP(
    () => {
      gsap.from('.cat-title .char', {
        yPercent: 110,
        stagger: 0.02,
        scrollTrigger: { trigger: '.cat-title', start: 'top 80%' },
      })
      gsap.from('.cat-filters', { y: 30, autoAlpha: 0, scrollTrigger: { trigger: '.cat-filters', start: 'top 90%' } })
      gsap.from('.flip-item', {
        y: 120,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 1.6,
        scrollTrigger: { trigger: '.cat-grid', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  const chips: { id: CollectionFilter; label: string }[] = [
    { id: 'all', label: 'All pieces' },
    ...collections.map((c) => ({ id: c.id, label: c.name })),
  ]

  return (
    <section ref={root} id="catalog" className="relative px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-terra">— 03 · The Catalog</p>
            <h2 className="cat-title font-display text-[clamp(2.8rem,6.5vw,6rem)] font-light leading-[0.95] text-ink">
              <SplitText text="Made slowly," className="block" />
              <SplitText text="made by hand" className="block italic text-terra" />
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[15px] leading-relaxed text-ink/70">
            Every piece is hand-made in small batches, so no two are ever quite alike. Tap any piece to see every
            angle.
          </p>
        </div>

        {/* Filters */}
        <div className="cat-filters mb-14 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
            <div className="relative inline-flex rounded-full border border-terra/20 p-1">
              <span className="chip-pill absolute bottom-1 left-0 top-1 rounded-full bg-ink" style={{ width: 0 }} />
              {chips.map((c) => (
                <button
                  key={c.id}
                  data-active={collection === c.id}
                  onClick={() => changeCollection(c.id)}
                  className={`chip relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                    collection === c.id ? 'text-cream' : 'text-ink/60 hover:text-terra'
                  }`}
                  data-cursor-hover
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {usedCategories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {[{ id: 'all' as const, label: 'Everything' }, ...usedCategories].map((c) => (
                <button
                  key={c.id}
                  onClick={() => changeCategory(c.id)}
                  className={`rounded-full border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] transition-all duration-500 ${
                    category === c.id ? 'border-terra bg-terra/10 text-terra' : 'border-ink/15 text-ink/55 hover:border-terra/50'
                  }`}
                  data-cursor-hover
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        <div ref={gridRef} className="cat-grid grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => {
            const show = visible.includes(p)
            return (
              <div key={p.id} data-flip-id={p.id} className="flip-item" style={{ display: show ? undefined : 'none' }}>
                <ProductCard product={p} index={i} onOpen={onOpen} />
              </div>
            )
          })}

          {visible.length === 0 && (
            <div data-flip-id="empty" className="flip-item flex aspect-[4/5] flex-col items-center justify-center rounded-t-full border border-dashed border-terra/40 p-10 text-center">
              <Sparkle className="mb-5 w-6 text-terra" />
              <p className="font-display text-3xl text-ink">Being poured…</p>
              <p className="mt-3 font-sans text-sm text-ink/60">
                New pieces for this collection are on the way. Follow along on Instagram.
              </p>
              <a href={instagramLink} target="_blank" rel="noreferrer" className="mt-6 font-sans text-xs uppercase tracking-[0.25em] text-terra underline underline-offset-4">
                @{site.instagram}
              </a>
            </div>
          )}

          {/* Always-present commission card */}
          <a
            data-flip-id="commission"
            href={whatsappLink('Hi Mellorow! I have an idea for a custom piece.')}
            target="_blank"
            rel="noreferrer"
            className="flip-item group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-t-full p-10 text-cream texture-terra"
            data-cursor="Create"
          >
            <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
            <span className="relative mx-auto mt-10 block w-24 transition-transform duration-1000 ease-[var(--ease-silk)] group-hover:rotate-[135deg] group-hover:scale-110">
              <Sparkle className="w-full text-cream" />
            </span>
            <span className="relative text-center">
              <span className="block font-sans text-[10px] uppercase tracking-[0.35em] text-cream/70">Made just for you</span>
              <span className="mt-3 block font-display text-4xl font-light leading-tight">
                Have something in mind? <em>Let’s make it.</em>
              </span>
              <span className="mt-6 inline-block border-b border-cream/50 pb-1 font-sans text-[11px] uppercase tracking-[0.25em]">
                Start a custom order →
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
