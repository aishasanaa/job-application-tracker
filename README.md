# Job Application Tracker (MERN)

A full-stack MERN (MongoDB, Express, React, Node.js) application to track job applications, monitor pipeline statistics, and manage application statuses.

## Project Structure

```text
job_application_tracker/
├── server/          # Express + Mongoose REST API
├── client/          # React + Vite frontend (plain CSS)
├── .gitignore
└── README.md
```

---

## Local Setup

### Prerequisites
- Node.js 18+ and npm
- Local MongoDB instance or a MongoDB Atlas cluster

### 1. Backend (`server/`)

```bash
cd server
npm install
```

Create `server/.env` based on `server/.env.example`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job_application_tracker
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend in development mode:

```bash
npm run dev
```

Or production mode:

```bash
npm start
```

### 2. Frontend (`client/`)

Open a second terminal:

```bash
cd client
npm install
```

Create `client/.env` based on `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Environment Variables

### Server (`server/.env`)
| Variable | Description | Example |
|---|---|---|
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/job_application_tracker` |
| `JWT_SECRET` | Secret key used to sign 7-day JWT tokens | `your_long_random_secret` |
| `PORT` | Port for the Express server | `5000` |
| `CLIENT_URL` | Allowed CORS origin for the frontend | `http://localhost:5173` |

### Client (`client/.env`)
| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

---

## API Endpoints

### Health
- `GET /api/health` — Returns `{ "status": "ok" }`

### Auth (`/api/auth`)
- `POST /api/auth/register` — Register a new user (`{ name, email, password }`) → `{ token, user }`
- `POST /api/auth/login` — Authenticate user (`{ email, password }`) → `{ token, user }`
- `GET /api/auth/me` — Get current user profile (Protected, Bearer JWT) → `{ user }`

### Applications (`/api/applications` — All Protected, Scoped to Authenticated User)
- `GET /api/applications` — List user's applications (supports `?status=` and `?search=`), sorted newest first
- `POST /api/applications` — Create a new application (`company`, `position`, `status`, `location`, `jobLink`, `salary`, `notes`, `appliedDate`)
- `GET /api/applications/stats` — Get counts per status (`wishlist`, `applied`, `interview`, `offer`, `rejected`, `total`)
- `GET /api/applications/:id` — Get a single application by ID
- `PUT /api/applications/:id` — Update an application by ID
- `DELETE /api/applications/:id` — Delete an application by ID

---

## Deployment Notes

### 1. Database (MongoDB Atlas)
1. Create a free cluster in MongoDB Atlas.
2. Create a database user and allow network access (or `0.0.0.0/0` for Render dynamic IPs).
3. Copy the connection string into `MONGO_URI`.

### 2. Backend (Render)
1. Create a new **Web Service** on Render connected to your repository.
2. Set **Root Directory** to `server`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your Vercel URL, e.g. `https://your-app.vercel.app`).

### 3. Frontend (Vercel)
1. Import the repository in Vercel.
2. Set **Root Directory** to `client`.
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`
5. Add environment variable: `VITE_API_URL=https://your-render-service.onrender.com/api`
6. `client/vercel.json` is included so React Router routes work on page refresh.
