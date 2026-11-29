import type { Category, Collection, CollectionId } from '../types/catalog'

export const collections: Collection[] = [
  {
    id: 'terorow',
    name: 'Terorow',
    mood: 'Earth & clay',
    description: 'Grounded, sculptural pieces in warm clay tones — made to anchor a quiet corner.',
    color: '#944D31',
    icon: 'vessel',
  },
  {
    id: 'elara',
    name: 'Elara',
    mood: 'Leaf & garden',
    description: 'Botanical forms and soft greens, inspired by slow mornings among plants.',
    color: '#615E3F',
    icon: 'leaf',
  },
  {
    id: 'aurorow',
    name: 'Aurorow',
    mood: 'Sun & glow',
    description: 'Golden, sunlit pieces that hold the warmth of late afternoon light.',
    color: '#BF8136',
    icon: 'sun',
  },
  {
    id: 'indiore',
    name: 'Indioré',
    mood: 'Water & calm',
    description: 'Deep, still blues — like quietly rowing through calm waters at dusk.',
    color: '#2D3A4B',
    icon: 'waves',
  },
]

export const categories: Category[] = [
  { id: 'candles', label: 'Candle Art' },
  { id: 'decor', label: 'Decor' },
  { id: 'gifting', label: 'Gifting' },
  { id: 'stationery', label: 'Stationery' },
]

export const getCollection = (id: CollectionId) =>
  collections.find((c) => c.id === id)!
