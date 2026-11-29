# Venuelink Website

Marketing site for Venuelink, an event and venue booking platform. Static HTML, CSS and JavaScript, no build step.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| How It Works | `how-it-works.html` |
| Venues | `venues.html` |
| For Organizers | `organizers.html` |
| For Venues | `for-venues.html` |
| Assist | `assist.html` |

## Run locally

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open http://localhost:5173.

## Stack

- `styles.css` holds the brand tokens and core components, and `pages.css` holds the inner-page layouts
- `main.js` handles motion and interactions on every page (GSAP, ScrollTrigger and Lenis from CDN)
- `assets/` holds the favicon and the lens mask

## Placeholders

- Photos are temporary Unsplash images, linked rather than stored here. Replace them with real venue photography.
- Inter Tight stands in for the brand typeface Fluent.
- Venue names, people and quotes are mockup placeholders.
