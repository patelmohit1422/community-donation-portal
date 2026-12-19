# Community Donation Management Portal

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=000000)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.3.0-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render&logoColor=000000)

A full-stack MERN web application designed for community relief organizations to record incoming donations, monitor distribution status, and manage donation records through a responsive, accessible interface.

Built as an **MCA Semester 1 – Full Stack Development** project, this portal addresses the practical problem of replacing scattered spreadsheets or paper logs with a centralized system that validates entries, tracks `Pending` versus `Distributed` items in real time, and provides clear operational summaries.

---

## Live Demo

| Resource | URL |
| --- | --- |
| **Frontend (Vercel)** | [https://community-donation-portal-alpha.vercel.app](https://community-donation-portal-alpha.vercel.app) |
| **Backend API (Render)** | [https://community-donation-portal.onrender.com](https://community-donation-portal.onrender.com) |
| **Backend Health Check** | [https://community-donation-portal.onrender.com/api/health](https://community-donation-portal.onrender.com/api/health) |
| **GitHub Repository** | [https://github.com/patelmohit1422/community-donation-portal](https://github.com/patelmohit1422/community-donation-portal) |

> **Note:** Render free-tier services may take a short time to wake up after periods of inactivity.

---

## Features

- **Add New Donations:** Controlled form with `Donor Name`, `Donation Item`, `Quantity`, and `Donation Date` inputs.
- **View All Donation Records:** Dynamically rendered table sorted newest-first (`createdAt: -1`) with consistent `Intl.DateTimeFormat` dates and `Intl.NumberFormat` quantities.
- **Update Pending → Distributed Status:** One-way status transition enforced on both frontend and backend; already `Distributed` records cannot be re-distributed.
- **Delete Donation Records:** Confirmation dialog before deleting a record to prevent accidental removal.
- **Donation Form Validation:** Required-field trimming, positive finite quantity check, valid calendar date check, focus-first-error handling, and duplicate-submission protection.
- **Dynamic Donation Statistics:** Live `Total Donations`, `Pending Donations`, and `Distributed Donations` cards calculated directly from application state.
- **Loading, Error & Empty States:** Mutually exclusive UI states with a `Try Again` retry button on fetch errors and honest API failure reporting.
- **Responsive Interface:** Adapts cleanly across desktop, tablet, and mobile viewports (stacked card layout below `640px`).
- **Warm-Modern Glassmorphism Design:** Frosted translucent surfaces on a soft ivory, peach, muted gold, and terracotta palette with accessible contrast.
- **Interactive CSS Animations & Subtle 3D Effects:** Compositor-friendly entrance animations, drifting ambient background orbs, stat count transitions, and lightweight 3D perspective hover tilt on statistics cards (respects `prefers-reduced-motion`).

---

## Screenshots

No screenshot image files are currently stored in the repository. Add screenshots to a folder such as `docs/screenshots/` and embed them below:

| View | Status |
| --- | --- |
| **Dashboard Overview** | *Placeholder — capture desktop overview showing header, statistics cards, form, and table* |
| **Donation Form** | *Placeholder — capture form with fields, validation feedback, and submit action* |
| **Donation Records Table** | *Placeholder — capture records displaying Pending / Distributed badges and actions* |
| **Mobile Responsive View** | *Placeholder — capture narrow mobile viewport (`<= 640px`) stacked card layout* |

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, JavaScript (JSX), Plain CSS3, Responsive Glassmorphism UI, CSS Keyframe & 3D Transform Animations |
| **Backend** | Node.js, Express.js 5 (`express`), Mongoose 9 (`mongoose`), CORS (`cors`), dotenv (`dotenv`), nodemon (dev) |
| **Database** | MongoDB Atlas (database: `community_donation_portal`) |
| **Deployment & Source** | Vercel (Frontend), Render (Backend), GitHub (Source Control) |

---

## Application Architecture

```mermaid
flowchart LR
    U["User Browser"] --> F["React 19 + Vite Frontend<br/>(Vercel)"]
    F -->|"HTTP / JSON (/api/*)"| B["Express 5 REST API<br/>(Render)"]
    B --> M["Mongoose 9 ODM"]
    M --> D["MongoDB Atlas<br/>(community_donation_portal)"]
    F -.->|"Only when VITE_DEMO_MODE=true"| L["Browser localStorage<br/>(Isolated Sample Data)"]
```

- **Production / Live API flow:** The React frontend sends `fetch` requests to `/api/donations` (via Vite proxy locally or `VITE_API_URL` in production). Express validates requests, enforces business rules, interacts with MongoDB Atlas through Mongoose, and returns JSON responses.
- **Degraded Backend Mode:** If MongoDB Atlas is temporarily unreachable on startup, Express still listens so `GET /api/health` accurately reports `database: "disconnected"` (`readyState: 0`), while database-dependent `/api/donations` routes return **HTTP `503`**.
- **Demo Mode flow (optional):** When `VITE_DEMO_MODE=true`, CRUD operations stay strictly inside browser `localStorage` and never call the Express API or MongoDB Atlas.

---

## Project Folder Structure

```text
community-donation-portal/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DonationForm.jsx
│   │   │   ├── DonationTable.jsx
│   │   │   ├── Header.jsx
│   │   │   └── StatsCards.jsx
│   │   ├── demo/
│   │   │   └── demoDonations.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── donationController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Donation.js
│   ├── routes/
│   │   └── donationRoutes.js
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── .gitignore
├── README.md
└── skills-lock.json
```

---

## Installation and Local Setup

### Prerequisites
- Node.js (v18+ recommended) and npm
- MongoDB Atlas cluster (optional if running the frontend in Demo Mode)

### 1. Clone the Repository
```powershell
git clone https://github.com/patelmohit1422/community-donation-portal.git
cd community-donation-portal
```

### 2. Backend Setup
```powershell
cd server
npm install
Copy-Item .env.example .env
# Edit server/.env and set your real MONGODB_URI
npm run dev
```
For production execution:
```powershell
npm start
```

### 3. Frontend Setup
Open a new PowerShell terminal:
```powershell
cd client
npm install
Copy-Item .env.example .env
# Edit client/.env as needed (keep VITE_DEMO_MODE=false for real API mode)
npm run dev
```
To run the frontend in isolated Demo Mode without editing `client/.env`:
```powershell
$env:VITE_DEMO_MODE="true"; npm run dev
```

Locally, Vite proxies `/api` requests to `http://localhost:5000` (configured in `client/vite.config.js`).

---

## Environment Variables

Use placeholders only in committed files. Never commit `.env`, `server/.env`, or `client/.env`.

### Backend (`server/.env`)

| Variable | Required | Description | Example Placeholder |
| --- | --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string targeting `community_donation_portal` | `your_mongodb_connection_string` |
| `PORT` | No | Server port (defaults to `5000`; injected automatically by Render) | `5000` |
| `CLIENT_URL` | No | Comma-separated allowed frontend origins for CORS in production | `https://your-app.vercel.app` |
| `NODE_ENV` | No | Runtime environment label (optional, commonly set by hosting platforms) | `production` |

> **Note:** `NODE_ENV` is not currently read by application code, though it may be set in hosting environments such as Render.

### Frontend (`client/.env`)

| Variable | Required | Description | Example Placeholder |
| --- | --- | --- | --- |
| `VITE_API_URL` | Production only | Deployed backend origin (leave empty locally to use Vite's `/api` proxy) | `https://your-api.onrender.com` |
| `VITE_DEMO_MODE` | No | Set to `true` to enable isolated `localStorage` sample data; `false`/unset uses the real API | `false` |

---

## API Documentation

Base URL locally: `http://localhost:5000`  
Base URL in production: `https://community-donation-portal.onrender.com`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/donations` | Create a new donation |
| `GET` | `/api/donations` | Retrieve all donations (`createdAt: -1`) |
| `PUT` | `/api/donations/:id` | Update a `Pending` donation to `Distributed` |
| `DELETE` | `/api/donations/:id` | Delete a donation record |
| `GET` | `/api/health` | Check backend and database status |

### `GET /api/health`
**Response (`200 OK`):**
```json
{
  "status": "ok",
  "message": "Community Donation Management Portal API is running",
  "database": "connected",
  "readyState": 1,
  "timestamp": "2026-12-19T06:00:00.000Z"
}
```
When MongoDB is unreachable, `database` is `"disconnected"` and `readyState` is `0`.

### `POST /api/donations`
**Request Body:**
```json
{
  "donorName": "Priya Sharma",
  "donationItem": "Rice Bags",
  "quantity": 5,
  "donationDate": "2026-12-19"
}
```
Any client-supplied `status` is ignored; every created record starts with `"Pending"`.

**Responses:**
- `201 Created`: Created donation JSON object (including `_id`, `status: "Pending"`, `createdAt`, `updatedAt`).
- `400 Bad Request`: Missing/empty fields, invalid or non-positive quantity, invalid calendar date, or malformed JSON.
- `503 Service Unavailable`: Database is currently disconnected.
- `500 Internal Server Error`: Unexpected server error.

### `GET /api/donations`
**Responses:**
- `200 OK`: JSON array of donation objects sorted by `createdAt` descending.
- `503 Service Unavailable`: Database is currently disconnected.
- `500 Internal Server Error`: Unexpected server error.

### `PUT /api/donations/:id`
**Request Body:**
```json
{
  "status": "Distributed"
}
```
**Responses:**
- `200 OK`: Updated donation JSON object (`status: "Distributed"`).
- `400 Bad Request`: Invalid MongoDB `ObjectId` or target status is not `"Distributed"`.
- `404 Not Found`: No donation exists with the provided ID.
- `409 Conflict`: Donation is already `"Distributed"` (only `Pending → Distributed` is allowed).
- `503 Service Unavailable`: Database is currently disconnected.
- `500 Internal Server Error`: Unexpected server error.

### `DELETE /api/donations/:id`
**Responses:**
- `200 OK`:
  ```json
  {
    "message": "Donation deleted successfully.",
    "id": "507f1f77bcf86cd799439011"
  }
  ```
- `400 Bad Request`: Invalid MongoDB `ObjectId`.
- `404 Not Found`: No donation exists with the provided ID.
- `503 Service Unavailable`: Database is currently disconnected.
- `500 Internal Server Error`: Unexpected server error.

---

## Donation Data Model

Defined in `server/models/Donation.js` using Mongoose (`timestamps: true`):

| Field | Type | Constraints | Default |
| --- | --- | --- | --- |
| `donorName` | `String` | Required, trimmed, max `120` chars | — |
| `donationItem` | `String` | Required, trimmed, max `160` chars | — |
| `quantity` | `Number` | Required, `min: 1`, must pass `Number.isFinite` | — |
| `donationDate` | `Date` | Required | — |
| `status` | `String` | Enum: `["Pending", "Distributed"]` | `"Pending"` |
| `createdAt` | `Date` | Managed by Mongoose `timestamps` | Auto |
| `updatedAt` | `Date` | Managed by Mongoose `timestamps` | Auto |

---

## Demo Mode

- Enabled explicitly with `VITE_DEMO_MODE=true`.
- Loads 8 realistic sample donation records (`Rice Bags`, `Blankets`, `School Notebooks`, `Food Packets`, `Clothes`, `Cooking Oil`, `Medical Supplies`, `Drinking Water Bottles` — 5 `Pending`, 3 `Distributed`) on first visit.
- All sample records and edits are persisted solely in browser `localStorage` (`cdmp_demo_donations_v1`).
- Demo CRUD operations **do not** send requests to Express or MongoDB Atlas.
- Clearing demo records persists an empty list across refreshes until **Reset Sample Data** is clicked.
- When `VITE_DEMO_MODE=false` or unset, the application connects exclusively to the real backend API and never silently falls back to sample data on error.
- Sample records are strictly for demonstration and are **not** real donation data.

---

## Deployment Guide

### 1. MongoDB Atlas
1. Create a cluster and a dedicated database user with read/write access to `community_donation_portal`.
2. Copy the `mongodb+srv://...` connection string targeting `/community_donation_portal`.
3. Under **Network Access**, allow connections from your backend host (e.g., Render outbound IPs or restricted IP range appropriate for your deployment).

### 2. Render (Backend Web Service)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGODB_URI` = your Atlas connection string
  - `CLIENT_URL` = `https://community-donation-portal-alpha.vercel.app`
  - `NODE_ENV` = `production` *(optional)*
  - `PORT` is managed automatically by Render.

### 3. Vercel (Frontend Static Site)
- **Root Directory:** `client`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` = `https://community-donation-portal.onrender.com`
  - `VITE_DEMO_MODE` = `false`

---

## Validation and Security

Implemented protections verified in source code:

- **Required field validation & whitespace trimming** on both frontend (`DonationForm.jsx`) and backend (`donationController.js`, `Donation.js`).
- **Positive finite quantity validation** (`quantity > 0`, `Number.isFinite`).
- **Strict calendar date validation** (rejects invalid dates such as `2026-02-30`).
- **MongoDB `ObjectId` validation** (`mongoose.Types.ObjectId.isValid`) before database queries.
- **Restricted status transition:** Only `Pending → Distributed` updates are allowed (`400` for other target statuses, `409` if already `Distributed`).
- **Environment variable protection:** `.gitignore` excludes `.env`, `server/.env`, `client/.env`, `node_modules/`, and `client/dist/`; `.env.example` files hold placeholders only.
- **CORS configuration:** Supports an explicit `CLIENT_URL` origin allowlist in production.
- **Centralized error handling:** `middleware/errorHandler.js` handles invalid JSON, `ValidationError`, and `CastError`, strips any MongoDB URI strings from logs, and never exposes stack traces to clients.

---

## Testing

### Offline API & Validation Tests (Executed & Passed)
- Syntax checks (`node --check`) passed for all 6 backend files.
- Mongoose schema validation checks passed (required fields, trimming, default `Pending`, min quantity, enum status).
- Controller `validateCreatePayload` checks passed (valid, empty, zero/negative quantity, invalid calendar date).
- Express offline HTTP tests passed (database disconnected, ephemeral port):
  - `GET /api/health` → `200` (`database: "disconnected"`, `readyState: 0`)
  - `GET`, `POST`, `PUT`, `DELETE` `/api/donations` → `503`
  - `POST /api/donations` (empty body / malformed JSON) → `400`
  - `PUT /api/donations/:id` (invalid ID / non-`Distributed` status) → `400`
  - `DELETE /api/donations/:id` (invalid ID) → `400`
  - `GET /api/does-not-exist` → `404`

### Demo Mode CRUD & Persistence Tests (Executed & Passed)
- Initial load returns 8 records (5 `Pending`, 3 `Distributed`).
- Creating a donation increases count to 9 and persists across simulated reload.
- Marking a donation `Distributed` updates counts (`5 Pending`, `4 Distributed`) and blocks repeat transitions.
- Deleting a donation removes the record and updates counts.
- Clearing demo data persists an empty array across reloads; **Reset Sample Data** restores all 8 records.

### Production Build Checks (Executed & Passed)
- `npm run build` (default mode) — passed.
- `VITE_DEMO_MODE=true npm run build` — passed.
- `VITE_API_URL=https://example.onrender.com npm run build` — passed.

### Live MongoDB Atlas Tests (Not Verified in Local Session)
- Local connection attempts from the university network timed out on SRV DNS lookup (`querySrv ETIMEOUT`), so end-to-end live MongoDB Atlas CRUD tests were **not** verified from this local machine.
- Live deployment verification against the Render health check and Vercel frontend should be performed directly from a network with unrestricted internet access.

---

## Known Limitations

- **University network DNS restriction:** Direct local connections to MongoDB Atlas timed out with `querySrv ETIMEOUT` on the university proxy network during development.
- **No authentication / authorization:** User login and role-based access control are outside the current MCA Semester 1 scope.
- **No screenshots committed yet:** Screenshot placeholders remain until images are captured and added.
- **Transitive npm audit warnings:** `server` previously reported 2 moderate severity vulnerabilities from transitive dependencies; packages were not auto-upgraded to avoid unintended breaking changes.

---

## Future Improvements

- Add JWT or session-based authentication with admin/volunteer roles.
- Add search, category filters, and status filtering (`All`, `Pending`, `Distributed`) on the Donation Records table.
- Add pagination and CSV/PDF export for reporting.
- Add donor contact fields and optional distribution notes/timestamps.
- Add automated end-to-end tests (e.g., Playwright or Supertest against a dedicated test database).
- Add real dashboard screenshots to `docs/screenshots/`.
