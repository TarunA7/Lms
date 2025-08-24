# 📌 Lead Management System (LMS)

Full-stack Lead Management System built for the **Erino SDE Internship Assignment**.

* **Frontend:** Vite + React + TypeScript + Tailwind CSS + shadcn-ui + AG Grid
* **Backend:** Express + TypeScript + Prisma + SQLite
* **Auth:** JWT stored in **httpOnly cookies** (never in localStorage)
* **Features:**

  * User Register / Login / Logout
  * CRUD for Leads
  * Server-side pagination and filtering (string/enum/number/date/boolean)
  * Seeded DB with **test user + 120 leads**
* **Deployment:** Frontend → Vercel, Backend → Render/Railway

---

## 🚀 Quick Start (Local Dev)

### 1. Clone the repo

```bash
git clone <your-repo-url> lms
cd lms
```

### 2. Backend setup

```bash
cd server
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed        # create test@example.com + 120 leads
npm run dev         # runs http://localhost:4000
```

**server/.env example**

```
PORT=4000
JWT_SECRET=dev-super-secret
DATABASE_URL="file:./dev.db"
CORS_ORIGIN=http://localhost:5173
COOKIE_SECURE=false
```

### 3. Frontend setup

```bash
cd ../
cp .env.example .env
npm install
npm run dev         # runs http://localhost:5173
```

**.env example (frontend root)**

```
VITE_API_BASE_URL=http://localhost:4000/api
```

### 4. Login with seeded credentials

* Email: **[test@example.com](mailto:test@example.com)**
* Password: **Passw0rd!**

---

## 📂 Repository Structure

```
.
├─ public/                      # static assets
├─ src/                         # frontend source (Vite + React TS)
│  ├─ api/client.ts             # axios instance with credentials
│  ├─ components/               # React + shadcn-ui components
│  │  ├─ ui/                    # shadcn primitives
│  │  ├─ AuthGuard.tsx
│  │  ├─ LeadForm.tsx
│  │  └─ LeadsGrid.tsx          # AG Grid with pagination/filters
│  ├─ pages/
│  │  ├─ LoginRegister.tsx
│  │  └─ LeadsList.tsx
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
├─ server/                      # backend (Express + Prisma + TS)
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ .env.example
│  ├─ prisma/schema.prisma       # User + Lead models
│  ├─ prisma/seed.ts             # seeds test user + 120 leads
│  └─ src/
│     ├─ server.ts               # express app
│     ├─ db.ts                   # prisma client
│     ├─ middleware/auth.ts      # JWT cookie auth
│     ├─ utils/filters.ts        # query → Prisma filter mapping
│     ├─ utils/validation.ts     # zod schemas
│     └─ routes/                 # /auth and /leads endpoints
├─ .vscode/                      # VS Code tasks/launch
├─ README.md                     # this file
├─ tailwind.config.ts
├─ vite.config.ts
└─ package.json
```

---

## 🛠️ API Overview

### Auth

* `POST /api/auth/register` – new user (returns 201 or 409)
* `POST /api/auth/login` – login, sets httpOnly cookie
* `POST /api/auth/logout` – clears cookie
* `GET  /api/auth/me` – current session

### Leads

* `GET    /api/leads?page=1&limit=20&...filters`
* `POST   /api/leads`
* `GET    /api/leads/:id`
* `PUT    /api/leads/:id`
* `DELETE /api/leads/:id`

**Filtering operators supported:**

* String: `email_contains=foo`
* Enum: `status=qualified` / `status_in=won,lost`
* Number: `score_gt=50` / `score_between=10,90`
* Date: `created_at_on=2024-01-01` / `created_at_between=2024-01-01,2024-01-31`
* Boolean: `is_qualified=true`

---

## 🧪 Tests

### Run tests

```bash
cd server
npm test
```

### Covered

* Unauthorized access returns 401
* Login sets cookie & allows access
* CRUD flow: Create → Update → Delete lead

---

## 💻 VS Code Tips

* Install extensions: **Prisma**, **ESLint**, **Prettier**, **Tailwind CSS IntelliSense**
* `.vscode/launch.json` includes **API + Frontend compound config**
* Tasks: `API: dev`, `Web: dev`

---

## 📦 Packaging for Submission

```bash
# from project root
cd ..
zip -r lms-submission.zip lms \
  -x "lms/**/node_modules/*" "lms/**/.env" "lms/**/dev.db" "lms/**/.vite/*"
```

Checklist:

* [x] README.md
* [x] Working frontend & backend code
* [x] Seed script run (`npm run seed`)
* [x] .env.example (no secrets)
* [x] Tests passing

---

## 🌐 Deployment (Example)

### Backend (Render)

* Build:

  ```
  cd server && npm ci && npx prisma generate && npx prisma migrate deploy && npm run seed && npm run build
  ```
* Start: `cd server && npm start`
* Env: `JWT_SECRET`, `DATABASE_URL`, `CORS_ORIGIN=https://your-frontend.vercel.app`, `COOKIE_SECURE=true`

### Frontend (Vercel)

* Framework: **Vite**
* Build Command: `npm run build`
* Output Directory: `dist`
* Env: `VITE_API_BASE_URL=https://<your-backend>.onrender.com/api`

---

## ❓ Troubleshooting & FAQ

1. **CORS error / cookies not set** → Ensure backend `CORS_ORIGIN` matches frontend origin exactly; `withCredentials: true` set in axios.
2. **401 after login** → Browser may block third-party cookies; deploy frontend+backend on same top-level domain if possible.
3. **Prisma migrate error** → Delete `server/prisma/dev.db`, then `npx prisma migrate dev`.
4. **Unique email conflict when seeding** → Seed script is idempotent; delete `dev.db` and reseed.
5. **AG Grid styles missing** → Ensure `ag-grid-community/styles/ag-grid.css` and `ag-theme-alpine.css` are imported.
6. **Date filter not working** → Use `YYYY-MM-DD` ISO format.
7. **Port conflicts** → Change `PORT` in `.env` or frontend `vite.config.ts`.
8. **Free hosting cold starts** → Render free tier may take 30s on first request; add a health check.
