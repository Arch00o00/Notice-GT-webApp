const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@diario.com' },
    update: {},
    create: {
      email: 'admin@diario.com',
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  const editor = await prisma.user.upsert({
    where: { email: 'editor@diario.com' },
    update: {},
    create: {
      email: 'editor@diario.com',
      name: 'Editor User',
      role: 'EDITOR',
    },
  })

  const categories = [
    { name: 'Política', slug: 'politica' },
    { name: 'Deportes', slug: 'deportes' },
    { name: 'Tecnología', slug: 'tecnologia' },
    { name: 'Cultura', slug: 'cultura' },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
  }

  const techCat = await prisma.category.findUnique({ where: { slug: 'tecnologia' } })

  await prisma.article.upsert({
    where: { slug: 'nueva-era-ia' },
    update: {},
    create: {
      title: 'La nueva era de la IA',
      slug: 'nueva-era-ia',
      content: 'Contenido extenso sobre la inteligencia artificial...',
      summary: 'Resumen de la IA',
      published: true,
      featured: true,
      authorId: editor.id,
      categoryId: techCat.id,
    },
  })

  console.log('Seed completed')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
