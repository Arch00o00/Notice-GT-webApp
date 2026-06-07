import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const search = searchParams.get('search')

  try {
    const articles = await prisma.article.findMany({
      where: {
        published: true,
        AND: [
          category ? { category: { slug: category } } : {},
          search ? {
            OR: [
              { title: { contains: search } },
              { content: { contains: search } },
            ]
          } : {},
        ]
      },
      include: {
        author: {
          select: { name: true }
        },
        category: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(articles)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching articles' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, slug, content, summary, image, authorId, categoryId } = body

    const article = await prisma.article.create({
      data: {
        title,
        slug,
        content,
        summary,
        image,
        authorId,
        categoryId,
        published: true // Default to true for now for easy testing
      }
    })

    return NextResponse.json(article, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Error creating article' }, { status: 500 })
  }
}
