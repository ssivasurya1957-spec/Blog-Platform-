# HIDDEN STORE — Full-Stack E-Commerce Platform

A complete, production-ready e-commerce web application built with **React.js**, **Tailwind CSS**, **Node.js**, **Express.js**, **MongoDB**, **JWT Authentication**, **Cloudinary**, and **Razorpay Test Mode**.

---

## Key Features

### Customer Storefront
- **Modern Navy & Blue UI**: Crisp white storefront with dark navy (`#0B1736`) and electric blue (`#2563EB`) theme, smooth animations, and responsive desktop/tablet/mobile layouts.
- **Home Page**: Hero showcase, interactive Categories Sidebar, Featured Products, Latest Arrivals, and Shop by Brand strip.
- **Product Discovery**: Full catalog page (`/products`) with keyword search, category & brand filtering, price range filter, minimum rating filter, stock filter, sorting (newest, popularity, price low-to-high / high-to-low, top rated, highest discount), and pagination.
- **Product Details (`/products/:id`)**: Multi-image gallery, original & selling price with discount percentage, stock availability, specifications table, customer reviews & ratings submission, **Add to Cart**, **Buy Now**, and **Related Products**.
- **Authentication & Profile**: Registration, login, bcryptjs password hashing, JWT session persistence, Forgot Password & Reset Password token flow, Profile & shipping address editor, and password change.
- **Shopping Cart**: Persistent MongoDB `Cart` collection synced on login (with guest `localStorage` cart merge), quantity controls, automatic subtotal, discount savings, free-shipping calculation (₹999+), and item removal.
- **Checkout & Payments**: Shipping address validation, Order Summary, **Cash on Delivery (COD)**, **Razorpay Test Mode** (live Razorpay Checkout + HMAC SHA-256 verification when test keys are provided, plus built-in Razorpay Sandbox Simulator when running locally without keys), and Order Confirmation page.
- **My Orders & Tracking**: Order history (`/orders`) and step-by-step visual order tracking timeline (`/orders/:id`).

### Secure Admin Dashboard (`/admin`)
- Protected by `protect` + `adminOnly` JWT middleware and frontend `AdminRoute`.
- **Overview**: Total Revenue, Total Orders, Total Products, Total Users, Recent Orders table, and Low-Stock Watchlist.
- **Products Management**: Create, edit, and delete products; upload multiple images (Cloudinary when configured, automatic local `/uploads` fallback otherwise) or paste image URLs; manage specifications and flags.
- **Categories & Brands**: Full CRUD management with linked-product deletion protection.
- **Orders Management**: View all orders, filter by status, inspect shipping & item details, and update order status (`Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`).
- **Users Management**: View all users, toggle `user`/`admin` roles, activate/deactivate accounts, and remove users.
- **Payment Records**: View all `Payments` transactions (`Razorpay` & `COD`), filter by status, and reconcile payment statuses (`Pending`, `Paid`, `Failed`, `Refunded`).

---

## Project Structure

```text
proj 3/
├── package.json                 # Root helper scripts
├── README.md                    # Documentation
├── backend/
│   ├── .env                     # Active local environment variables
│   ├── .env.example             # Environment template
│   ├── package.json
│   ├── uploads/                 # Local image upload fallback directory
│   └── src/
│       ├── app.js               # Express app, security middleware & routes
│       ├── server.js            # Server entry point & auto-seeding
│       ├── config/
│       │   ├── db.js            # MongoDB connection + MongoMemoryServer fallback
│       │   ├── cloudinary.js    # Cloudinary SDK configuration
│       │   └── razorpay.js      # Razorpay SDK configuration
│       ├── models/              # Mongoose schemas (7 collections)
│       │   ├── User.js          # Collection: Users
│       │   ├── Product.js       # Collection: Products
│       │   ├── Category.js      # Collection: Categories
│       │   ├── Brand.js         # Collection: Brands
│       │   ├── Cart.js          # Collection: Cart
│       │   ├── Order.js         # Collection: Orders
│       │   └── Payment.js       # Collection: Payments
│       ├── middleware/
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   └── uploadMiddleware.js
│       ├── controllers/
│       ├── routes/
│       ├── utils/
│       │   └── orderHelper.js
│       └── seed/
│           └── seedData.js      # Sample users, categories, brands, products, orders
└── frontend/
    ├── .env
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── api/axios.js
        ├── context/             # AuthContext, CartContext, ToastContext
        ├── utils/formatters.js
        ├── components/          # Navbar, Footer, ProductCard, CategorySidebar, Guards
        └── pages/               # Storefront, Auth, Cart, Checkout, Orders, Admin
```

