# School Management System

A full-stack School Management System built using **Laravel 12, React, and MySQL**. This application provides user authentication, role-based access control, dashboard functionality, and user management through a REST API.

## 🚀 Technologies Used

### Backend
- PHP 8.2+
- Laravel 12
- MySQL
- Laravel Sanctum
- REST API

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios

## ✨ Key Features

- User Registration and Login
- Token-based Authentication using Laravel Sanctum
- Role-based Access Control
- Admin and Super Admin Permissions
- User Management (Create, Read, Update, Delete)
- Role-specific Dashboards
- Profile Management
- Profile Image Upload
- Frontend and Backend API Integration
- Logout Functionality

## 👥 User Roles

The application supports the following roles:

- Super Admin
- Admin
- Teacher
- Student
- Parent
- Accountant

Access to certain management operations is restricted based on user roles.

## 📁 Project Structure

```text
SchoolManagementSystem/
│
├── schoolManagement/       # Laravel Backend
│   ├── app/
│   ├── routes/
│   ├── database/
│   ├── public/
│   └── ...
│
├── schoolFrontend/         # React Frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RitulKarkii/SchoolManagementSystem.git

cd SchoolManagementSystem
```

### 2. Setup Laravel Backend

```bash
cd schoolManagement

composer install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure your MySQL database credentials in the `.env` file.

Generate the application key:

```bash
php artisan key:generate
```

Run database migrations:

```bash
php artisan migrate
```

Create the storage link if required:

```bash
php artisan storage:link
```

Start the Laravel development server:

```bash
php artisan serve
```

Backend URL: `http://127.0.0.1:8000`

### 3. Setup React Frontend

Open another terminal:

```bash
cd schoolFrontend

npm install

npm run dev
```

Open the frontend URL displayed in your terminal (usually `http://localhost:5173`).

Make sure the frontend API configuration points to your running Laravel backend.

## 🔐 Authentication

The application uses Laravel Sanctum for API authentication.

- Users can register and log in.
- Authenticated users receive an API token.
- Protected API routes require authentication.
- User permissions are controlled through roles.
- Users can log out of their accounts.

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register` | Register user |
| POST | `/api/login` | User login |
| GET | `/api/dashboard` | Admin dashboard |
| GET | `/api/teacherDashboard` | Teacher dashboard |
| PUT | `/api/edit/{id}` | Update user |
| PUT | `/api/update/{id}` | Update user information |
| DELETE | `/api/delete/{id}` | Delete user |
| POST | `/api/logout` | User logout |

Protected routes require valid authentication.

## 🎯 Project Objective

The main objective of this project is to develop a full-stack web application that demonstrates practical implementation of Laravel REST APIs, React frontend development, database integration, authentication, and role-based authorization.

## 👨‍💻 Developer

**Ritul Karki**

- GitHub: [RitulKarkii](https://github.com/RitulKarkii)
- LinkedIn: Add your LinkedIn profile URL here.

---

*Developed as a practical full-stack development project using Laravel and React.*
