# Analytics setup — Umami + Microsoft Clarity

This project is already prepared for Umami and Microsoft Clarity.

## 1. Create your `.env`

Copy the example file:

```bash
cp .env.example .env
```

Then replace the values:

```env
PUBLIC_UMAMI_SCRIPT_SRC=https://cloud.umami.is/script.js
PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
PUBLIC_UMAMI_DOMAINS=cv.cristiantortoza.com
PUBLIC_CLARITY_PROJECT_ID=your-clarity-project-id
PUBLIC_ANALYTICS_DEV=false
```

## 2. Local testing

By default, analytics is only loaded in production builds.

If you want to test on localhost, set:

```env
PUBLIC_ANALYTICS_DEV=true
```

Then run:

```bash
bun dev
```

Open the browser devtools and check the Network tab for:

- `cloud.umami.is/script.js`
- `clarity.ms/tag/...`

## 3. Vercel environment variables

In Vercel, add these variables under:

Project → Settings → Environment Variables

Required variables:

```env
PUBLIC_UMAMI_SCRIPT_SRC=https://cloud.umami.is/script.js
PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-id
PUBLIC_UMAMI_DOMAINS=cv.cristiantortoza.com
PUBLIC_CLARITY_PROJECT_ID=your-clarity-project-id
```

Do not enable `PUBLIC_ANALYTICS_DEV` in Vercel unless you specifically want to force analytics in non-production preview deployments.

## 4. Tracked events

Umami pageviews are tracked by the Umami script.

The project also includes custom click events via `data-umami-event` and Clarity custom events through `window.cvTrackEvent()`.

Tracked events include:

- Navigation clicks: experience, case studies, stack, AI summary, portfolio
- Case study opens: `case_open_<slug>`
- External project visits: `project_visit_<slug>`
- Portfolio CTA clicks
- Email and phone clicks
- GitHub, LinkedIn and CV URL clicks

## 5. Privacy note

This project does not add hidden tracking copy or hidden prompts. Analytics is only used to understand whether recruiters, hiring managers or AI-assisted review flows are actually opening the page, visiting case studies and clicking verification links.
