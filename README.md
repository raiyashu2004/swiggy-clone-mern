# Swiggy – Full-Stack MERN Food Delivery Application

A full-stack, responsive web application inspired by **Swiggy**, built with the MERN stack (MongoDB, Express.js, React, Node.js). Features authentic Swiggy design tokens, in-memory zero-config fallback database auto-seeding, interactive live order tracking, and clean, streamlined code.

## 🌟 Key Features
- **Authentic Swiggy UI Design System**: Crisp white card listings, Swiggy Orange (`#FC8019`) branding, floating green quantity buttons, dynamic promo banners, and responsive multi-column layouts without dark mode or blur artifacts.
- **RESTful API Backend**: Built with Express.js & Node.js (`swiggy-backend`) on Port 5001 using `express-async-handler` for global error handling and `morgan` HTTP request logging.
- **Zero-Config Database Auto-Seeding**: Uses Mongoose and `mongodb-memory-server` out-of-the-box. When run locally, if an external MongoDB instance is not connected, it automatically boots an in-memory database and seeds top gourmet restaurants and dishes.
- **Full Order & Cart Lifecycle**: Real-time cart calculation with Swiggy coupon codes (`WELCOME50`, `SWIGGYIT`), multi-step checkout, and live order tracking with simulated delivery status advancement.

## 📁 Project Structure
```
├── backend/                  # Express API server & Mongoose models (Port 5001)
│   ├── config/db.js          # MongoDB connection with zero-config auto-seeding
│   ├── data/seedData.js      # Gourmet Swiggy restaurant & dish dataset
│   ├── middleware/           # JWT authentication & route protection
│   ├── models/               # User, Restaurant, and Order schemas
│   ├── routes/               # API routes (auth, restaurants, orders)
│   └── server.js             # API entry point & health endpoint
├── frontend/                 # Vite React SPA (Port 5173)
│   ├── src/
│   │   ├── components/       # Navbar, RestaurantCard, CartDrawer, AuthModal, HeroCarousel
│   │   ├── context/          # AuthContext and CartContext state providers
│   │   ├── pages/            # Home, RestaurantDetail, Checkout, OrderTracking, MyOrders
│   │   └── index.css         # Swiggy design system & responsive styling
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### 1. Start Backend API Server
```bash
cd backend
npm install
npm run dev
```
The backend server will start on `http://localhost:5001/` and auto-seed the database.

### 2. Start Frontend SPA
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser to experience Swiggy!
