# FUTURE_FS_03 — Mlima Café · Local Business Website

> Task 3 submission for the **Future Interns — Full Stack Web Development** internship.

A production-shaped marketing website for **Mlima Café**, a neighbourhood café in Masaki, Dar es Salaam. The site is built to do one job well: turn first-time visitors into walk-ins and reservations, then keep regulars coming back.

**Live pitch:** see [`PITCH.md`](./PITCH.md) for how this site moves the business.

---

## What's in the site

| Page         | Why it exists                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| **Home**     | Hero, three pillars (coffee / brunch / Friday acoustic nights), values, social proof, visit CTA.               |
| **Menu**     | Categorised, mobile-friendly menu with prices in TSh. Allergen line at the bottom.                             |
| **About**    | Origin story (roastery → café), principles, private-events block.                                              |
| **Gallery**  | Lightbox photo grid showing the room, food, and people.                                                        |
| **Contact**  | Reservation form that opens a pre-filled WhatsApp message; phone / email / hours / OpenStreetMap embed.        |

The reservation form is wired to WhatsApp Business today so it works for a real owner from day one. In production it would also POST the lead into the FUTURE_FS_02 Mini CRM (`POST /api/leads`) — see PITCH.md.

## Tech Stack

| Layer    | Tech                                                       |
| -------- | ---------------------------------------------------------- |
| UI       | React 18 + Vite                                            |
| Styling  | Tailwind CSS (warm cream / coffee / terracotta palette)    |
| Routing  | React Router v6                                            |
| Motion   | Framer Motion                                              |
| Icons    | react-icons (Feather)                                      |
| Fonts    | Inter + Fraunces (Google Fonts)                            |
| Map      | OpenStreetMap embed (no API key required)                  |

## SEO & quality

- Semantic HTML, single `<h1>` per page, descriptive alt text.
- Open Graph / Twitter / theme-color meta tags in `index.html`.
- Inline SVG favicon (no extra request).
- Lazy-loaded gallery + hero is `loading="eager"`.
- Lighthouse-friendly: no client-side data fetching, small JS bundle (~100 kB gzipped).

## Getting Started

```bash
npm install
npm run dev           # → http://localhost:5175
npm run build         # → dist/  (static, deploy anywhere)
npm run preview       # serve the production build locally
```

## Customising for a real owner

Everything that's content lives in one file: [`src/data/site.js`](./src/data/site.js).

- Business name, address, phone, email, hours, socials
- Featured items (3 hero cards)
- Full menu (4 sections, easily editable)
- Gallery image URLs
- Testimonials
- Values

Drop in a real WhatsApp number under `business.socials.whatsapp` and reservation requests start working in seconds.

## Deployment

The site is a static React build — deploy `dist/` to Vercel, Netlify, Cloudflare Pages or GitHub Pages. No backend needed for the marketing site itself. Point the domain at it and you're live.

## Submission

- Track code: **FS**
- Repository name: `FUTURE_FS_03`
- Deliverables: this website (live + GitHub) + [`PITCH.md`](./PITCH.md).

## Author

**Edmund Rwegasira** — Full Stack Web Development Intern @ Future Interns
