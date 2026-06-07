'use client'

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Plus, Save, Trash2, LayoutDashboard } from "lucide-react"

export default function AdminPage() {
  const [articles, setArticles] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [currentArticle, setCurrentArticle] = useState({
    title: '',
    slug: '',
    content: '',
    summary: '',
    categoryId: '',
    authorId: '',
  })
  const [categories, setCategories] = useState([])
  const [users, setUsers] = useState([])

  const router = useRouter()

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    setIsLoading(true)
    try {
      const [artRes, catRes, userRes] = await Promise.all([
        fetch('/api/articles'),
        fetch('/api/categories'),
        fetch('/api/users')
      ])

      const artData = await artRes.json()
      const catData = await catRes.json()
      const userData = await userRes.json()

      setArticles(artData)
      setCategories(catData)
      setUsers(userData)

      // Auto-select first author and category for new articles
      if (userData.length > 0 && catData.length > 0) {
        setCurrentArticle(prev => ({
          ...prev,
          authorId: userData[0].id,
          categoryId: catData[0].id
        }))
      }
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentArticle)
      })

      if (res.ok) {
        alert('Artículo publicado con éxito')
        setIsEditing(false)
        fetchData()
      }
    } catch (error) {
      alert('Error al publicar')
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('¿Seguro que quieres borrar este artículo?')) return

    try {
      await fetch(`/api/articles/${id}`, { method: 'DELETE' })
      fetchData()
    } catch (error) {
      alert('Error al borrar')
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-black uppercase tracking-tight">Panel Editorial</h1>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-full font-bold hover:opacity-90 transition-opacity"
          >
            {isEditing ? 'Volver al listado' : <><Plus className="h-5 w-5" /> Nueva Noticia</>}
          </button>
        </div>

        {isEditing ? (
          <div className="bg-card border rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6 border-b pb-4">Redactar Noticia</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Título</label>
                  <input
                    required
                    value={currentArticle.title}
                    onChange={e => setCurrentArticle({...currentArticle, title: e.target.value, slug: e.target.value.toLowerCase().replace(/ /g, '-')})}
                    className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                    placeholder="Ej: Nuevo descubrimiento en Marte"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Slug (URL)</label>
                  <input
                    required
                    value={currentArticle.slug}
                    onChange={e => setCurrentArticle({...currentArticle, slug: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Categoría</label>
                  <select
                    value={currentArticle.categoryId}
                    onChange={e => setCurrentArticle({...currentArticle, categoryId: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                  >
                    {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Autor</label>
                  <select
                    value={currentArticle.authorId}
                    onChange={e => setCurrentArticle({...currentArticle, authorId: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border bg-background focus:ring-2 focus:ring-primary outline-none"
                  >
                    {users.map((u: any) => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Resumen IA (Opcional)</label>
                <textarea
                  value={currentArticle.summary}
                  onChange={e => setCurrentArticle({...currentArticle, summary: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border bg-background h-20 focus:ring-2 focus:ring-primary outline-none"
                  placeholder="Resumen corto para el Ticker y lista"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Contenido Completo</label>
                <textarea
                  required
                  value={currentArticle.content}
                  onChange={e => setCurrentArticle({...currentArticle, content: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border bg-background h-60 focus:ring-2 focus:ring-primary outline-none font-serif text-lg"
                />
              </div>

              <button type="submit" className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity ml-auto">
                <Save className="h-5 w-5" /> Publicar Noticia
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-muted text-muted-foreground text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Título</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {isLoading ? (
                   <tr><td colSpan={4} className="px-6 py-10 text-center italic">Cargando noticias...</td></tr>
                ) : articles.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-10 text-center italic">No hay noticias publicadas</td></tr>
                ) : articles.map((article: any) => (
                  <tr key={article.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-bold">{article.title}</td>
                    <td className="px-6 py-4">
                      <span className="bg-accent px-2 py-0.5 rounded text-xs">{article.category.name}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(article.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
