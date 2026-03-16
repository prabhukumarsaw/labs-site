import { prisma } from "@/lib/db"
import { ScrollAnimation } from "@/components/scroll-animation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Layers, PlayCircle } from "lucide-react"

export const metadata = {
  title: "Products",
  description: "Browse our list of premium software products and solutions.",
}

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="container mx-auto px-4 py-20">
      <ScrollAnimation className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Software Products</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore our collection of advanced software solutions designed to transform your business operations.
        </p>
      </ScrollAnimation>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.length > 0 ? (
          products.map((product, i) => (
            <ScrollAnimation key={product.id} delay={i * 0.1}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card hover:border-blue-500/50 transition-all hover:shadow-2xl hover:shadow-blue-500/10 h-full flex flex-col">
                <div className="aspect-video w-full bg-muted/50 relative overflow-hidden">
                   {product.image ? (
                     <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   ) : (
                     <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        <Layers className="w-12 h-12 opacity-50" />
                     </div>
                   )}
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">{product.title}</h2>
                    <span className="text-xs font-mono uppercase tracking-widest text-blue-500 bg-blue-500/10 px-2 py-1 rounded">Product</span>
                  </div>
                  <p className="text-muted-foreground mb-8 flex-1 line-clamp-3 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-4">
                    <Button asChild className="flex-1 rounded-full">
                      <Link href={`/products/${product.slug}`}>View Details</Link>
                    </Button>
                    {product.demoUrl && (
                      <Button asChild variant="outline" size="icon" className="rounded-full shrink-0">
                        <a href={product.demoUrl} target="_blank" rel="noopener noreferrer">
                          <PlayCircle className="w-5 h-5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))
        ) : (
          <div className="col-span-full py-20 text-center border border-dashed rounded-3xl">
             <p className="text-muted-foreground">No products found. Stay tuned for our upcoming innovations!</p>
          </div>
        )}
      </div>
    </div>
  )
}
