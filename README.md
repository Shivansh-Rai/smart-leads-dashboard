# Smart Leads Dashboard

A production-grade MERN stack application for managing leads with Role-Based Access Control, beautiful dark/light modes, and comprehensive pagination, sorting, and filtering.

## 🚀 Features

* **Frontend**: React, TypeScript, TailwindCSS, Vite
* **Backend**: Node.js, Express, TypeScript, MongoDB
* **Authentication**: JWT, bcrypt
* **State Management**: Context API
* **Data Validation**: Zod (Frontend & Backend)
* **UI/UX**: Responsive, Dark Mode, Toast Notifications (via Error States), Lucide Icons
* **Operations**: Docker, Docker Compose

## 🛠️ Prerequisites

* Node.js (v18+)
* MongoDB (or use Docker)
* Docker & Docker Compose (optional for local deployment)

## 📦 Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-leads-dashboard
   ```

2. **Prepare and start the backend**
   ```bash
   cd backend
   npm install
   copy .env.example .env      # Windows PowerShell
   # or
   cp .env.example .env        # macOS / Linux / Git Bash
   npm run dev
   ```
   > Note: The backend requires MongoDB to be running on `mongodb://localhost:27017`.
   > If MongoDB is not available locally, start it before running the backend.
   Backend will start on `http://localhost:5000`

3. **Install and start the frontend**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Frontend will start on the port shown by Vite (usually `http://localhost:5174`).

## 🐳 Docker Setup (optional)

From the project root:
```bash
docker-compose up -d --build
```
- Frontend: `http://localhost:80`
- Backend: `http://localhost:5000`

## 🔐 Roles
* **Admin**: Can View, Create, Update, and Delete leads.
* **Sales User**: Can View, Create, and Update leads (cannot delete).

## 📄 API Endpoints
* `POST /api/auth/register`
* `POST /api/auth/login`
* `GET /api/auth/me`
* `GET /api/leads` (Supports `?page`, `?limit`, `?search`, `?status`, `?source`)
* `POST /api/leads`
* `PUT /api/leads/:id`
* `DELETE /api/leads/:id` (Admin only)
