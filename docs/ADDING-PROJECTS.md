# Adding real projects from Behance

Every project on the site is one entry in [`src/data/projects.ts`](../src/data/projects.ts) plus its images. No component or layout changes are ever needed.

## Option A (quickest): hotlink images straight from Behance

The Behance CDN (`mir-s3-cdn-cf.behance.net`) is already allow-listed in `next.config.ts`, so you can point image fields directly at your published Behance images:

1. Open your Behance project, right-click an image → **Copy image address**.
2. In the URL, look for a size segment like `/projects/404/…` or `max_1200` — pick the largest rendition available (often replacing the size folder with `original` or `fs` works).
3. Use it inline in `projects.ts`:

```ts
thumbnail: {
  src: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/xxxxxx.jpg",
  alt: "Banking app screens",
},
```

**Trade-offs to know:** Behance URLs are not guaranteed stable — if you edit or re-upload the project, images can 404 on your portfolio without warning; you're also limited to Behance's compressed renditions. Hotlinking is fine for getting the site populated fast, but before sharing the portfolio widely (or applying to jobs with it), switch the important projects to Option B below so the site can never break because of a Behance change.

## Option B (most reliable): self-host the images

### 1. Export the images from Behance

Open your Behance project and save the source images (or re-export from Figma/Photoshop at high quality — better than re-downloading compressed Behance versions).

For each project you need at minimum:

| File | Used for | Recommended size |
| --- | --- | --- |
| `thumb.(jpg/png/webp)` | Project card in grids | 1600×1200 (4:3) |
| `hero.(jpg/png/webp)` | Case study top image | 1920×1080 (16:9) |
| any section images | Research / wireframes / UI / final screens | ~1600px wide |
| `gallery-*.jpg` | Bottom gallery (optional) | 1600×1200 |

Keep files under ~500 KB each (export as WebP or quality-80 JPG). Next.js optimizes them further automatically.

### 2. Create the image folder

```
public/images/projects/<slug>/
```

The slug is the URL: `my-banking-app` → `/work/my-banking-app`. Lowercase, hyphens, no spaces.

### 3. Add the data entry

Open `src/data/projects.ts` and copy an existing project object that's closest to yours:

- **Full UX case study** → copy `aurora-banking` (all six narrative phases)
- **Branding / identity** → copy `verve-brand`
- **Logo collection** → copy `nimbus-logofolio` (single section + gallery)
- **Dashboard / website** → copy `pulse-analytics` / `orbit-website`

Then fill in your real content:

- `title`, `tagline`, `category`, `tags`, `year`, `timeline`, `role`, `tools`, `client`
- `overview` — the 2–3 sentence summary from your Behance description
- `sections` — one entry per phase of the story. **Sections are optional and free-form**: include only the ones your project has (Challenge, Research, Wireframes, UI Design, Prototype, Final Screens — or your own labels). Paste your Behance copy into `body` paragraphs and reference images with the `img("<slug>", "<filename-without-extension>", "alt text")` helper. If your images are `.jpg`/`.png`/`.webp` instead of `.svg`, write the object inline: `{ src: "/images/projects/<slug>/ui.webp", alt: "..." }`.
- `results` — 2–3 metrics if you have them (optional)
- `gallery`, `reflection` — optional
- `featured: true` — puts it on the homepage (keep 3–4 featured max)
- `externalUrl` — link to the Behance project itself (optional)

### 4. Check it

```bash
npm run dev
```

Visit `/work/<slug>`. The card also appears automatically on `/work` (and the homepage if featured), and the page is added to the sitemap.

## Removing the placeholders

Once real projects are in, delete the placeholder entries from `projects.ts` and their folders under `public/images/projects/`. Also replace:

- `public/images/profile.svg` → your real portrait (update the path in `src/app/about/page.tsx` if the extension changes)
- `src/constants/site.ts` → production domain, confirmed email, exact Behance/LinkedIn URLs
- `src/data/testimonials.ts`, `skills.ts`, `process.ts` → real copy
