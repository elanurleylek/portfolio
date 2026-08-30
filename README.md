# 🌟 Ela Nur Leylek — Personal Portfolio Website

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://pages.github.com/)

A modern, high-performance, and responsive developer portfolio website designed for **Ela Nur Leylek** (Software Engineer). Showcasing real-world engineering projects across Full-Stack Web, Mobile Apps, Geospatial (GIS) Systems, and Artificial Intelligence / Machine Learning.

---

## 🚀 Live Demo

- **Website / Demo:** [elanurleylek.github.io/portfolio](https://elanurleylek.github.io/portfolio) *(veya özel domaininiz)*
- **Interactive CV:** In-app PDF previewer & instant download support

---

## ✨ Features & Highlights

- **⚡ Fast & Modern Architecture:** Built with **React 19**, **TypeScript**, and **Vite** for blazing fast HMR and optimized production bundles.
- **🎨 Sleek Dark Aesthetics & Glassmorphism:** Tailored dark theme, subtle neon accents, custom scrollbars, and modern typography (`Inter` & `JetBrains Mono`).
- **🌊 Dynamic Particle/Canvas Background:** Interactive particle canvas reacting with smooth ambient animations.
- **📱 Fully Responsive:** Seamless experience across desktop, tablet, and mobile devices.
- **📂 Detailed Project Showcase:**
  - In-depth modal dialogs for each project.
  - Problem & Solution breakdowns, architectural explanations, key features, and technology tags.
  - Featured projects include **GEZENTI** (Geospatial / GIS Travel Platform), **Driver Fatigue Detection** (Mobile AI / Flutter), and **Robosphere** (Interactive 3D Robotics Education).
- **🛠️ Categorized Skills Matrix:** Interactive visualization of frontend, backend, mobile, GIS, AI/ML, and DevOps proficiencies.
- **📄 Interactive CV Modal:** View the latest curriculum vitae directly in a sleek modal without leaving the page, with one-click PDF download.
- **📜 Experience & Timeline:** Step-by-step career milestones and academic background.
- **📬 Contact & Social Integration:** Quick reach-out via email and verified links to GitHub, LinkedIn, and more.

---

## 🛠️ Tech Stack

### Frontend & Core
- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

### Specialized Domains Highlighted
- **Geospatial / GIS:** PostGIS, GeoServer, OpenLayers, QGIS
- **Mobile & AI:** Flutter, Dart, Google ML Kit, Firebase
- **3D & Full-Stack:** Three.js, .NET / C#, Spring Boot, PostgreSQL

---

## 📁 Project Structure

```text
portfolio/
├── public/                  # Static assets & public files
│   ├── favicon.svg          # Site icon
│   └── images/              # Project screenshots & previews
├── src/
│   ├── assets/              # Icons and local asset files
│   ├── components/          # Reusable UI & section components
│   │   ├── About.tsx        # About Me section & stats
│   │   ├── BackgroundCanvas.tsx # Dynamic particle/ambient background
│   │   ├── BeyondCoding.tsx # Personal interests & activities
│   │   ├── Certifications.tsx # Professional certificates
│   │   ├── Contact.tsx      # Contact section & social links
│   │   ├── CvModal.tsx      # In-app PDF CV preview & download
│   │   ├── Experience.tsx   # Experience & education timeline
│   │   ├── Footer.tsx       # Page footer
│   │   ├── Hero.tsx         # Hero banner & intro
│   │   ├── Icons.tsx        # Custom SVG brand & tech icons
│   │   ├── Navbar.tsx       # Responsive sticky navigation bar
│   │   ├── Projects.tsx     # Project cards & detail modals
│   │   ├── Section.tsx      # Reusable section wrapper
│   │   └── Skills.tsx       # Categorized skills matrix
│   ├── data/
│   │   └── portfolio.ts     # Centralized data (projects, skills, bio, timeline)
│   ├── hooks/               # Custom React hooks
│   ├── App.tsx              # Main layout & component assembly
│   ├── index.css            # Tailwind & global design tokens
│   └── main.tsx             # Application entry point
├── dist/                    # Production build output
├── package.json             # Project dependencies & npm scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build & Tailwind plugin config
└── README.md                # Project documentation
```

---

## 📦 Getting Started

### Prerequisites
Make sure you have Node.js (v18+ recommended) and npm installed:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/elanurleylek/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## 🚀 Deployment

### Deploying to GitHub Pages (`gh-pages`)

1. Ensure your `package.json` contains the deployment scripts:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "tsc && vite build",
     "preview": "vite preview",
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

2. In `vite.config.ts`, set `base: './'` for seamless relative routing:
   ```typescript
   export default defineConfig({
     base: './',
     plugins: [react(), tailwindcss()],
   })
   ```

3. Deploy with a single command:
   ```bash
   npm run deploy
   ```

---

## ⚙️ Customization

- **Edit Content & Projects:** Update [`src/data/portfolio.ts`](file:///Users/elanur/Desktop/portfolio/src/data/portfolio.ts) to modify projects, descriptions, skills, experience, or personal information.
- **Update CV:** Replace the CV file in [`public/ElaNurLeylek_CV.pdf`](file:///Users/elanur/Desktop/portfolio/public/ElaNurLeylek_CV.pdf).
- **Styling & Colors:** Modify theme colors, gradients, and custom utility classes in [`src/index.css`](file:///Users/elanur/Desktop/portfolio/src/index.css).

---

## 👩‍💻 Author & Contact

**Ela Nur Leylek**  
*Software Engineer | Full-Stack & GIS & Mobile AI*

- **GitHub:** [@elanurleylek](https://github.com/elanurleylek)
- **LinkedIn:** [linkedin.com/in/elanurleylek](https://linkedin.com/in/elanurleylek)
- **Portfolio:** [elanurleylek.dev](https://elanurleylek.dev)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — feel free to use it as inspiration for your own portfolio.