---

## Prerequisites

- **Node.js** v18+ (verified with Node v24.18.0) and **npm** v9+
- **MongoDB** (local `mongod` or **MongoDB Atlas** URI).  
  > **Note for quick local testing**: If a local MongoDB daemon is not running and `USE_MEMORY_DB_FALLBACK=true` is set in `backend/.env`, the backend automatically starts an in-memory MongoDB instance (`mongodb-memory-server`) and seeds sample data so you can run and test immediately.

---

## Installation & Setup

### 1. Install Dependencies
From the root directory (`proj 3`):
```bash
npm run install:all
```
Or install each workspace individually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

#### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and customize:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# MongoDB (Local or MongoDB Atlas)
MONGO_URI=mongodb://127.0.0.1:27017/hidden_store
USE_MEMORY_DB_FALLBACK=true

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Cloudinary (Optional in dev - falls back to /uploads if left empty)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Razorpay Test Mode (Optional in dev - simulated checkout modal works if left empty)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

#### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed Sample Database (Optional)
The backend automatically seeds sample data on startup if `Users` and `Products` collections are empty. To force-reset and re-seed a persistent MongoDB database manually:
```bash
npm run seed
```

---

## Running the Application

Open two terminal windows from the project root:

**Terminal 1 — Start Backend API (`http://localhost:5000`)**
```bash
npm run dev:backend
```

**Terminal 2 — Start Frontend App (`http://localhost:5173`)**
```bash
npm run dev:frontend
```

---

## Demo Test Accounts

| Role     | Email                   | Password    |
|----------|-------------------------|-------------|
| Admin    | `admin@hiddenstore.com` | `Admin@123` |
| Customer | `user@hiddenstore.com`  | `User@123`  |

*(The Login page also includes one-click "Demo Customer" and "Demo Admin" quick-fill buttons.)*

---

## Core API Endpoints

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`, `PUT /api/auth/profile`, `POST /api/auth/forgot-password`, `PUT /api/auth/reset-password/:token`
- **Products**: `GET /api/products`, `GET /api/products/:id`, `POST /api/products/:id/reviews`, `POST /api/products` (Admin), `PUT /api/products/:id` (Admin), `DELETE /api/products/:id` (Admin)
- **Categories & Brands**: `GET /api/categories`, `POST/PUT/DELETE /api/categories` (Admin), `GET /api/brands`, `POST/PUT/DELETE /api/brands` (Admin)
- **Cart**: `GET /api/cart`, `POST /api/cart`, `POST /api/cart/sync`, `PUT /api/cart/:productId`, `DELETE /api/cart/:productId`, `DELETE /api/cart`
- **Orders & Payments**: `POST /api/orders`, `GET /api/orders/my-orders`, `GET /api/orders/:id`, `POST /api/payments/razorpay/order`, `POST /api/payments/razorpay/verify`
- **Admin**: `GET /api/admin/stats`, `GET/PUT/DELETE /api/admin/users`, `GET /api/admin/orders`, `PUT /api/admin/orders/:id/status`, `GET /api/admin/payments`, `PUT /api/admin/payments/:id`, `POST /api/upload`

---

## Deployment Guide

1. **Database**: Create a MongoDB Atlas cluster, whitelist your server IP, and set `MONGO_URI` in production environment variables with `USE_MEMORY_DB_FALLBACK=false`.
2. **Media & Payments**: Add production/test keys for `CLOUDINARY_*` and `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.
3. **Backend Deployment (Render / Railway / VPS)**:
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Set `NODE_ENV=production` and `CLIENT_URL=https://your-frontend-domain.com`.
4. **Frontend Deployment (Vercel / Netlify)**:
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Set `VITE_API_URL=https://your-backend-domain.com/api`.
