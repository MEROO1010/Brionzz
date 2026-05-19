# BRIONZZ — Luxury Watch E-Commerce

A full-stack luxury watch store built with **React.js + Tailwind CSS** (frontend) and **Laravel 11** (backend API).

---

## Project Structure

```
brionzz/
├── frontend/          # React.js Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.js        # Sticky gold nav with cart badge
│   │   │   │   └── Footer.js        # Newsletter + links + socials
│   │   │   └── home/
│   │   │       ├── HeroSection.js   # Auto-sliding hero with watch SVG
│   │   │       ├── FlashSale.js     # 3-column category banners
│   │   │       ├── BestInStore.js   # Tabbed product grid
│   │   │       ├── FeaturedProduct.js # Split featured watch section
│   │   │       ├── WatchGallery.js  # 6-col masonry gallery
│   │   │       ├── Testimonial.js   # Sliding quote section
│   │   │       ├── ProductCategories.js # 5 category cards
│   │   │       └── RecentBlog.js    # 2-col blog posts
│   │   ├── pages/
│   │   │   ├── HomePage.js          # Landing page (all sections)
│   │   │   ├── ShopPage.js          # Filterable product grid
│   │   │   ├── ProductPage.js       # Single product detail
│   │   │   └── CartPage.js          # Cart with quantity controls
│   │   ├── context/
│   │   │   └── CartContext.js       # Global cart state (useReducer)
│   │   ├── services/
│   │   │   └── api.js               # Axios instance + API methods
│   │   ├── App.js                   # Router + CartProvider
│   │   └── index.css                # Tailwind + custom CSS
│   ├── tailwind.config.js           # Gold/dark custom theme
│   └── package.json
│
└── backend/           # Laravel 11 REST API
    ├── app/
    │   ├── Http/Controllers/
    │   │   ├── AuthController.php       # Register/login/logout (Sanctum)
    │   │   ├── ProductController.php    # CRUD + featured + wishlist
    │   │   ├── CategoryController.php   # CRUD categories
    │   │   ├── OrderController.php      # Orders with stock management
    │   │   └── NewsletterController.php # Email subscribe
    │   └── Models/
    │       ├── Product.php          # Scopes: active, featured, byCategory
    │       ├── Category.php
    │       ├── Order.php            # Auto order_number generation
    │       └── OrderItem.php
    ├── database/
    │   ├── migrations/              # All schema migrations
    │   └── seeders/
    │       └── DatabaseSeeder.php   # 5 categories + 8 products + admin user
    ├── routes/
    │   └── api.php                  # Versioned routes (/api/v1/...)
    ├── composer.json
    └── .env.example
```

---

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm start              # http://localhost:3000
```

### Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate

# Configure database in .env, then:
php artisan migrate --seed
php artisan serve      # http://localhost:8000
```

---

## API Endpoints

| Method | Endpoint                        | Auth   | Description           |
|--------|---------------------------------|--------|-----------------------|
| POST   | /api/v1/register                | —      | Register              |
| POST   | /api/v1/login                   | —      | Login (Sanctum token) |
| GET    | /api/v1/products                | —      | List products         |
| GET    | /api/v1/products/featured       | —      | Featured products     |
| GET    | /api/v1/products/{id}           | —      | Single product        |
| GET    | /api/v1/categories              | —      | All categories        |
| POST   | /api/v1/newsletter/subscribe    | —      | Subscribe email       |
| GET    | /api/v1/orders                  | Bearer | User orders           |
| POST   | /api/v1/orders                  | Bearer | Place order           |
| PATCH  | /api/v1/orders/{id}/cancel      | Bearer | Cancel order          |
| GET    | /api/v1/wishlist                | Bearer | User wishlist         |

---

## Tech Stack

**Frontend**
- React 18 + React Router 6
- Tailwind CSS 3 (custom gold/dark luxury theme)
- Lucide React icons
- Axios (with Sanctum token interceptor)
- Context API + useReducer (cart state)

**Backend**
- Laravel 11
- Laravel Sanctum (API token auth)
- MySQL / PostgreSQL
- Eloquent ORM (soft deletes, scopes, relationships)
- RESTful JSON API

---

## Design System

| Token        | Value     | Usage                  |
|--------------|-----------|------------------------|
| `gold-400`   | `#e8c46a` | Highlights, hover      |
| `gold-500`   | `#c9891a` | Primary brand gold     |
| `gold-600`   | `#a86913` | Buttons, CTAs          |
| `dark-900`   | `#0a0804` | Main background        |
| `dark-800`   | `#12100a` | Card backgrounds       |
| Font display | Playfair Display | Headings, brand |
| Font body    | Cormorant Garamond | Body text   |
| Font sans    | DM Sans   | UI elements, labels    |
