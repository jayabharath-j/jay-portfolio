# JAY. — Personal Developer Portfolio

**A modern, responsive personal portfolio showcasing my software development skills, projects, experience and freelance services.**

🌐 **Live Portfolio:** [jayabharath-j.github.io/jay-portfolio](https://jayabharath-j.github.io/jay-portfolio/)

---

## 📌 About the Project

JAY. is my personal developer portfolio, built to showcase my work as a software developer and my interest in artificial intelligence and machine learning. It brings together my featured projects, technical skills, professional experience and contact information in a single website for recruiters, collaborators and potential clients.

The website uses a clean violet-accented design, responsive layouts and subtle animations. It is a frontend-only application hosted on GitHub Pages.

## ✨ Features

- **Dynamic Introduction** — Rotating professional titles and a clean, photo-free home section.
- **Responsive Design** — Optimized layouts for desktops, tablets and mobile devices.
- **Dark and Light Themes** — Theme switching with a consistent visual style.
- **Featured Projects** — Project overviews, technology stacks, case studies and links to repositories and live applications where available.
- **Project Archive** — Search and explore additional projects from my GitHub profile.
- **Technical Skills** — Categorized technologies and development concepts without arbitrary proficiency scores.
- **Experience & Learning** — Internship experience and professional learning achievements.
- **Freelance Services** — Website development, full-stack development, APIs, automation, e-commerce and maintenance.
- **Downloadable CV** — Access my current resume directly from the website.
- **Contact & Social Links** — Connect through email, LinkedIn, GitHub, phone or WhatsApp.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, JavaScript, HTML5, CSS3 |
| Styling | Bootstrap Reboot, custom CSS |
| Animations | Framer Motion |
| Routing | React Router |
| Icons | Lucide React |
| Build Tool | Vite |
| Deployment | GitHub Pages, GitHub Actions |
| Version Control | Git, GitHub |

## 📂 Featured Projects

| Project | Description | Technologies |
|---|---|---|
| [JobPilot](https://github.com/jayabharath-j/JobPilot) | Job application management system | Python, Flask, MySQL, Bootstrap |
| [TraceIt](https://github.com/jayabharath-j/TraceIt) | Fitness and nutrition tracking application | Python, Flask, PostgreSQL |
| [Rust & Chrome](https://github.com/jayabharath-j/Rust-and-Chrome) | Vintage motorcycle parts e-commerce project (in development) | Django, React, MySQL, Razorpay (planned integration) |
| [Smart File Automation](https://github.com/jayabharath-j/CodeAlpha-Task-Automation) | Python-based file organization and automation | Python |
| [Basic Chatbot](https://github.com/jayabharath-j/CodeAlpha_Basic-Chatbot) | Web-based chatbot developed during my internship | Python, Flask |

Additional repositories can be explored through the portfolio's **Other Projects** section.

## 🚀 Getting Started

### Prerequisites

- Node.js 22 (or a compatible version)
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jayabharath-j/jay-portfolio.git
cd jay-portfolio
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the local address displayed in your terminal.

### 4. Build for Production

```bash
npm run build
```

The production build is generated in the `dist/` directory. To preview it locally, run:

```bash
npm run preview
```

## ⚙️ Configuration & Maintenance

- Profile details, skills, services and project information are maintained in `src/data.js`.
- The downloadable CV is stored at `src/assets/Jayabharath_J_CV.pdf`.
- The contact form validates entries and prepares email or WhatsApp drafts for visitors to send. If direct form delivery is desired, configure a verified Formspree endpoint in `.env.local`:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_ID
```

For production deployment, configure the same variable as a GitHub Actions repository variable. For alternative static hosts, set `VITE_SITE_URL` to the public website URL when building.

Never commit secret credentials or local environment files. Frontend environment variables are not suitable for secrets. Review the publicly accessible CV and contact information before publishing updates.

## 🌍 Deployment

The portfolio is deployed on **GitHub Pages** using GitHub Actions.

The workflow in `.github/workflows/pages.yml` automatically installs dependencies, builds the application and deploys the production files when updates are pushed to the `main` branch. Relative asset paths and hash-based routing support GitHub Pages project URLs.

**Live Website:** https://jayabharath-j.github.io/jay-portfolio/

## 👨‍💻 Developer

**Jayabharath J** — Software Developer

- **GitHub:** [jayabharath-j](https://github.com/jayabharath-j)
- **LinkedIn:** [mejayabharath](https://www.linkedin.com/in/mejayabharath/)
- **Portfolio:** [JAY.](https://jayabharath-j.github.io/jay-portfolio/)
- **Email:** [jayabharath.ai@gmail.com](mailto:jayabharath.ai@gmail.com)
