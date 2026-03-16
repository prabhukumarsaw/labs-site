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
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105"
          >
            <source src="/video.mp4" type="video/mp4" />
          </video>
          {/* Layered overlays for depth */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
          <div className="absolute inset-0 border-[40px] border-background/20 pointer-events-none" />
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <ScrollAnimation>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.6em] text-blue-400 mb-10 drop-shadow-lg">Engineering the flagships of the web</h2>
            <h1 className="text-7xl md:text-[12rem] font-black tracking-tighter mb-6 leading-none text-white drop-shadow-2xl">
              NOVA<span className="opacity-20">SKAI</span>
            </h1>
            <h3 className="text-sm md:text-xl font-light tracking-[0.3em] text-white/50 max-w-3xl mx-auto uppercase leading-loose border-t border-white/10 pt-10">
              The flagship development of high-tier digital infrastructure
            </h3>
          </ScrollAnimation>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 opacity-30">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Explore the Quarter</span>
          <div className="w-px h-20 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* 2. Vertical Scroll Carousel Section (Pinned Text) */}
      <VerticalCarousel />

      {/* Big Hero Visual Section */}
      <section className="relative h-screen w-full flex items-center justify-center bg-[#f2e9e1] dark:bg-background overflow-hidden border-y border-black/5 dark:border-white/5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        <div className="container mx-auto px-4 text-center">
          <ScrollAnimation>
            <h2 className="text-[120px] md:text-[240px] font-serif italic text-black/5 dark:text-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap">
              Architecture
            </h2>
            <h3 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 relative z-10">
              More than just <br /><span className="text-muted-foreground/40">infrastructure.</span>
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed mb-12 relative z-10">
              A testament to human ingenuity and the pursuit of digital excellence. We build for the long term, with materials that never age.
            </p>
            <Button variant="default" className="bg-black dark:bg-white text-white dark:text-black rounded-none h-16 px-16 text-[10px] uppercase font-bold tracking-[0.4em] relative z-10">
              Join the Private View
            </Button>
          </ScrollAnimation>
        </div>
      </section>

      {/* 4. Horizontal Scroll Carousel Section */}
      <div className="bg-[#f2e9e1] dark:bg-background pb-40">
        <HorizontalCarousel />
      </div>

      {/* Modern Section: Architecture Details */}
      <section className="py-60 bg-background relative border-t border-white/5">
        {/* Vertical Grid Lines Overlay */}
        <div className="absolute inset-0 flex justify-between px-10 pointer-events-none opacity-5">
          <div className="w-px h-full bg-white" />
          <div className="w-px h-full bg-white hidden md:block" />
          <div className="w-px h-full bg-white hidden md:block" />
          <div className="w-px h-full bg-white" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <ScrollAnimation>
              <h4 className="text-blue-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-8">Iconic Engineering</h4>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tight mb-12 leading-[1]">
                The flagship of modern tech ecosystems.
              </h2>
              <p className="text-xl text-muted-foreground mb-16 font-light leading-relaxed">
                Dynamic architecture, spacious layouts and breathtaking performance. Our double-stack backend development on the most coveted digital address ensures unobstructed views for your future growth.
              </p>
              <div className="flex items-center gap-10">
                <div className="flex flex-col gap-2">
                  <span className="text-3xl font-serif italic">12</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Global Nodes</span>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="flex flex-col gap-2">
                  <span className="text-3xl font-serif italic">500k+</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Requests / Sec</span>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={0.2} className="relative aspect-[3/4] overflow-hidden group">
              <img
                src="/hero-visual.png"
                alt="Future of Software Architecture"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-20 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-1000 translate-y-10 group-hover:translate-y-0">
                <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-white">Focus on Quality</span>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Flagship Products Grid */}
      <section className="py-20 bg-muted/5">
        <div className="container mx-auto px-4 text-center mb-24">
          <ScrollAnimation>
            <h4 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-8">Our Portfolio</h4>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">Latest Innovations</h2>
          </ScrollAnimation>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3">
          {products.length > 0 ? products.map((product, i) => (
            <ScrollAnimation key={product.id} delay={i * 0.1} className="group border-r border-b border-black/5 dark:border-white/5 last:border-r-0">
              <Link href={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden">
                <img
                  src={product.image || "/hero-visual.png"}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 p-16 flex flex-col justify-end">
                  <h3 className="text-3xl font-bold mb-6 tracking-tight translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{product.title}</h3>
                  <div className="overflow-hidden">
                    <div className="translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-100">
                      <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-blue-400">Read the case study</span>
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
      <section className="relative h-screen flex items-center justify-center bg-[#f2e9e1] dark:bg-background border-t border-black/5 dark:border-white/5 overflow-hidden">
         <img 
           src="/hero-visual.png" 
           alt="CTA Background" 
           className="absolute inset-0 w-full h-full object-cover grayscale opacity-5 brightness-50 scale-110"
         />
         <div className="container mx-auto px-4 relative z-10 text-center">
            <ScrollAnimation>
               <h4 className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-10">Private Collection</h4>
               <h2 className="text-6xl md:text-[10rem] font-bold tracking-tighter mb-16 leading-none text-slate-900 dark:text-white">
                 Elevate your <br/>
                 <span className="opacity-10 dark:opacity-20 italic font-serif tracking-normal">Digital Address.</span>
               </h2>
               <Button size="lg" className="bg-black dark:bg-white text-white dark:text-black rounded-none h-20 px-24 text-[10px] uppercase font-bold tracking-[0.5em] transition-all hover:scale-105 active:scale-95" asChild>
                 <Link href="/contact">Inquire Now</Link>
               </Button>
            </ScrollAnimation>
         </div>
         {/* Subtle footer border */}
         <div className="absolute bottom-0 inset-x-0 h-px bg-black/5 dark:bg-white/5" />
      </section>
    </div>
  )
}
