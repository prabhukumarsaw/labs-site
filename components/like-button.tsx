"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "./ui/button"
import { likeProduct, likePost } from "@/lib/actions"
import { cn } from "@/lib/utils"

interface LikeButtonProps {
  id: string
  initialLikes: number
  type: "product" | "post"
}

export function LikeButton({ id, initialLikes, type }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes)
  const [liked, setLiked] = useState(false)

  const handleLike = async () => {
    if (liked) return
    setLiked(true)
    setLikes(prev => prev + 1)
    
    if (type === "product") {
      await likeProduct(id)
    } else {
      await likePost(id)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn("rounded-full gap-2 transition-all", liked && "text-rose-500 border-rose-500/50 bg-rose-500/5")}
      onClick={handleLike}
      disabled={liked}
    >
      <Heart className={cn("w-4 h-4", liked && "fill-current")} />
      <span>{likes}</span>
    </Button>
  )
}
