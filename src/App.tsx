import { useCallback, useEffect, useState } from 'react'
import { initSmoothScroll, scrollToTarget, ScrollTrigger } from './lib/motion'
import { Preloader } from './components/Preloader'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Collections } from './components/Collections'
import { Catalog, FILTER_EVENT } from './components/catalog/Catalog'
import { ProductModal } from './components/catalog/ProductModal'
import { Story } from './components/Story'
import { Process } from './components/Process'
import { Marquee } from './components/Marquee'
import { Footer } from './components/Footer'
import { Cursor } from './components/ui/Cursor'
import { getProduct } from './data/products'
import type { CollectionId, Product } from './types/catalog'

const HASH_PREFIX = '#product/'

export default function App() {
  const [ready, setReady] = useState(false)
  const [openProduct, setOpenProduct] = useState<Product | null>(null)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmoothScroll()
  }, [])

  // Deep links: #product/<id> opens that product directly (shareable)
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash
      if (h.startsWith(HASH_PREFIX)) {
        const p = getProduct(decodeURIComponent(h.slice(HASH_PREFIX.length)))
        if (p) setOpenProduct(p)
      }
    }
    if (ready) fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [ready])

  const open = useCallback((p: Product) => {
    history.replaceState(null, '', `${HASH_PREFIX}${p.id}`)
    setOpenProduct(p)
  }, [])

  const close = useCallback(() => {
    history.replaceState(null, '', window.location.pathname)
    setOpenProduct(null)
  }, [])

  const selectCollection = (id: CollectionId) => {
    window.dispatchEvent(new CustomEvent(FILTER_EVENT, { detail: id }))
    scrollToTarget('#catalog', -40)
  }

  const onLoaded = useCallback(() => {
    setReady(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  return (
    <div className="grain">
      {!ready && <Preloader onDone={onLoaded} />}
      <Cursor />
      <Nav ready={ready} />

      <main>
        <Hero ready={ready} />
        <Marquee />
        <Manifesto />
        <Collections onSelect={selectCollection} />
        <Catalog onOpen={open} />
        <Story />
        <Process />
        <Marquee tone="cream" />
      </main>
      <Footer />

      {openProduct && <ProductModal key={openProduct.id} product={openProduct} onClose={close} />}
    </div>
  )
}
