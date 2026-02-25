# Portfolio — Claudia Palazón

Portfolio personal como desarrolladora frontend. Incluye secciones de presentación, sobre mí, proyectos (desde GitHub) y formulario de contacto, con soporte bilingüe (EN/ES).

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS 4**, **Shadcn UI** / **Radix UI**
- **Framer Motion** para animaciones
- **Resend** para el envío de emails del formulario de contacto
- **i18n**: rutas por locale (`/en`, `/es`) y redirección por `Accept-Language` en la raíz

## Cómo ejecutar el proyecto

```bash
git clone https://github.com/claudiapalazon/portfolio.git
cd portfolio
npm install
```

Copia las variables de entorno y rellena los valores:

```bash
cp .env.example .env.local
```

Variables de entorno:

- **Proyectos (GitHub)**: `GITHUB_TOKEN` — token de GitHub con permiso `public_repo` para listar repos y lenguajes. Sin él la sección de proyectos puede fallar o tener límites de rate.
- **Formulario de contacto** (opcional): `RESEND_API_KEY`, `CONTACT_EMAIL` y opcionalmente `CONTACT_FROM_EMAIL` (p. ej. `"Portfolio <onboarding@resend.dev>"`).

Luego:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La raíz redirige al locale preferido del navegador (`/en` o `/es`).

Scripts disponibles:

| Comando   | Uso                    |
|----------|------------------------|
| `npm run dev`   | Desarrollo (hot reload) |
| `npm run build` | Build de producción    |
| `npm run start` | Servir build            |
| `npm run lint`  | Linter                  |

## Cómo desarrollo este proyecto

Convenciones y decisiones que uso aquí (y en general en frontend):

- **TypeScript** en todo el código; interfaces para props y datos.
- **Next.js App Router**: páginas en `app/[locale]/`, Server Components por defecto y `"use client"` solo donde hace falta (hooks, eventos, contexto).
- **Nombres de archivos**: `kebab-case` para componentes y directorios (p. ej. `contact-section.tsx`, `hero-section.tsx`).
- **Componentes**: funcionales, export por defecto o nombrado según uso; composición sobre herencia.
- **Estilos**: Tailwind + componentes de Shadcn/Radix; diseño responsive y mobile-first.
- **Estado**: mínimo `useState`/`useEffect`; para estado en URL uso `nuqs` cuando aplica.
- **Rendimiento**: Server Components para datos y listados; lazy/dynamic para lo no crítico; imágenes con `next/image` y tamaños definidos.
- **Accesibilidad**: semántica correcta, labels en formularios, `aria-label` donde aporte.

Estructura relevante del repo:

```
app/
  [locale]/           # Rutas por idioma (en, es)
    page.tsx          # Home
    layout.tsx        # Layout con fuentes y Providers
    projects/[name]/  # Detalle de proyecto
  api/contact/        # API del formulario de contacto
components/           # Componentes en kebab-case
  ui/                 # Primitivas (action-button, toast, tooltip, etc.)
dictionaries/         # Traducciones (en.json, es.json)
lib/                  # i18n, GitHub API, utils
hooks/                # Hooks reutilizables (use-toast, etc.)
proxy.ts             # Redirección de / a /en o /es según idioma (Next.js 16)
```

## Licencia

Proyecto privado. Si quieres reutilizar ideas o fragmentos de código, puedes hacerlo con atribución.
