export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  sizes: string[]
  colors: ProductColor[]
  inStock: boolean
  featured?: boolean
  newArrival?: boolean
}

export interface ProductColor {
  name: string
  hex: string
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
}

export interface CartItem {
  product: Product
  quantity: number
  size: string
  color: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  date: string
  author: string
}
