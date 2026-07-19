<div align="center">

# 🍕 Swiggy – Full-Stack MERN Food Delivery Application

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.9-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Live_Demo-GitHub_Pages-FC8019?logo=github&logoColor=white)](https://raiyashu2004.github.io/swiggy-clone-mern/)

An authentic, production-grade **Swiggy** food delivery platform built from scratch using the **MERN Stack** (MongoDB, Express.js, React, Node.js). Engineered with clean, concise code, zero-config in-memory database auto-seeding, interactive live order tracking, and a smart dual-mode client fallback engine that allows full operation right inside the browser on static hosting platforms like **GitHub Pages**!

[🌐 View Live Demo on GitHub Pages](https://raiyashu2004.github.io/swiggy-clone-mern/) • [📦 Explore Code Structure](#-project-directory--architecture) • [🚀 Quick Start Guide](#-quick-start--installation)

---

</div>

## 🌟 Key Architectural & Feature Highlights

### 1. 🎨 Authentic Swiggy UI Design System
- **Clean Light-Theme Aesthetics**: Designed precisely around Swiggy’s design system—featuring crisp white restaurant cards, Swiggy Orange (`#FC8019`) badges, smooth shadow transitions, and zero blur/glassmorphism bloat.
- **Dynamic Interactive Components**:
  - **Category Pills**: Filter restaurants instantly by `Biryani`, `Burgers`, `Pizza`, `Chinese`, `South Indian`, `Italian`, and more.
  - **Hero Promotional Banners**: Interactive carousel highlighting Swiggy’s top seasonal discounts (`50% OFF`, `SWIGGYIT`, Free Delivery).
  - **Floating Cart Badge & Drawer**: Slide-over cart drawer with real-time bill breakdown, taxes, delivery fee computation, and promo code validation.
  - **Conflict Prevention Modal**: Alerts users when attempting to add items from a second restaurant while their cart already contains items from a different kitchen.

### 2. ⚡ Dual-Mode Engine (Static GitHub Pages + Live Full-Stack MERN)
To ensure the application runs seamlessly across all environments without requiring a 24/7 paid cloud backend, we implemented a dual-mode data layer:
- **Cloud/Static Mode (`mockFallback.js`)**: When deployed on static hosting such as **GitHub Pages**, if the local API server (`localhost:5001`) is offline, the frontend transparently activates our client-side interceptor. Users can browse all gourmet restaurants, filter cuisines, add items to cart, apply coupon codes, place orders, and track simulated delivery advancement (`Placed` → `Preparing` → `OutForDelivery` → `Delivered`) completely in-browser!
- **Full-Stack Local Mode (`MERN + MongoDB`)**: When the backend server runs (`npm run dev`), the frontend connects to live REST endpoints backed by Mongoose and MongoDB.

### 3. 🌱 Zero-Config Database Auto-Seeding
- Uses **`mongodb-memory-server`** out of the box. If no external `MONGODB_URI` environment variable is provided, the server boots a zero-configuration in-memory MongoDB instance and automatically seeds a rich dataset of 8 gourmet Swiggy restaurants and signature dishes upon startup.

### 4. 🛒 End-to-End Cart & Live Order Tracking
- **Smart Promo Code Engine**: Validates codes like `WELCOME50` (flat ₹50 off) and `SWIGGYIT` (25% off above ₹349).
- **Interactive Status Progression**: Customers can view a multi-step timeline (`Order Placed` → `In the Kitchen` → `Out for Delivery` → `Delivered`) and advance status with interactive simulator controls.

---

## 🛠️ Technology Stack Breakdown

| Layer | Technology | Description & Usage |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19 + Vite 8** | High-performance Single Page Application with Hot Module Replacement (HMR). |
| **Routing & Navigation** | **React Router DOM v7** | Configured with `<HashRouter>` (`base: './'`) for zero `404` errors on GitHub Pages. |
| **State Management** | **React Context API** | `AuthContext` & `CartContext` with fallback safeguards (`useContext() \|\| {}`). |
| **UI Icons & Styling** | **Lucide React + Pure CSS** | Lightweight vector icons and modular CSS variables matching Swiggy design tokens. |
| **API Client** | **Axios + Interceptor** | HTTP client equipped with transparent offline fallback engine (`mockFallback.js`). |
| **Backend Runtime** | **Node.js + Express.js 4** | REST API server with `express-async-handler` for clean async code without boilerplate. |
| **Database & ODM** | **MongoDB + Mongoose 8** | Schema validation for `User`, `Restaurant`, and `Order` models. |
| **Auto-Seeding Engine** | **MongoMemoryServer** | Zero-config in-memory MongoDB instance fallback for instant local execution. |
| **Authentication** | **JWT + Bcrypt** | Secure JSON Web Token authentication with password hashing and route protection. |
| **CI/CD Deployment** | **GitHub Actions CI/CD** | Automated workflow (`.github/workflows/deploy.yml`) building to `gh-pages` branch. |

---

## 📁 Project Directory & Architecture

```
swiggy-clone-mern/
├── .github/workflows/
│   └── deploy.yml            # Automated CI/CD workflow for GitHub Pages deployment
├── backend/                  # Node.js + Express REST API Server (Port 5001)
│   ├── config/
│   │   └── db.js             # MongoDB connection & zero-config MongoMemoryServer auto-seed
│   ├── data/
│   │   └── seedData.js       # Gourmet Swiggy restaurant, dish, and badge dataset
│   ├── middleware/
│   │   └── authMiddleware.js # JWT authentication middleware (`protect`, `optionalProtect`)
│   ├── models/
│   │   ├── User.js           # Mongoose User schema with Bcrypt password verification
│   │   ├── Restaurant.js     # Mongoose Restaurant schema with embedded menu items
│   │   └── Order.js          # Mongoose Order schema with status timeline history
│   ├── routes/
│   │   ├── authRoutes.js     # User registration, login, and `/me` profile endpoints
│   │   ├── restaurantRoutes.js # Query filtering (`$or`, cuisine, ratings, sorting)
│   │   └── orderRoutes.js    # Order placement, retrieval, and status progression
│   ├── package.json          # Backend dependencies (`swiggy-backend`)
│   └── server.js             # Express app setup, CORS, and `GET /api/health` check
├── frontend/                 # Vite React Single Page Application (Port 5173)
│   ├── public/
│   │   └── favicon.svg       # Swiggy Orange vector favicon badge
│   ├── src/
│   │   ├── components/       # Navbar, AuthModal, CartDrawer, HeroCarousel, RestaurantCard
│   │   ├── context/          # AuthContext and CartContext state providers
│   │   ├── pages/            # Home, RestaurantDetail, Checkout, OrderTracking, MyOrders
│   │   ├── services/
│   │   │   └── mockFallback.js # Client-side Swiggy interceptor for static GitHub Pages
│   │   ├── App.jsx           # Application routing, top navigation, and modal containers
│   │   ├── main.jsx          # React root render & Axios fallback initialization
│   │   └── index.css         # Global design system, colors, utilities, and animations
│   ├── package.json          # Frontend dependencies (`swiggy-frontend`)
│   └── vite.config.js        # Vite configuration (`base: './'`, React plugin)
├── .gitignore                # Root git ignore rules (`node_modules`, `dist`, `.env`)
└── README.md                 # Project documentation
```

---

## 🚀 Quick Start & Installation

You can run this application in **Local MERN Mode** or view it instantly via **GitHub Pages Mode**.

### Option A: Local Full-Stack Setup (MERN + MongoDB)

#### 1. Start the Backend API Server
Open your terminal and boot up the Express server:
```bash
cd backend
npm install
npm run dev
```
- Server starts on **`http://localhost:5001/`**
- Outputs: `🔥 Swiggy Backend Server listening on port 5001`
- Automatically checks database state and seeds 8 rich Swiggy restaurants (`Meghana Foods`, `Truffles`, `Mainland China`, `Onesta Pizza`, etc.).

#### 2. Start the Frontend React SPA
In a new terminal window, boot up the Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
- Open your browser to **`http://localhost:5173/`**
- Your frontend will communicate in real-time with the local Node.js server!

---

### Option B: Custom MongoDB Connection (Optional)
If you prefer connecting to your own local or MongoDB Atlas cluster instead of the zero-config in-memory instance, create a `.env` file inside `/backend/`:
```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/swiggy
JWT_SECRET=your_super_secret_swiggy_key_2026
```

---

## 📡 REST API Reference

The backend exposes clean, structured REST endpoints:

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new Swiggy account (`name`, `email`, `password`, `phone`) | ❌ No |
| `POST` | `/api/auth/login` | Login and receive a 30-day JWT bearer token | ❌ No |
| `GET` | `/api/auth/me` | Fetch authenticated user profile & saved delivery addresses | ✅ Yes |

### Restaurants & Menu (`/api/restaurants`)
| Method | Endpoint | Query Parameters | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/restaurants` | `search`, `cuisine`, `minRating`, `pureVeg`, `sortBy` (`rating`/`deliveryTime`) | Fetch filtered list of Swiggy restaurants |
| `GET` | `/api/restaurants/categories` | — | Retrieve unique list of available cuisines (`Biryani`, `Burgers`, etc.) |
| `GET` | `/api/restaurants/:id` | — | Fetch single restaurant along with its complete menu item array |

### Orders & Checkout (`/api/orders`)
| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Place a new food delivery order (`items`, `restaurantId`, `paymentMethod`) | ⚪ Optional (Supports Guest & Auth) |
| `GET` | `/api/orders/my-orders` | Retrieve order history for the logged-in user | ⚪ Optional |
| `GET` | `/api/orders/:id` | Fetch detailed live tracking info & status timeline for an order | ❌ No |
| `PATCH` | `/api/orders/:id/status` | Update order status (`Placed`, `Preparing`, `OutForDelivery`, `Delivered`) | ❌ No |
| `POST` | `/api/orders/:id/advance-status`| Simulator utility: advances order status to next sequence step | ❌ No |

---

## 🌐 Automated GitHub Pages CI/CD

This repository includes a pre-configured GitHub Actions workflow at [`/.github/workflows/deploy.yml`](file:///Users/achintyarai/Desktop/FoodExpress/.github/workflows/deploy.yml).

Whenever code is pushed to the `main` branch:
1. GitHub Actions checks out the codebase.
2. Installs Node.js v20 and frontend dependencies (`npm ci`).
3. Runs `npm run build` inside `frontend/` to generate the production `dist/` bundle.
4. Uploads and deploys the static files directly to your live **GitHub Pages** URL:
   👉 **https://raiyashu2004.github.io/swiggy-clone-mern/**

---

<div align="center">

**Built with ❤️ for High-Performance Advanced Agentic Coding & Modern Web Design.**

© 2026 Swiggy Limited • All Rights Reserved.

</div>
