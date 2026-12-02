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

// Placeholder sections shared by the newer pieces — replace per product.
function placeholderSections(material: string, care: string): ProductSection[] {
  return [
    { title: 'The story', body: 'Placeholder: the idea behind the piece and the Swahili word it is named after.' },
    { title: 'The creator', body: 'Placeholder: a short bio of the maker and where they work in Nairobi.' },
    {
      title: 'Materials & care',
      items: [
        { label: 'Material', value: material },
        { label: 'Made in', value: 'Nairobi' },
        { label: 'Care', value: care },
      ],
    },
    {
      title: 'Model & credits',
      items: [
        { label: 'Model', value: 'Name Surname' },
        { label: 'Photography', value: 'Name Surname' },
      ],
    },
    { title: 'At the pop-up', body: 'Try it on or pick it up at the creator’s table.' },
  ]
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
  {
    slug: 'dhahabu-satin-slip',
    name: 'Dhahabu Satin Slip Dress',
    creator: 'Creator Name',
    category: 'Clothing',
    price: 12500,
    sizes: ['XS', 'S', 'M', 'L'],
    summary:
      'A bias-cut slip in liquid gold satin with a laced open back. Made for long nights and slow dances.',
    media: [
      { src: '/image/drop/satin-dress.jpg', alt: 'Laced open back of the gold satin slip dress' },
      { src: '/image/drop/satin-dress-2.jpg', alt: 'The satin slip dress on the dance floor' },
    ],
    sections: placeholderSections('Satin', 'Dry clean'),
  },
  {
    slug: 'pwani-wrap-skirt',
    name: 'Pwani Wrap Skirt',
    creator: 'Creator Name',
    category: 'Clothing',
    price: 6800,
    sizes: ['S', 'M', 'L'],
    summary: 'A high-waisted wrap skirt in soft white cotton that falls to the ankle and moves with you.',
    media: [
      { src: '/image/drop/wrap-skirt.jpg', alt: 'White high-waisted wrap skirt' },
      { src: '/image/drop/wrap-skirt-2.jpg', alt: 'The wrap skirt worn while dancing' },
    ],
    sections: placeholderSections('Cotton', 'Machine wash cold'),
  },
  {
    slug: 'usiku-hoodie',
    name: 'Usiku Hoodie',
    creator: 'Creator Name',
    category: 'Clothing',
    price: 5500,
    sizes: ['S', 'M', 'L', 'XL'],
    summary: 'A heavyweight grey hoodie for the walk home when the night ends and the city goes quiet.',
    media: [
      { src: '/image/drop/hoodie.jpg', alt: 'Grey hoodie with drawstrings' },
      { src: '/image/drop/hoodie-2.jpg', alt: 'The hoodie worn at the pop-up' },
    ],
    sections: placeholderSections('Brushed cotton fleece', 'Machine wash cold, inside out'),
  },
  {
    slug: 'mbao-bangle-set',
    name: 'Mbao Bangle Set',
    creator: 'Creator Name',
    category: 'Accessories',
    price: 2400,
    sizes: ['One size'],
    summary: 'Three hand-turned bangles in warm wood and amber resin, worn stacked and loud.',
    media: [
      { src: '/image/drop/bangles.jpg', alt: 'Stacked wood and amber bangles on a wrist' },
      { src: '/image/drop/bangles-2.jpg', alt: 'The bangles worn at the pop-up' },
    ],
    sections: placeholderSections('Wood and resin', 'Wipe clean, keep dry'),
  },
  {
    slug: 'jicho-pendant',
    name: 'Jicho Pendant',
    creator: 'Creator Name',
    category: 'Accessories',
    price: 3900,
    sizes: ['One size'],
    summary: 'A glass-domed pendant on a fine silver chain, with a tiny painted world inside.',
    media: [
      { src: '/image/drop/pendant.jpg', alt: 'Glass pendant on a silver chain' },
      { src: '/image/drop/pendant-2.jpg', alt: 'The pendant worn at the pop-up' },
    ],
    sections: placeholderSections('Glass and silver-plated chain', 'Keep away from water'),
  },
  {
    slug: 'kikapu-lamp-shade',
    name: 'Kikapu Lamp Shade',
    creator: 'Creator Name',
    category: 'Objects',
    price: 7500,
    sizes: ['Small', 'Large'],
    summary: 'A hand-bent wooden shade that throws warm, low light — the one hanging over the table.',
    media: [
      { src: '/image/drop/lamp.jpg', alt: 'Bent wood lamp shade glowing warm' },
      { src: '/image/drop/lamp-2.jpg', alt: 'A second lamp shade above the dance floor' },
    ],
    sections: placeholderSections('Bent wood', 'Dust with a dry cloth'),
  },
]

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function formatKsh(n: number) {
  return `KSh ${n.toLocaleString('en-KE')}`
}
