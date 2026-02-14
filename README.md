# TechHub - Ecommerce Angular Application

A professional ecommerce platform built with **Angular 21** and **Tailwind CSS**.

## 🚀 Quick Start

```bash
cd ecommerce-app
npm start
```

Open `http://localhost:4200`

## ✨ Features

- 10 real electronics products
- Shopping cart (persistent localStorage)
- Multi-language support (English, Hindi)
- Product search & filtering (category, price)
- Product details page with specifications
- Smart pagination (8 items/page)
- Responsive design (mobile, tablet, desktop)
- Real product ratings & reviews
- Related product recommendations
- Cart item count badge

## 📁 Project Structure

```
src/app/
├── components/          # Pages (header, footer, home, products, etc.)
├── services/            # Business logic (product, cart, translation, pagination)
├── app.routes.ts        # Routing configuration
└── app.config.ts        # App setup
```

## 📱 Pages

| Page | Route | Features |
|------|-------|----------|
| Home | `/` | Hero, features, newsletter |
| Shop | `/products` | Grid, filters, search |
| Details | `/product/:id` | Specs, reviews, related items |
| Cart | `/cart` | Items, quantities |
| About | `/about` | Company info |

## 🛠 Tech Stack

- Angular 21
- Tailwind CSS 4
- TypeScript
- RxJS & Signals

## 📝 Customize

**Add Product**: Edit `product.service.ts`
**Change Colors**: Edit `tailwind.config.js`
**Update Copy**: Edit component `.html` files

**Status**: ✅ Production Ready