import Link from 'next/link'
import Image from 'next/image'

interface ArticleCardProps {
  id: string
  title: string
  summary: string | null
  image: string | null
  category: { name: string, slug: string }
  author: { name: string | null }
  createdAt: string
  slug: string
  featured?: boolean
}

export function ArticleCard({
  title,
  summary,
  image,
  category,
  author,
  createdAt,
  slug,
  featured
}: ArticleCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  if (featured) {
    return (
      <Link href={`/articulo/${slug}`} className="group relative block overflow-hidden rounded-lg border bg-card">
        <div className="aspect-[21/9] w-full overflow-hidden">
          <img
            src={image || 'https://images.unsplash.com/photo-1504711432869-efd597cdd0bf?q=80&w=2070&auto=format&fit=crop'}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
          <span className="mb-2 w-fit rounded bg-primary px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            {category.name}
          </span>
          <h2 className="mb-2 text-2xl md:text-4xl font-bold leading-tight group-hover:underline underline-offset-4 decoration-primary">
            {title}
          </h2>
          <p className="mb-4 line-clamp-2 max-w-2xl text-gray-200">
            {summary}
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <span>{author.name}</span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/articulo/${slug}`} className="group flex flex-col gap-3 rounded-lg border bg-card p-3 transition-colors hover:bg-accent/50">
      <div className="aspect-video w-full overflow-hidden rounded-md bg-muted">
        <img
          src={image || 'https://images.unsplash.com/photo-1504711432869-efd597cdd0bf?q=80&w=2070&auto=format&fit=crop'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col flex-1">
        <span className="mb-1 text-xs font-bold uppercase tracking-wider text-primary">
          {category.name}
        </span>
        <h3 className="mb-2 text-lg font-bold leading-tight group-hover:underline underline-offset-4 decoration-primary">
          {title}
        </h3>
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {summary}
        </p>
        <div className="mt-auto flex items-center gap-2 text-xs text-muted-foreground">
          <span>{author.name}</span>
          <span>•</span>
          <span>{formattedDate}</span>
        </div>
      </div>
    </Link>
  )
}
