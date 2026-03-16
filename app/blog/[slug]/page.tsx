import { prisma } from "@/lib/db"
import { notFound } from "next/navigation"
import { ScrollAnimation } from "@/components/scroll-animation"
import { LikeButton } from "@/components/like-button"
import { incrementPostView } from "@/lib/actions"
import { ArrowLeft, Calendar, User } from "lucide-react"
import Link from "next/link"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug } })
  if (!post) return { title: "Post Not Found" }
  
  return {
    title: post.title,
    description: post.content.substring(0, 160).replace(/<[^>]*>?/gm, ""),
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { author: true }
  })

  if (!post) notFound()

  // Increment view count
  await incrementPostView(post.id)

  return (
    <div className="bg-[#f2e9e1] dark:bg-background min-h-screen text-slate-900 dark:text-slate-100">
      {/* Immersive Hero */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {post.image ? (
            <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale brightness-50" />
          ) : (
            <div className="w-full h-full bg-slate-200 dark:bg-slate-900" />
          )}
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container mx-auto px-6 lg:px-20 z-10 text-center text-white">
          <ScrollAnimation>
            <div className="flex items-center justify-center gap-4 mb-10 opacity-60">
               <span className="text-[10px] uppercase font-bold tracking-[0.5em]">{new Date(post.createdAt).toLocaleDateString("en-US", { month: 'long', year: 'numeric' })}</span>
               <div className="w-8 h-px bg-white/30" />
               <span className="text-[10px] uppercase font-bold tracking-[0.5em]">Selected Journal</span>
            </div>
            <h1 className="text-5xl md:text-[10rem] font-serif italic tracking-tighter mb-12 leading-none drop-shadow-2xl">
              {post.title}
            </h1>
          </ScrollAnimation>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#f2e9e1] dark:from-background to-transparent" />
      </section>

      <article className="container mx-auto px-6 lg:px-20 -mt-20 relative z-10 pb-40">
        <div className="max-w-4xl mx-auto bg-[#f8f2ed] dark:bg-slate-900/40 backdrop-blur-xl p-10 lg:p-24 border border-white/10 shadow-2xl">
          <ScrollAnimation className="mb-20">
            <div className="flex items-center gap-6 pb-12 border-b border-black/5 dark:border-white/5">
              <div className="w-16 h-16 rounded-full bg-slate-900 dark:bg-slate-100 flex items-center justify-center text-white dark:text-black shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Written by</span>
                <span className="text-2xl font-serif italic">{post.author.name || "Design Collective"}</span>
              </div>
              <div className="ml-auto">
                 <LikeButton id={post.id} initialLikes={post.likes} type="post" />
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation>
            <div 
              className="prose prose-lg dark:prose-invert prose-slate max-w-none 
                prose-headings:font-serif prose-headings:italic prose-headings:font-normal prose-headings:tracking-tight
                text-xl leading-[1.8] text-slate-700 dark:text-slate-400 font-light"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </ScrollAnimation>

          <div className="mt-32 pt-16 border-t border-black/5 dark:border-white/5 flex flex-col items-center gap-10">
             <ScrollAnimation className="text-center">
                <h3 className="text-[10px] uppercase font-bold tracking-[0.4em] mb-6 opacity-40">End of Chapter</h3>
                <Link href="/blog" className="text-3xl font-serif italic hover:translate-x-4 transition-transform inline-flex items-center gap-4 group">
                  <ArrowLeft className="w-6 h-6 group-hover:-translate-x-2 transition-transform" /> 
                  Back to Journal
                </Link>
             </ScrollAnimation>
          </div>
        </div>
      </article>
    </div>
  )
}
