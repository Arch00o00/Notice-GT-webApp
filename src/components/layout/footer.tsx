import Link from 'next/link'
import { Newspaper, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <Newspaper className="h-6 w-6 text-primary" />
              <span>DIARIO DIGITAL</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Tu fuente independiente de noticias verificadas. Comprometidos con la verdad y la objetividad.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Secciones</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/categoria/politica" className="hover:text-primary transition-colors">Política</Link></li>
              <li><Link href="/categoria/deportes" className="hover:text-primary transition-colors">Deportes</Link></li>
              <li><Link href="/categoria/tecnologia" className="hover:text-primary transition-colors">Tecnología</Link></li>
              <li><Link href="/categoria/cultura" className="hover:text-primary transition-colors">Cultura</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Empresa</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Sobre Nosotros</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contacto</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Publicidad</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Términos de Uso</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <Link href="#" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground transition-all">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Diario Digital. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
