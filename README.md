# Job Board Platform

A modern full-stack job board application for managing job advertisements, applications, companies, and users. Built with React, Node.js, Express, and MySQL.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)

## ✨ Features

- **Job Listings**: Browse and search job advertisements with detailed information
- **Application Management**: Submit applications with CV and cover letter uploads
- **Admin Dashboard**: Complete CRUD operations for advertisements, companies, users, and applications
- **Authentication**: Secure JWT-based authentication with cookie storage
- **Responsive Design**: Modern UI built with Material-UI components
- **API Documentation**: Interactive Swagger documentation for all endpoints

## 🛠 Tech Stack

**Frontend:**
- React 18
- Material-UI (MUI)
- React Router

**Backend:**
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Bcrypt
- Swagger/OpenAPI

**DevOps:**
- Docker & Docker Compose
- MySQL 8.0.39

## 📦 Prerequisites

- Node.js (v14 or higher)
- Docker & Docker Compose
- npm or yarn

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/guillaumebozec33/T-WEB-501-PROJECT.git
cd T-WEB-501-PROJECT
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=job_board
PORT=3001
JWT_SECRET=your_secret_key
```

### 3. Start MySQL Database

```bash
docker compose up -d
```

Verify the database is running:

```bash
docker compose ps
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## 💻 Usage

### Start the Backend Server

```bash
cd backend
npm start
```

Backend runs on: **http://localhost:3001**

### Start the Frontend Application

```bash
cd frontend
npm start
```

Frontend runs on: **http://localhost:3000**

### Manage Docker Services

**Start database:**
```bash
docker compose start
```

**Stop database:**
```bash
docker compose stop
```

**View logs:**
```bash
docker compose logs -f
```

## 📚 API Documentation

Interactive API documentation is available via Swagger UI:

**http://localhost:3001/api-docs**

The API includes endpoints for:
- Authentication (login, register, logout)
- Advertisements (CRUD operations)
- Applications (submit, manage, download files)
- Companies (CRUD operations)
- Users (profile management)

## 📁 Project Structure

```
T-WEB-501-PROJECT/
├── backend/
│   ├── routes/
│   │   ├── advertisements.js
│   │   ├── applications.js
│   │   ├── auth.js
│   │   ├── companies.js
│   │   └── users.js
│   ├── middleware/
│   ├── server.js
│   ├── swagger.yaml
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── Home.js
│   │   ├── LearnMore.js
│   │   ├── Apply.js
│   │   ├── Admin.js
│   │   └── App.js
│   └── package.json
├── mysql-docker/
│   └── initdb/
│       └── 01_schema.sql
├── docker-compose.yml
├── .env.example
└── README.md
```

## 👥 Default Credentials

To use these credentials, you need to set the JWT_SECRET to the same value than me.
```bash
JWT_SECRET = aabbccdd
```


**Admin Account:**
- Email: `guillaume.bozec@epitech.digital`
- Password: `jklm`

**User Account:**
- Email: `guillaume.bozec@epitech.eu`
- Password: `azertyuiop`

## 📝 License

This project is part of the T-WEB-501 curriculum.