# My Portfolio Website

A React single-page portfolio built with Vite. It presents the home/hero section, about information, projects, certificates, technology stack, work experience, and contact details. Project details are available on a separate route.

## Run and build

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints a local development URL after startup. To create and preview a production build:

```sh
npm run build
npm run preview
```

Other useful commands:

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint across the project |
| `npm run build` | Create the production site in the generated `dist/` folder |

`dist/` is generated output and is ignored by Git. Make edits in `src/` or `public/`, not in `dist/`; the next build recreates it.

## Folder and file map

### Application source

| Path | What it contains |
| --- | --- |
| [`src/main.jsx`](./src/main.jsx) | Browser entry point. Mounts the React application and imports global styles. |
| [`src/app/App.jsx`](./src/app/App.jsx) | Routes and page composition. `/` renders the portfolio; `/project/:id` loads project details on demand. Also controls the welcome-screen transition and footer. |
| [`src/Pages/`](./src/Pages/) | Main page sections. These are composed into the home route by `App.jsx`. |
| [`src/components/`](./src/components/) | Reusable visual and behavior components used by pages. |
| [`src/data/`](./src/data/) | Static content for projects, certificates, technology icons, and work experience. |
| [`src/utils/`](./src/utils/) | Shared calculations and helper functions. |
| [`src/styles/index.css`](./src/styles/index.css) | Global CSS and Tailwind directives. Most component styling is also expressed with Tailwind classes in JSX. |

### Pages

| File | Edit this file to change… |
| --- | --- |
| [`src/Pages/WelcomeScreen.jsx`](./src/Pages/WelcomeScreen.jsx) | The opening welcome screen, its text, animation, and how long it appears. |
| [`src/Pages/Home.jsx`](./src/Pages/Home.jsx) | Hero title, rotating/typing phrases, description, skill chips, social links, calls to action, and the animated data-pipeline illustration. |
| [`src/Pages/About.jsx`](./src/Pages/About.jsx) | About heading and biography, profile image, CV buttons, and the three summary cards. The Experience card reads its duration from the shared date helper. |
| [`src/Pages/Portofolio.jsx`](./src/Pages/Portofolio.jsx) | The tabbed Portfolio section and the rendering of Projects, Certificates, Tech Stack, and Experience. The spelling `Portofolio` is retained in the current file and section ID. |
| [`src/Pages/Contact.jsx`](./src/Pages/Contact.jsx) | Contact heading/form and the placement of social links and comments. |

### Reusable components

| File | Responsibility |
| --- | --- |
| [`src/components/Background.jsx`](./src/components/Background.jsx) | Animated background used behind the main page. |
| [`src/components/Navbar.jsx`](./src/components/Navbar.jsx) | Responsive navigation and smooth scrolling to the Home, About, Portofolio, and Contact sections. |
| [`src/components/CardProject.jsx`](./src/components/CardProject.jsx) | Project preview card, image, live-demo link, and Details link. Card images are lazy-loaded. |
| [`src/components/ProjectDetail.jsx`](./src/components/ProjectDetail.jsx) | Project detail page for `/project/:id`, including its description, technology badges, links, diagram, and feature list. |
| [`src/components/Certificate.jsx`](./src/components/Certificate.jsx) | Certificate thumbnail and enlarged modal preview. |
| [`src/components/TechStackIcon.jsx`](./src/components/TechStackIcon.jsx) | Technology logo tile and its label. |
| [`src/components/SocialLinks.jsx`](./src/components/SocialLinks.jsx) | Social/contact link cards used by the Contact section. |
| [`src/components/Commentar.jsx`](./src/components/Commentar.jsx) | Comment form and comment list. |

### Static files and configuration

| Path | Purpose |
| --- | --- |
| [`public/images/projects/`](./public/images/projects/) | Project architecture diagrams. Current diagrams use WebP to reduce download size. |
| [`public/images/certificates/`](./public/images/certificates/) | Certificate images displayed in the Certificates tab. |
| [`public/images/companies/`](./public/images/companies/) | Company and client logos used by the Experience section. |
| [`public/images/portfolio-preview.png`](./public/images/portfolio-preview.png) | 1200×630 social-sharing thumbnail used when the portfolio URL is shared. |
| [`public/icons/technologies/`](./public/icons/technologies/) | Technology logos used by the Tech Stack tiles. |
| [`public/illustrations/`](./public/illustrations/) | The animated data-pipeline illustration, also used as the site icon. |
| [`public/google69971c601d2409b3.html`](./public/google69971c601d2409b3.html) | Google site-verification file. Keep this at the `public/` root so its verification URL does not change. |
| [`index.html`](./index.html) | Browser title, SEO/social metadata, theme color, and favicon path. |
| [`package.json`](./package.json) | npm scripts and runtime/development dependencies. |
| [`vite.config.js`](./vite.config.js) | Vite build and development-server configuration. |
| [`tailwind.config.js`](./tailwind.config.js) | Tailwind content scanning and theme configuration. |
| [`postcss.config.js`](./postcss.config.js) | PostCSS plugins used by the stylesheet build. |
| [`eslint.config.js`](./eslint.config.js) | JavaScript/React lint rules. |

## Where to make common edits

### Change the hero or About section

