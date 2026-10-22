# farooqspinning_demosite

Premium multi-page website demo for **Farooq Enterprises** — built with React, Vite and Tailwind CSS.

> **Frontend design demonstration only.** This is a client-presentation build. No WordPress, no backend, no database, no admin panel. The code is structured so it can be rebuilt as a WordPress theme once the design is approved.

---

## Run it locally

```bash
cd farooq-enterprises-demo
npm install
npm run dev
```

Open **http://localhost:5173**

Production check:

```bash
npm run build
npm run preview     # http://localhost:4173
```

## Stack

| Purpose            | Technology                                  |
| ------------------ | ------------------------------------------- |
| UI                 | React 19 (JSX)                              |
| Build tool         | Vite 8                                      |
| Styling            | Tailwind CSS 4 (CSS-first `@theme` tokens)  |
| Routing            | React Router DOM 7                          |
| Icons              | Lucide React                                |

## Routes

| Route                    | Page                                                            |
| ------------------------ | --------------------------------------------------------------- |
| `/`                      | Home                                                            |
| `/about`                 | About Us                                                        |
| `/company-profile`       | Company Profile                                                 |
| `/vision-mission`        | Vision & Mission                                                |
| `/products`              | Product overview                                                |
| `/products/men-socks`    | Men Socks                                                       |
| `/products/women-socks`  | Women Socks                                                     |
| `/products/sports-socks` | Sports Socks                                                    |
| `/products/children-socks` | Children Socks                                                |
| `/products/towels`       | Towels                                                          |
| `/manufacturing`         | Our Manufacturing (6 production stages)                         |
| `/quality`               | Quality Control (7 checkpoints)                                 |
| `/certification`         | Certification                                                   |
| `/exhibition`            | Exhibition                                                      |
| `/gallery`               | Gallery with category filters + lightbox                        |
| `/contact`               | Contact Us (validated enquiry form)                             |
| `*`                      | 404 page                                                        |

## Project structure

```
src/
├── assets/images/     # all photography (local, replaceable)
├── components/        # reusable UI
│   ├── Button.jsx          Header.jsx         Footer.jsx
│   ├── Hero.jsx            PageBanner.jsx      Breadcrumb.jsx
│   ├── SectionHeading.jsx  ProductCard.jsx     ProductGrid.jsx
│   ├── CTASection.jsx      GalleryGrid.jsx     Lightbox.jsx
│   ├── ContactForm.jsx     CertificationStrip.jsx
│   ├── StatBand.jsx        Reveal.jsx          ScrollToTop.jsx
├── data/              # navigation, products, operations, media, site info
├── pages/             # one component per route
├── App.jsx            # router + layout
├── main.jsx
└── index.css          # Tailwind entry + design tokens
```

## Content & image notes

- Copy is written for **Farooq Enterprises** (Faisalabad, Pakistan — custom socks and terry
  towels, a subsidiary of Caprico Sports). Company facts, contact details, process steps and
  product categories were taken from the live client site and are marked for review.
- Placeholder copy is deliberately limited to areas where verified information was not
  available (certificate details, exhibition notes, gallery captions).
- All photography is stored locally in `src/assets/images/` and can be swapped file-for-file
  with the client's final images — no code changes required.

## Converting to WordPress later

- Every page is a self-contained React route → one WordPress page template each.
- `src/data/*.js` maps directly to Custom Post Types / taxonomy terms
  (products → CPT + categories, gallery → CPT with ACF gallery field).
- `src/components/ContactForm.jsx` is the single place to connect Contact Form 7,
  WP Mail, or a REST endpoint.
- Colour and typography tokens live in `src/index.css` under `@theme` and can be mirrored
  into the theme's `style.css`.
