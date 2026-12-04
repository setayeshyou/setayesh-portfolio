# Setayesh · Personal Portfolio

A Next.js App Router portfolio with English and Persian content, RTL layout, project dialogs, and static export.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` to generate the production site in `out/`. Serve that directory with any static web server.

## Update content

- Edit `app/content.ts` to change the bilingual skills, project records, and experience. Set a project’s optional `github` or `outcome` after confirming the information.
- Use `institution`, `dates`, and `outcomes` for verified experience details.
- Fill in `profile.github`, `profile.linkedin`, and `profile.email` with actual destinations. The validated form opens a draft in the visitor’s email app once an address is configured. It does not claim delivery. The optional `profile.cv` overrides the prebuilt downloadable language-specific HTML résumés.
- Theme tokens and responsive rules are in `app/style.css`.

## Visual assets

The hero uses the shared programmer illustration, with the displayed badge name set in the page markup. The six project photos are optimized WebP assets. The project covers use cropped Wikimedia Commons photographs. See `public/image-credits.html` for credit and license details.

Set NEXT_PUBLIC_SITE_URL to the deployed origin before building to enable the Open Graph preview image.
