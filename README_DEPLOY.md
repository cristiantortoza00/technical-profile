# Deploy en Vercel con cv.cristiantortoza.com

## 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial AI recruiter technical profile"
git branch -M main
git remote add origin <TU_REPO>
git push -u origin main
```

## 2. Crear proyecto en Vercel

- Importar el repo.
- Framework preset: Astro.
- Install command: `bun install`.
- Build command: `bun run build`.
- Output directory: `dist`.

## 3. Dominio recomendado

Asignar:

```txt
cv.cristiantortoza.com
```

En el DNS del dominio principal, crear el registro que Vercel indique para el subdominio `cv`.

## 4. Rutas importantes después del deploy

```txt
https://cv.cristiantortoza.com/
https://cv.cristiantortoza.com/profile.json
https://cv.cristiantortoza.com/ai-profile.json
https://cv.cristiantortoza.com/sitemap.xml
```

## 5. Link recomendado en el CV PDF

```txt
Perfil técnico extendido: https://cv.cristiantortoza.com/
Portfolio visual premium: https://cristiantortoza.com
```

## Analytics environment variables

Before deploying, create the Umami website and Microsoft Clarity project, then add these variables in Vercel:

```env
PUBLIC_UMAMI_SCRIPT_SRC=https://cloud.umami.is/script.js
PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
PUBLIC_UMAMI_DOMAINS=cv.cristiantortoza.com
PUBLIC_CLARITY_PROJECT_ID=your-clarity-project-id
```

The analytics component is loaded in `src/layouts/CVLayout.astro` through `src/components/cv/Analytics.astro`.

To test events locally, temporarily add:

```env
PUBLIC_ANALYTICS_DEV=true
```

Then open `/analytics-test`.
