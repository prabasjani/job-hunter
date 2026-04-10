# 🚀 Job Tracker SaaS App (AI-Built with Cursor)

A full-stack **Job Tracker Management System** built using modern technologies and developed entirely with the help of AI.

> ⚡ This project showcases how AI-assisted development can be used to build real-world, production-ready SaaS applications.

---

## 🤖 AI-Driven Development

This project was fully generated using Cursor AI.

### 🧠 My Role in This Project

* I did not manually write code line-by-line
* I designed the complete system using prompts
* I guided development using ChatGPT + Cursor AI
* I reviewed all generated code
* I validated logic, features, and architecture
* I provided improvements and refinements

> 💡 Think of this as AI-powered engineering with human direction, validation, and decision-making.

---

## 🎯 Objective

Build a scalable SaaS-style application that allows users to:

* Track job applications
* Automatically send job application emails
* Automatically send follow-up emails after 3 days
* Complete onboarding flow
* Manage users and data via an Admin Panel

---

## ✨ Core Features

### 🔐 Authentication & Authorization

* User Registration & Login
* JWT Authentication
* Password hashing using bcrypt
* Protected routes
* Role-based access:

  * User
  * Admin

---

### 🧭 Onboarding System

* Mandatory onboarding after first login
* Dashboard access blocked until onboarding is completed

#### 📋 Onboarding Fields

* Username
* Email
* Resume Upload
* Roles (Frontend / Backend / etc.)
* Job Application Email Templates
* Default Follow-Up Email Template

---

### 👤 User Profile Management

Users can update:

* Username
* Email
* Resume
* Roles
* Email Templates
* Follow-Up Email Template

---

### 💼 Job Application System

#### 📄 Application Form

* Company Name
* HR Mobile Number
* HR Email
* Role / Position
* Email Template Selection

#### ⚙️ Automation

* Automatically sends job application email
* Uses selected template
* Supports dynamic placeholders:

```txt
{{company}}
{{role}}
{{username}}
```

---

### 🔁 Automated Follow-Up System

After a user applies:

* Start a 3-day timer
* If application status is still `No Response`
* Automatically send a follow-up email

#### 📧 Follow-Up Email Features

* Uses the default follow-up template from onboarding
* Injects dynamic placeholders automatically
* Ensures only one follow-up email per application

---

### 🗂️ Job Management

* Create, Read, Update, Delete (CRUD)
* Update or delete applications
* Track application status:

  * Applied
  * No Response
  * Interview
  * Offer
  * Rejected

---

### 📊 Dashboard Features

* Modern card-based UI
* Job listing with:

  * Company
  * Role
  * Status
* Detailed job view
* Email status tracking
* Follow-up tracking
* Search & Filtering
* Pagination
* Dashboard Statistics

---

### 🛠️ Admin Panel

(Admin-only access)

#### 👥 User Management

* View all users
* View complete user details:

  * Profile
  * Resume
  * Templates
  * Applications
* Delete users safely

#### 💼 Application Monitoring

* View all job applications from every user
* Inspect full application details

---

## 🧱 Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Nodemailer
* Node Cron

### Frontend

* React (Vite)
* Tailwind CSS

---

## 🧠 Backend Architecture

```text
backend/
├── controllers/
├── models/
├── routes/
├── middleware/
├── services/
│   ├── emailService.js
├── config/
├── utils/
```

---

## 📬 Email Automation

Built using Nodemailer with support for:

* Multiple templates
* Dynamic placeholders
* Auto-send job application emails
* Auto-send follow-up emails

---

## ⚙️ Scheduler System

Uses `node-cron` to:

* Check pending applications
* Send follow-up emails after 3 days

---

## 📦 Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/your-username/job-tracker.git
cd job-tracker
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-tracker or mongodb uri
JWT_SECRET=your_jwt_secret_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@example.com
SMTP_PASS=your_smtp_password
MAIL_FROM=your_email@example.com
```

### 4. Run the Project

#### Backend

```bash
npm start
```

#### Frontend

```bash
npm run dev
```

---

## 🚀 Deployment

Recommended hosting:

* Frontend: Vercel or Netlify
* Backend: Render or Railway
* Database: MongoDB Atlas

---

## 📄 Prompt Used (`requirements.txt`)

---

## 💡 Key Takeaway

This project demonstrates:

* Prompt engineering skills
* System design thinking
* AI-assisted development workflow
* Real-world SaaS architecture understanding

Even though I did not manually write the code, I was responsible for:

* Designing the feature set
* Creating the prompts
* Reviewing every generated file
* Giving feedback and approval
* Refining the final product

---

## 👨‍💻 Author

**Prabanjan (Praba)**

Built using Cursor AI + ChatGPT
Reviewed, guided, and refined through human decision-making.

