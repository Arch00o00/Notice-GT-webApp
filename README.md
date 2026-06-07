# Diario Digital - Aplicación de Noticias

Esta es una aplicación web moderna para un Diario Digital construida con **Next.js**, **Prisma** y **Tailwind CSS**.

## 🚀 Funcionalidades

- **Gestión de artículos**: Panel administrativo para redactar, editar y publicar noticias.
- **Categorías**: Organización por temas (Política, Deportes, Tecnología, Cultura).
- **SEO Ready**: Renderizado del lado del servidor (SSR) para indexación en buscadores.
- **Modo Oscuro/Claro**: Interfaz adaptable a las preferencias del usuario.
- **Resumen por IA**: Espacio dedicado para resúmenes automáticos en cada noticia.
- **Ticker de última hora**: Animación con las noticias más recientes en la portada.

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4.
- **Backend**: Next.js API Routes.
- **Base de Datos**: SQLite (gestionado con Prisma ORM).
- **Iconos**: Lucide React.
- **Temas**: Next Themes.

## 📦 Instalación y Configuración

Sigue estos pasos para poner en marcha el proyecto localmente:

### 1. Clonar e Instalar Dependencias
```bash
# Instalar todos los paquetes necesarios
npm install
```

### 2. Configurar la Base de Datos (Prisma)
El proyecto utiliza SQLite por defecto para facilitar el desarrollo sin servidores externos.
```bash
# Generar el cliente de Prisma
npx prisma generate

# Crear la base de datos y aplicar el esquema
npx prisma db push

# (Opcional) Poblar la base de datos con datos de prueba
node prisma/seed.js
```

### 3. Iniciar el Servidor de Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

## 📂 Estructura del Proyecto

- `src/app`: Rutas de la aplicación (Home, Artículos, Categorías, Admin y API).
- `src/components`: Componentes de UI reutilizables (Navbar, Footer, ArticleCard).
- `src/lib`: Configuraciones (Prisma Client).
- `prisma/`: Esquema de la base de datos y script de semilla.

## 📝 Notas de Diseño
- Se ha priorizado un diseño limpio y profesional, típico de medios de comunicación.
- El panel de administración (`/admin`) permite gestionar el contenido de forma visual sin necesidad de tocar la base de datos directamente.
