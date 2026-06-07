import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Calendar, User, Tag, Sparkles } from "lucide-react";

async function getArticle(slug: string) {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: { select: { name: true } },
      category: true,
    },
  });

  if (!article) return null;
  return article;
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const formattedDate = new Date(article.createdAt).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-4xl">
        <header className="mb-10 text-center">
          <div className="flex justify-center gap-4 mb-4">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {article.category.name}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{article.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{formattedDate}</span>
            </div>
          </div>
        </header>

        <div className="aspect-[21/9] w-full overflow-hidden rounded-2xl mb-10 shadow-2xl">
          <img
            src={article.image || 'https://images.unsplash.com/photo-1504711432869-efd597cdd0bf?q=80&w=2070&auto=format&fit=crop'}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* AI Summary Box */}
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border-l-4 border-primary p-6 rounded-r-lg mb-10">
          <div className="flex items-center gap-2 mb-3 text-primary font-bold uppercase tracking-tighter text-sm">
            <Sparkles className="h-4 w-4" />
            <span>Resumen Generado por IA</span>
          </div>
          <p className="italic text-lg text-foreground/80 leading-relaxed">
            {article.summary || "No hay resumen disponible para este artículo."}
          </p>
        </div>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          {article.content.split('\n').map((paragraph, i) => (
            <p key={i} className="mb-6 leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </article>

        <footer className="mt-16 pt-8 border-t">
          <div className="flex items-center gap-4">
            <Tag className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">Categoría:</span>
            <span className="text-sm bg-accent px-2 py-1 rounded">{article.category.name}</span>
          </div>
        </footer>
      </main>

      <Footer />
    </div>
  );
}
