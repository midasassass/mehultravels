# Mehul Travels

A responsive, static Next.js travel website with GSAP animations, 11 destination guides, travel-style filters, custom holiday and transport enquiries.

## Business contact

- Phone: [+91 83838 26737](tel:+918383826737)
- Email: [mehultravelsindia@gmail.com](mailto:mehultravelsindia@gmail.com)

Contact details are managed in `lib/contact.ts` and displayed as clickable links on the contact page and every page's footer.

## Local development

Use Node.js 22 or newer.

```bash
npm install
node scripts/prepare-assets.mjs
npm run dev
```

## Static build

```bash
npm run build
```

The prebuild step downloads the original destination photography and Google Fonts into `public/` if absent. Build-time network access is needed on the first build; all assets are then served locally. Deploy the contents of `out/` to any static host. No Next.js server or database is required.

GitHub Actions builds and verifies every push to main. The ready-to-host static website is available as the build run's artifact. To deploy to GitHub Pages, choose GitHub Actions in repository Settings → Pages, then run the **Deploy website to GitHub Pages** workflow.

Set `NEXT_PUBLIC_SITE_URL` to the final domain before building. Set `NEXT_PUBLIC_BASE_PATH` only for subdirectory deployments; the Pages workflow supplies both automatically.

## Features and editing

- `lib/travel.ts`: all destination records, suggested itineraries and FAQs.
- `app/page.tsx`: editorial homepage.
- `app/globals.css`: responsive styling.
- `components/EnquiryForm.tsx`: Formspree enquiries.
- `lib/contact.ts`: phone and email.
- `scripts/prepare-assets.mjs`: reproducible original photography and fonts.
- About, contact, privacy, sitemap, robots and 404 pages.
- Reduced-motion support, accessible labels and keyboard navigation.
- A trip planner carries destination, travel month and party size to the contact form.

Both enquiry forms POST to **https://formspree.io/f/xzerlwjv**. The email displayed on the website does not change Formspree's configured recipient. Verify the recipient and final domain in the Formspree dashboard and send a live test enquiry to confirm inbox delivery.

Suggested itineraries are inspiration, not confirmed bookings. Final prices, inclusions and terms must be agreed in writing. No unverified prices, testimonials, accreditations or office addresses are included.

Images are from Unsplash and are destination inspiration, not company-owned properties. Source URLs are recorded in `public/images/credits.json` during asset preparation. Google Fonts OFL licenses are downloaded alongside the fonts.
