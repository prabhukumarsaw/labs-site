import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollAnimation } from "@/components/scroll-animation"
import { prisma } from "@/lib/db"
import { VerticalCarousel } from "@/components/vertical-carousel"
import { HorizontalCarousel } from "@/components/horizontal-carousel"

export const revalidate = 3600

export default async function Home() {
  const products = await prisma.product.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  })

  const posts = await prisma.post.findMany({
    take: 3,
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="flex flex-col min-h-screen">
      {/* Video Hero Section - Refined for "Lay" aesthetic */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105 opacity-60"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          {/* Layered overlays for depth */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f2e9e1] dark:from-background via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-6 lg:px-20 z-10 text-center">
          <ScrollAnimation>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/60 mb-12 drop-shadow-lg">Engineering the flagships of the web</h2>
            <h1 className="text-7xl md:text-[14rem] font-serif italic tracking-tighter mb-8 leading-none text-white drop-shadow-2xl">
              Nova<span className="opacity-10">skai</span>
            </h1>
            <div className="max-w-3xl mx-auto border-t border-white/10 pt-12">
               <h3 className="text-xs md:text-sm font-bold tracking-[0.4em] text-white/40 uppercase leading-loose">
                 The flagship development of high-tier <br/>digital infrastructure
               </h3>
            </div>
          </ScrollAnimation>
        </div>

        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 opacity-20">
           <span className="text-[9px] font-bold uppercase tracking-[0.6em] whitespace-nowrap text-white">Explore The Quarter</span>
           <div className="w-px h-24 bg-gradient-to-b from-white via-white to-transparent" />
        </div>
      </section>

      {/* 2. Vertical Scroll Carousel Section (Pinned Text) */}
      <VerticalCarousel />

      {/* Big Hero Visual Section */}
      <section className="relative min-h-screen w-full flex items-center justify-center bg-[#f2e9e1] dark:bg-background overflow-hidden border-y border-black/5 dark:border-white/5 py-24 lg:py-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        <div className="container mx-auto px-6 text-center">
          <ScrollAnimation>
            <h2 className="text-[100px] md:text-[240px] font-serif italic text-black/5 dark:text-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap leading-none">
              Design Craft
            </h2>
            <h3 className="text-4xl md:text-8xl font-serif font-medium tracking-tight mb-8 relative z-10 leading-[1.1] text-slate-800 dark:text-slate-100">
              More than just <br /><span className="text-slate-400 opacity-40 italic">infrastructure.</span>
            </h3>
            <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-light font-sans leading-relaxed mb-12 relative z-10">
              A testament to human ingenuity and the pursuit of digital excellence. We build for the long term, with materials that never age and logic that stays precise.
            </p>
            <Button variant="default" className="bg-slate-900 dark:bg-white text-white dark:text-black rounded-none h-20 px-16 text-[10px] uppercase font-bold tracking-[0.4em] relative z-10 hover:scale-105 transition-all">
              Join the Private View
            </Button>
          </ScrollAnimation>
        </div>
      </section>

      {/* 4. Horizontal Scroll Carousel Section */}
      <div className="bg-[#f2e9e1] dark:bg-background">
        <HorizontalCarousel />
      </div>

      {/* Modern Section: Architecture Details */}
      <section className="py-24 lg:py-60 bg-white dark:bg-slate-950 relative border-t border-black/5 dark:border-white/5">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
            <ScrollAnimation>
              <h4 className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Iconic Engineering</h4>
              <h2 className="text-4xl md:text-8xl font-serif font-medium tracking-tight mb-12 leading-[1.1] text-slate-800 dark:text-slate-100">
                Leading flags of modern tech.
              </h2>
              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-16 font-light font-sans leading-relaxed">
                Dynamic architecture, spacious layouts and breathtaking performance. Our double-stack backend development ensures unobstructed views for your future growth.
              </p>
              <div className="flex items-center gap-10">
                <div className="flex flex-col gap-2">
                  <span className="text-2xl md:text-4xl font-serif italic text-slate-900 dark:text-white">12</span>
                  <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40">Global Nodes</span>
                </div>
                <div className="w-px h-10 bg-black/10 dark:bg-white/10" />
                <div className="flex flex-col gap-2">
                  <span className="text-2xl md:text-4xl font-serif italic text-slate-900 dark:text-white">500k+</span>
                  <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40">Ops / Sec</span>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={0.2} className="relative aspect-[3/4] overflow-hidden group rounded-tl-[3rem] lg:rounded-tl-[8.5rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                alt="Future of Architecture"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-10 lg:inset-20 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-y-10 group-hover:translate-y-0">
                <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-white">Focus on Quality</span>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Flagship Products Grid */}
      <section className="py-24 bg-[#f2e9e1]/30 dark:bg-slate-900/10">
        <div className="container mx-auto px-6 text-center mb-20 lg:mb-40">
          <ScrollAnimation>
            <h4 className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Our Portfolio</h4>
            <h2 className="text-4xl md:text-7xl font-serif font-medium tracking-tight mb-4 leading-none text-slate-800 dark:text-slate-100">Latest Innovations</h2>
          </ScrollAnimation>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {products.length > 0 ? products.map((product, i) => (
            <ScrollAnimation key={product.id} delay={i * 0.1} className="group border-r border-b border-black/5 dark:border-white/5 last:border-r-0">
              <Link href={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                  />
                ) : (
                   <div className="absolute inset-0 flex items-center justify-center opacity-10 font-serif italic text-4xl">Visual</div>
                )}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 p-8 lg:p-16 flex flex-col justify-end">
                   <div className="mb-6">
                      <span className="text-[9px] uppercase font-bold tracking-[0.4em] opacity-40 block mb-2 text-slate-500">Development</span>
                      <h3 className="text-2xl lg:text-4xl font-serif italic tracking-tight translate-y-4 group-hover:translate-y-0 transition-transform duration-500 text-slate-900 dark:text-white">{product.title}</h3>
                   </div>
                   <div className="overflow-hidden">
                      <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-100">
                        <span className="text-[11px] uppercase font-bold tracking-[0.4em] text-blue-500">View Archive</span>
                      </div>
                   </div>
                </div>
              </Link>
            </ScrollAnimation>
          )) : (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted/10 border-r border-white/5 last:border-r-0" />
            ))
          )}
        </div>
      </section>

      {/* Architecture CTA */}
      <section className="relative h-[80vh] lg:h-screen flex items-center justify-center bg-[#f2e9e1] dark:bg-background border-t border-black/5 dark:border-white/5 overflow-hidden">
         <div className="absolute inset-0 z-0">
            <img 
               src="https://images.unsplash.com/photo-1449156001935-d2860525760b?q=80&w=2070&auto=format&fit=crop" 
               alt="CTA Background" 
               className="w-full h-full object-cover grayscale opacity-10 brightness-50"
            />
         </div>
         <div className="container mx-auto px-6 relative z-10 text-center">
            <ScrollAnimation>
               <h4 className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-10">Private Collection</h4>
               <h2 className="text-5xl md:text-[11rem] font-serif font-medium tracking-tighter mb-12 lg:mb-16 leading-none text-slate-800 dark:text-white">
                 Elevate your <br/>
                 <span className="opacity-10 dark:opacity-20 italic font-serif">Digital Node.</span>
               </h2>
               <Button size="lg" className="bg-slate-900 dark:bg-white text-white dark:text-black rounded-none h-20 px-16 lg:px-24 text-[10px] uppercase font-bold tracking-[0.5em] transition-all hover:scale-105 active:scale-95" asChild>
                 <Link href="/contact">Inquire Now</Link>
               </Button>
            </ScrollAnimation>
         </div>
      </section>
    </div>
  )
}
