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
    <article className="container mx-auto px-4 py-20 max-w-4xl">
      <ScrollAnimation>
        <Link href="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-12 transition-colors">
          <ArrowLeft className="mr-2 w-4 h-4" /> Back to Blog
        </Link>
      </ScrollAnimation>

      <ScrollAnimation className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-tight">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-y py-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
              <User className="w-5 h-5" />
            </div>
            <span className="font-medium text-foreground">{post.author.name || "Anonymous"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(post.createdAt).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="ml-auto">
             <LikeButton id={post.id} initialLikes={post.likes} type="post" />
          </div>
        </div>
      </ScrollAnimation>

      {post.image && (
        <ScrollAnimation className="mb-16 aspect-video rounded-3xl overflow-hidden shadow-2xl">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </ScrollAnimation>
      )}

      <ScrollAnimation>
        <div 
          className="prose prose-invert prose-blue max-w-none text-xl leading-relaxed text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </ScrollAnimation>

      <div className="mt-20 pt-10 border-t">
        <ScrollAnimation className="text-center">
           <h3 className="text-2xl font-bold mb-6">Enjoyed this post?</h3>
           <div className="flex justify-center">
             <LikeButton id={post.id} initialLikes={post.likes} type="post" />
           </div>
        </ScrollAnimation>
      </div>
    </article>
  )
}
