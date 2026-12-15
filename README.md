# JAY. — Jayabharath J. Portfolio

React 19, Vite, Bootstrap Reboot, custom CSS, Framer Motion, React Router and Lucide. This is a frontend-only personal portfolio with theme switching, project case studies, a searchable project archive, responsive layouts, skills, services, direct call and WhatsApp links, and a downloadable CV.

## Run locally

Install Node.js 22 or a compatible version. Then run:

```sh
npm ci
npm run dev
```

`npm run build` creates `dist/`. Run `npm run preview` to test the compiled build.

## Deployment to GitHub Pages

1. Create a repository called `jayabharath-j.github.io` to use the clean URL `https://jayabharath-j.github.io/`, or create a new repository with another name for a project URL.
2. Push this source (including the hidden `.github/workflows/pages.yml` workflow) to the repository's `main` branch. Do not upload `node_modules`, `.env.local` or local Git credentials.
3. In the repository, open **Settings → Pages**, select **GitHub Actions** for the source, then run **Deploy portfolio to GitHub Pages** from Actions.
4. Open the deployment URL after the workflow succeeds. Use the confirmed URL in your resume and professional profiles.

The workflow sets the canonical URL and sitemap from GitHub Pages configuration. Relative asset paths and hash routes work on both root and project Pages sites. Alternatively, you can build with `VITE_SITE_URL` set to the actual public URL and host the contents of `dist/` on a static host.

## Maintenance and contact

Personal details and all project data are in `src/data.js`. The professional portrait and original downloadable CV are in `src/assets/`; `public/social-preview.webp` is the social sharing portrait. Replace the CV file with a new CV of the same filename when it changes, then rebuild. The photo, CV, email and phone number intentionally become public on a public hosting deployment. Review them before publishing.

The enquiry form validates fields and prepares an email or WhatsApp draft. Visitors must send the draft themselves. To send directly from the website, create a Formspree account and a verified form, then configure `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_ID` in `.env.local` for local builds or set the same name as a GitHub Actions repository variable for Pages. Rebuild and test message receipt. Do not put secrets into the public frontend.

No actual project screenshots or certificate files are included. The project covers are original title graphics. Skills deliberately have no scores, and React and Django are included as skills being developed. Rust & Chrome remains labelled in development.
