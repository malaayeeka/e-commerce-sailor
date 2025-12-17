"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "bn"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLanguage = localStorage.getItem("language") as Language | null
    if (savedLanguage) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (mounted) {
      localStorage.setItem("language", lang)
    }
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

// Translations
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.shop": "Shop",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "nav.search": "Search",
    "nav.login": "Login",
    "nav.cart": "Shopping cart",
    "nav.toggleMenu": "Toggle menu",
    "nav.toggleTheme": "Toggle theme",
    "nav.darkMode": "Dark Mode",
    "nav.lightMode": "Light Mode",
    "nav.language": "Language",

    // Homepage
    "home.hero.title": "Discover Your",
    "home.hero.titleLine2": "Perfect Style",
    "home.hero.subtitle": "Elevate your wardrobe with our curated collection of premium clothing and accessories",
    "home.hero.shopNow": "Shop Now",
    "home.categories.title": "Trending Categories",
    "home.categories.subtitle": "Explore our most popular collections",
    "home.newArrivals.title": "New Arrivals",
    "home.newArrivals.subtitle": "Fresh styles just for you",
    "home.newArrivals.seeAll": "See All",
    "home.featured.title": "Featured Products",
    "home.featured.subtitle": "Handpicked favorites from our collection",
    "home.newsletter.title": "Stay In Style",
    "home.newsletter.subtitle": "Subscribe to our newsletter for exclusive offers and the latest fashion updates",
    "home.newsletter.placeholder": "Enter your email",
    "home.newsletter.subscribe": "Subscribe",

    // Footer
    "footer.tagline": "Premium fashion for the modern lifestyle.",
    "footer.shop": "Shop",
    "footer.newArrivals": "New Arrivals",
    "footer.featured": "Featured",
    "footer.allProducts": "All Products",
    "footer.company": "Company",
    "footer.followUs": "Follow Us",
    "footer.instagram": "Instagram",
    "footer.facebook": "Facebook",
    "footer.twitter": "Twitter",
    "footer.copyright": "© 2025 Sailor. All rights reserved.",

    // Shop Page
    "shop.title": "Shop All Products",
    "shop.subtitle": "Discover your perfect style",
    "shop.filters": "Filters",
    "shop.categories": "Categories",
    "shop.allCategories": "All Categories",
    "shop.priceRange": "Price Range",
    "shop.availability": "Availability",
    "shop.inStock": "In Stock",
    "shop.outOfStock": "Out of Stock",
    "shop.sortBy": "Sort By",
    "shop.featured": "Featured",
    "shop.priceLowToHigh": "Price: Low to High",
    "shop.priceHighToLow": "Price: High to Low",
    "shop.newest": "Newest",
    "shop.clearFilters": "Clear Filters",
    "shop.noProducts": "No products found",
    "shop.noProductsDesc": "Try adjusting your filters",

    // Product Card
    "product.newArrival": "New Arrival",
    "product.outOfStock": "Out of Stock",
    "product.addToCart": "Add to Cart",
    "product.quickView": "Quick View",

    // Product Details
    "productDetail.color": "Color",
    "productDetail.size": "Size",
    "productDetail.quantity": "Quantity",
    "productDetail.description": "Description",
    "productDetail.details": "Details",
    "productDetail.material": "Material",
    "productDetail.care": "Care Instructions",
    "productDetail.shipping": "Shipping & Returns",
    "productDetail.relatedProducts": "Related Products",
    "productDetail.youMayAlsoLike": "You may also like",

    // Cart
    "cart.title": "Shopping Cart",
    "cart.empty": "Your cart is empty",
    "cart.emptyDesc": "Add some products to get started!",
    "cart.continueShopping": "Continue Shopping",
    "cart.subtotal": "Subtotal",
    "cart.shipping": "Shipping",
    "cart.tax": "Tax",
    "cart.total": "Total",
    "cart.checkout": "Proceed to Checkout",
    "cart.remove": "Remove",
    "cart.freeShipping": "Free",
    "cart.calculatedAtCheckout": "Calculated at checkout",

    // Checkout
    "checkout.title": "Checkout",
    "checkout.contactInfo": "Contact Information",
    "checkout.email": "Email",
    "checkout.emailPlaceholder": "your@email.com",
    "checkout.shippingAddress": "Shipping Address",
    "checkout.firstName": "First Name",
    "checkout.lastName": "Last Name",
    "checkout.address": "Address",
    "checkout.city": "City",
    "checkout.postalCode": "Postal Code",
    "checkout.country": "Country",
    "checkout.phone": "Phone",
    "checkout.paymentMethod": "Payment Method",
    "checkout.creditCard": "Credit Card",
    "checkout.paypal": "PayPal",
    "checkout.cashOnDelivery": "Cash on Delivery",
    "checkout.cardNumber": "Card Number",
    "checkout.expiryDate": "Expiry Date",
    "checkout.cvv": "CVV",
    "checkout.orderSummary": "Order Summary",
    "checkout.placeOrder": "Place Order",

    // Auth
    "auth.login": "Login",
    "auth.register": "Register",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.confirmPassword": "Confirm Password",
    "auth.fullName": "Full Name",
    "auth.forgotPassword": "Forgot password?",
    "auth.noAccount": "Don't have an account?",
    "auth.signUp": "Sign up",
    "auth.hasAccount": "Already have an account?",
    "auth.signIn": "Sign in",
    "auth.orContinueWith": "Or continue with",
    "auth.google": "Google",
    "auth.github": "GitHub",

    // Blog
    "blog.title": "Our Blog",
    "blog.subtitle": "Latest fashion trends and style guides",
    "blog.readMore": "Read More",
    "blog.featuredPost": "Featured Post",
    "blog.latestPosts": "Latest Posts",

    // Contact
    "contact.title": "Get In Touch",
    "contact.subtitle": "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
    "contact.name": "Name",
    "contact.message": "Message",
    "contact.sendMessage": "Send Message",
    "contact.visitStore": "Visit Our Store",
    "contact.emailUs": "Email Us",
    "contact.callUs": "Call Us",
  },
  bn: {
    // Navbar
    "nav.home": "হোম",
    "nav.shop": "দোকান",
    "nav.blog": "ব্লগ",
    "nav.contact": "যোগাযোগ",
    "nav.search": "অনুসন্ধান",
    "nav.login": "লগইন",
    "nav.cart": "কার্ট",
    "nav.toggleMenu": "মেনু টগল করুন",
    "nav.toggleTheme": "থিম পরিবর্তন করুন",
    "nav.darkMode": "ডার্ক মোড",
    "nav.lightMode": "লাইট মোড",
    "nav.language": "ভাষা",

    // Homepage
    "home.hero.title": "আপনার",
    "home.hero.titleLine2": "নিখুঁত স্টাইল আবিষ্কার করুন",
    "home.hero.subtitle": "প্রিমিয়াম পোশাক এবং আনুষাঙ্গিকগুলির আমাদের নির্বাচিত সংগ্রহের সাথে আপনার পোশাককে উন্নত করুন",
    "home.hero.shopNow": "এখনই কিনুন",
    "home.categories.title": "জনপ্রিয় ক্যাটাগরি",
    "home.categories.subtitle": "আমাদের সবচেয়ে জনপ্রিয় সংগ্রহগুলি অন্বেষণ করুন",
    "home.newArrivals.title": "নতুন আগমন",
    "home.newArrivals.subtitle": "আপনার জন্য তাজা স্টাইল",
    "home.newArrivals.seeAll": "সব দেখুন",
    "home.featured.title": "ফিচার্ড পণ্য",
    "home.featured.subtitle": "আমাদের সংগ্রহ থেকে হাতে বাছাই করা প্রিয়",
    "home.newsletter.title": "স্টাইলে থাকুন",
    "home.newsletter.subtitle": "একচেটিয়া অফার এবং সর্বশেষ ফ্যাশন আপডেটের জন্য আমাদের নিউজলেটার সাবস্ক্রাইব করুন",
    "home.newsletter.placeholder": "আপনার ইমেইল লিখুন",
    "home.newsletter.subscribe": "সাবস্ক্রাইব করুন",

    // Footer
    "footer.tagline": "আধুনিক জীবনধারার জন্য প্রিমিয়াম ফ্যাশন।",
    "footer.shop": "দোকান",
    "footer.newArrivals": "নতুন আগমন",
    "footer.featured": "ফিচার্ড",
    "footer.allProducts": "সব পণ্য",
    "footer.company": "কোম্পানি",
    "footer.followUs": "আমাদের অনুসরণ করুন",
    "footer.instagram": "ইনস্টাগ্রাম",
    "footer.facebook": "ফেসবুক",
    "footer.twitter": "টুইটার",
    "footer.copyright": "© ২০২৫ সেইলর। সর্বস্বত্ব সংরক্ষিত।",

    // Shop Page
    "shop.title": "সব পণ্য কিনুন",
    "shop.subtitle": "আপনার নিখুঁত স্টাইল আবিষ্কার করুন",
    "shop.filters": "ফিল্টার",
    "shop.categories": "ক্যাটাগরি",
    "shop.allCategories": "সব ক্যাটাগরি",
    "shop.priceRange": "মূল্য সীমা",
    "shop.availability": "প্রাপ্যতা",
    "shop.inStock": "স্টকে আছে",
    "shop.outOfStock": "স্টকে নেই",
    "shop.sortBy": "সাজান",
    "shop.featured": "ফিচার্ড",
    "shop.priceLowToHigh": "মূল্য: কম থেকে বেশি",
    "shop.priceHighToLow": "মূল্য: বেশি থেকে কম",
    "shop.newest": "নতুনতম",
    "shop.clearFilters": "ফিল্টার মুছুন",
    "shop.noProducts": "কোনো পণ্য পাওয়া যায়নি",
    "shop.noProductsDesc": "আপনার ফিল্টার সামঞ্জস্য করার চেষ্টা করুন",

    // Product Card
    "product.newArrival": "নতুন আগমন",
    "product.outOfStock": "স্টকে নেই",
    "product.addToCart": "কার্টে যোগ করুন",
    "product.quickView": "দ্রুত দেখুন",

    // Product Details
    "productDetail.color": "রঙ",
    "productDetail.size": "সাইজ",
    "productDetail.quantity": "পরিমাণ",
    "productDetail.description": "বিবরণ",
    "productDetail.details": "বিস্তারিত",
    "productDetail.material": "উপাদান",
    "productDetail.care": "পরিচর্যা নির্দেশাবলী",
    "productDetail.shipping": "শিপিং এবং রিটার্ন",
    "productDetail.relatedProducts": "সম্পর্কিত পণ্য",
    "productDetail.youMayAlsoLike": "আপনি এটাও পছন্দ করতে পারেন",

    // Cart
    "cart.title": "কার্ট",
    "cart.empty": "আপনার কার্ট খালি",
    "cart.emptyDesc": "শুরু করতে কিছু পণ্য যোগ করুন!",
    "cart.continueShopping": "কেনাকাটা চালিয়ে যান",
    "cart.subtotal": "সাবটোটাল",
    "cart.shipping": "শিপিং",
    "cart.tax": "ট্যাক্স",
    "cart.total": "মোট",
    "cart.checkout": "চেকআউট করুন",
    "cart.remove": "সরান",
    "cart.freeShipping": "ফ্রি",
    "cart.calculatedAtCheckout": "চেকআউটে গণনা করা হয়েছে",

    // Checkout
    "checkout.title": "চেকআউট",
    "checkout.contactInfo": "যোগাযোগের তথ্য",
    "checkout.email": "ইমেইল",
    "checkout.emailPlaceholder": "your@email.com",
    "checkout.shippingAddress": "শিপিং ঠিকানা",
    "checkout.firstName": "প্রথম নাম",
    "checkout.lastName": "শেষ নাম",
    "checkout.address": "ঠিকানা",
    "checkout.city": "শহর",
    "checkout.postalCode": "পোস্টাল কোড",
    "checkout.country": "দেশ",
    "checkout.phone": "ফোন",
    "checkout.paymentMethod": "পেমেন্ট পদ্ধতি",
    "checkout.creditCard": "ক্রেডিট কার্ড",
    "checkout.paypal": "পেপ্যাল",
    "checkout.cashOnDelivery": "ক্যাশ অন ডেলিভারি",
    "checkout.cardNumber": "কার্ড নম্বর",
    "checkout.expiryDate": "মেয়াদ শেষের তারিখ",
    "checkout.cvv": "CVV",
    "checkout.orderSummary": "অর্ডার সারাংশ",
    "checkout.placeOrder": "অর্ডার করুন",

    // Auth
    "auth.login": "লগইন",
    "auth.register": "নিবন্ধন করুন",
    "auth.email": "ইমেইল",
    "auth.password": "পাসওয়ার্ড",
    "auth.confirmPassword": "পাসওয়ার্ড নিশ্চিত করুন",
    "auth.fullName": "পূর্ণ নাম",
    "auth.forgotPassword": "পাসওয়ার্ড ভুলে গেছেন?",
    "auth.noAccount": "অ্যাকাউন্ট নেই?",
    "auth.signUp": "সাইন আপ করুন",
    "auth.hasAccount": "ইতিমধ্যে একটি অ্যাকাউন্ট আছে?",
    "auth.signIn": "সাইন ইন করুন",
    "auth.orContinueWith": "অথবা এর সাথে চালিয়ে যান",
    "auth.google": "গুগল",
    "auth.github": "গিটহাব",

    // Blog
    "blog.title": "আমাদের ব্লগ",
    "blog.subtitle": "সর্বশেষ ফ্যাশন ট্রেন্ড এবং স্টাইল গাইড",
    "blog.readMore": "আরও পড়ুন",
    "blog.featuredPost": "ফিচার্ড পোস্ট",
    "blog.latestPosts": "সর্বশেষ পোস্ট",

    // Contact
    "contact.title": "যোগাযোগ করুন",
    "contact.subtitle": "আমরা আপনার কাছ থেকে শুনতে চাই। আমাদের একটি বার্তা পাঠান এবং আমরা যত তাড়াতাড়ি সম্ভব উত্তর দেব।",
    "contact.name": "নাম",
    "contact.message": "বার্তা",
    "contact.sendMessage": "বার্তা পাঠান",
    "contact.visitStore": "আমাদের দোকান পরিদর্শন করুন",
    "contact.emailUs": "আমাদের ইমেইল করুন",
    "contact.callUs": "আমাদের কল করুন",
  },
}
