"use server"

import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"

export async function incrementProductView(id: string) {
  await prisma.product.update({
    where: { id },
    data: { viewCount: { increment: 1 } },
  })
}

export async function likeProduct(id: string) {
  await prisma.product.update({
    where: { id },
    data: { likes: { increment: 1 } },
  })
  revalidatePath(`/products/${id}`)
}

export async function incrementPostView(id: string) {
  await prisma.post.update({
    where: { id },
    data: { viewCount: { increment: 1 } },
  })
}

export async function likePost(id: string) {
  await prisma.post.update({
    where: { id },
    data: { likes: { increment: 1 } },
  })
  revalidatePath(`/blog/${id}`)
}

export async function submitContactForm(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  await prisma.contactMessage.create({
    data: { name, email, message },
  })
}
