import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProduct, products } from '../../data/products'
import { site } from '../../data/site'
import ProductDetail from './ProductDetail'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug)
  return product ? { title: `${product.name} — ${product.creator} | ${site.brand}`, description: product.summary } : {}
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug)
  if (!product) notFound()

  const index = products.findIndex((p) => p.slug === product.slug)
  const next = products[(index + 1) % products.length]

  return <ProductDetail product={product} next={{ slug: next.slug, name: next.name }} />
}
