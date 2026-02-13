'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User, Tag } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import {
  Post,
  User as UserType,
  Category,
  Image as ImageType,
} from '@prisma/client'
import { getOptimizedImageUrl } from '@/lib/cloudinary.utils'
import { useRouter } from 'next/navigation'

interface PostCardProps {
  post: Post & {
    author: Pick<UserType, 'id' | 'name' | 'profileImage'>
    bannerImage: ImageType | null
    categories: Category[]
  }
}

export default function PostCard({ post }: PostCardProps) {
  const router = useRouter()

  const imageUrl = post.bannerImage?.url
    ? getOptimizedImageUrl(post.bannerImage.url, 400, 250)
    : null

  return (
    <article
      itemScope
      itemType="https://schema.org/BlogPosting"
      onClick={() => router.push(`/blog/${post.slug}`)}
      className="group cursor-pointer relative flex h-full flex-col overflow-hidden rounded-2xl bg-card elev-sm ui-transition hover:-translate-y-1 hover:elev-lg"
    >
      {/* top gradient accent */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500" />

      {/* Image */}
      {imageUrl && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={post.bannerImage?.altText || post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/10 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">

        {/* Categories */}
        <div className="mb-4 flex flex-wrap gap-2">
          {post.categories.slice(0, 2).map(category => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="
                inline-flex items-center gap-1.5
                rounded-full px-3 py-1
                text-xs font-medium
                bg-indigo-50 text-indigo-700
                hover:bg-indigo-100
                ui-transition
              "
            >
              <Tag className="h-3 w-3" />
              {category.name}
            </Link>
          ))}

          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            <time
              itemProp="datePublished"
              dateTime={post.publishedAt?.toISOString()}
            >
              {post.publishedAt
                ? formatDate(post.publishedAt)
                : 'Draft'}
            </time>
          </div>
        </div>

        {/* Title */}
        <h3 className="mb-3 text-xl font-bold leading-snug text-fg">
          {post.title}
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
            {post.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="mt-auto flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              <span itemProp="author">{post.author.name}</span>
              <span className="font-medium">{post.author.name}</span>
            </div>
          </div>
        </div>

      </div>
    </article>
  )
}
