# BuyerHub – Auth + Simple Buyer Portal (Favourites)

A full-stack real estate buyer portal where users can register, log in, browse property listings, and manage their favourite properties. Built as a take-home assessment for a Junior Full-Stack Engineer position.

---

## Tech Stack

| Layer         | Technology                                      |
| ------------- | ----------------------------------------------- |
| **Frontend**  | React (Vite), TanStack Router, TanStack Query, Zustand, Axios |
| **Backend**   | Node.js, Express.js                             |
| **Database**  | MongoDB Atlas                                   |
| **ORM**       | Prisma ORM                                      |
| **Validation**| Zod (Schema-based validation)                   |
| **Auth**      | JWT (JSON Web Tokens), bcryptjs                 |
| **Styling**   | Vanilla CSS (custom dark theme design system)   |

---

## Project Structure

```
fullstack/
├── server/                    # Backend API
│   ├── prisma/
│   │   └── schema.prisma      # Prisma schema (MongoDB config)
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js      # Prisma client shared via Singleton
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── favouriteController.js
│   │   ├── middleware/
│   │   │   ├── auth.js        # JWT verification middleware
│   │   │   ├── validate.js    # Zod validation middleware
│   │   │   └── errorMiddleware.js # Centralized Error Handler
│   │   ├── schemas/           # Zod validation schemas
│   │   ├── utils/             # AppError and catchAsync helpers
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── favouriteRoutes.js
│   │   │   └── propertyRoutes.js
│   │   └── index.js           # Express server entry
│   ├── .env                   # Environment variables (Mongodb DATABASE_URL)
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
- **MongoDB Atlas Account** (or any MongoDB instance)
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
DATABASE_URL="mongodb+srv://user:pass@cluster.mongodb.net/database_name?appName=Cluster0"
JWT_SECRET=your_secret
```

Sync the schema with MongoDB and generate the client:
```bash
npx prisma generate
npx prisma db push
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

## Security & Reliability Features

- **Schema Validation (Zod)**: All incoming requests are strictly validated using Zod schemas, ensuring data integrity before reaching the logic layer.
- **Centralized Error Handling**: A global error middleware catches all operational and database errors (Prisma/Mongo), returning a consistent JSON structure.
- **Async Safety**: A custom `catchAsync` wrapper ensures all asynchronous errors are properly caught and passed to the error handler without repeating `try-catch` blocks.
- **Bcrypt Password Hashing**: Passwords are never stored in plain text.
- **JWT Authentication**: Secure, stateless authentication for all protected endpoints.
- **Ownership Verification**: Server-side checks ensure users can only access/delete their own favourites.

---

## Design & Architecture

- **Zustand**: Lightweight state management for global auth state, avoiding the overhead of Context providers.
- **TanStack Query (React Query)**: Powerful data fetching with built-in caching and synchronization for favourites and listings.
- **TanStack Router**: Modern, type-safe routing with route-level loaders and guards.
- **Responsive Premium UI**: Hand-crafted CSS using a modular design system, dark mode, and smooth micro-animations for an exceptional user experience.

