/**
 * Catalog types.
 * Everything the site renders about products comes from these shapes,
 * so adding a new product is just adding a new object in `src/data/products.ts`.
 */

export type CollectionId = 'terorow' | 'elara' | 'aurorow' | 'indiore'

export type CategoryId = 'candles' | 'decor' | 'gifting' | 'stationery'

export interface Collection {
  id: CollectionId
  name: string
  /** Short mood line shown on the collection card */
  mood: string
  description: string
  /** Brand colour for this collection (hex) */
  color: string
  icon: 'vessel' | 'leaf' | 'sun' | 'waves'
}

export interface Category {
  id: CategoryId
  label: string
}

export interface ProductImage {
  src: string
  alt: string
}

export interface ProductVariant {
  name: string
  /** Swatch colour (hex) */
  swatch: string
}

export interface ProductDetail {
  label: string
  value: string
}

export interface Product {
  /** Unique, URL-safe id — also used in the share link (#product/<id>) */
  id: string
  name: string
  tagline: string
  collection: CollectionId
  category: CategoryId
  /** Price in the currency set in `site.ts` */
  price: number
  /** Optional "starting from" label for custom pieces */
  priceNote?: string
  description: string
  /** First image is the cover. Add as many as you like. */
  images: ProductImage[]
  details: ProductDetail[]
  variants?: ProductVariant[]
  /** Shows the "Made to order / customisable" note */
  customizable?: boolean
  /** Small label on the card, e.g. "New", "Bestseller" */
  badge?: string
  /** false → shows "Sold out" and disables enquiry */
  available?: boolean
}
