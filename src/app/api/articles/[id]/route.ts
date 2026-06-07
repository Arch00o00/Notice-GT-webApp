import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const article = await prisma.article.findUnique({
      where: { id: id },
      include: {
        author: { select: { name: true } },
        category: true,
        comments: {
          include: { author: { select: { name: true } } },
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    }

    return NextResponse.json(article)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching article' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const article = await prisma.article.update({
      where: { id: id },
      data: body
    })

    return NextResponse.json(article)
  } catch (error) {
    return NextResponse.json({ error: 'Error updating article' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.article.delete({
      where: { id: id }
    })

    return NextResponse.json({ message: 'Article deleted' })
  } catch (error) {
    return NextResponse.json({ error: 'Error deleting article' }, { status: 500 })
  }
}
