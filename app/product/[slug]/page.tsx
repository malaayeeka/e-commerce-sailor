"use client"
import { notFound } from "next/navigation"
import { products } from "@/lib/data"
import { ProductPageClient } from "@/components/product-page-client"

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params
  const product = products.find((p) => p.slug === resolvedParams.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return <ProductPageClient product={product} relatedProducts={relatedProducts} />
}
