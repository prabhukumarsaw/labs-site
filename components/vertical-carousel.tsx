"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"

interface Item {
  id: number
  title: string
  description: string
  image: string
}

const items: Item[] = [
  {
    id: 1,
    title: "A flagship development",
    description: "Designed as the architectural crown of the most coveted digital address.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Unlimited panoramic vistas",
    description: "Open toward the sea, marina, and the city skyline of your future.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "A seamless dialogue",
    description: "Between the internal code and the external interface of elegance.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  }
]

export function VerticalCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Create opacity transforms for each item
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.35], [1, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0.35, 0.5, 0.65], [0, 1, 0])
  const opacity3 = useTransform(scrollYProgress, [0.65, 0.8, 1], [0, 1, 1])

  const opacities = [opacity1, opacity2, opacity3]

  return (
    <div ref={containerRef} className="relative bg-[#f2e9e1] dark:bg-background text-black dark:text-white border-y border-black/5 dark:border-white/5">
      <div className="container mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        
        {/* Left Side: Pinned Text */}
        <div className="sticky top-0 h-screen flex flex-col justify-center py-10 lg:py-0 pr-10">
           <div className="relative h-[300px]">
              <span className="absolute -top-12 left-0 text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">The Quarter</span>
              
              {items.map((item, index) => (
                 <motion.div 
                    key={item.id}
                    style={{ opacity: opacities[index] }}
                    className="absolute inset-x-0 top-0"
                 >
                    <div className="flex items-center gap-4 mb-8">
                       <span className="text-[10px] font-medium opacity-30">{index + 1} / {items.length}</span>
                       <div className="w-8 h-px bg-black/10 dark:bg-white/10" />
                    </div>
                    <h2 className="text-4xl lg:text-8xl font-serif tracking-tight mb-8 leading-[1] text-slate-800 dark:text-slate-200">
                      {item.title}
                    </h2>
                    <p className="text-lg lg:text-xl font-light text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
                      {item.description}
                    </p>
                 </motion.div>
              ))}
           </div>
        </div>

        {/* Right Side: Scrolling Images */}
        <div className="py-20 lg:py-[30vh] space-y-[40vh] lg:space-y-[60vh]">
           {items.map((item) => (
              <motion.div 
                 key={item.id}
                 initial={{ opacity: 0, y: 100 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ margin: "-10% 0px -10% 0px" }}
                 transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                 className="aspect-[4/5] overflow-hidden"
              >
                 <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000" />
              </motion.div>
           ))}
        </div>
      </div>
    </div>
  )
}
