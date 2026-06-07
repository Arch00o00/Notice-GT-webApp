import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ArticleCard } from "@/components/article/article-card";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

async function getCategoryData(slug: string) {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      articles: {
        where: { published: true },
        include: {
          author: { select: { name: true } },
          category: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!category) return null;
  return category;
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryData(slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-black uppercase tracking-tighter border-b-8 border-primary w-fit pb-2">
            {category.name}
          </h1>
          <p className="mt-4 text-muted-foreground">
            Explora las últimas noticias sobre {category.name.toLowerCase()} en nuestro portal.
          </p>
        </header>

        {category.articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.articles.map((article) => (
              <ArticleCard
                key={article.id}
                {...article}
                createdAt={article.createdAt.toISOString()}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border rounded-lg bg-accent/20">
            <h2 className="text-2xl font-bold">No hay artículos en esta categoría todavía.</h2>
            <p className="text-muted-foreground mt-2">Estamos trabajando para traerte la mejor información.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
