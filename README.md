# Caluza Portfolio

A professional portfolio website showcasing skills, projects, experience, and contact information.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: EJS with reusable partials
- **Styling**: Tailwind CSS
- **Content**: Markdown files

## Features

- Responsive design (mobile-first)
- Contact form with validation, spam protection (honeypot, rate limiting), and email integration
- SEO-friendly (Open Graph and Twitter meta tags)
- Markdown-based content for easy updates
- Modular MVC architecture
- Reusable UI components (header, footer, nav, buttons, project cards, skill badges)
- Error handling (404 and 500 pages)

## Getting Started

### Prerequisites

- Node.js (>=16.0.0)
- npm

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` file from `.env.example` and fill in the required values
4. Run the development server: `npm run dev`
5. Visit http://localhost:3000

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=3000
NODE_ENV=development
# Email service (SMTP)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
# Optional: session secret for future use
SESSION_SECRET=your_session_secret_here
# Contact email (where form submissions will be sent)
CONTACT_EMAIL=your-email@example.com
```

For development, you can leave the email service fields empty; emails will be logged to the console.

### Production Build

To optimize Tailwind CSS for production:

1. Install Tailwind and dependencies as dev dependencies (if not already):
   ```bash
   npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
   ```
2. Create `tailwind.config.js` and `postcss.config.js` (or use the existing ones if present).
3. Add Tailwind directives to `src/css/input.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
4. Build the CSS:
   ```bash
   npx tailwindcss -i ./src/css/input.css -o ./public/css/tailwind.css --minify
   ```
5. Start the production server:
   ```bash
   npm start
   ```

## Project Structure

```
caluzanash-portfolio/
│
├── src/                     # Source code (all application logic)
│   ├── controllers/         # Route handlers (thin layer)
│   │   ├── homeController.js
│   │   ├── aboutController.js
│   │   ├── projectController.js
│   │   ├── experienceController.js
│   │   ├── skillController.js
│   │   ├── certificationController.js
│   │   └── contactController.js
│   │
│   ├── models/              # Data access and markdown parsing
│   │   ├── contentModel.js  # Generic markdown loader with frontmatter
│   │   ├── projectModel.js
│   │   ├── experienceModel.js
│   │   ├── skillModel.js
│   │   ├── certificationModel.js
│   │   └── contactModel.js  # For storing contact messages (if DB used)
│   │
│   ├── views/               # EJS templates
│   │   ├── layouts/         # Base layout (html, head, body)
│   │   │   └── main.ejs
│   │   ├── partials/        # Reusable components (header, footer, nav, etc.)
│   │   │   ├── header.ejs
│   │   │   ├── footer.ejs
│   │   │   ├── nav.ejs
│   │   │   ├── button.ejs
│   │   │   ├── projectCard.ejs
│   │   │   └── skillBadge.ejs
│   │   ├── pages/           # Page-specific views
│   │   │   ├── home.ejs
│   │   │   ├── about.ejs
│   │   │   ├── projects.ejs
│   │   │   ├── project.ejs   # Single project detail
│   │   │   ├── experience.ejs
│   │   │   ├── experience-detail.ejs
│   │   │   ├── skills.ejs
│   │   │   ├── certifications.ejs
│   │   │   ├── certification.ejs   # Single certification detail
│   │   │   ├── resume.ejs
│   │   │   └── contact.ejs
│   │   └── errors/          # Error pages (404, 500)
│   │       ├── 404.ejs
│   │       └── 500.ejs
│   │
│   ├── routes/              # Express route definitions
│   │   ├── index.js         # Root router that mounts all route files
│   │   ├── homeRoutes.js
│   │   ├── aboutRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── experienceRoutes.js
│   │   ├── skillRoutes.js
│   │   ├── certificationRoutes.js
│   │   └── contactRoutes.js
│   │
│   ├── services/            # Business logic, third‑party integrations
│   │   ├── emailService.js  # SMTP wrapper
│   │   ├── emailService.js  # SMTP wrapper
│   │   ├── fileService.js   # Upload handling, file validation
│   │   ├── seoService.js    # Meta tag generation, sitemap helpers
│   │   └── markdownService.js# Frontmatter parsing, markdown->HTML conversion
+│   │
│   │   ├── middleware/          # Custom Express middleware
│   │   │   ├── logger.js        # Request logging (winston/pino)
│   │   │   ├── errorHandler.js  # Centralized error handling
│   │   │   ├── security.js      # Helmet, csrf, rate limiting, honeypot
│   │   │   ├── validator.js     # Input validation/sanitization (express-validator)
│   │   │   └── contentLoader.js # Loads markdown content based on route params
+│   │
│   │   ├── config/              # Configuration files
│   │   │   ├── database.js      # SQLite/PostgreSQL connection setup
│   │   │   ├── tailwind.js      # Tailwind CSS config (if needed)
│   │   │   └── siteConfig.json  # Site metadata (title, description, social links, GA ID)
+│   │
│   │   ├── utils/               # Helper functions
│   │   │   ├── dateFormatter.js
│   │   │   += slugify.js
│   │   │   └── constants.js
+│   │
│   │   ├── public/              # Static assets (served by Express static middleware)
│   │   │   ├── assets/          # Images, icons, logos
│   │   │   │   ├── projects/    # Per‑project screenshots
│   │   │   │   └── profile/     # Profile picture, resume PDF
│   │   │   += css/             # Compiled Tailwind CSS (output)
│   │   │   += js/              # Client‑side JavaScript (minimal, for interactivity)
│   │   │   └── favicon.ico
+│   │
│   │   += content/              # Markdown content files
│   │   │   += about.md
│   │   │   += experience/
│   │   │   │   += 2021-05-01-past-company.md
│   │   │   │   += 2023-10-15-current-role.md
│   │   │   += projects/
│   │   │   │   += 2022-03-10-open-source-lib.md
│   │   │   │   += 2023-11-15-portfolio-site.md
│   │   │   += skills.md
│   │   │   += certifications/
│   │   │   │   += 2022-12-google-cloud-professional.md
│   │   │   │   += 2023-06-aws-solutions-architect.md
+│   │
+│   │   += tests/                # Unit and integration tests (Jest, SuperTest)
+│   │   │   += controllers/
+│   │   │   += models/
+│   │   │   += services/
+│   │
+│   │   += .env                  # Environment variables (never committed)
+│   │   += .gitignore
+│   │   += package.json
+│   │   += README.md
+│   │   += server.js             # Entry point: Express app setup, middleware, routes
+│
+├ += Dockerfile               # Optional: for containerization
+├ += docker-compose.yml       # Optional: for local dev with PostgreSQL
+└ += .github/                 # GitHub Actions workflows (CI/CD)
+    └ += workflows/
+        += lint-test.yml
+        += deploy.yml
+```
+
+## Deployment Options
+
+### Vercel
+
+1. Install the Vercel CLI: `npm i -g vercel`
+2. Run `vercel` and follow the prompts
+3. Set environment variables in the Vercel dashboard
+
+### Render.com
+
+1. Create a new Web Service
+2. Connect your GitHub repository
+3. Set the build command: `npm install`
+4. Set the start command: `npm start`
+5. Add environment variables in the Render dashboard
+
+### Traditional VPS (e.g., Ubuntu)
+
+1. Install Node.js and nginx (as a reverse proxy)
+2. Clone the repository
+3. Run `npm install`
+4. Create `.env` with production values
+5. Build Tailwind CSS for production (see above)
+6. Start the application with a process manager (PM2):
+   ```bash
+   npm install -g pm2
+   pm2 start src/server.js --name caluza-portfolio
+   ```
+7. Configure nginx to proxy requests to the Node.js app
+
+### Docker
+
+1. Build the image: `docker build -t caluza-portfolio .`
+2. Run the container: `docker run -p 3000:3000 --env-file .env caluza-portfolio`
+
+## License
+
+MIT
