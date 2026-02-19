# Farooq Optical Service - Headless WooCommerce E-Commerce Store

## Overview
A headless e-commerce frontend for **Farooq Optical Service**, an eyewear business based in Lahore, Pakistan. The frontend connects to a WordPress/WooCommerce backend at `https://farooqopticalservice.com` via REST API proxy routes.

## Architecture
- **Frontend**: React SPA with Tailwind CSS, shadcn/ui components, React Query
- **Backend**: Express.js server acting as a proxy to WooCommerce REST API
- **CMS**: WordPress + WooCommerce (hosted externally at farooqopticalservice.com)
- **Cart**: Client-side localStorage with React hooks
- **Payments**: Cash on Delivery (COD) only

## Project Structure
```
client/src/
├── components/
│   ├── header.tsx          # Responsive header with search, cart, mobile nav
│   ├── footer.tsx          # Store info, links, contact details
│   ├── product-card.tsx    # Product card with discount badge, rating
│   └── product-grid.tsx    # Responsive grid with loading/error states
├── pages/
│   ├── home.tsx            # Hero, USP, categories, product sections, FAQ
│   ├── shop.tsx            # All products with filter/sort/pagination
│   ├── category.tsx        # Category-specific product listing
│   ├── product.tsx         # Product detail with gallery, add to cart
│   ├── cart.tsx            # Shopping cart management
│   ├── checkout.tsx        # COD checkout with order creation
│   ├── search.tsx          # Product search results
│   ├── about.tsx           # About page with store info
│   └── not-found.tsx       # 404 page
├── lib/
│   ├── api.ts              # WooCommerce API client functions
│   ├── cart.tsx             # Cart state management (localStorage)
│   ├── types.ts            # TypeScript interfaces for WooCommerce data
│   ├── queryClient.ts      # React Query client config
│   └── utils.ts            # Utility functions
└── App.tsx                 # Routes and layout

server/
├── routes.ts               # WooCommerce API proxy with caching
├── index.ts                # Express server setup
└── storage.ts              # Storage interface
```

## Business Details
- **Name**: Farooq Optical Service
- **Address**: 10 Allama Iqbal Road, Bohar Wala Chowk, Near Railway Station, Lahore 54000
- **Market**: Pakistan only
- **Payment**: Cash on Delivery (COD)
- **Shipping**: Free above Rs 3000, otherwise Rs 200

## Secrets Required
- `WC_CONSUMER_KEY`: WooCommerce REST API Consumer Key
- `WC_CONSUMER_SECRET`: WooCommerce REST API Consumer Secret

## Design
- **Primary Color**: Orange (#F5A623) - HSL 36 95% 55%
- **Fonts**: Work Sans (body), Urbanist (headings)
- **Style**: Clean, modern, responsive with mobile-first approach

## Vercel Deployment
The project is configured for Vercel deployment alongside the Replit setup:
```
api/
├── _lib/
│   └── wc.ts               # Shared WooCommerce fetch helper
└── wc/
    ├── products/
    │   ├── index.ts         # GET /api/wc/products
    │   └── [id].ts          # GET /api/wc/products/:id
    ├── categories/
    │   ├── index.ts         # GET /api/wc/categories
    │   └── [id].ts          # GET /api/wc/categories/:id
    └── orders.ts            # POST /api/wc/orders
vercel.json                  # Build config + SPA routing
```

### Vercel Environment Variables
- `WC_CONSUMER_KEY` - WooCommerce API key
- `WC_CONSUMER_SECRET` - WooCommerce API secret
- `WC_API_URL` (optional) - Override WordPress API base URL (default: https://farooqopticalservice.com/wp-json/wc/v3)

## Recent Changes
- Feb 2026: Added Vercel deployment support
  - Serverless API functions mirroring Express proxy routes
  - vercel.json with SPA routing and API rewrites
  - WC_API_URL env var for flexible WordPress backend URL
- Feb 2026: Initial build - complete headless WooCommerce frontend
  - All pages: Home, Shop, Category, Product, Cart, Checkout, Search, About
  - WooCommerce API proxy with in-memory caching (5 min TTL)
  - Responsive design with mobile navigation
  - COD-only checkout flow
