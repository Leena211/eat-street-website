# EAT STREET by Heritage

An unofficial student project presenting a selection of six food-stall menus and visitor information for EAT STREET by Heritage in Nagpur. The responsive site brings local food photography, menu browsing, craving suggestions, meal combinations, review summaries, an enquiry demo, and a virtual food tray together in one place.

## Project features

- Browse six stall menus; search across stalls and filter by category, dietary preference, or price.
- Configure all 54 Gurung's Momo preparation and filling combinations.
- Get recommendations from the craving selector and build suggested meal combinations.
- Add menu items to a virtual tray, update quantities, and review totals. Tray contents persist in this browser using `localStorage`.
- Explore a keyboard-accessible photo gallery lightbox and responsive Google review summaries.
- Use the enquiry form for frontend-only validation; it does not transmit or store enquiry details.
- Browse business hours, location, and directions through the supplied Google Maps search link.

Menus, prices, opening hours, and review summaries are based on information supplied to the project. Prices and hours can change; confirm them with the outlet before visiting. Food images are illustrative and are not verified photographs of dishes served by the business.

## Technologies

- React 18
- Vite 6
- React Router with `HashRouter`
- Tailwind CSS 4
- GSAP and ScrollTrigger
- Lucide React icons

## Requirements and local development

Use Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Local photographs and their asset map are in `public/images/hero/` and `src/data/images.js`. Photo credits are provided in `public/images/CREDITS.md`.

## GitHub Pages

The app uses `HashRouter` for client-side routes and Vite's relative `base: './'` setting for project-subpath asset URLs. Build with `npm ci` and `npm run build`, then publish the contents of `dist/` using a GitHub Pages deployment workflow. In repository settings, choose **Settings > Pages > GitHub Actions** for an Actions-based deployment. This project does not include an automatic Pages workflow; add or configure one at the Git repository root to publish `dist/`.

## Project status and disclosures

This is an unofficial student project by [Leena211](https://github.com/Leena211); it is not endorsed by the business and does not imply owner permission. The six featured menus may not represent every food-court brand. The virtual tray is for meal planning only: the site does not place orders or process payments. Enquiry submissions are not sent, reservations are not confirmed, and personal enquiry details are not persisted.
