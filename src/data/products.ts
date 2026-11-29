import type { Product } from '../types/catalog'

/**
 * ─── THE CATALOG ───────────────────────────────────────────────
 * To add a product:
 *   1. Put its photos in  public/products/<product-id>/
 *   2. Copy the object below, change the fields and image paths.
 * Any number of images works — the card and gallery adapt.
 * ───────────────────────────────────────────────────────────────
 */
export const products: Product[] = [
  {
    id: 'ember-arch-candle',
    name: 'Ember Arch Candle',
    tagline: 'A sculpted soy pillar, poured by hand',
    collection: 'terorow',
    category: 'candles',
    price: 849,
    description:
      'Shaped like the Mellorow arch, this ribbed pillar candle is hand-poured in small batches from natural soy wax. Unlit, it is a quiet sculpture for a shelf or desk; lit, it fills the room with a soft, steady glow — a small reminder to slow down.',
    images: [
      { src: '/products/ember-arch-candle/01-studio.svg', alt: 'Terracotta ribbed arch candle on a stone plinth' },
      { src: '/products/ember-arch-candle/02-lit.svg', alt: 'Arch candle lit against a deep blue evening backdrop' },
      { src: '/products/ember-arch-candle/03-colourways.svg', alt: 'Arch candles in sand, terracotta and ochre colourways' },
      { src: '/products/ember-arch-candle/04-detail.svg', alt: 'Close-up of the ribbed texture and flame' },
    ],
    variants: [
      { name: 'Terracotta', swatch: '#B9623F' },
      { name: 'Sand', swatch: '#C9B38C' },
      { name: 'Ochre', swatch: '#BF8136' },
    ],
    details: [
      { label: 'Wax', value: '100% natural soy' },
      { label: 'Size', value: '7.5 × 13 cm' },
      { label: 'Burn time', value: '≈ 30 hours' },
      { label: 'Scent', value: 'Unscented or sandalwood' },
      { label: 'Made', value: 'Hand-poured to order' },
    ],
    customizable: true,
    badge: 'New',
    available: true,
  },
]

export const getProduct = (id: string) => products.find((p) => p.id === id)
