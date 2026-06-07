import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ArticleCard } from "@/components/article/article-card";
import { prisma } from "@/lib/prisma";

async function getArticles() {
  return await prisma.article.findMany({
    where: { published: true },
    include: {
      author: { select: { name: true } },
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export default async function Home() {
  const articles = await getArticles();
  const featuredArticle = articles.find((a) => a.featured);
  const otherArticles = articles.filter((a) => a.id !== featuredArticle?.id);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Ticker de última hora - Simulado */}
        <div className="mb-8 overflow-hidden bg-primary/10 border-y py-2">
          <div className="flex animate-marquee whitespace-nowrap gap-8 items-center text-sm font-bold">
            <span className="text-primary uppercase tracking-widest">Última Hora:</span>
            <span>Nueva IA revoluciona el mercado tecnológico</span>
            <span>•</span>
            <span>Resultados de las elecciones locales mañana</span>
            <span>•</span>
            <span>El equipo nacional gana el campeonato mundial de fútbol</span>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            {featuredArticle && (
              <ArticleCard
                {...featuredArticle}
                featured
                createdAt={featuredArticle.createdAt.toISOString()}
              />
            )}

            <div className="border-t pt-8">
              <h2 className="text-2xl font-bold mb-6 border-l-4 border-primary pl-4 uppercase tracking-tight">
                Noticias Recientes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {otherArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    {...article}
                    createdAt={article.createdAt.toISOString()}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Más Leídos</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <span className="text-4xl font-black text-primary/20 group-hover:text-primary transition-colors">0{i}</span>
                    <div>
                      <p className="font-bold text-sm group-hover:underline line-clamp-2">
                        {i === 1 ? "La economía global ante nuevos retos climáticos" : i === 2 ? "Descubren nueva especie en la selva amazónica" : "Avances en la medicina regenerativa"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-primary p-8 text-primary-foreground">
              <h3 className="text-2xl font-bold mb-2">Suscríbete</h3>
              <p className="mb-4 text-sm opacity-90">Recibe las noticias más importantes directamente en tu correo.</p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full px-4 py-2 rounded bg-white/10 border border-white/20 placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="w-full bg-white text-primary font-bold py-2 rounded hover:bg-white/90 transition-colors">
                  Unirse
                </button>
              </form>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </div>
  );
}
