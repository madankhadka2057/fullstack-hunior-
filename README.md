# BuyerHub – Auth + Simple Buyer Portal (Favourites)

A full-stack real estate buyer portal where users can register, log in, browse property listings, and manage their favourite properties. Built as a take-home assessment for a Junior Full-Stack Engineer position.

---

## Tech Stack

| Layer         | Technology                                      |
| ------------- | ----------------------------------------------- |
| **Frontend**  | React (Vite), TanStack Router, TanStack Query, Zustand, Axios |
| **Backend**   | Node.js, Express.js                             |
| **Database**  | Neon PostgreSQL                                 |
| **ORM**       | Prisma ORM                                      |
| **Auth**      | JWT (JSON Web Tokens), bcryptjs                 |
| **Styling**   | Vanilla CSS (custom dark theme design system)   |

---

## Project Structure

```
fullstack/
├── server/                    # Backend API
│   ├── prisma/
│   │   └── schema.prisma      # Prisma schema (models & database config)
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js      # Prisma client initialization
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── favouriteController.js
│   │   ├── middleware/
│   │   │   └── auth.js        # JWT verification middleware
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── favouriteRoutes.js
│   │   │   └── propertyRoutes.js
│   │   ├── generated/         # Generated Prisma client
│   │   └── index.js           # Express server entry
│   ├── .env                   # Environment variables (inc. Neon DATABASE_URL)
│   ├── prisma.config.ts       # Prisma 7 configuration
│   └── package.json
│
├── client/                    # Frontend React App (Vite)
│   ├── src/
│   │   ├── api/               # Axios services
│   │   ├── store/             # Zustand auth store
│   │   ├── router/            # TanStack Router routes
│   │   ├── layouts/           # Main application structure
│   │   ├── pages/             # Route components
│   │   ├── App.jsx
│   │   └── index.css          # Premium Custom CSS
│   └── package.json
│
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ installed
- **Neon Account** (or any PostgreSQL instance)
  - Connection string should be set as `DATABASE_URL` in `server/.env`

---

## How to Run

### 1. Setup Backend

```bash
cd server
npm install
```

Ensure your `.env` is configured (one is provided for this assessment):
```env
PORT=5000
DATABASE_URL=postgresql://neondb_owner:npg_DS4aAefCcd8u@...
JWT_SECRET=your_secret
```

Generate the Prisma client:
```bash
npx prisma generate
```

Start the server:
```bash
npm run dev
```

### 2. Setup Frontend

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

App will be available at **http://localhost:5173**

---

## Security Features

- **Typed Database Access**: Prisma ORM provides type-safety and prevents SQL injection via automatic parameterization.
- **Bcrypt Password Hashing**: Passwords are never stored in plain text.
- **JWT Authentication**: Secure, stateless authentication for all protected endpoints.
- **Ownership Verification**: Server-side checks ensure users can only access/delete their own favourites.
- **Input Validation**: `express-validator` ensures all incoming data meets the required structure and types.

---

## Design & Architecture

- **Zustand**: Lightweight state management for global auth state, avoiding the overhead of Context providers.
- **TanStack Query (React Query)**: Powerful data fetching with built-in caching and synchronization for favourites and listings.
- **TanStack Router**: Modern, type-safe routing with route-level loaders and guards.
- **Responsive Premium UI**: Hand-crafted CSS using a modular design system, dark mode, and smooth micro-animations for an exceptional user experience.
