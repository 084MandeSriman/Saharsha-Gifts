# Saharsha Gifts — Complete Dynamic E-Commerce Platform 🎁

A full personalized-gifting storefront + backend + admin panel, built on the same proven
architecture as the Jhanvika Jewelleries project this was cloned from, re-themed and re-content'd
end to end for a gifting brand based on your reference screenshots.

## What's in this build

- **Storefront**: Hero, category grid, New Arrivals / Personalized Gifts / Best Sellers / Gift
  Hampers sections (each with its own feature row, matching your references), Instagram-style
  gallery, Seasonal Collections (Diwali/Christmas/Valentine's/Holi/Eid/New Year), testimonials,
  newsletter, full shop/filter/search, product detail with reviews, cart, checkout, order
  history with PDF invoice download, wishlist, account dashboard
- **Backend**: Express + MySQL, JWT auth with OTP, email notifications (console-logged in dev
  mode), Razorpay payment integration (code-complete, needs your own keys), reviews with
  moderation, product image upload/compression, coupons, returns, service requests
- **Admin panel** (`/admin`): dashboard, products (with image manager), categories, hero slides,
  seasonal collections, testimonials, coupons, orders, analytics (charts), inventory

## New/changed vs. the Jhanvika base

- Full pink/rosewood design system (Playfair Display + Dancing Script + Poppins) replacing the
  gold/maroon jewellery palette
- `GiftArt.jsx` — new procedural SVG art (gift box, mug, photo frame, cushion, LED lamp,
  keychain, diary, decorative dome) replacing the jewellery-specific `JewelArt.jsx`
- New categories, 21 gift products, testimonials, hero slides, and 6 seasonal collections in the
  seed data, matching the products/prices visible in your reference screenshots
- New `collections` table + API (`GET /api/collections`, `GET /api/collections/:slug/products`)
  powering the Seasonal Collections section and dedicated `/collections/:slug` pages
- Removed the jewellery-specific spec fields (gold purity, diamond clarity, hallmark, etc.) —
  replaced with generic SKU/HSN/GST fields relevant to any product catalogue
- Service request types changed from jewellery services (try-at-home, gold exchange...) to
  gift-relevant ones (gift consultation, video shopping, custom gifts, corporate bulk orders)
- Order numbers now use an `SG-` prefix; default coupon is `SAHARSHA10`

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
```
Fill in `.env` with your own values (MySQL password, JWT secret; Razorpay/SMTP/SMS are optional —
leave blank to run everything in dev mode with console-logged emails/OTPs).

```bash
npm run db:schema
npm run db:migrate
npm run db:seed
npm run dev            # → http://localhost:5000
```

### 2. Frontend
```bash
cp .env.example .env
npm install
npm run dev             # → http://localhost:5173
```

### 3. Admin panel
`http://localhost:5173/admin/login` → `admin@saharsha.in` / `Admin@123`

## Honest notes

- **Instagram Gallery** is a styled static section, not a live feed — pulling real posts needs
  Meta's Instagram Graph API and a connected business account (your own developer credentials).
  It's built with the same visual language as your reference so it's easy to swap in real content
  or wire up the Graph API later.
- **Product photography** is still the procedural `GiftArt` SVG system, not real photos (same
  limitation as the Jhanvika base) — use the admin image upload feature (camera icon on each
  product row) to add real product photos any time; they'll automatically appear everywhere that
  product is shown, exactly like in the original project.
- **Seasonal Collections**: Diwali, Valentine's, Christmas, and New Year each have one linked
  product from the seed data; Holi and Eid are seeded but empty — assign products to them via the
  admin panel's collection field when you're ready (the field exists on `products.collection_id`;
  a dedicated "assign to collection" admin UI control wasn't built in this pass, so this is done
  by updating a product's `collection_id` directly, or ask for that admin UI to be added).
- **Razorpay/SMTP/SMS**: same as the original — code-complete and tested for correctness (order
  creation, signature verification, refunds, webhook handling with proper raw-body verification),
  but live sending/processing needs your own account credentials in `.env`.

## Verified before delivery

Tested against a real MariaDB/MySQL instance from a clean database: schema → migration → seed all
applied without error, every new endpoint (categories, gift products by badge, hero slides,
collections, collection products) returned correct data, a full register → address → cart → order
flow completed with the correct `SG-` order number prefix and `SAHARSHA10` coupon discount, admin
login worked, and both the frontend production build and dev server booted cleanly.
