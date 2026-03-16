import { prisma } from "@/lib/db"
import { notFound } from "next/navigation"
import { ScrollAnimation } from "@/components/scroll-animation"
import { Button } from "@/components/ui/button"
import { LikeButton } from "@/components/like-button"
import { incrementProductView } from "@/lib/actions"
import { ArrowLeft, ExternalLink, Eye, Share2 } from "lucide-react"
import Link from "next/link"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = await prisma.product.findUnique({ where: { slug } })
  if (!product) return { title: "Product Not Found" }
  
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.image ? [product.image] : [],
    }
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const product = await prisma.product.findUnique({
    where: { slug },
  })

  if (!product) notFound()

  // Increment view count
  await incrementProductView(product.id)

  return (
    <div className="container mx-auto px-4 py-20">
      <ScrollAnimation>
        <Link href="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-12 transition-colors">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to Products
        </Link>
      </ScrollAnimation>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <ScrollAnimation className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-muted">
           {product.image ? (
             <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
           ) : (
             <div className="w-full h-full flex items-center justify-center text-muted-foreground/20">
                <span className="text-9xl font-bold tracking-tighter">PREMIUM</span>
             </div>
           )}
        </ScrollAnimation>

        <div>
          <ScrollAnimation>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full">New Release</span>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="w-4 h-4" />
                <span>{product.viewCount + 1}+ Views</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">{product.title}</h1>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <LikeButton id={product.id} initialLikes={product.likes} type="product" />
              <Button variant="outline" size="sm" className="rounded-full gap-2">
                 <Share2 className="w-4 h-4" /> Share
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.demoUrl && (
                <Button size="lg" className="rounded-full gap-2" asChild>
                  <a href={product.demoUrl} target="_blank" rel="noopener noreferrer">
                    Live Demo <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                 <Link href="/contact">Inquire Now</Link>
              </Button>
            </div>
          </ScrollAnimation>
        </div>
      </div>

      <div className="mt-20">
         <ScrollAnimation>
            <h2 className="text-3xl font-bold mb-8">Details & Features</h2>
            <div className="prose prose-invert max-w-none bg-muted/20 p-8 md:p-12 rounded-3xl border border-white/5">
               {product.details ? (
                 <div dangerouslySetInnerHTML={{ __html: product.details }} />
               ) : (
                 <p className="text-muted-foreground italic">Detailed specifications for {product.title} are being compiled. Contact our sales team for full documentation.</p>
               )}
            </div>
         </ScrollAnimation>
      </div>
    </div>
  )
}
