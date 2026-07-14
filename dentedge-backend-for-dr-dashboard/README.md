# DentEdge Backend

Node.js + Express + MongoDB API for the DentEdge project — patient auth (login/signup) and the doctor portal (login, dashboard, appointments, patients, schedule, pricing).

## 1. Prerequisites

- Node.js 18+
- A MongoDB database — either:
  - **Local**: install MongoDB Community Server and run it (`mongod`), or
  - **Cloud (recommended, free tier available)**: create a cluster on MongoDB Atlas (https://www.mongodb.com/cloud/atlas) and copy its connection string.

## 2. Setup

```bash
cd dentedge-backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dentedge      # or your Atlas connection string
JWT_ACCESS_SECRET=some_long_random_string
JWT_REFRESH_SECRET=another_long_random_string
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_EXPIRY=7d
CLIENT_ORIGIN=http://localhost:5173
```

## 3. Seed demo data

```bash
npm run seed          # doctor portal: DR001 / doctor123 + sample data
npm run seed:admin     # admin panel: admin@clinic.com / admin123 + sample blogs/bookings/queries
```

Both create:
- **Doctor seed** → Doctor ID `DR001`, Password `doctor123`, plus sample appointments, patients, weekly schedule, and service pricing.
- **Admin seed** → Admin email `admin@clinic.com`, Password `admin123` (also creates two extra sample staff accounts — `drsharma@clinic.com` and `priya@clinic.com`, password `123456` — for the Users & Roles page), plus sample blogs, bookings, and contact queries.

Re-running either seed script is safe — it clears and re-creates just the sample records (accounts themselves are only created once).

## 4. Run the server

```bash
npm run dev     # with nodemon (auto-restart)
# or
npm start
```

Server runs at `http://localhost:5000`. Health check: `GET http://localhost:5000/api/health`.

## 5. Connect the frontends

Both the patient-facing site and the admin panel are separate Vite apps that talk to this same backend. In each project's `.env`:

```
VITE_API_URL=http://localhost:5000/api
```

Then run each frontend's `npm run dev` as usual:
- Patient site → log in as a doctor with `DR001` / `doctor123`
- Admin panel → log in with `admin@clinic.com` / `admin123`

If the two frontends run on different ports (e.g. `5173` and `5174`), make sure both are listed in this backend's `.env` under `CLIENT_ORIGIN` (comma-separated), or CORS will block one of them.

## API Overview

### Public (used by the patient-facing site)
- `POST /api/signup` — `{ firstName, lastName, email, phone, password }`
- `POST /api/login` — `{ email, password }`
- `POST /api/contact` — `{ name, email, phone, subject, message }` (already wired up in the `ContactUs` page)
- `POST /api/bookings` — `{ patientName, phone, email, treatment, preferredDate, preferredTime, message }` (endpoint is ready — the patient-facing `Booking.jsx` form isn't wired to it yet, that's a good next step)

### Doctor
- `POST /api/doctor/login` — `{ doctorId, password }` (public)
- All routes below require `Authorization: Bearer <accessToken>` from doctor login:
  - `GET /api/doctor/dashboard` — stats, today's appointments, weekly trend, recent appointments
  - `GET /api/doctor/appointments?status=upcoming|completed|cancelled` — list
  - `GET /api/doctor/patients` — list
  - `GET /api/doctor/schedule` — weekly availability
  - `PATCH /api/doctor/schedule/:day` — toggle a day's availability
  - `GET /api/doctor/pricing` — service price list

### Admin panel
- `POST /api/admin/login` — `{ email, password }` (public)
- All routes below require `Authorization: Bearer <accessToken>` from admin login:
  - `GET /api/admin/dashboard` — stats + recent bookings + recent contact queries
  - `GET /api/admin/blogs?search=&status=&page=&limit=` / `POST /api/admin/blogs` / `PUT /api/admin/blogs/:id` / `DELETE /api/admin/blogs/:id`
  - `GET /api/admin/bookings?search=&status=&date=&page=&limit=` / `PATCH /api/admin/bookings/:id/status` / `DELETE /api/admin/bookings/:id`
  - `GET /api/admin/contacts?search=&status=&page=&limit=` / `PATCH /api/admin/contacts/:id/respond` / `DELETE /api/admin/contacts/:id`
  - `GET /api/admin/users?role=` / `POST /api/admin/users` / `PATCH /api/admin/users/:id` / `DELETE /api/admin/users/:id` (Users & Roles)

## Notes / next steps
- Passwords are hashed with bcrypt; JWTs are signed with separate access/refresh secrets. Admin-panel tokens carry a `type: "admin-panel"` marker so they can't be reused against doctor/patient-only routes, and vice versa.
- This is intentionally a minimal, single-doctor-friendly schema (`Appointment`, `DoctorPatient`, `Schedule`, `Service` all reference a `doctor` field) so it's easy to extend to multiple doctors later — just add more doctor accounts via the DB or a future "add doctor" endpoint.
- Revenue on the doctor dashboard is currently a placeholder value — wire it up to real billing data once that exists.
- The "Users & Roles" page creates accounts with a temporary password (default `123456`, returned once at creation time) — you'll likely want a "change password" or invite-email flow before using this in production.
- `POST /api/bookings` is ready but the patient-facing `Booking.jsx` form doesn't call it yet — wiring that up is what will make the admin Bookings page reflect real visitor activity (right now it only shows what's seeded or added by staff).
- CORS is restricted to the origins in `CLIENT_ORIGIN` in `.env` — update this when you deploy the frontends elsewhere.
