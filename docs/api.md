# API Documentation

Base URL: `http://localhost:5000/api`

## Auth
- `POST /auth/register` - body: `{ email, password, role? }`
- `POST /auth/login` - body: `{ email, password }`

## Profile / Onboarding
- `GET /profile/me` (auth)
- `PUT /profile/onboarding` (auth, multipart)
  - fields: `username`, `email`, `roles` (JSON array), `templates` (JSON array), `followUpTemplate` (JSON object), `resume` (file)
- `PUT /profile/me` (auth, multipart; same optional fields)

## Jobs
- `POST /jobs` (auth)
  - body: `{ companyName, hrMobileNumber, hrEmail, role, templateId }`
  - sends application email automatically
- `GET /jobs` (auth)
  - query: `page`, `limit`, `q`, `status`
- `GET /jobs/:id` (auth)
- `PUT /jobs/:id` (auth)
- `DELETE /jobs/:id` (auth)

## Dashboard
- `GET /dashboard/stats` (auth)

## Admin (admin role only)
- `GET /admin/users`
- `GET /admin/users/:id`
- `DELETE /admin/users/:id`
- `GET /admin/applications`

## Follow-up Automation
- Cron runs hourly and sends one follow-up mail per application if:
  - status is `No Response`
  - created at least 3 days ago
  - follow-up not previously sent
