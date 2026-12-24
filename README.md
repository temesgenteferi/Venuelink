# Venuelink Website

Marketing site for Venuelink, an event and venue booking platform. Built with Next.js and TypeScript.

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| How It Works | `/how-it-works` |
| Find a Venue | `/venues` (`/organizers` redirects here) |
| For Venues | `/for-venues` |
| Assist | `/assist` |

## Run locally

```powershell
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

- `src/app/(site)` holds the pages, sharing one layout with the header, scroll menu and footer
- `src/components/sections` holds page sections, `src/components/ui` the smaller brand components
- `src/lib/content.ts` holds the site copy and sample venue data
- `src/styles/tokens.css` holds the brand tokens from the Venuelink Design System
- `public/images` holds the photography, `public/brand` the logos and crossing lines

## Placeholders

- Venue listings, people and quotes are sample content for layout. Replace them before launch.
- The event brief form on Assist (`/assist#describe`) sends to the team inbox through Web3Forms. Settings are in `src/lib/forms.ts`.

## Deploy (Cloudflare Pages)

The site is a static export: `npm run build` writes plain HTML, CSS and JS to `out/`, and the `venue-link` Pages project serves those files at https://venue-link.pages.dev. There is no server. Every push to `main` deploys. The settings live in the Cloudflare dashboard:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | 20 or newer |

- `public/_redirects` sends the old `/organizers` page to `/venues`. Cloudflare reads it from `out/`.
- Images are served as they are, so keep photos in `public/images` sized for the web (about 1200px wide, WebP).
