# Rhea Mae Uyangurin — Static Developer Portfolio

A pure **HTML5 + CSS3 + Vanilla JavaScript** static migration of the Laravel portfolio, preserving the Warm Japandi Organic Glassmorphism aesthetic, Allura/Playfair Display/DM Sans/Manrope typography, compact icon-only glass sidebar, animations, and interactive modals with zero server, PHP, or framework dependencies.

## Directory Structure

```text
portfolio-static/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── about-portrait.jpg
│   │   ├── desk-backdrop.jpg
│   │   └── hero-portrait.png
│   ├── icons/
│   │   ├── apple-touch-icon.png
│   │   ├── favicon.ico
│   │   └── favicon.svg
│   └── fonts/
│       └── README.txt
└── README.md
```

## Running Locally

You can open `index.html` directly or serve the folder over any static HTTP server (recommended for `<dialog>`, PDF `<iframe>` previews, and smooth font loading):

```bash
# Using Node
npx serve .

# Or using Python
python -m http.server 8080

# Or using PHP's built-in static server
php -S localhost:8080
```

Then visit `http://localhost:8080`.

## Updating Content & Assets

- **Profile, Bio, Hero, & Contact Copy**: Edit `index.html`.
- **Projects, Skills, & Certificates Data**: Edit the `PROJECTS`, `HIGHLIGHTED_SKILLS`, `SKILLS`, and `CERTIFICATES` arrays at the top of `js/script.js`.
- **Project Screenshots & Certificate Files**:
  - Place real screenshots or certificate images/PDFs in `assets/images/`.
  - Set `image` (and optional `githubUrl` / `liveUrl`) on each project in `js/script.js`.
  - Set `fileUrl` (e.g. `assets/images/cert-1.pdf`) and optional `credentialUrl` on each certificate in `js/script.js`.
- **Contact Form Endpoint**: By default, `SITE.submissionMode` in `js/script.js` builds a `mailto:` email to `rheamaeuyangurin@gmail.com`. To post to Formspree or a serverless webhook instead, set `SITE.submissionMode = 'endpoint'` and `SITE.endpointUrl` to your endpoint URL.

## Deploying to Static Hosting

- **GitHub Pages**: Push `portfolio-static/` contents to a repository and enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
- **Netlify**: Drag and drop the `portfolio-static/` folder into Netlify Drop, or connect the repo with no build command and publish directory `.`.
- **Vercel**: Run `vercel` inside `portfolio-static/` (Framework Preset: `Other`, no build command, output directory `.`).

## Migration Checklist

### Migrated Features
- [x] Fixed photographic neutral desk backdrop + warm beige wash + paper grain texture
- [x] Compact icon-only floating glass sidebar with hover/focus tooltips, active section highlight, email link, and light/dark theme toggle (`localStorage`)
- [x] Responsive mobile glass header and drawer menu (`Escape` & click-to-close)
- [x] Layered Hero (`Rhea Mae's` in Allura `#76533E` at 88% opacity + `0.6px` ivory stroke, `BS INFORMATION TECHNOLOGY`, oversized `PORTFOLIO`, centered portrait cutout, intro card, one-shot entrance animations)
- [x] Featured Projects alternating cream & khaki glass cards (`UNiReserve`, `E-MorTabang`, `LGU Activity Scheduling System`, `Food Delivery System`) + native `<dialog>` details modal
- [x] About Me arch-framed formal portrait (`about-portrait.jpg`), bio, quick facts, and `Dream · Code · Innovate` script
- [x] Technical Skills header (`</> TECH STACK`, horizontal rule, 9 interactive filter pills), 6 alternating light/dark/khaki cards with curved SVG waves, native `<dialog>` detail modal, and bouncing mouse-scroll indicator
- [x] Certificates & Achievements cream/champagne cards + native `<dialog>` image/PDF preview modal
- [x] Contact Information cards + Vanilla JS validated contact form (`blur` validation, `aria-invalid`, `aria-live="polite"`)
- [x] Footer with dynamic year and Back-to-Top anchor

### Laravel-Only Features Not Replicated (Static Limitation)
- Server-side authentication, registration, email verification, 2FA, passkeys, and `/dashboard` / `/settings/*` routes (`routes/settings.php`, `Laravel\Fortify`) require PHP and a database, so they are omitted from the pure static build.
- Server-side Laravel Inertia SSR/routing is replaced by single-page HTML5 anchor navigation and client-side Vanilla JS modals.
