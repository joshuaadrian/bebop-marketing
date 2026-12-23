# Bebop marketing site

Single-page static site for [bebopmusicplayer.com](https://bebopmusicplayer.com), built with Next.js (App Router, TypeScript) and exported to `out/` for Cloudflare Pages.

Everything lives on `/` as sections: `#hero`, `#features`, `#download`, `#support`, and `#privacy`. Unknown paths show the 404 page.

## Develop

Requires Node 20.9 or newer (22 is pinned in `.node-version`).

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build          # writes out/
npx serve out -l 4321  # http://localhost:4321
```

## Where things are

- `app/globals.css` — brand tokens (colors, fonts, spacing). Restyle here first.
- `app/components/` — nav, hero, features, download placeholder, support, privacy, footer.
- `app/components/content.ts` — feature copy and the privacy policy text.
- `app/layout.tsx` — metadata, Open Graph, favicon, and the loading screen.
- `app/components/LoadingScreen.tsx` — quick startup overlay matching the app's `LibraryLoadingView` (CSS only; hides itself without JavaScript).
- `public/fonts/` — self-hosted Special Gothic Condensed One and Azeret Mono Light.
- `public/images/` — `bebop-mark.svg`, app icon, Open Graph image.

## Deploy (Cloudflare Pages)

Project `bebop-marketing`, connected to `joshuaadrian/bebop-marketing`:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `out` |
| Node version | `NODE_VERSION=22` (or the committed `.node-version`) |

Pushes to `main` deploy production. Do not push until Joshua says ship.

`wrangler.toml` sets `pages_build_output_dir = "out"` for direct uploads (`npx wrangler pages deploy`), which are not the normal path.
