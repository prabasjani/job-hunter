# Job Hunt

Full-stack Job Tracker Management System built with:
- Backend: Node.js, Express, MongoDB, JWT, Multer, Nodemailer, node-cron
- Frontend: React (Vite), Tailwind CSS, React Router

## Features
- User registration/login with JWT and bcrypt password hashing
- Role-based authorization (`user`, `admin`)
- First-time onboarding gate with resume upload and email templates
- Profile editing (username, email, resume, roles, templates, follow-up template)
- Job application CRUD
- Automatic application email on job creation
- Automatic follow-up after 3 days if status is still `No Response`
- Admin panel for user and applications monitoring
- Search/filter/pagination-ready job listing API
- Dashboard stats and toast notifications

## Project Structure
- `backend/` - Express API, Mongo models, mail service, cron jobs
- `frontend/` - React SPA with user/admin flows
- `docs/api.md` - API endpoints

## Setup
1. Install MongoDB and keep it running.
2. Configure SMTP credentials for mail sending.
3. Backend:
   - `cd backend`
   - copy `.env.example` to `.env` and fill values
   - `npm install`
   - `npm run dev`
4. Frontend:
   - `cd frontend`
   - `npm install`
   - optionally set `VITE_API_URL` (default: `http://localhost:5000/api`)
   - `npm run dev`

## Deployment Guide
- Backend:
  - set production env vars (`MONGO_URI`, `JWT_SECRET`, SMTP vars)
  - run `npm start`
  - expose `uploads/` via static storage or migrate to object storage
- Frontend:
  - run `npm run build`
  - deploy `frontend/dist`
  - set `VITE_API_URL` to deployed backend
- Recommended:
  - use reverse proxy (Nginx) and HTTPS
  - rotate JWT secret and SMTP credentials
  - move resumes to cloud object storage for production scale

## Notes
- Dark SaaS-style UI is enabled by default.
- Follow-up scheduler runs hourly and guarantees max one follow-up per application.
