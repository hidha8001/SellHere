# SellHere

SellHere is a fully static, responsive e-commerce showcase for browsing new and inspected pre-owned cars, motorcycles, and scooters with pricing in Indian Rupees (`₹`).

No backend, database, payments, or API keys are required. Wishlist items, enquiry cart selections, and comparison lists persist in your browser via `localStorage`. All enquiry, test-drive, and contact forms operate in demo mode and clearly state that nothing is sent.

## Features

- **Home**: Architectural showroom hero with quick vehicle search, category shortcuts (Cars, Bikes, Scooters), featured vehicles, value pillars, and buyer testimonials.
- **Vehicles Catalog**: Searchable, sortable grid with filters for type, brand, price range, model year, fuel type, transmission, and condition (new or used).
- **Vehicle Details**: Multi-view gallery, transparent `₹` pricing, specifications, condition and kilometres driven, interactive EMI calculator, enquiry and test-drive demo forms, and similar vehicles.
- **Compare**: Side-by-side specification comparison for up to 3 vehicles.
- **Wishlist & Enquiry Cart**: Saved vehicles and shortlists persisted locally in `localStorage`.
- **About, Contact & FAQ**: Company background, demo contact form, showroom information, and searchable frequently asked questions.

## Editing Vehicle Data

All 12 sample vehicles live in one file:

```text
src/data/vehicles.ts
```

Update prices, kilometres driven, brands, descriptions, specifications, or image imports directly in that file.

## Local Development

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Build the production bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Type-check the project:

```bash
npm run lint
```

## Deploying to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml`, which executes `npm install`, `npm run build`, and publishes `dist/` to GitHub Pages.

Routing uses `HashRouter` and Vite is configured with `base: './'`, so deep links and page refreshes work seamlessly under any GitHub Pages repository subpath.

### Fixing a Blank Page on GitHub Pages

- Confirm **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**, not **Deploy from a branch** (serving the raw root `index.html` references unbuilt `./src/main.tsx` and produces a blank screen).
- Check the **Actions** tab and confirm **Deploy to GitHub Pages** succeeded using Node 22.
- Confirm your browser loads `./assets/index-*.js` and `./assets/index-*.css` without 404 errors in DevTools → Console/Network.
