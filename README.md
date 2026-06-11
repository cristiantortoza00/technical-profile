# Cristian Tortoza — AI / Recruiter Technical Profile

Proyecto Astro estático para `cv.cristiantortoza.com`, optimizado para:

- reclutadores humanos;
- hiring managers técnicos;
- lectura asistida por IA / ATS;
- casos de estudio profundos;
- JSON-LD y endpoints JSON públicos.

## Stack

- Astro
- TypeScript
- Content Collections
- CSS editorial custom
- Bun como package manager

## Comandos

```bash
bun install
bun dev
bun run build
bun run preview
```

## Rutas principales

```txt
/cv
/cases/mundifigus
/cases/little-memories
/cases/nestienda-flufy
/cases/jedify
/cases/nesduel
/cases/nes-consulting
/cases/nesbytes
/profile.json
/ai-profile.json
/sitemap.xml
/robots.txt
```

## Filosofía de contenido

La página está escrita en español, pero los bloques `AI / ATS Extraction Helper` están en inglés para facilitar extracción por herramientas de screening asistidas por IA.

No se usa texto oculto ni instrucciones manipulativas. La sección AI es visible, factual y verificable.

## Analytics included

This version includes Umami and Microsoft Clarity integration through environment variables.

Read `README_ANALYTICS.md` before deployment.

Quick setup:

```bash
cp .env.example .env
```

Then add your real IDs:

```env
PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
PUBLIC_CLARITY_PROJECT_ID=your-clarity-project-id
```

For local analytics testing, set:

```env
PUBLIC_ANALYTICS_DEV=true
```

Then visit:

```txt
http://localhost:4321/analytics-test
```
