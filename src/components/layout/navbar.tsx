'use client'

import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { Search, Menu, Newspaper } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
              <Newspaper className="h-8 w-8 text-primary" />
              <span>DIARIO<span className="text-primary font-light">DIGITAL</span></span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/categoria/politica" className="text-sm font-medium hover:text-primary">Política</Link>
            <Link href="/categoria/deportes" className="text-sm font-medium hover:text-primary">Deportes</Link>
            <Link href="/categoria/tecnologia" className="text-sm font-medium hover:text-primary">Tecnología</Link>
            <Link href="/categoria/cultura" className="text-sm font-medium hover:text-primary">Cultura</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-accent rounded-md">
              <Search className="h-5 w-5" />
            </button>
            <ThemeToggle />
            <Link href="/admin" className="hidden sm:block text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:opacity-90 transition-opacity">
              Publicar
            </Link>
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t p-4 flex flex-col gap-4 bg-background">
          <Link href="/categoria/politica" className="text-lg font-medium">Política</Link>
          <Link href="/categoria/deportes" className="text-lg font-medium">Deportes</Link>
          <Link href="/categoria/tecnologia" className="text-lg font-medium">Tecnología</Link>
          <Link href="/categoria/cultura" className="text-lg font-medium">Cultura</Link>
          <Link href="/admin" className="text-lg font-medium text-primary">Publicar Noticia</Link>
        </div>
      )}
    </nav>
  )
}
