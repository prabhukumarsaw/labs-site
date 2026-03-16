"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const slides = [
  {
    id: 1,
    title: "A seamless dialogue between indoors and infinity",
    description: "The modern exterior architecture is defined by expansive glass surfaces, shaping a light, sculptural presence on the skyline. Striking curved glass corner balconies introduce a sense of movement and continuity, extending the living spaces outward and dissolving the boundary between interior and open air.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Panoramic vistas from every tech node",
    description: "Panoramic corner windows and soaring window surfaces make the horizon a natural continuation of the interior, inviting daylight to move freely through the interiors by day and framing the city's glow after dusk.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "The pinnacle of architectural logic",
    description: "Beyond private balconies and terraces, residents are welcomed to an elevated rooftop park; a serene retreat where moments of calm unfold in the sky. Every node is optimized for the most demanding digital environments.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Infrastructure made state-of-the-art",
    description: "A flagship development of high-tier digital infrastructure, designed for the long term. We build with materials that never age and logic that stays precise, ensuring your investment is future-proof.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop"
  }
]

export function HorizontalCarousel() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
  })

  // Horizontal Movement Logic
  // We want to scroll from the first image to the last.
  // The 'x' value moves the image container horizontally.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"])

  // Pinned Text Opacities: Fading narratives based on scroll position
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.25], [1, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.45, 0.5], [0, 1, 0])
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.7, 0.75], [0, 1, 0])
  const opacity4 = useTransform(scrollYProgress, [0.75, 0.9, 1], [0, 1, 1])

  const opacities = [opacity1, opacity2, opacity3, opacity4]

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#f2e9e1] dark:bg-background">
      <div className="sticky top-0 h-screen flex flex-col lg:flex-row items-center overflow-hidden">
        
        {/* Left Side: Pinned Text Column (35%) */}
        <div className="hidden lg:flex w-[35%] h-full flex-col justify-center px-20 border-r border-black/5 dark:border-white/5 relative z-20">
          {slides.map((slide, i) => (
            <motion.div 
              key={slide.id}
              style={{ opacity: opacities[i] }}
              className="absolute inset-x-20"
            >
              <div className="mb-10 flex items-center gap-4">
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] opacity-40">Development 0{slide.id}</span>
                <div className="w-10 h-px bg-black/10 dark:bg-white/10" />
              </div>
              <h2 className="text-4xl lg:text-[4.5rem] font-serif font-medium italic tracking-tighter leading-[1.1] mb-10 text-slate-800 dark:text-slate-100">
                {slide.title}
              </h2>
              <p className="text-sm lg:text-base font-light font-sans text-slate-500 dark:text-slate-400 max-w-sm leading-[1.8] mb-12">
                {slide.description}
              </p>
              <div className="flex items-center gap-6">
                 <span className="text-[10px] uppercase font-bold tracking-[0.4em] border-b border-black/10 dark:border-white/10 pb-2 cursor-pointer hover:border-black dark:hover:border-white transition-all">Full Journal</span>
                 <span className="text-[10px] opacity-20 font-bold tracking-[0.4em]">{slide.id} / 4</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Side: Horizontal Scrolling Gallery (65%) */}
        <div className="w-full lg:w-[65%] h-full flex items-center">
          <motion.div style={{ x }} className="flex gap-10 lg:gap-20 px-6 lg:px-20">
            {slides.map((slide, i) => (
              <div key={i} className="flex flex-col gap-10 lg:block shrink-0">
                {/* Mobile Text (Visible only on mobile stack) */}
                <div className="lg:hidden w-[85vw] pt-20">
                   <h2 className="text-4xl font-serif font-medium italic tracking-tight mb-6 leading-tight text-slate-800 dark:text-slate-100">
                     {slide.title}
                   </h2>
                   <p className="text-sm font-light font-sans text-slate-500 dark:text-slate-400 leading-relaxed mb-10">
                     {slide.description}
                   </p>
                </div>

                <div className="relative w-[85vw] lg:w-[50vw] h-[50vh] lg:h-[75vh] overflow-hidden rounded-tl-[3rem] lg:rounded-tl-[8.5rem] shadow-2xl bg-slate-200 dark:bg-slate-900 group">
                  <img 
                    src={slide.image} 
                    alt={slide.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  />
                  
                  {/* Brand Tag */}
                  <div className="absolute bottom-0 right-0 bg-[#FF0000] text-white px-8 py-4 text-[11px] font-bold uppercase tracking-[0.4em] z-10 shadow-xl">
                     ENDOVER
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
