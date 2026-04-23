# SmartSeason Field Monitoring System

## Overview

SmartSeason Field Monitoring System is a simple full-stack web application designed to help track crop progress across multiple fields during a growing season.

The system allows administrators to manage fields and assign them to field agents, while agents can update field progress and add observations.

---

## Features

### User Roles

The system supports two roles:

- **Admin (Coordinator)**
  - Create and manage fields
  - Assign fields to agents
  - View all fields and updates

- **Field Agent**
  - View assigned fields
  - Update field stage
  - Add notes/observations

---

### Field Management

Each field contains:

- Name
- Crop Type
- Planting Date
- Current Stage
- Assigned Agent

---

### Field Updates

Agents can:

- Update field stage (Planted → Growing → Ready → Harvested)
- Add notes for each update

---

### Field Status Logic

Each field has a computed status:

- **Active**
- **At Risk**
- **Completed**

#### Logic Used:

- If stage = `Harvested` → **Completed**
- If days since planting > 90 AND stage is not `Ready` → **At Risk**
- Otherwise → **Active**

> Status is computed dynamically on the backend and not stored in the database.

---

### Dashboard

#### Admin Dashboard:

- Total number of fields
- Status breakdown (Active, At Risk, Completed)
- List of all fields and assigned agents

#### Agent Dashboard:

- List of assigned fields
- Ability to update field progress

---

## Tech Stack

### Frontend:

- React (Vite)
- Tailwind CSS
- Axios

### Backend:

- Node.js
- Express.js
- MySQL

### Authentication:

- JWT (JSON Web Tokens)
- Password hashing using bcrypt

---

## Project Structure

```
/client   → React frontend
/server   → Node.js backend
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <https://github.com/andawa01/smartseason-field-monitoring.git>
cd project-folder
```

---

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file:

```
JWT_SECRET=your_secret_key
```

Run server:

```bash
npm run dev
```

---

### 3. Database Setup (MySQL)

Create database:

```sql
CREATE DATABASE smartseason;
```

Create tables (simplified):

```sql
-- Users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('admin', 'agent')
);

-- Fields
CREATE TABLE fields (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  crop_type VARCHAR(100),
  planting_date DATE,
  stage ENUM('Planted','Growing','Ready','Harvested'),
  assigned_to INT,
  FOREIGN KEY (assigned_to) REFERENCES users(id)
);

-- Field Updates
CREATE TABLE field_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  field_id INT,
  agent_id INT,
  note TEXT,
  stage ENUM('Planted','Growing','Ready','Harvested'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 4. Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## Demo Credentials

### Admin:

```
email: admin@test.com
password: 123123123
```

### Agent:

```
email: agent@test.com
password: 123123123
```

---

## API Endpoints

### Auth

- `POST /api/login`

### Users

- `GET /api/users` (Admin only)

### Fields

- `GET /api/fields`
- `POST /api/fields` (Admin only)
- `PUT /api/fields/:id` (Agent updates)

---

## Design Decisions

- **MySQL** used for structured relational data (users, fields, updates)
- **JWT authentication** for secure API access
- **Role-based access control** enforced both frontend and backend
- **Field status is computed dynamically** to avoid redundant storage
- **Separate field_updates table** for tracking history and notes

---

## Assumptions

- A field is considered “At Risk” after 90 days without reaching “Ready” stage
- Agents can only update fields assigned to them
- Admin is responsible for all field creation and assignment

---

## Future Improvements

- Edit/Delete fields (Admin)
- File/image upload for field updates
- Notifications for “At Risk” fields
- Charts/visual analytics on dashboard
- Deployment (Render / Vercel)

---

## Live Demo

https://smartseason-field-monitoring-inky.vercel.app/

---

## Submission

- GitHub Repository: https://github.com/andawa01/smartseason-field-monitoring
- Demo Credentials: Provided above

---

## Summary

This project demonstrates:

- Full-stack development skills
- API design and integration
- Role-based access control
- Clean UI implementation
- Practical problem-solving with real-world logic

---
