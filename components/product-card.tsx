"use client"

import Link from "next/link"
import Image from "next/image"
import type { Product } from "@/lib/types"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage()

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="group overflow-hidden border-border hover:shadow-lg transition-shadow h-full">
        <div className="relative aspect-[3/4] bg-muted overflow-hidden">
          <Image
            src={product.images[0] || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.newArrival && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
              {t("product.newArrival")}
            </Badge>
          )}
          {discountPercent > 0 && (
            <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">
              -{discountPercent}%
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-base mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="flex gap-1 mt-3">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                className="h-5 w-5 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
