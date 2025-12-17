import { use } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { blogPosts } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Calendar, User, ChevronLeft } from "lucide-react"

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Post Header */}
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-8">
            <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" priority />
          </div>

          {/* Post Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>

            <div className="space-y-4 leading-relaxed">
              <p>
                Fashion is more than just clothing—it's a form of self-expression, a reflection of culture, and a way to
                communicate without words. In this comprehensive guide, we'll explore the latest trends, timeless
                classics, and how to develop your unique style that stands out in any crowd.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Understanding Your Personal Style</h2>
              <p>
                Your personal style is an extension of your personality. It's about finding what makes you feel
                confident and comfortable. Start by identifying the colors, silhouettes, and textures that resonate with
                you. Don't be afraid to experiment and step outside your comfort zone—some of the best style discoveries
                happen when you're willing to take risks.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Building a Versatile Wardrobe</h2>
              <p>
                A well-curated wardrobe is built on versatile pieces that can be mixed and matched effortlessly. Invest
                in quality basics like a crisp white shirt, well-fitted jeans, and a classic blazer. These foundational
                items serve as the canvas for your more expressive pieces and ensure you always have something to wear,
                no matter the occasion.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">Staying Current While Being Timeless</h2>
              <p>
                While it's fun to embrace current trends, true style comes from balancing the trendy with the timeless.
                Learn to identify which trends align with your personal aesthetic and which classics will serve you for
                years to come. This approach not only creates a more sustainable wardrobe but also ensures your style
                remains relevant and authentic.
              </p>
            </div>
          </div>

          {/* Share & Actions */}
          <div className="mt-12 pt-8 border-t border-border flex justify-between items-center">
            <Link href="/blog">
              <Button variant="outline">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}
