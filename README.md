# Sudharsan S M — Developer Portfolio

Personal portfolio website built with React.js, Vite, Tailwind CSS, and Lucide icons, configured for deployment on Netlify.

## Project Structure

```text
├── public/
│   ├── profile.jpg          # Profile photograph
│   ├── resume.pdf           # Downloadable résumé
│   ├── favicon.svg          # Site favicon
│   └── certificates/        # Certificate PDF/PNG files
├── src/
│   ├── components/          # Reusable UI sections & components
│   ├── data/                # Editable portfolio content files
│   ├── hooks/               # Theme, scroll-spy, and asset check hooks
│   ├── App.jsx              # Root layout
│   ├── index.css            # Tailwind CSS entry & utilities
│   └── main.jsx             # React entry point
├── index.html               # HTML template & SEO / Open Graph metadata
├── netlify.toml             # Netlify build configuration
├── package.json
└── tailwind.config.js
```

## 1. Install Dependencies

Ensure you have [Node.js](https://nodejs.org/) (v18 or newer) installed, then run:

```bash
npm install
```

## 2. Run the Project Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal (typically `http://localhost:5173`).

## 3. Add or Replace Profile Photo, Résumé, and Certificates

Place your static assets in the `public/` directory using these exact paths:

- **Profile Photograph:** `public/profile.jpg`
- **Résumé:** `public/resume.pdf`
- **Certificates:** `public/certificates/<file-name>` (matching each `fileName` entry in `src/data/certifications.js`)

The application checks file availability at runtime:
- If `public/profile.jpg` is absent, a clean fallback avatar is shown.
- If `public/resume.pdf` or any certificate file is absent, the corresponding download/view button is hidden automatically until the file is added.

## 4. Update Portfolio Information

All personal information and content are stored in modular data files inside `src/data/`:

- `src/data/profile.js` — Name, degree, institution, bio, languages, contact links, and navigation items
- `src/data/skills.js` — Categorized technical skills
- `src/data/education.js` — Educational timeline
- `src/data/experience.js` — Internship timeline
- `src/data/projects.js` — Project titles and GitHub repository URLs
- `src/data/certifications.js` — Certifications list and category filter names
- `src/data/responsibilities.js` — Positions of responsibility

Edit any of these files and save; Vite hot-reloads the changes immediately.

## 5. Build the Production Website

Generate the optimized production bundle in `dist/`:

```bash
npm run build
```

You can preview the production build locally before deploying:

```bash
npm run preview
```

## 6. Push the Project to GitHub

Initialize a Git repository (if not already initialized) and push to your GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit: Sudharsan S M portfolio"
git branch -M main
git remote add origin https://github.com/sudharsan-21/<your-repo-name>.git
git push -u origin main
```

## 7. Deploy on Netlify

`netlify.toml` is pre-configured with:

```toml
[build]
command = "npm run build"
publish = "dist"
```

### Option A: Deploy via GitHub (Continuous Deployment)
1. Log in to [Netlify](https://app.netlify.com/) and click **Add new site** → **Import an existing project**.
2. Connect your GitHub account and select your portfolio repository.
3. Netlify automatically detects `netlify.toml` (`npm run build` and publish directory `dist`).
4. Click **Deploy site**.

### Option B: Manual Deploy via Netlify Drop
1. Run `npm run build` locally to generate the `dist/` folder.
2. Open [Netlify Drop](https://app.netlify.com/drop).
3. Drag and drop the `dist/` folder onto the page to publish immediately.
