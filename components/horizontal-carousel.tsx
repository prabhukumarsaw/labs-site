"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const images = [
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop",
]

export function HorizontalCarousel() {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
  })

  // Horizontal translate based on scroll.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"])

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#f2e9e1] dark:bg-background">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-0 px-20">
          {images.map((src, i) => (
            <div 
              key={i} 
              className="group relative h-[80vh] w-[90vw] lg:w-[75vw] overflow-hidden shrink-0 border-r border-black/5 dark:border-white/5"
            >
              <img 
                src={src} 
                alt={`Slide ${i}`} 
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-20 left-20 text-white z-10">
                 <span className="text-[10px] uppercase font-bold tracking-[0.5em] opacity-60 mb-4 block">Concept 0{i + 1}</span>
                 <h3 className="text-5xl lg:text-7xl font-serif italic tracking-tighter leading-none">Architectural <br/>Excellence</h3>
              </div>
              <div className="absolute bottom-20 left-20 right-20 flex justify-between items-end text-white z-10 border-t border-white/20 pt-10">
                 <p className="text-sm font-light max-w-xs opacity-80">
                   Designed to foster a dialogue between the structured code and the fluid user experience.
                 </p>
                 <span className="text-[10px] uppercase font-bold tracking-[0.3em]">Learn More</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
