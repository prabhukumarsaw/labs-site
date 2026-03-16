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
    <div className="container mx-auto px-4 py-20">
      <ScrollAnimation className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-8">Latest Insights</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Thought leadership and news from our expert engineering teams.
        </p>
      </ScrollAnimation>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.length > 0 ? (
          posts.map((post, i) => (
            <ScrollAnimation key={post.id} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="aspect-[16/10] w-full bg-muted rounded-[2rem] overflow-hidden mb-8 relative">
                   {post.image ? (
                     <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   ) : (
                     <div className="w-full h-full bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center">
                        <span className="text-4xl font-bold opacity-10">BLOG</span>
                     </div>
                   )}
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.createdAt).toLocaleDateString()}</span>
                    <span className="flex items-center gap-1.5"><Eye className="w-4 h-4" /> {post.viewCount} Views</span>
                  </div>
                  <h2 className="text-3xl font-bold leading-tight group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground line-clamp-2 text-lg leading-relaxed">
                     {post.content.replace(/<[^>]*>?/gm, "")}
                  </p>
                </div>
              </Link>
            </ScrollAnimation>
          ))
        ) : (
          <div className="col-span-full py-40 text-center">
             <p className="text-2xl text-muted-foreground font-light">The journal is currently empty. Revisit soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
