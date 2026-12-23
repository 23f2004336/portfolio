# Shrishti Gupta – Portfolio

Personal portfolio site built with Vue 3, Vite and Bootstrap 5 (grid + utilities only) with Lucide icons.

## Run locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Editing content

All text lives in `src/data/profile.js`: profile links, about paragraphs, skills, projects,
achievements, education and "currently exploring". Components only render it.

- Skills: `level: 'built'` = used in a project on GitHub, `level: 'exploring'` = still learning.
- Projects: `featured: true` puts a project in the main grid; the first one gets the wide card.
  Set `demo: null` when there is no live demo.
- Resume: replace `public/Shrishti_Gupta_Resume.pdf` (keep the file name, or change `resume` in profile.js).

## Structure

```
index.html                 SEO meta tags, fonts
public/                    favicon, resume PDF
src/main.js                app entry, Bootstrap CSS, v-reveal directive
src/App.vue                page layout and section order
src/components/            one component per section, plus ProjectModal, AppIcon and the project pictures in art/
src/data/profile.js        all content
src/styles/main.css        design tokens and shared styles
```

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new, sign in with GitHub and import the repository.
3. Vercel detects Vite. Keep the defaults: build command `npm run build`, output directory `dist`.
4. Click Deploy. You get a URL like `https://<project>.vercel.app`; every push to `main` redeploys.

Netlify works the same way (build `npm run build`, publish `dist`).
For GitHub Pages under `https://<user>.github.io/<repo>/`, set `base: '/<repo>/'` in `vite.config.js` first.
