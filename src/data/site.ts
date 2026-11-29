/**
 * Store-wide settings. Update these with the real contact details.
 */
export const site = {
  name: 'Mellorow',
  currency: '₹',
  /** WhatsApp number in international format, digits only (e.g. 919876543210) */
  whatsapp: '917034877958',
  instagram: 'mellorow',
  email: 'hello@mellorow.com',
  location: 'Handmade in India',
}

export const formatPrice = (value: number) =>
  `${site.currency}${value.toLocaleString('en-IN')}`

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

export const instagramLink = `https://instagram.com/${site.instagram}`
