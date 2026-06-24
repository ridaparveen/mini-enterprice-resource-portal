# Mini Enterprise Resource Portal

A modern full-stack Employee Directory application built with **Next.js**, **TypeScript**, **PostgreSQL**, **Drizzle ORM**, and **Tailwind CSS**. The application provides employee management capabilities with server-side pagination, department-based filtering, caching, and activity logging.

---

## Features

### Backend

* REST API built with Next.js API Routes
* PostgreSQL database integration
* Drizzle ORM for type-safe database operations
* Employee Directory management
* Activity Logging system
* Server-side pagination
* Department-based filtering
* In-memory caching (30 seconds TTL)
* Error handling and validation

### Frontend

* Next.js App Router
* TypeScript support
* Tailwind CSS styling
* Responsive dashboard layout
* Employee data table
* Dynamic department filtering
* Interactive pagination controls
* Skeleton loading states
* Error fallback UI
* Mobile-friendly design

---

## Tech Stack

### Frontend

* Next.js 16
* TypeScript
* Tailwind CSS
* React Hooks

### Backend

* Next.js API Routes
* PostgreSQL
* Drizzle ORM

### Database

* PostgreSQL

---

## Database Schema
export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  department: varchar('department', { length: 100 }).notNull(),
  role: varchar('role', { length: 100 }).notNull(),
  joinDate: date('join_date').notNull(),
})

export const activityLogs = pgTable('activity_logs', {
  id: serial('id').primaryKey(),
  employeeId: integer('employee_id').notNull(),
  actionPerformed: varchar('action_performed', { length: 255 }).notNull(),
  timestamp: timestamp('timestamp').defaultNow(),
})
### Employees Table

```sql
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  join_date DATE NOT NULL
);
```

### Activity Logs Table

```sql
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES employees(id),
  action_performed VARCHAR(255) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Endpoints

### Get Employees

```http
GET /api/employees
```

### Query Parameters

| Parameter  | Type   | Description                    |
| ---------- | ------ | ------------------------------ |
| page       | number | Page number                    |
| limit      | number | Records per page               |
| department | string | Filter employees by department |

### Example Requests

```http
GET /api/employees
```

```http
GET /api/employees?page=1&limit=10
```

```http
GET /api/employees?department=Engineering
```

```http
GET /api/employees?page=1&limit=10&department=Engineering
```

### Sample Response

```json
{
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice.johnson@company.com",
      "department": "Engineering",
      "role": "Senior Software Engineer",
      "joinDate": "2021-01-15"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

## Caching Strategy

To improve performance, API responses are cached in memory for 30 seconds.

### Cache Key Format

```text
employees:{page}:{limit}:{department}
```

### Benefits

* Reduced database load
* Faster response times
* Improved scalability
* Better user experience

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd employee-directory-portal
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=employee_directory
```

### Run Database Migrations

```bash
npm run db:migrate
```

### Start Development Server

```bash
npm run dev
```

Application will be available at:

```text
http://localhost:3000
```

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── employees/
│   │       └── route.ts
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   ├── EmployeeTable.tsx
│   ├── DepartmentFilter.tsx
│   ├── Pagination.tsx
│   ├── SkeletonLoader.tsx
│   └── ErrorState.tsx
│
├── lib/
│   └── db/
│       ├── index.ts
│       └── schema.ts
│
├── hooks/
├── types/
└── utils/
```

---

## Activity Logs

The `activity_logs` table is designed to maintain an audit trail of employee-related actions.

Examples:

* Employee Created
* Employee Updated
* Department Changed
* Employee Deleted

This provides historical tracking and improves maintainability for future enhancements.

---

## Performance Optimizations

* Server-side pagination
* Database query filtering
* In-memory caching
* Optimized API responses
* Skeleton loading UI
* Error boundary handling

---

## Future Enhancements

* Authentication & Authorization
* Employee CRUD operations
* Activity Log Dashboard
* Redis Caching
* Search Functionality
* Export to CSV/Excel
* Role-Based Access Control (RBAC)

---

## Author

**Rida Parveen**

Full Stack Developer

Tech Stack:

* React.js
* Next.js
* Node.js
* TypeScript
* PostgreSQL
* AWS
* Tailwind CSS
* Material UI
