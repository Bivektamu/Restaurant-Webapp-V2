<p align="center">
    <img alt="Restaurant Logo" src="https://restaurantapp.netlify.app/static/82ea22131d7041d5b3cf6869b7736b6c/6d0de/logo.avif" width="100" />
</p>
<h1 align="center">
 🍴RESTAURANT App – For Restaurant Owners
</h1>

A modern, elegant, and fully responsive restaurant website template designed for restaurant owners to establish an online presence, showcase their brand, and attract potential online customers.

Live Demo: https://restaurantapp.netlify.app/

## 🚀 Features

-   Modern, clean, and elegant design
-   Fully responsive layout for desktop and mobile
-   Hero section with carousel across all pages
-   Showcase popular dishes and special offers
-   Reservation and contact forms (frontend only)
-   Blog integration with individual blog pages
-   Team and testimonial sections to build credibility
-   Easy to customize for branding purposes
-   Fast and SEO-friendly (built with Gatsby)

---

## 🖼️ Pages Overview

1. **Homepage** – Hero carousel, popular dishes, offer banner, reservation prompt, and recent blogs
2. **Menu Page** – Listings of dishes with images, titles, and descriptions
3. **Book a Table** – Reservation form (frontend only)
4. **Blogs** – Blog listing with cards; individual blog pages on click
5. **About Us** – Team member cards with social links, testimonials slider
6. **Contact Us** – “Get in touch” form (frontend only)

---

## 🛠️ Built With

-   **Frontend**: React, Gatsby, HTML, JavaScript, SASS
-   **CMS / Data**: Contentful, GraphQL
-   **Styling & Layout**: SASS, modern responsive design principles
-   **Deployment**: Netlify

## App Info

---

## ⚙️ Installation

Clone the repo and run locally:

# Clone the repository

git clone https://github.com/<your-username>/<your-repo>.git

# Navigate into the project folder

cd <your-repo>

# Install dependencies

nvm use

pnpm install

# Run the development server

pnpm develop

The site should now be running at http://localhost:8000.

### Environment variables

Copy `.env.example` to `.env` and fill in your Contentful credentials before
building or developing:

```bash
cp .env.example .env
```

`CONTENTFUL_SPACE_ID` and `CONTENTFUL_ACCESS_TOKEN` are read at build time by
`gatsby-source-contentful`. On Netlify, set the same two variables in the
site's environment settings.

---

## 🧪 Quality gate

Every change should pass the same gate locally and in CI:

```bash
pnpm run format:check   # Prettier formatting check
pnpm run lint           # ESLint
pnpm test               # Jest unit tests
pnpm run verify         # all three, in order
```

-   `pnpm run format` rewrites files with Prettier.
-   Node is pinned in `.nvmrc` and `engines` to 16, the version this Gatsby 3
    stack is pinned to until the upgrade. CI installs from the same pin.
-   Dependencies are locked with pnpm (see `packageManager` in `package.json`);
    CI installs with `pnpm install --frozen-lockfile`.
-   CI runs on push and pull request via `.github/workflows/ci.yml`.
-   `gatsby build` is not part of the gate yet; it needs Contentful credentials
    and a Gatsby-supported Node version.

---

## 📦 Usage

This project is frontend-only, ideal as a starter template for restaurant websites.

-   Customize menus, blogs, and team info via Contentful
-   Replace images, colors, and branding to match your restaurant
-   Add backend functionality if needed (e.g., for reservations or contact forms)

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch: git checkout -b feature/your-feature
3. Commit your changes: git commit -m 'Add some feature'
4. Push to the branch: git push origin feature/your-feature
5. Open a Pull Request

### Author

Bivek Jang Gurung

### License

This project is licensed under the MIT License
