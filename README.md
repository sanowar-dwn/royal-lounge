# 👑 Royal Lounge Restaurant — Online Food Ordering Platform & Website
**Noakhali, Bangladesh**

A complete, production-ready, premium restaurant website and online food ordering platform developed for **Royal Lounge Restaurant, Maijdee Court, Noakhali**.

Built with a decoupled architecture featuring **React (Vite + Tailwind CSS)** for a contemporary customer and administration experience, and **Python / Django REST Framework** powered by **PostgreSQL** for scalable backend business logic, coupon calculations, delivery zone management, JWT authentication, and **SSLCOMMERZ / Cash on Delivery** payment integration.

---

## 🌟 Key Highlights & Features

### 1. Customer-Facing Experience
- **Luxury Royal Design:** Crafted with rich charcoal tones, warm neutrals, and gold gradients tailored for high-end dining.
- **Hero Section:** High-resolution food photography, value props (100% Halal, Fast Noakhali Delivery, Operating Hours).
- **Interactive Food Menu:** Category-based filtering, live debounced search, tags (Chef's Special, Spicy, Calories, Prep Time).
- **Food Details Modal:** Deep-dive into ingredients, dietary flags, price calculations, and instant addition to order.
- **Dynamic Shopping Cart:** Persistent storage, live coupon application, subtotal calculations, and free delivery progress tracker.
- **Dual Checkout System:**
  - **Guest Checkout:** Zero registration barrier. Any customer can order in under 60 seconds.
  - **Registered Customer Checkout:** Address book selector with saved delivery addresses.
- **Logistics & Scheduling:** Choose between **Home Delivery** and **Restaurant Pickup (৳0 fee)**. Select delivery zones in Noakhali, preferred date & time slots (e.g. ASAP 30-45m, Lunch, Evening), and rider instructions.
- **Live Order Tracking:** Step-by-step visual tracker (Order Placed ➔ Confirmed ➔ Cooking in Kitchen ➔ Out for Delivery ➔ Delivered) using Order ID and Phone Number.
- **Customer Dashboard:** Manage profile, saved addresses, past orders, and password updates.
- **About & Contact Pages:** Complete story of Royal Lounge, hygiene standards, interactive table reservation form, and Google Maps embed in Maijdee Court.

### 2. Delivery & Coupon Engine
- **Delivery Zone Management:** Dynamic delivery charge calculation by area (Maijdee Court, Sonapur, Hospital Road, Housing Estate, Chaumuhani, etc.).
- **Free Delivery Threshold:** Configurable order threshold (e.g. Free delivery for orders ৳1200+).
- **Backend-Enforced Coupon Engine:** Validates percentage or flat discounts, minimum purchase, max discount caps, and usage limits. Client-side amounts are never blindly trusted.

### 3. Payment Integration
- **Cash on Delivery (COD):** Seamless order placement with pending payment status updated by delivery staff upon collection.
- **SSLCOMMERZ Online Payment:**
  - Integrated sandbox & live gateway session initialization.
  - Success, failure, cancellation, and IPN callback endpoints.
  - Server-side transaction validation API (`validationserverAPI.php`) before order confirmation.
  - Prevents double-spending and duplicate transactions.

### 4. Custom Administration Dashboard
- **Overview & KPIs:** Total orders, today's sales, pending orders, 7-day revenue trend bar chart, top 5 best-selling dishes, and recent orders.
- **Order Management:** Filter by order status and payment status, search by customer/phone, update statuses with real-time feedback, view items breakdown.
- **Food Management:** Full CRUD with pricing, discount prices, calories, preparation time, tags, availability toggle, and image upload.
- **Category Management:** Create, re-order, edit, and toggle menu categories.
- **Coupon Management:** Create promotional codes with expiration, caps, and usage limits.
- **Delivery Logistics:** Configure default fees, free delivery limits, and manage individual zones in Noakhali.
- **Customer Directory:** Track registered customer lifetime order counts and gross spending.
- **Content Management:** Manage restaurant brand story, hours, and photo gallery.
- **Sales Analytics:** Visual reports of sales by status, payment methods, and full best-seller rankings.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios, Lucide React |
| **Backend** | Python 3.14 / Django 5.2, Django REST Framework, SimpleJWT |
| **Database** | PostgreSQL 18 (`royal_lounge_db`) |
| **Payments** | SSLCOMMERZ (Sandbox & Production), Cash on Delivery |
| **Architecture** | Decoupled RESTful API with JWT Bearer Authentication |

---

## 📂 Project Directory Structure

```text
royal_lounge/
├── backend/
│   ├── apps/
│   │   ├── accounts/     # Custom User, JWT Auth, Customer Addresses
│   │   ├── categories/   # Menu Categories & Display Ordering
│   │   ├── products/     # Food Items, Pricing, Nutritional Badges
│   │   ├── coupons/      # Coupon Validation & Calculation Engine
│   │   ├── deliveries/   # Delivery Settings & Noakhali Delivery Areas
│   │   ├── orders/       # Order & OrderItem Models, Public Tracking
│   │   ├── payments/     # SSLCOMMERZ Gateway & Transaction Logs
│   │   ├── content/      # Banners, Gallery & Restaurant Info
│   │   └── dashboard/    # Admin Overview & Sales Analytics
│   ├── config/
│   │   ├── settings.py   # Django & PostgreSQL Configuration
│   │   ├── urls.py       # API Route Mappings
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── media/            # Uploaded Dish, Category & Banner Images
│   ├── seed_data.py      # Database Seeder (Dishes, Areas, Coupons, Users)
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/   # Navbar, Footer, FoodCard, FoodModal, ProtectedRoute
│   │   │   └── admin/    # AdminLayout & Sidebar
│   │   ├── context/      # AuthContext & CartContext
│   │   ├── pages/        # Home, Menu, Cart, Checkout, Tracking, Dashboard, About, Contact, Auth
│   │   │   └── admin/    # AdminDashboard, Orders, Foods, Categories, Coupons, Delivery, Reports
│   │   ├── services/     # Axios API Clients & Endpoints
│   │   ├── utils/        # Food Photography Placeholders & Formatters
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── .env
│
└── README.md
```

---

## 🚀 Quickstart & Installation

### 1. Prerequisites
- **Python 3.10+** (Tested on Python 3.14)
- **Node.js 18+** & npm (Tested on Node v24)
- **PostgreSQL 14+** (Running locally or hosted)

---

### 2. Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment (optional but recommended):**
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On Linux/macOS:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure Environment Variables (`backend/.env`):**
   ```env
   SECRET_KEY=django-royal-lounge-secret-key-prod-2026
   DEBUG=True
   ALLOWED_HOSTS=*

   # PostgreSQL Database
   DB_NAME=royal_lounge_db
   DB_USER=postgres
   DB_PASSWORD=
   DB_HOST=127.0.0.1
   DB_PORT=5432

   # SSLCOMMERZ Credentials
   SSLCOMMERZ_STORE_ID=testbox
   SSLCOMMERZ_STORE_PASS=qwerty
   SSLCOMMERZ_IS_SANDBOX=True

   # Application Base URLs
   BACKEND_BASE_URL=http://127.0.0.1:8000
   FRONTEND_BASE_URL=http://localhost:5173
   ```

5. **Run Database Migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Seed Initial Restaurant Data (Categories, Dishes, Coupons, Delivery Areas & Users):**
   ```bash
   python seed_data.py
   ```

7. **Run Unit & Integration Tests:**
   ```bash
   python manage.py test apps.orders.tests
   ```

8. **Start the Django Development Server:**
   ```bash
   python manage.py runserver 127.0.0.1:8000
   ```
   *The backend API will be live at `http://127.0.0.1:8000/api/` and Django Admin at `http://127.0.0.1:8000/admin/`.*

---

### 3. Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd ../frontend
   ```

2. **Install Node modules:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables (`frontend/.env`):**
   ```env
   VITE_API_BASE_URL=http://127.0.0.1:8000/api
   ```

4. **Start the Vite Development Server:**
   ```bash
   npm run dev
   ```
   *The website will be available at `http://localhost:5173/`.*

5. **To create an optimized production build:**
   ```bash
   npm run build
   ```

---

## 🔑 Default Credentials & Test Accounts

The seeder automatically provisions test accounts:

| Role | Email | Password | Access |
| :--- | :--- | :--- | :--- |
| **Administrator / Staff** | `admin@royallounge.com` | `admin123` | Full access to `/admin` Portal & Django Admin |
| **Sample Customer** | `customer@royallounge.com` | `customer123` | Customer Dashboard, Saved Addresses, Orders |

> **Tip:** The Login page includes one-click demo login buttons for both Admin Staff and Demo Customer for immediate review.

---

## 💳 Payment Gateway Configuration (SSLCOMMERZ)

The platform supports both **Cash on Delivery** and **SSLCOMMERZ**.
In development mode, `SSLCOMMERZ_IS_SANDBOX=True` connects to the SSLCOMMERZ Sandbox gateway (`https://sandbox.sslcommerz.com`).

### To use live credentials in production:
1. Register your merchant account with [SSLCOMMERZ](https://sslcommerz.com).
2. Update `backend/.env`:
   ```env
   SSLCOMMERZ_STORE_ID=your_registered_store_id
   SSLCOMMERZ_STORE_PASS=your_registered_store_password
   SSLCOMMERZ_IS_SANDBOX=False
   BACKEND_BASE_URL=https://api.yourdomain.com
   FRONTEND_BASE_URL=https://yourdomain.com
   ```
3. Callbacks (`/api/payments/sslcommerz/success/`, `fail/`, `cancel/`, `ipn/`) automatically perform server-to-server transaction validation with SSLCOMMERZ before marking any order as `paid`.

---

## 🧪 Testing Complete User Workflows

1. **Guest Checkout Workflow:**
   - Go to `http://localhost:5173/menu`.
   - Add "Royal Special Mutton Kacchi Biryani" and "Crispy Golden Prawn Tempura" to the cart.
   - Go to `/cart`, apply coupon code `ROYAL10` (observe real-time 10% discount).
   - Click "Proceed to Checkout".
   - Select "Home Delivery", choose delivery area "Maijdee Court".
   - Select "Cash on Delivery", fill name and phone, and click "Confirm & Place Order".
   - You will be redirected to `/order-success/RL-XXXXXX`.
2. **Order Tracking Workflow:**
   - Copy the generated Order ID (e.g. `RL-A1B2C3`).
   - Go to `/order-track`, enter the Order ID and phone number.
   - Observe the real-time visual progress step (Order Received ➔ Confirmed ➔ Cooking ➔ Out for Delivery ➔ Delivered).
3. **Admin Management Workflow:**
   - Log in as `admin@royallounge.com` / `admin123`.
   - Go to `/admin`.
   - View recent order, click "Manage", and change status from "Pending" to "Preparing" or "Out for Delivery".
   - Re-check `/order-track` to verify the customer tracker updates in real-time.
4. **Food Management Workflow:**
   - In `/admin/foods`, add a new dish or toggle an existing dish's availability to "Sold Out".
   - Check the public `/menu` page: the item immediately reflects "Sold Out" and prevents order placement.

---

## 🌐 Production Deployment Architecture

- **Backend:** Gunicorn or Uvicorn behind Nginx reverse proxy with HTTPS/SSL.
- **Frontend:** Serve the static files from `frontend/dist` via Nginx or CDN (Vercel / Cloudflare Pages).
- **Database:** Managed PostgreSQL (e.g. Supabase, AWS RDS, DigitalOcean Managed Database).
- **Media Files:** Stored locally in `/media/` or offloaded to AWS S3 / Cloudflare R2 using `django-storages`.

---

© 2026 Royal Lounge Restaurant, Noakhali. All rights reserved.
