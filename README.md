# Shiv Pratap — Developer Portfolio

A clean, fast, fully responsive single-page portfolio for **Shiv Pratap**, Backend Software
Engineer (Java · Spring Boot · Microservices · Kafka · Redis).

Built with **plain HTML, CSS and JavaScript** — zero build step, zero dependencies — so it loads
instantly and deploys free on Vercel (or any static host).

## Highlights

- **Mobile-first & responsive** — single breakpoint-driven layout, hamburger nav on small screens.
- **Dark mode** — respects `prefers-color-scheme` and offers a persistent manual toggle.
- **Accessible** — semantic landmarks, skip link, visible focus states, ARIA labels, reduced-motion support, works without JavaScript (skills + content have no-JS fallbacks).
- **SEO basics** — descriptive title/meta, Open Graph tags, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`.
- **Privacy** — phone number is intentionally **not** published anywhere. The contact form opens the visitor's email client via `mailto:` (no backend, no data collection).

## Sections

Hero → About → Skills → Experience & Projects → Featured Demo → Achievements → Education → Contact.

The **Featured Demo** card links to the companion microservice
([`../order-events-service`](../order-events-service)) — update the two links in the demo card
(`index.html`, search for `demo-card__cta`) with your deployed repo and live-demo URLs once published.

## Project files

```
portfolio/
├── index.html      # all markup + JSON-LD
├── styles.css      # design tokens, dark mode, responsive layout
├── main.js         # theme toggle, mobile nav, skills render, reveal, contact form
├── vercel.json     # clean URLs + security headers
├── robots.txt
├── sitemap.xml
└── assets/         # (optional) images, resume PDF, og image
```

## Run locally

It's static — any static server works. Pick one:

```bash
# Python (built in)
python -m http.server 5173
#   → http://localhost:5173

# Node
npx serve .

# VS Code: the "Live Server" extension also works
```

Then open the printed URL.

## Deploy to Vercel (free)

**Option A — Vercel dashboard (no CLI):**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Other**. Root directory: `portfolio` (if it's a subfolder).
   Build command: *none*. Output directory: `./`.
4. Click **Deploy**. You'll get a `*.vercel.app` URL in seconds.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
cd portfolio
vercel          # preview deploy, follow prompts
vercel --prod   # production deploy
```

### After deploying
- Set a custom domain in **Project → Settings → Domains** if you have one.
- Update the canonical URL, Open Graph `og:url`, `robots.txt` and `sitemap.xml` from
  `https://shivpratap.vercel.app/` to your real domain.

## Customising content

All content lives in `index.html`. Skills are defined once as data in `main.js`
(`SKILLS` array) and rendered into the page — edit there to keep them tidy.
Colors and spacing are CSS custom properties at the top of `styles.css` (`:root`).
