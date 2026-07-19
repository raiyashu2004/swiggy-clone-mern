# Swiggy – Frontend SPA (Vite + React 19)

This directory contains the Single Page Application (SPA) for the **Swiggy** food delivery platform, built with React 19, Vite 8, React Router DOM v7, and Lucide React icons.

## 🚀 Key Features
- **Authentic Swiggy UI**: Light-theme cards, Swiggy Orange (`#FC8019`) badges, floating quantity controls, dynamic hero banners, and responsive layout.
- **Dual-Mode Data Engine**:
  - **Static GitHub Pages Mode**: When deployed on GitHub Pages (`https://raiyashu2004.github.io/swiggy-clone-mern/`), if the backend is not running locally, our client-side interceptor (`src/services/mockFallback.js`) automatically serves our rich gourmet Swiggy dataset inside the browser.
  - **Live Backend Mode**: Communicates seamlessly with `http://localhost:5001/api` when the local Node.js server is active.
- **Zero-404 Routing**: Configured with `<HashRouter>` (`#/restaurant/rest_1`) and `base: './'` in `vite.config.js` for clean static hosting.

## 📦 Available Scripts

### `npm run dev`
Starts the Vite hot-reloading development server on **`http://localhost:5173/`**.

### `npm run build`
Compiles and bundles the React application for production into the `dist/` folder (`~354 kB JS / 3.6 kB CSS`).

### `npm run preview`
Boots a local preview server to test the production `dist/` build before deployment.
