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
    title: "A seamless dialogue between indoors and infinity",
    description: "The modern exterior architecture is defined by expansive glass surfaces, shaping a light, sculptural presence on the skyline. Striking curved glass corner balconies introduce a sense of movement and continuity, extending the living spaces outward and dissolving the boundary between interior and open air. Panoramic corner windows and soaring window surfaces make the horizon a natural continuation of the interior, inviting daylight to move freely through the interiors by day and framing the city's glow after dusk. Beyond private balconies and terraces, residents are welcomed to an elevated rooftop park; a serene retreat.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Panoramic vistas from every corner",
    description: "Experience the city like never before. Our floor-to-ceiling windows provide unobstructed views of the sunset, the marina, and the pulsing heart of the tech quarter. Every unit is a masterpiece of light and space, designed for those who demand the zenith of digital and physical living. The architecture doesn't just house life; it amplifies it.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "The pinnacle of architectural craft",
    description: "At the intersection of code and concrete lies Novaskai. A testament to engineering that respects its surroundings while reaching for the future. We use materials that age with grace and technology that stays ahead of the curve. Your address is not just a location; it's a statement of excellence that resonates across the digital landscape.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
  }
]

export function VerticalCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // Fade transitions for text - only used on desktop
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.35], [1, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0.35, 0.5, 0.65], [0, 1, 0])
  const opacity3 = useTransform(scrollYProgress, [0.65, 0.8, 1], [0, 1, 1])

  const opacities = [opacity1, opacity2, opacity3]

  return (
    <div ref={containerRef} className="relative bg-[#f2e9e1] dark:bg-background text-black dark:text-white lg:pb-40">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="lg:grid lg:grid-cols-2 lg:gap-20">
          
          {/* Left Side: Pinned Text (Desktop) / Header (Mobile) */}
          <div className="hidden lg:flex sticky top-0 h-screen flex-col justify-center pr-10">
             <div className="relative h-[500px]">
                {items.map((item, index) => (
                   <motion.div 
                      key={item.id}
                      style={{ opacity: opacities[index] }}
                      className="absolute inset-x-0 top-0"
                   >
                    <h2 className="text-4xl lg:text-[5.5rem] font-serif font-medium tracking-tight mb-10 leading-[1] text-slate-800 dark:text-slate-100">
                      {item.title}
                    </h2>
                    <p className="text-sm lg:text-base font-light font-sans text-slate-500 dark:text-slate-400 max-w-lg leading-[1.8]">
                      {item.description}
                    </p>
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Scrolling Images (Desktop) / Full Stack (Mobile) */}
          <div className="py-20 lg:py-[20vh] space-y-20 lg:space-y-[60vh]">
             {items.map((item, index) => (
                <div key={item.id} className="flex flex-col gap-10 lg:block">
                   {/* Mobile Text (Visible only on small screens) */}
                   <div className="lg:hidden">
                      <h2 className="text-5xl font-serif font-medium tracking-tight mb-6 leading-tight text-slate-800 dark:text-slate-100">
                        {item.title}
                      </h2>
                      <p className="text-lg font-light font-sans text-slate-500 dark:text-slate-400 leading-relaxed mb-10">
                        {item.description}
                      </p>
                   </div>

                   <motion.div 
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ margin: "-20% 0px -20% 0px", once: false }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                      className="relative aspect-[16/11] lg:aspect-[1.4/1] overflow-hidden rounded-tl-[4rem] lg:rounded-tl-[8rem] shadow-2xl"
                   >
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      
                      {/* ENDOVER-style Red Tag Corner Concept */}
                      <div className="absolute bottom-0 right-0 bg-[#FF0000] text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] z-10">
                         ENDOVER
                      </div>
                   </motion.div>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  )
}
