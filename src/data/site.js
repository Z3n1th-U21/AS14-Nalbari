// All store details live here — edit this file to update the site.

export const brand = {
  name: 'AS14 Nalbari Wear',
  tagline: 'Wear Your Attitude',
}

export const contact = {
  whatsapp: '919401608160', // country code + number, digits only
  phone: '9401608160',
  altPhone: '6900928771',
}

export const address = {
  name: 'AS14 NALBARI WEAR',
  address: 'Chowk Bazar Post Office, Nalbari, Assam',
  landmark: 'Chowk Bazar Post Office, Biswas Goswami Path',
  street: 'Chowk Bazar Post Office',
  city: 'Nalbari',
  state: 'Assam',
  pincode: '781334',
}

const mapQuery = encodeURIComponent('Chowk Bazar Post Office, Biswas Goswami Path, Nalbari, Assam 781334')
export const maps = {
  embed: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
}

// TODO: replace '#' with the real profile URLs once available.
export const socials = {
  instagram: '#',
  facebook: '#',
}

export const waLink = (message = `Hi ${brand.name}! I'd like to know more about your collection.`) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`

export const orderLink = (product) =>
  waLink(`Hi ${brand.name}! I'm interested in the "${product}". Is it available in my size?`)

export const categories = [
  { key: 'tees', name: 'T-Shirts', blurb: 'Oversized fits, acid washes & loud graphics.', img: 'tee-fang-black', icon: 'tee' },
  { key: 'hoodies', name: 'Hoodies & Jackets', blurb: 'Track jackets and layers built for the season.', img: 'jackets', icon: 'hoodie' },
  { key: 'shirts', name: 'Shirts', blurb: 'Checks, solids and everyday casual shirts.', img: 'shirt-earth-check', icon: 'shirt' },
  { key: 'cargos', name: 'Cargos', blurb: 'Relaxed utility cargos & trousers.', img: 'cargo-olive', icon: 'cargo' },
  { key: 'jeans', name: 'Jeans', blurb: 'Straight, wide-leg & vintage-wash denim.', img: 'jeans-vintage', icon: 'jeans' },
]

export const products = [
  { name: 'Fang Oversized Tee — Red', tag: 'T-Shirt', img: 'tee-fang-red' },
  { name: '"Back From The Dead" Acid-Wash Tee', tag: 'T-Shirt', img: 'tee-back-from-the-dead' },
  { name: 'Earth Check Shirt', tag: 'Shirt', img: 'shirt-earth-check' },
  { name: 'Vintage Wash Straight Jeans', tag: 'Jeans', img: 'jeans-vintage' },
  { name: '"Hanging On" Oversized Tee — Sage', tag: 'T-Shirt', img: 'tee-hanging-on' },
  { name: 'Maroon Check Shirt', tag: 'Shirt', img: 'shirt-maroon-check' },
  { name: 'Olive Utility Trousers', tag: 'Cargos', img: 'cargo-olive' },
  { name: 'Acid-Wash Graphic Tee', tag: 'T-Shirt', img: 'tee-acid-graphic' },
  { name: 'Midnight Check Shirt', tag: 'Shirt', img: 'shirt-navy-check' },
  { name: 'Indigo Wide-Leg Jeans', tag: 'Jeans', img: 'jeans-indigo-straight' },
  { name: 'Rust Solid Shirt', tag: 'Shirt', img: 'shirt-rust' },
  { name: 'Charcoal Slim Jeans', tag: 'Jeans', img: 'jeans-charcoal' },
]

export const features = [
  { title: 'Premium Cotton', text: 'Soft, breathable fabrics that hold their shape.', icon: 'cotton' },
  { title: 'Trendy Design', text: 'Fresh drops picked for the streets of Nalbari.', icon: 'tee' },
  { title: 'Super Comfortable', text: 'Relaxed, oversized fits you can live in.', icon: 'feather' },
  { title: 'Long Lasting', text: 'Quality stitching built for everyday wear.', icon: 'diamond' },
]
