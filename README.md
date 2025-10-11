# School Management System

<div align="center">

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

A robust and scalable backend system for managing educational institutions, built with modern technologies and best practices.

[Features](#features) • [Installation](#installation) • [API Documentation](#api-documentation) • [Database Schema](#database-schema) • [Contributing](#contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Configuration](#configuration)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Database Relationships](#database-relationships)
- [Development](#development)
- [License](#license)
- [Author](#author)

---

## 🎯 Overview

The School Management System is a comprehensive backend solution designed to streamline educational institution operations. Built with NestJS and Prisma ORM, it provides a robust API for managing students, teachers, subjects, divisions, and timetables with complex relational data handling.

## ✨ Features

- **Complete CRUD Operations** for all entities
- **Advanced Relationship Management** between students, teachers, subjects, and divisions
- **Timetable Scheduling System** with conflict prevention
- **Type-Safe Database Operations** using Prisma ORM
- **RESTful API Design** following industry best practices
- **Modular Architecture** for easy maintenance and scalability
- **Database Migrations** for version control of schema changes

## 🛠 Technology Stack

| Technology | Purpose |
|------------|---------|
| **NestJS** | Progressive Node.js framework for building efficient server-side applications |
| **Prisma** | Next-generation ORM for type-safe database access |
| **PostgreSQL** | Powerful, open-source relational database |
| **TypeScript** | Typed superset of JavaScript for enhanced code quality |

## 📊 Database Schema

The system manages seven interconnected entities:

### Core Entities

- **Division** - Academic divisions/classes
- **Student** - Student information and enrollment
- **Teacher** - Faculty member profiles
- **Subject** - Course/subject catalog

### Relationship Tables

- **DivisionSubjectTeacher** - Associates teachers with subjects in specific divisions
- **StudentSubject** - Tracks student course enrollments
- **SchoolTimetable** - Manages scheduling for division-subject-teacher combinations

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL (v12 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/school-management-system.git
   cd school-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your database credentials:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/school_db"
   ```

4. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

5. **Run database migrations**
   ```bash
   npx prisma migrate dev --name init
   ```

6. **Start the development server**
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3000`

### Configuration

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
PORT=3000
NODE_ENV=development
```

## 📁 Project Structure

```
src/
├── app.module.ts                      # Root application module
├── main.ts                            # Application entry point
├── prisma/
│   ├── prisma.service.ts             # Prisma service configuration
│   └── schema.prisma                 # Database schema definition
│
├── division/
│   ├── division.controller.ts        # Division endpoints
│   ├── division.service.ts           # Division business logic
│   ├── division.module.ts            # Division module
│   └── dto/                          # Data transfer objects
│       ├── create-division.dto.ts
│       └── update-division.dto.ts
│
├── student/
│   ├── student.controller.ts
│   ├── student.service.ts
│   ├── student.module.ts
│   └── dto/
│
├── teacher/
│   ├── teacher.controller.ts
│   ├── teacher.service.ts
│   ├── teacher.module.ts
│   └── dto/
│
├── subject/
│   ├── subject.controller.ts
│   ├── subject.service.ts
│   ├── subject.module.ts
│   └── dto/
│
├── school-timetable/
│   ├── school-timetable.controller.ts
│   ├── school-timetable.service.ts
│   ├── school-timetable.module.ts
│   └── dto/
│
├── student-subject/
│   ├── student-subject.controller.ts
│   ├── student-subject.service.ts
│   ├── student-subject.module.ts
│   └── dto/
│
└── division-subject-teacher/
    ├── division-subject-teacher.controller.ts
    ├── division-subject-teacher.service.ts
    ├── division-subject-teacher.module.ts
    └── dto/
```

## 📚 API Documentation

### Division Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/division` | Create a new division |
| GET | `/division` | Retrieve all divisions |
| GET | `/division/:id` | Retrieve a specific division |
| PATCH | `/division/:id` | Update a division |
| DELETE | `/division/:id` | Delete a division |

**Example Request:**
```json
POST /division
{
  "name": "Grade 10 - Section A"
}
```

### Student Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/student` | Create a new student |
| GET | `/student` | Retrieve all students |
| GET | `/student/:id` | Retrieve a specific student |
| PATCH | `/student/:id` | Update student information |
| DELETE | `/student/:id` | Delete a student |

**Example Request:**
```json
POST /student
{
  "name": "John Doe",
  "email": "john.doe@school.com",
  "divisionId": 1
}
```

### Teacher Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/teacher` | Create a new teacher |
| GET | `/teacher` | Retrieve all teachers |
| GET | `/teacher/:id` | Retrieve a specific teacher |
| PATCH | `/teacher/:id` | Update teacher information |
| DELETE | `/teacher/:id` | Delete a teacher |

**Example Request:**
```json
POST /teacher
{
  "name": "Dr. Sarah Smith",
  "email": "sarah.smith@school.com"
}
```

### Subject Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/subject` | Create a new subject |
| GET | `/subject` | Retrieve all subjects |
| GET | `/subject/:id` | Retrieve a specific subject |
| PATCH | `/subject/:id` | Update subject information |
| DELETE | `/subject/:id` | Delete a subject |

**Example Request:**
```json
POST /subject
{
  "name": "Advanced Mathematics"
}
```

### Division-Subject-Teacher Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/division-subject-teacher` | Assign teacher to subject in division |
| GET | `/division-subject-teacher` | Retrieve all assignments |
| GET | `/division-subject-teacher/:id` | Retrieve specific assignment |
| PATCH | `/division-subject-teacher/:id` | Update assignment |
| DELETE | `/division-subject-teacher/:id` | Delete assignment |

**Example Request:**
```json
POST /division-subject-teacher
{
  "divisionId": 1,
  "subjectId": 2,
  "teacherId": 3
}
```

### School Timetable Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/school-timetable` | Create a timetable entry |
| GET | `/school-timetable` | Retrieve all timetable entries |
| GET | `/school-timetable/:id` | Retrieve specific entry |
| PATCH | `/school-timetable/:id` | Update timetable entry |
| DELETE | `/school-timetable/:id` | Delete timetable entry |

**Example Request:**
```json
POST /school-timetable
{
  "day": "Monday",
  "startTime": "09:00",
  "endTime": "10:30",
  "divisionSubjectTeacherId": 1
}
```

### Student-Subject Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/student-subject` | Enroll student in subject |
| GET | `/student-subject` | Retrieve all enrollments |
| GET | `/student-subject/:id` | Retrieve specific enrollment |
| PATCH | `/student-subject/:id` | Update enrollment |
| DELETE | `/student-subject/:id` | Delete enrollment |

**Example Request:**
```json
POST /student-subject
{
  "studentId": 1,
  "subjectId": 2
}
```

## 🔗 Database Relationships

```
Division (1) ──────── (M) Student
Division (1) ──────── (M) DivisionSubjectTeacher
Teacher (1) ───────── (M) DivisionSubjectTeacher
Subject (1) ───────── (M) DivisionSubjectTeacher
Subject (1) ───────── (M) StudentSubject
Student (1) ───────── (M) StudentSubject
DivisionSubjectTeacher (1) ─── (M) SchoolTimetable
```

## 💻 Development

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Prisma Studio

Access the database GUI for development:

```bash
npx prisma studio
```

Opens at `http://localhost:5555`

### Database Migrations

```bash
# Create a new migration
npx prisma migrate dev --name migration_name

# Apply pending migrations
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

### Code Formatting

```bash
# Format code
npm run format

# Lint code
npm run lint
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mohammed Alm Al-awad**

Full-stack Developer | NestJS & React Expert

- GitHub: [@mohammed alm alawad](https://github.com/mohammedhfhgcm5)
- LinkedIn: [mohammed alm alawad](https://www.linkedin.com/in/mohammed-alawad-abb656194?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app)
- Email: hfhgcm5@gmail.com

---

<div align="center">

**[⬆ back to top](#school-management-system)**

Made with ❤️ using NestJS and Prisma

</div>
