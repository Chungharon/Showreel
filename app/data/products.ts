// Placeholder pieces for the drop. Replace names, creators, prices, copy and
// photos with real ones (or load them from your backend with the same shape).

export type ProductSection = {
  title: string
  body?: string
  items?: { label: string; value: string }[]
}

export type Product = {
  slug: string
  name: string
  creator: string
  category: string
  price: number // KSh
  sizes: string[]
  summary: string
  media: { src: string; alt: string }[]
  sections: ProductSection[]
}

export const products: Product[] = [
  {
    slug: 'pleated-kanzu-coat',
    name: 'Pleated Kanzu Coat',
    creator: 'Creator Name',
    category: 'Clothing',
    price: 18500,
    sizes: ['S', 'M', 'L', 'XL'],
    summary:
      'A long cream coat cut like a kanzu and folded into hundreds of hand-pressed pleats. It moves like water when you walk and holds its shape when you stand still.',
    media: [
      { src: '/image/event/model.jpg', alt: 'Model wearing the pleated coat with cobalt sandals' },
      { src: '/image/event/coat-detail.jpg', alt: 'Close-up of the pleats' },
      { src: '/image/event/sandals.jpg', alt: 'Hem of the coat over cobalt sandals' },
    ],
    sections: [
      {
        title: 'The story',
        body:
          'Placeholder: tell the story of the piece — where the idea came from, the Swahili word or memory behind it, and how long it took to make.',
      },
      {
        title: 'The creator',
        body: 'Placeholder: a short bio of the designer or studio, where they work in Nairobi and what they make.',
      },
      {
        title: 'Materials & care',
        items: [
          { label: 'Fabric', value: 'Cotton blend' },
          { label: 'Made in', value: 'Nairobi' },
          { label: 'Care', value: 'Hand wash cold' },
        ],
      },
      {
        title: 'Model & credits',
        items: [
          { label: 'Model', value: 'Name Surname' },
          { label: 'Photography', value: 'Name Surname' },
          { label: 'Styling', value: 'Name Surname' },
        ],
      },
      {
        title: 'At the pop-up',
        body: 'Try it on at the table. Reserved pieces are held at the creator’s rail until 8PM.',
      },
    ],
  },
  {
    slug: 'cobalt-jelly-sandal',
    name: 'Cobalt Jelly Sandal',
    creator: 'Creator Name',
    category: 'Footwear',
    price: 3200,
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    summary:
      'A woven jelly sandal in deep cobalt, made to be worn with socks, tights or bare feet on hot Nairobi afternoons.',
    media: [
      { src: '/image/event/sandals.jpg', alt: 'Cobalt sandals on sand' },
      { src: '/image/event/model.jpg', alt: 'Sandals styled with the pleated coat' },
    ],
    sections: [
      {
        title: 'The story',
        body: 'Placeholder: what inspired the sandal and how it is made.',
      },
      {
        title: 'The creator',
        body: 'Placeholder: a short bio of the maker.',
      },
      {
        title: 'Materials & care',
        items: [
          { label: 'Material', value: 'Recycled PVC' },
          { label: 'Care', value: 'Rinse with water' },
        ],
      },
      {
        title: 'Model & credits',
        items: [
          { label: 'Model', value: 'Name Surname' },
          { label: 'Photography', value: 'Name Surname' },
        ],
      },
      {
        title: 'At the pop-up',
        body: 'All sizes available to try on at the table.',
      },
    ],
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function formatKsh(n: number) {
  return `KSh ${n.toLocaleString('en-KE')}`
}