- Hero headline, rotating phrases, skill chips, buttons, and illustration: [`src/Pages/Home.jsx`](./src/Pages/Home.jsx).
- About copy, profile image, resume download button, and summary-card presentation: [`src/Pages/About.jsx`](./src/Pages/About.jsx).
- Welcome-screen wording and timing: [`src/Pages/WelcomeScreen.jsx`](./src/Pages/WelcomeScreen.jsx).
- Global colors, fonts, or shared CSS behavior: [`src/styles/index.css`](./src/styles/index.css). Most spacing, responsive layout, and individual component appearance is controlled by Tailwind classes in the relevant JSX file.

### Add or edit a project

1. Put the project image in [`public/images/projects/`](./public/images/projects/). WebP is preferred for large diagrams.
2. Add or edit an entry in [`src/data/projects.js`](./src/data/projects.js), following this shape:

   ```js
   {
     id: 5, // Keep every project id unique
     Title: "Project title",
     Description: "Short project overview.",
     Img: "/images/projects/project-image.webp",
     Link: "https://example.com/demo",
     Github: "https://github.com/account/repository",
     TechStack: ["Python", "SQL"],
     Features: ["Important project detail"]
   }
   ```

3. Use a unique `id`. The project card uses the entry for its preview; its Details link opens `/project/<id>`.
4. `Img` is a URL relative to the website root, not a path relative to the JavaScript file. The file must therefore exist at `public/images/projects/project-image.webp`.

The project detail page and project cards both use `PROJECTS_DATA` from `src/data/projects.js`. Keep field names and image paths consistent when editing an entry.

### Add or edit a certificate

1. Add the image to [`public/images/certificates/`](./public/images/certificates/).
2. Add an item to `CERTIFICATES` in [`src/data/portfolio.js`](./src/data/portfolio.js):

   ```js
   { Img: "/images/certificates/my-certificate.jpg" }
   ```

The image is presented by the Certificate component. The current list order is the display order.

### Add or edit a technology tile

1. Add the logo file to [`public/icons/technologies/`](./public/icons/technologies/).
2. Add an entry to `TECH_STACK` in [`src/data/portfolio.js`](./src/data/portfolio.js):

   ```js
   { icon: "/icons/technologies/my-tool.svg", language: "My Tool" }
   ```

The order in `TECH_STACK` is the order shown in the Tech Stack tab. `icon` must be a root-relative public URL and `language` is the displayed label and image alt-text source.

### Add or edit work experience

Edit `EXPERIENCES` in [`src/data/portfolio.js`](./src/data/portfolio.js). An entry can include:

- `company`, `role`, and `employmentType`
- `dateRange` and `location`
- `logo`, pointing to an image in `public/images/companies/`
- `duration` for a completed role
- `current: true` for the current role
- optional `client` data with `name` and `logo`

The current role's displayed duration is calculated dynamically. Keep its start date in the experience record aligned with the start date in [`src/utils/experienceDuration.js`](./src/utils/experienceDuration.js).

### Change the experience-year calculation

[`src/utils/experienceDuration.js`](./src/utils/experienceDuration.js) contains the start date and returns a `{ years, months }` value using calendar months. The About card formats this as `years.months` and displays the small `years` label. The Portfolio Experience tab also uses this helper for the current role. If the start date changes, update the date range in `EXPERIENCES` as well.

### Change navigation, contact links, or site metadata

- Navigation labels and anchor behavior: [`src/components/Navbar.jsx`](./src/components/Navbar.jsx).
- Page composition and route paths: [`src/app/App.jsx`](./src/app/App.jsx).
- Contact form and its content: [`src/Pages/Contact.jsx`](./src/Pages/Contact.jsx).
- Social destinations: [`src/components/SocialLinks.jsx`](./src/components/SocialLinks.jsx) and, for the hero social buttons, [`src/Pages/Home.jsx`](./src/Pages/Home.jsx).
- Browser title, SEO/social sharing text, social preview image, and favicon: [`index.html`](./index.html) and [`public/images/portfolio-preview.png`](./public/images/portfolio-preview.png).

## Asset path rules

Files inside `public/` are served from the website root. For example:

| File location | Use this URL in JSX/data |
| --- | --- |
| `public/images/projects/sample.webp` | `/images/projects/sample.webp` |
| `public/images/companies/company.svg` | `/images/companies/company.svg` |
| `public/icons/technologies/tool.svg` | `/icons/technologies/tool.svg` |
| `public/illustrations/data-pipeline.svg` | `/illustrations/data-pipeline.svg` |

When moving or renaming an asset, update every matching URL in `src/data/`, page JSX, and `index.html`. Keep the Google verification file at the public root.

## Data and display flow

- `src/data/projects.js` exports `PROJECTS_DATA`.
- `src/data/portfolio.js` exports `TECH_STACK`, `EXPERIENCES`, and `CERTIFICATES`.
- `src/Pages/Portofolio.jsx` renders these arrays in their corresponding tabs and stores the project/certificate lists in local storage for the About summary counts.
- `src/Pages/About.jsx` uses `getExperienceDuration()` for its Experience summary card.
- `src/app/App.jsx` defines `/` and `/project/:id`; the project detail component is loaded only when that route is opened.

If a new data item does not appear, check that it was added to the correct exported array, that its asset URL is correct, and that the relevant tab is rendering that array.
