# Swiggy – Backend API Server (Node.js + Express + Mongoose)

This directory contains the REST API server for the **Swiggy** food delivery platform, built with Node.js, Express.js 4, Mongoose 8, and MongoDB Memory Server.

## 🚀 Key Features
- **Zero-Config Database Auto-Seeding**: Uses `mongodb-memory-server` out-of-the-box. When started without an external `MONGODB_URI`, the server boots an in-memory MongoDB instance and seeds 8 top gourmet restaurants and dishes automatically (`seedData.js`).
- **Concise & Resilient Code**: Uses `express-async-handler` across all route controllers (`authRoutes.js`, `restaurantRoutes.js`, `orderRoutes.js`) to eliminate repetitive `try/catch` boilerplate while maintaining comprehensive error messaging.
- **JWT Authentication & Route Protection**: Issues 30-day bearer tokens and supports both strict (`protect`) and optional (`optionalProtect`) authentication for guest vs. user checkout.

## 📦 Available Scripts

### `npm run dev`
Starts the Express server with `nodemon` on **`http://localhost:5001/`** for hot-reloading development.

### `npm start`
Starts the production server directly using `node server.js`.

## 🌐 API Endpoints Summary
- `GET /api/health` — Check server status & MongoDB connection mode
- `POST /api/auth/register` — Create new user account
- `POST /api/auth/login` — Authenticate and get JWT token
- `GET /api/auth/me` — Get current user profile
- `GET /api/restaurants` — Filter and sort restaurant listings (`search`, `cuisine`, `sortBy`)
- `GET /api/restaurants/:id` — Get single restaurant and embedded menu items
- `POST /api/orders` — Place order (supports auth & guest checkout)
- `GET /api/orders/my-orders` — Retrieve user order history
- `PATCH /api/orders/:id/status` — Update order transition state
- `POST /api/orders/:id/advance-status` — Simulate kitchen & delivery progress
