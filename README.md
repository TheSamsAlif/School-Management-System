# Premium School Management System (School ERP)

A modern, glassmorphism School ERP built with **Next.js (App Router) + TypeScript** — teal-green / coral / gold premium UI, cartoon mascots & animations (pure CSS/SVG), light & dark mode, and a full English ⇄ Bangla (বাংলা) language toggle.

## Features

- **Landing page first** — no dashboard/sidebar until you log in. Login & logout.
- **Role-based access** — Super Admin, School Admin, Principal, Teacher, Student, Guardian, Accountant, Librarian, Receptionist. Each role sees different modules and different data:
  - **Guardian** sees *only* their linked child's profile, attendance, results/marksheet, routine, homework, notices and fees.
  - **Student** sees only their own data.
  - **Teacher** sees their assigned class, own schedule and own payroll.
- **Dashboard** — KPIs, class-wise & gender charts, revenue chart, attendance donut, upcoming exams/events, recent admissions, quick actions.
- **Modules with working CRUD** — Students, Teachers, Classes, Sections, Subjects, Attendance (bulk Present/Absent/Late/Leave), Examinations + Marks Entry with automatic grade/GPA/merit list, printable **Marksheet** (single + bulk, print → PDF), Class Routine with **teacher/classroom double-booking protection**, Teacher Schedule, Fees with collection + printable receipt, Accounting/Expenses, Payroll with salary slip, Notice Board, Events, Library, Transport, Homework, ID Cards with QR-style pattern, Reports with **CSV export** + print/PDF, Notifications, User Management, Settings.
- **School logo upload** in Settings — the logo (plus principal signature & school seal) appears in the sidebar, landing page, marksheet, ID cards and receipts.
- **CSV import/export**, JSON **backup & restore**, global search, toast notifications, responsive mobile layout with collapsible glass sidebar.

## Demo logins

Demo data (clearly labelled "Demo") loads on first open. Password for every demo account: **`demo1234`**

| Role | Email |
|---|---|
| Super Admin | `admin@demo` |
| School Admin | `schooladmin@demo` |
| Principal | `principal@demo` |
| Teacher (Class 6) | `teacher@demo` |
| Guardian (of STU-001) | `parent@demo` |
| Student (STU-001) | `student@demo` |
| Accountant | `accountant@demo` |
| Librarian | `librarian@demo` |
| Receptionist | `receptionist@demo` |

On the landing page, **"Create your school (real Super Admin)"** creates your real admin account and **removes all demo accounts**. Demo records can be cleared anytime from **Settings → Clear demo data** (real records are kept).

Linking accounts: in **User Management**, set *Linked Student ID* (e.g. `STU-001`) for Guardian/Student accounts and *Linked Teacher ID* (e.g. `TCH-001`) for Teacher accounts — scoping is enforced from those links.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## Deploy on Vercel

No environment variables or database are required — it deploys out of the box:

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repo (framework preset: Next.js, defaults are fine).
3. Deploy.

## Data storage — please read

This standalone version stores **all data in the browser's `localStorage`** (per browser / per device). That makes deployment zero-config, but it also means:

- Data does **not** sync between different browsers, devices, or users.
- Clearing browser site data deletes the records — use **Settings → Backup (JSON)** regularly.
- Login is a client-side role system for the school's own trusted use; it is not a substitute for server-side authentication on the public internet.

### Adding a real database later

To make it multi-user and production-grade, move the data layer to a server:

1. Add a database (e.g. **PostgreSQL** via Neon/Supabase/Vercel Postgres) with an ORM such as **Prisma** — one table per collection used in `app/page.tsx` (`students`, `teachers`, `classes`, `sections`, `subjects`, `attendance`, `exams`, `marks`, `routine`, `fees`, `payroll`, `expenses`, `notices`, `events`, `books`, `vehicles`, `homework`, `users`, `notifications`, `settings`).
2. Add API routes under `app/api/` (or Server Actions) for CRUD, and replace the `localStorage` load/save in `app/page.tsx` with `fetch` calls.
3. Add real authentication (e.g. NextAuth/Auth.js) with hashed passwords and enforce the same role/linkage scoping **on the server** for every query.
4. Store uploaded logo/photos in object storage (e.g. Vercel Blob / S3) instead of data URLs.
5. Optionally connect Email/SMS/WhatsApp providers for notifications (in-app notifications already work).

## Tech

Next.js 14 · React 18 · TypeScript · plain CSS glassmorphism (no UI library, no external images — mascots are inline SVG).
