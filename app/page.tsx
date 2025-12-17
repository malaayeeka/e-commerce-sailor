// "use client"

// import Link from "next/link"
// import Image from "next/image"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { categories, products } from "@/lib/data"
// import { ProductCard } from "@/components/product-card"
// import { ArrowRight } from "lucide-react"
// import { useLanguage } from "@/lib/language-context"
// import { Footer } from "@/components/footer"

// export default function HomePage() {
//   const { t } = useLanguage()
//   const newArrivals = products.filter((p) => p.newArrival).slice(0, 6)
//   const featuredProducts = products.filter((p) => p.featured).slice(0, 4)

//   return (
//     <div className="min-h-screen">
//       {/* Hero Banner */}
//       <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center bg-muted overflow-hidden">
//         <div className="absolute inset-0">
//           <Image
//             src="/minimalist-fashion-clothing-flat-lay.jpg"
//             alt="Hero banner"
//             fill
//             className="object-cover"
//             priority
//           />
//           <div className="absolute inset-0 bg-background/40" />
//         </div>
//         <div className="relative z-10 text-center px-4">
//           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
//             {t("home.hero.title")}
//             <br />
//             {t("home.hero.titleLine2")}
//           </h1>
//           <p className="text-lg md:text-xl mb-8 text-muted-foreground max-w-2xl mx-auto text-balance">
//             {t("home.hero.subtitle")}
//           </p>
//           <Button size="lg" asChild className="text-base">
//             <Link href="/shop">
//               {t("home.hero.shopNow")} <ArrowRight className="ml-2 h-5 w-5" />
//             </Link>
//           </Button>
//         </div>
//       </section>

//       {/* Trending Categories */}
//       <section className="py-16 md:py-24 px-4">
//         <div className="container mx-auto">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.categories.title")}</h2>
//             <p className="text-muted-foreground">{t("home.categories.subtitle")}</p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
//             {categories.map((category) => (
//               <Link key={category.id} href={`/shop?category=${category.slug}`} className="group">
//                 <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow">
//                   <div className="relative aspect-square bg-muted">
//                     <Image
//                       src={category.image || "/placeholder.svg"}
//                       alt={category.name}
//                       fill
//                       className="object-cover group-hover:scale-105 transition-transform duration-300"
//                     />
//                   </div>
//                   <CardContent className="p-4 text-center">
//                     <h3 className="font-semibold text-sm md:text-base">{category.name}</h3>
//                   </CardContent>
//                 </Card>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* New Arrivals */}
//       <section className="py-16 md:py-24 px-4 bg-muted/30">
//         <div className="container mx-auto">
//           <div className="flex justify-between items-center mb-12">
//             <div>
//               <h2 className="text-3xl md:text-4xl font-bold mb-2">{t("home.newArrivals.title")}</h2>
//               <p className="text-muted-foreground">{t("home.newArrivals.subtitle")}</p>
//             </div>
//             <Button variant="outline" asChild className="hidden md:flex bg-background">
//               <Link href="/shop?filter=new-arrivals">
//                 {t("home.newArrivals.seeAll")} <ArrowRight className="ml-2 h-4 w-4" />
//               </Link>
//             </Button>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
//             {newArrivals.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>

//           <div className="mt-8 text-center md:hidden">
//             <Button variant="outline" asChild className="bg-background">
//               <Link href="/shop?filter=new-arrivals">
//                 {t("home.newArrivals.seeAll")} <ArrowRight className="ml-2 h-4 w-4" />
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="py-16 md:py-24 px-4">
//         <div className="container mx-auto">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.featured.title")}</h2>
//             <p className="text-muted-foreground">{t("home.featured.subtitle")}</p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
//             {featuredProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Newsletter */}
//       <section className="py-16 md:py-24 px-4 bg-primary text-primary-foreground">
//         <div className="container mx-auto text-center max-w-2xl">
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("home.newsletter.title")}</h2>
//           <p className="text-lg mb-8 opacity-90">{t("home.newsletter.subtitle")}</p>
//           <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
//             <input
//               type="email"
//               placeholder={t("home.newsletter.placeholder")}
//               className="flex-1 px-4 py-3 rounded-md text-foreground bg-background"
//             />
//             <Button
//               type="submit"
//               size="lg"
//               variant="secondary"
//               className="bg-background text-foreground hover:bg-background/90"
//             >
//               {t("home.newsletter.subscribe")}
//             </Button>
//           </form>
//         </div>
//       </section>

//       {/* Footer */}
//       <Footer />
//     </div>
//   )
// }

"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { categories, products } from "@/lib/data"
import { ProductCard } from "@/components/product-card"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 6)
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4)

  /* =========================
     HERO SLIDER IMAGES
  ========================= */
  // const heroImages = [
  //   "/minimalist-fashion-clothing-flat-lay.jpg",
  //   "https://i.postimg.cc/4y22Dpy3/imga.png",
  //   "/minimalist-fashion-clothing-flat-lay.jpg",
  // ]

  const heroImages = [
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600&q=80",
    "https://images.unsplash.com/photo-1521334884684-d80222895322?w=1600&q=80",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
  ]



  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen">

      {/* =========================
          HERO SECTION
      ========================= */}
      <section className="relative h-[75vh] md:h-[85vh] overflow-hidden">

        {/* Slider */}
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* <Image
              src={heroImages[index]}
              alt="Fashion Hero"
              fill
              priority
              className="object-cover"
            /> */}

            <Image
              src={heroImages[index] || "/placeholder.svg"}
              alt="Fashion Hero"
              fill
              className="object-cover"
            />


            {/* Luxury overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Discover Your
              <br />
              Perfect Style
            </h1>

            <p className="text-lg md:text-xl mb-8 text-white/90">
              Elevate your wardrobe with our curated collection of premium clothing
            </p>

            <Button
              size="lg"
              asChild
              className="bg-black text-white hover:bg-black/90"
            >
              <Link href="/shop">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =========================
          TRENDING CATEGORIES
      ========================= */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trending Categories
            </h2>
            <p className="text-muted-foreground">
              Explore our most popular collections
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/shop?category=${category.slug}`}
                className="group"
              >
                <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow">
                  <div className="relative aspect-square bg-muted">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-semibold text-sm md:text-base">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          NEW ARRIVALS
      ========================= */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                New Arrivals
              </h2>
              <p className="text-muted-foreground">
                Fresh styles just for you
              </p>
            </div>

            <Button
              variant="outline"
              asChild
              className="hidden md:flex bg-background"
            >
              <Link href="/shop?filter=new-arrivals">
                See All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          FEATURED PRODUCTS
      ========================= */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Handpicked favorites from our collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          NEWSLETTER
      ========================= */}
      <section className="py-16 md:py-24 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay In Style
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to our newsletter for exclusive offers and updates
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md text-foreground bg-background"
            />
            <Button size="lg" variant="secondary">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}
      <footer className="bg-muted py-12 px-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Sailor. All rights reserved.</p>
        </div>
      </footer>

    </div>
  )
}