# Kenan Kadriu Portfolio

Modern personal portfolio for Kenan Kadriu, built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

Make sure the Vercel root directory is the folder that contains `package.json`, `index.html`, and `src`.

Recommended Vercel settings:

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

If Vercel says it cannot resolve `/src/main.jsx`, the deployed repository is missing the `src` folder or Vercel is pointed at the wrong root directory.

## Edit project data

- GitHub repositories load from `https://api.github.com/users/kenan311/repos`.
- Fallback GitHub cards live in `src/data/projects.js`.
- Behance project cards live in `src/data/projects.js` under `behanceProjects`.
- Replace the placeholder images in `public/project-placeholders` or point each Behance card to your own images.

## Add CV files

Place the two PDF files in `public` with these exact names:

- `KENAN-KADRIU-DEV.pdf`
- `KENAN-KADRIU-DESIGN.pdf`

The download buttons already point to those public paths.

## Personal links

Update `src/data/profile.js` if you want to change the LinkedIn URL, contact information, or CV filenames.
