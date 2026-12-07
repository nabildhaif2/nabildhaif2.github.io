# Muhammad Nabil Dhaifullah — Personal Portfolio

Personal portfolio website of **Muhammad Nabil Dhaifullah**, Artificial Intelligence student at Cakrawala University.
It's a static site (HTML, CSS, vanilla JavaScript) built to be hosted for free on **GitHub Pages**.

- **Planned URL:** https://nabildhaif2.github.io
- **Pages:** a single-page portfolio (`index.html`) plus a detail page for each project (`projects/…`).
- **Sections:** Home · About (with skills & languages) · Education · Projects · Creative Works · Contact

---

## 1. Technology stack

| Area | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Modern CSS: custom properties (design tokens), Grid, Flexbox, `clamp()` fluid type |
| Behaviour | Vanilla JavaScript (`js/main.js`), no frameworks, no build step |
| Fonts | Self-hosted WOFF2: Instrument Serif, Schibsted Grotesk, IBM Plex Mono (SIL Open Font License) |
| Icons | Inline SVG based on [Lucide](https://lucide.dev) (ISC licence) |
| Hosting | GitHub Pages (static) |

Nothing is loaded from a CDN. The only external request is the YouTube player, and it loads only when a visitor clicks **Play**.

### Features
- Responsive layout from 320 px phones up to wide desktops
- Mobile menu (full-screen; closes with Esc, keeps keyboard focus in order)
- Smooth scrolling with an active-section indicator in the navigation
- YouTube demo loads on click ("facade"), with a plain YouTube link as fallback
- Creative gallery with an accessible lightbox: Enter opens it, ← → move between images, Esc closes it
- Back-to-top button, skip link, visible focus styles
- Honors `prefers-reduced-motion` (no animation or smooth scrolling) and works without JavaScript
- SEO: titles, meta descriptions, Open Graph/Twitter cards, canonical URLs, JSON-LD `Person` data, favicon set, 404 page

---

## 2. Folder structure

```
portfolio/
├── index.html                  # Main single-page portfolio
├── projects/
│   └── fc-scout-v2.html        # FC Scout v2 project detail page
├── 404.html                    # Shown by GitHub Pages for unknown URLs
├── css/
│   └── style.css               # All styles, organised by numbered sections
├── js/
│   └── main.js                 # Navigation, scroll-spy, video, lightbox, back-to-top
├── assets/
│   ├── fonts/                  # Self-hosted WOFF2 fonts + licence
│   ├── icons/                  # PNG favicon + Apple touch icon
│   └── images/
│       ├── og-image.jpg        # Social sharing preview (1200×630)
│       ├── profile/            # Profile photo (600w / 960w WebP)
│       ├── projects/           # FC Scout screenshot, cover, social image
│       └── creative/           # Gallery: work-NN-720.webp (thumbnail) + work-NN-full.webp
├── favicon.svg
├── favicon.ico
├── .nojekyll                   # Tells GitHub Pages to serve files as-is
└── README.md
```

All paths are **relative** (except in `404.html`, which needs root-absolute paths), so the site works on GitHub Pages and on any local server.

---

## 3. Run it locally

Use a small local server; don't open the file by double-clicking it. YouTube refuses to embed on `file://` pages, so the site then falls back to opening YouTube in a new tab.

```bash
cd portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000. (Windows: `python -m http.server 8000`. VS Code's "Live Server" extension works too.)

---

## 4. Replacing images

Keep the same file names and nothing else needs to change. If you use new names, update the `src`/`srcset` in the HTML.

| Image | File(s) | Recommended |
|---|---|---|
| Profile photo | `assets/images/profile/nabil-dhaifullah-960.webp`, `-600.webp` | Portrait 4:5, e.g. 960×1200 |
| Project cover | `assets/images/projects/fc-scout-v2-cover-1600.webp`, `-960.webp` | 16:9 |
| Project screenshot | `assets/images/projects/fc-scout-v2-terminal.png` + `.webp` | Original size |
| Social preview | `assets/images/og-image.jpg` | 1200×630 JPG |
| Gallery | `assets/images/creative/work-NN-720.webp` and `work-NN-full.webp` | Any portrait ratio; images are never cropped |

**Converting to WebP** (pick one):
- Online: [Squoosh](https://squoosh.app): pick WebP, quality ≈ 80, resize width to 720 (thumbnail) or ≤1600 (full).
- Command line: `cwebp -q 80 -resize 720 0 input.jpg -o work-08-720.webp`

Always set `width` and `height` on `<img>` to the image's real pixel size. This prevents layout jumps while the page loads.

---

## 5. Updating content

All text lives in plain HTML. Search for the section's `id`:

| What | Where |
|---|---|
| Hero intro, headline, social links | `index.html` → `id="home"` |
| About text, interests, skills, languages | `index.html` → `id="about"` |
| Education rows | `index.html` → `id="education"` (each `<li class="grid timeline__item">` is one row) |
| Projects | `index.html` → `id="projects"` |
| Gallery | `index.html` → `id="creative"` |
| Contact links | `index.html` → `id="contact"` |
| Colours, fonts, spacing | `css/style.css` → section **2. Design tokens** (`:root`) |

**Adding a creative work:** copy one `<li class="gallery__item">` block in the gallery, then update the image paths, `width`/`height`, `alt` text, the number (`08`), the category, and `data-caption`. The lightbox picks it up automatically. On desktop, the first item is the large lead image and the following items fill rows of four.

**Education with unconfirmed dates:** each row shows a type label (e.g. "Vocational high school"). Add a `<p class="period">…</p>` under it once the dates are confirmed.

---

## 6. Adding a future project

1. **Detail page:** duplicate `projects/fc-scout-v2.html` as `projects/<project-name>.html` (lowercase, hyphens). Update the `<title>`, meta description, Open Graph tags, canonical URL, and content. Remove any sections you don't need, along with their entries in the "On this page" list.
2. **Card on the homepage:** in `index.html`, copy the whole `<article class="grid project">…</article>` block under the FC Scout article. Change the IDs (`id="fc-scout-title"`, `id="fc-scout-demo"`, `data-video-trigger`) so they stay unique, and update "Project 01" → "Project 02".
3. **Video (optional):** set `data-youtube="<VIDEO_ID>"` on the `.video` element. The video ID is the part after `youtu.be/`.
4. **Images:** put them in `assets/images/projects/`.
5. Only publish finished projects: the section intro promises that.

---

## 7. Deploying to GitHub Pages

The site must be in a repository named exactly **`nabildhaif2.github.io`**. That name is what produces the address `https://nabildhaif2.github.io`. This is a new, separate repository; it doesn't touch `fc-scout-v2`.

### Option A — Using the GitHub website (no command line)
1. Sign in at https://github.com → **New repository**.
2. Repository name: `nabildhaif2.github.io` · Visibility: **Public** · leave "Add a README" **unchecked** → **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Extract the ZIP. Open the `portfolio` folder and drag **its contents** (`index.html`, `css/`, `js/`, `assets/`, `projects/`, `favicon.svg`, etc.) into the upload area, not the `portfolio` folder itself. `index.html` must end up at the root of the repository.
   - `.nojekyll` is hidden on most computers. If it doesn't upload, choose **Add file → Create new file**, name it `.nojekyll`, leave it empty, and commit. (The site also works without it.)
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under **Build and deployment** pick **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`** → **Save**.
7. Wait 1–3 minutes, then open https://nabildhaif2.github.io. The **Actions** tab shows the deployment progress.

### Option B — Using Git
```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/nabildhaif2/nabildhaif2.github.io.git
git push -u origin main
```
Then do step 6 above.

### Updating the live site
Edit the files, then upload or commit them again (`git add . && git commit -m "Update" && git push`). GitHub Pages republishes automatically within a few minutes. Press Ctrl+F5 (Cmd+Shift+R on Mac) if the browser shows an old version.

### After the first deployment, check:
- [ ] Home page loads at https://nabildhaif2.github.io
- [ ] https://nabildhaif2.github.io/projects/fc-scout-v2.html loads
- [ ] The demo video plays (and the "Watch it on YouTube" link works)
- [ ] Social preview: paste the URL into https://www.opengraph.xyz or a LinkedIn post draft

> **Different repository name?** If the site ends up at another address (e.g. `https://nabildhaif2.github.io/portfolio/`), it still works, because paths are relative. Only update the absolute `https://nabildhaif2.github.io/…` URLs in the `<head>` (canonical, `og:url`, `og:image`) and the `href`s in `404.html`.

---

## 8. Credits & notes
- FC Scout v2 source: https://github.com/nabildhaif2/fc-scout-v2
- Fonts: Instrument Serif, Schibsted Grotesk, IBM Plex Mono — SIL Open Font License 1.1.
- Icons: Lucide (ISC licence).
- Creative works are personal fan artwork. Player photographs, club crests, and league marks belong to their respective owners.

© 2026 Muhammad Nabil Dhaifullah
