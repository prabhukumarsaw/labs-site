import { prisma } from "@/lib/db"
import { ScrollAnimation } from "@/components/scroll-animation"
import Link from "next/link"
import { Eye, Calendar } from "lucide-react"

export const metadata = {
  title: "Blog",
  description: "Read our latest insights, news, and updates from the world of software development.",
}

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="bg-[#f2e9e1] dark:bg-background min-h-screen text-slate-900 dark:text-slate-100">
      <div className="container mx-auto px-6 lg:px-20 py-40">
        <ScrollAnimation className="mb-32">
          <h4 className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Journal</h4>
          <h1 className="text-5xl md:text-9xl font-serif italic tracking-tighter mb-12 leading-none">
            Reflections on <br/>Modern Architecture.
          </h1>
          <div className="w-40 h-px bg-slate-900/10 dark:bg-slate-100/10" />
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-900/5 dark:border-slate-100/5">
          {posts.length > 0 ? (
            posts.map((post, i) => (
              <ScrollAnimation 
                key={post.id} 
                delay={i * 0.1}
                className="group border-r border-b border-slate-900/5 dark:border-slate-100/5 hover:bg-slate-900/[0.02] dark:hover:bg-slate-100/[0.02] transition-colors duration-500"
              >
                <Link href={`/blog/${post.slug}`} className="block p-10 lg:p-16 h-full flex flex-col">
                  <div className="aspect-[4/5] w-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-12 relative">
                     {post.image ? (
                       <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
                     ) : (
                       <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                          <span className="text-sm font-serif italic opacity-20">No Visual</span>
                       </div>
                     )}
                     <div className="absolute inset-0 bg-black/5" />
                  </div>
                  
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-widest opacity-40 mb-6">
                        <span>{new Date(post.createdAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                        <div className="w-4 h-px bg-slate-900/20 dark:bg-slate-100/20" />
                        <span>{post.viewCount} Reads</span>
                      </div>
                      <h2 className="text-3xl lg:text-4xl font-serif leading-[1.1] mb-6 tracking-tight group-hover:translate-x-2 transition-transform duration-500">
                        {post.title}
                      </h2>
                    </div>
                    <div className="pt-8 border-t border-slate-900/5 dark:border-slate-100/5 flex justify-between items-center group-hover:border-slate-900/20 dark:group-hover:border-slate-100/20 transition-colors">
                       <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Read Article</span>
                       <div className="w-8 h-8 flex items-center justify-center border border-slate-900/10 dark:border-slate-100/10 rounded-full group-hover:bg-slate-900 dark:group-hover:bg-slate-100 group-hover:text-white dark:group-hover:text-black transition-all">
                          <Eye className="w-3 h-3" />
                       </div>
                    </div>
                  </div>
                </Link>
              </ScrollAnimation>
            ))
          ) : (
            <div className="col-span-full py-60 text-center opacity-40">
               <p className="text-4xl font-serif italic">The journal is silent.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
