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
    <div className="bg-[#f2e9e1] dark:bg-background min-h-screen text-slate-900 dark:text-slate-100">
      <div className="container mx-auto px-6 lg:px-20 py-40">
        <ScrollAnimation className="mb-20">
          <Link href="/products" className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40 hover:opacity-100 transition-opacity inline-flex items-center gap-2 group">
            <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" /> 
            Back to Collection
          </Link>
        </ScrollAnimation>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-start">
          {/* Visual Side */}
          <div className="lg:col-span-7">
            <ScrollAnimation className="relative aspect-[4/5] lg:aspect-square overflow-hidden bg-slate-200 dark:bg-slate-800 border-r border-b border-black/5">
               {product.image ? (
                 <img src={product.image} alt={product.title} className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000" />
               ) : (
                 <div className="w-full h-full flex items-center justify-center text-slate-900/10 dark:text-slate-100/10">
                    <span className="text-9xl font-serif italic tracking-tighter">Iconic</span>
                 </div>
               )}
               <div className="absolute inset-0 bg-black/5" />
            </ScrollAnimation>
          </div>

          {/* Info Side */}
          <div className="lg:col-span-5 sticky top-40">
            <ScrollAnimation>
              <div className="flex items-center gap-4 mb-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-500">Quarter 04 / 2026</span>
                <div className="w-8 h-px bg-slate-900/10 dark:bg-slate-100/10" />
                <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest opacity-40">
                  <Eye className="w-3 h-3" />
                  <span>{product.viewCount + 1}+ Views</span>
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-9xl font-serif font-medium italic tracking-tighter mb-12 leading-[0.9] text-slate-900 dark:text-slate-100">
                {product.title}
              </h1>
              
              <p className="text-xl lg:text-2xl font-light font-sans text-slate-600 dark:text-slate-400 mb-16 leading-relaxed max-w-md">
                {product.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 mb-20">
                <LikeButton id={product.id} initialLikes={product.likes} type="product" />
                <Button variant="ghost" className="rounded-none border-b border-black/10 dark:border-white/10 h-10 px-0 gap-2 hover:bg-transparent hover:border-black dark:hover:border-white transition-all">
                   <Share2 className="w-3 h-3" /> <span className="text-[10px] uppercase font-bold tracking-widest">Share Case Study</span>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.demoUrl && (
                  <Button size="lg" className="bg-slate-900 dark:bg-white text-white dark:text-black rounded-none h-20 px-10 text-[10px] uppercase font-bold tracking-[0.4em]" asChild>
                    <a href={product.demoUrl} target="_blank" rel="noopener noreferrer">
                      Launch Experience <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                )}
                <Button size="lg" variant="outline" className="rounded-none border-black/10 dark:border-white/10 h-20 px-10 text-[10px] uppercase font-bold tracking-[0.4em] hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black" asChild>
                   <Link href="/contact">Private Inquiry</Link>
                </Button>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        {/* Detailed Specs */}
        <div className="mt-60 pt-40 border-t border-black/5 dark:border-white/5">
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
              <div className="lg:col-span-4">
                  <ScrollAnimation>
                    <h2 className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40 mb-8">Technical Narrative</h2>
                    <h3 className="text-4xl font-serif font-medium italic mb-10 text-slate-800 dark:text-slate-100">Architecturing the future of high-tier infrastructure.</h3>
                  </ScrollAnimation>
              </div>
              <div className="lg:col-span-8">
                  <ScrollAnimation>
                    <div className="prose prose-xl dark:prose-invert max-w-none font-light font-sans leading-relaxed text-slate-600 dark:text-slate-400">
                       {product.details ? (
                         <div dangerouslySetInnerHTML={{ __html: product.details }} />
                       ) : (
                         <p className="italic font-serif">Detailed specifications and architectural diagrams for {product.title} are available upon request for private viewing. Our engineering collective ensures every node is optimized for the most demanding digital environments.</p>
                       )}
                    </div>
                  </ScrollAnimation>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
