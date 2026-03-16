import { ScrollAnimation } from "@/components/scroll-animation"
import { Users, Target, Globe, Award } from "lucide-react"

export const metadata = {
  title: "About Us",
  description: "Learn about the mission, vision, and the team behind NovaSoft.",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="container mx-auto px-4 py-32 text-center">
        <ScrollAnimation>
          <span className="text-blue-500 font-mono tracking-widest uppercase mb-4 block">Our Story</span>
          <h1 className="text-5xl md:text-8xl font-black mb-12 tracking-tighter">
            Engineering the <span className="text-muted-foreground">Software Horizon.</span>
          </h1>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded in the heart of the digital revolution, NovaSoft was born from a simple yet ambitious goal: to create software that doesn't just solve problems, but anticipates the future.
          </p>
        </ScrollAnimation>
      </section>

      {/* Stats */}
      <section className="py-24 bg-muted/20 border-y border-white/5">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <ScrollAnimation delay={0.1}>
                 <div className="text-5xl font-black mb-2">150+</div>
                 <div className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Engineers</div>
              </ScrollAnimation>
              <ScrollAnimation delay={0.2}>
                 <div className="text-5xl font-black mb-2">12</div>
                 <div className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Global Offices</div>
              </ScrollAnimation>
              <ScrollAnimation delay={0.3}>
                 <div className="text-5xl font-black mb-2">500+</div>
                 <div className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Products Shipped</div>
              </ScrollAnimation>
              <ScrollAnimation delay={0.4}>
                 <div className="text-5xl font-black mb-2">24/7</div>
                 <div className="text-muted-foreground uppercase text-xs tracking-widest font-bold">Premium Support</div>
              </ScrollAnimation>
           </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4 py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
           <ScrollAnimation>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Guided by Innovation, Driven by Excellence.</h2>
              <p className="text-xl text-muted-foreground mb-12">
                We believe that the best software is invisible. It works seamlessly, scales effortlessly, and empowers users to achieve more than they thought possible.
              </p>
           </ScrollAnimation>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <ScrollAnimation delay={0.1} className="p-8 border border-white/5 rounded-3xl bg-muted/10">
                 <Target className="w-10 h-10 text-blue-500 mb-6" />
                 <h3 className="text-xl font-bold mb-3">Precision</h3>
                 <p className="text-muted-foreground text-sm">Every line of code is written with surgical precision and performance in mind.</p>
              </ScrollAnimation>
              <ScrollAnimation delay={0.2} className="p-8 border border-white/5 rounded-3xl bg-muted/10">
                 <Globe className="w-10 h-10 text-blue-500 mb-6" />
                 <h3 className="text-xl font-bold mb-3">Global Vision</h3>
                 <p className="text-muted-foreground text-sm">Our solutions are designed to operate at a global scale, transcending boundaries.</p>
              </ScrollAnimation>
              <ScrollAnimation delay={0.3} className="p-8 border border-white/5 rounded-3xl bg-muted/10">
                 <Users className="w-10 h-10 text-blue-500 mb-6" />
                 <h3 className="text-xl font-bold mb-3">Community</h3>
                 <p className="text-muted-foreground text-sm">We are a people-first company, fostering growth and collaboration at every level.</p>
              </ScrollAnimation>
              <ScrollAnimation delay={0.4} className="p-8 border border-white/5 rounded-3xl bg-muted/10">
                 <Award className="w-10 h-10 text-blue-500 mb-6" />
                 <h3 className="text-xl font-bold mb-3">Excellence</h3>
                 <p className="text-muted-foreground text-sm">We don't settle for good. We strive for state-of-the-art in everything we do.</p>
              </ScrollAnimation>
           </div>
        </div>
      </section>
      
      {/* Team Image Placeholder */}
      <section className="py-20">
         <div className="container mx-auto px-4">
            <ScrollAnimation className="aspect-video w-full rounded-[3rem] overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950" />
               <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                  <h2 className="text-4xl md:text-6xl font-black text-white/20 uppercase tracking-tighter">The NovaSoft Ecosystem</h2>
               </div>
            </ScrollAnimation>
         </div>
      </section>
    </div>
  )
}
