# Community Donation Management Portal

MCA Semester 1 – Full Stack Development examination project built with the MERN stack.

A responsive web application for recording community donations, tracking `Pending` vs `Distributed` status, viewing live summary statistics, and removing records with validation and safe error handling.

## Features

- **Summary Statistics Cards:** Live `Total Donations`, `Pending Donations`, and `Distributed Donations` counts derived dynamically from donation state (zero when empty).
- **Donation Entry Form:** Controlled inputs for `Donor Name`, `Donation Item`, `Quantity`, and `Donation Date` with client- and server-side validation, duplicate-submission prevention, and reset only on success.
- **Responsive Donation Records Table:** Formats dates via `Intl.DateTimeFormat`, displays `Pending` and `Distributed` status pills, enforces one-way `Pending → Distributed` updates, confirms before deletion, and stacks into card rows on mobile (`<= 640px`).
- **Distinct UI States:** Mutually exclusive Loading, Error (with `Try Again`), Empty, and Records states.
- **Warm-Modern Glassmorphism UI:** Translucent frosted surfaces, subtle 3D perspective hover tilt on statistics cards, ambient background depth, and `prefers-reduced-motion` support.
- **Degraded Backend Mode:** Express starts even if MongoDB Atlas is temporarily unreachable, reports exact database state on `GET /api/health`, and returns HTTP `503` on database-dependent `/api/donations` routes.
- **Isolated Demo Mode (`VITE_DEMO_MODE=true`):** Opt-in browser `localStorage` mode seeded with 8 realistic sample donations so the UI can be demonstrated offline without affecting or pretending to connect to MongoDB Atlas.

## Technology Stack

- **Frontend:** React 19, Vite 8 (JavaScript / JSX), Plain CSS
- **Backend:** Node.js, Express 5, Mongoose 9, CORS, dotenv, nodemon (dev)
- **Database:** MongoDB Atlas (`community_donation_portal`)

## Project Folder Structure

```text
community-donation-portal/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── DonationForm.jsx
│   │   │   └── DonationTable.jsx
│   │   ├── demo/
│   │   │   └── demoDonations.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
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
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

1. Install frontend dependencies:
   ```powershell
   cd client
   npm install
   ```
2. Install backend dependencies:
   ```powershell
   cd ..\server
   npm install
   ```
3. Configure environment variables:
   - Copy `server/.env.example` → `server/.env` and set your MongoDB Atlas `MONGODB_URI`.
   - Optionally copy `client/.env.example` → `client/.env`.

## Local Startup Commands (PowerShell)

### Backend Server (Terminal 1)
```powershell
cd D:\FSD_AI_26004401110020\Community_Donation_Management_system\community-donation-portal\server
npm run dev
```
Production mode: `npm start`

### Frontend in Real API Mode (Terminal 2)
```powershell
cd D:\FSD_AI_26004401110020\Community_Donation_Management_system\community-donation-portal\client
npm run dev
```

### Frontend in Isolated Demo Mode (Terminal 2)
```powershell
cd D:\FSD_AI_26004401110020\Community_Donation_Management_system\community-donation-portal\client
$env:VITE_DEMO_MODE="true"; npm run dev
```

## API Endpoint Documentation

Base path: `/api` (proxied locally from Vite to `http://localhost:5000`).

| Method & Path | Description | Request Body | Responses |
| --- | --- | --- | --- |
| `GET /api/health` | Server & database status check | — | `200` `{ status, message, database, readyState, timestamp }` |
| `POST /api/donations` | Create a new donation (forced `Pending` status) | `{ donorName, donationItem, quantity, donationDate }` | `201` created doc, `400`, `503`, `500` |
| `GET /api/donations` | List all donations (`createdAt: -1`) | — | `200` array, `503`, `500` |
| `PUT /api/donations/:id` | Update `Pending` donation to `Distributed` | `{ status: "Distributed" }` | `200` updated doc, `400`, `404`, `409`, `503`, `500` |
| `DELETE /api/donations/:id` | Delete a donation by MongoDB `ObjectId` | — | `200` `{ message, id }`, `400`, `404`, `503`, `500` |

## Demo Mode Explanation

When `VITE_DEMO_MODE=true`:
- Loads 8 realistic sample donation records (5 `Pending`, 3 `Distributed`) into browser `localStorage` under `cdmp_demo_donations_v1` **only when storage is uninitialized**.
- All CRUD actions stay strictly in the browser — zero requests are sent to `/api/donations` or MongoDB Atlas.
- Refreshing preserves all changes and cleared empty states.
- Use **Reset Sample Data** or **Clear Demo Data** in the Donation Records header to restore the original 8 records or demonstrate the empty state.
- When `VITE_DEMO_MODE` is `false` or unset, the app uses the real Express + MongoDB API exclusively and never falls back silently to sample data.

## Deployment Guidance

### 1. MongoDB Atlas
- Create a database user with least-privilege read/write access on `community_donation_portal`.
- Use the `mongodb+srv://...` connection string targeting `/community_donation_portal`.
- Configure **Network Access** to allow your backend host (e.g., Render egress IPs).
- Rotate credentials immediately if ever placed in a tracked file.

### 2. Render (Backend Web Service)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGODB_URI` = your Atlas connection string
  - `CLIENT_URL` = your deployed Vercel frontend URL (e.g., `https://your-app.vercel.app`) for CORS
  - `PORT` is injected automatically by Render.

### 3. Vercel (Frontend Static Site)
- **Root Directory:** `client`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL` = your deployed Render backend URL (e.g., `https://your-api.onrender.com`)
  - `VITE_DEMO_MODE` = `false` (for live MongoDB mode)

## Known Limitations

- University/corporate networks behind HTTP-only proxies (such as `192.168.10.253:808`) may time out on MongoDB Atlas DNS SRV lookups (`querySrv ETIMEOUT`) and block outbound TCP port `27017`. Live MongoDB Atlas CRUD must be verified from a network allowing direct DNS and port `27017`.
- No user authentication/authorization layer is included in this MCA Semester 1 scope.
- `server` reports `2 moderate severity vulnerabilities` via `npm audit` from transitive dependencies; not auto-upgraded to preserve stability.
