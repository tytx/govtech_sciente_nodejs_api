# Teacher Admin API

A samplem Node.js REST API for teachers to perform administrative functions for their students, including student registration, suspension, and notification management.

## Features

- Register students to teachers
- Retrieve common students across multiple teachers
- Suspend students
- Retrieve notification recipients based on registration and mentions
- Input validation and error handling
- Unit tests for critical functionality

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Testing**: Jest
- **Dependencies**: mysql2, dotenv, cors
- **Containerization**: Docker

## Prerequisites

- Docker Desktop installed
- Docker Compose (included with Docker Desktop)

## Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd govtech_sciente_nodejs_api
```

### 2. Start the application

```bash
docker-compose up
```

This single command will, using the local docker compose file:
- Start a MySQL 8.0 database container
- Automatically create the `teacher_db` database
- Run the schema to create tables
- Load sample data for testing
- Start the API server on port 3000

### 3. Access the API

The API will be available at:
- **API Base URL**: `http://localhost:3000/api`
- **Health Check**: `http://localhost:3000/health`

### 4. Stop the application

```bash
docker-compose down
```

To remove all data and start fresh:
```bash
docker-compose down -v
```

## Sample Data (optional)

The database comes pre-loaded with sample data for testing:
- **Teachers**: teacher1.com@example.com, teacherjoe@example.com, teachersarah@example.com
- **Students**: 8 students with various relationships
- Pre-configured teacher-student relationships for testing all endpoints

## API Endpoints

### 1. Register Students

Register one or more students to a specified teacher.

**Endpoint:** `POST /api/register`

**Request Body:**
```json
{
  "teacher": "teacher1.com@example.com",
  "students": [
    "studentjon@example.com",
    "studenthon@example.com"
  ]
}
```

**Success Response:**
- Status: `204 No Content`

**Error Responses:**
- `400 Bad Request` - Invalid input or missing required fields

---

### 2. Get Common Students

Retrieve a list of students common to a given list of teachers.

**Endpoint:** `GET /api/commonstudents`

**Query Parameters:**
- `teacher` (required): Teacher email address (can be specified multiple times)

**Example 1 - Single teacher:**
```
GET /api/commonstudents?teacher=teacher1.com%40example.com
```

**Response:**
```json
{
  "students": [
    "commonstudent1@example.com",
    "commonstudent2@example.com",
    "student_only_under_teacher_ken@example.com"
  ]
}
```

**Example 2 - Multiple teachers:**
```
GET /api/commonstudents?teacher=teacher1.com%40example.com&teacher=teacherjoe%40example.com
```

**Response:**
```json
{
  "students": [
    "commonstudent1@example.com",
    "commonstudent2@example.com"
  ]
}
```

**Success Response:**
- Status: `200 OK`

**Error Responses:**
- `400 Bad Request` - Missing or invalid teacher parameter

---

### 3. Suspend Student

Suspend a specified student.

**Endpoint:** `POST /api/suspend`

**Request Body:**
```json
{
  "student": "studentmary@example.com"
}
```

**Success Response:**
- Status: `204 No Content`

**Error Responses:**
- `400 Bad Request` - Invalid input or missing required fields
- `404 Not Found` - Student does not exist

---

### 4. Retrieve Notification Recipients

Retrieve a list of students who can receive a given notification.

A student can receive notifications if:
- They are NOT suspended, AND
- They fulfill at least one of the following:
  - Registered with the teacher
  - Mentioned in the notification (using @email format)

**Endpoint:** `POST /api/retrievefornotifications`

**Request Body Example 1:**
```json
{
  "teacher": "teacher1.com@example.com",
  "notification": "Hello students! @studentagnes@example.com @studentmiche@example.com"
}
```

**Response:**
```json
{
  "recipients": [
    "studentbob@example.com",
    "studentagnes@example.com",
    "studentmiche@example.com"
  ]
}
```

**Request Body Example 2:**
```json
{
  "teacher": "teacher1.com@example.com",
  "notification": "Hey everybody"
}
```

**Response:**
```json
{
  "recipients": [
    "studentbob@example.com"
  ]
}
```

**Success Response:**
- Status: `200 OK`

**Error Responses:**
- `400 Bad Request` - Invalid input or missing required fields

---

### Health Check

Check if the server is running.

**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

