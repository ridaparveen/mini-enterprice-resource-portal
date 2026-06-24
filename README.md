<<<<<<< HEAD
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

=======
# Employee Directory & Logs - Enterprise Resource Portal

A clean, high-performance full-stack web application for managing employee directories with advanced filtering, pagination, and real-time caching capabilities.

## 🚀 Features

### Backend
- **PostgreSQL Database** with two core tables:
  - `employees`: Stores employee information (id, name, email, department, role, join_date)
  - `activity_logs`: Tracks employee actions with timestamps
- **REST API** (`GET /api/employees`) with:
  - Server-side pagination (configurable page size)
  - Department-based filtering with case-insensitive search
  - 30-second in-memory caching for optimized performance
  - Automatic cache invalidation based on TTL
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL Connection** via Neon serverless database

### Frontend
- **Interactive Dashboard** built with Next.js and React
- **Employee Table** with:
  - Sortable columns (Name, Email, Department, Role, Join Date)
  - Department badges with color coding
  - Responsive design
  - Hover effects for better UX
- **Pagination Controls**:
  - Next/Previous navigation
  - Current page indicator
  - Disabled state for boundary pages
- **Department Filter Dropdown**:
  - Dynamic filtering across all departments
  - Case-insensitive search
  - Instant filter application with cache-friendly queries
- **Skeleton Loaders**: Professional loading placeholders while fetching data
- **Error Fallback**: User-friendly error messages with retry functionality
- **Responsive Layout**: Mobile, tablet, and desktop optimizations

## 📋 Tech Stack

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS
- **Backend**: Node.js with Next.js API Routes
- **Database**: PostgreSQL (Neon)
- **ORM**: Drizzle ORM
- **Package Manager**: pnpm

## 🏗️ Project Structure

```
├── app/
│   ├── api/
│   │   └── employees/
│   │       └── route.ts          # GET /api/employees endpoint
│   ├── page.tsx                   # Main dashboard page
│   └── layout.tsx                 # Root layout with metadata
├── lib/
│   └── db/
│       ├── index.ts               # Drizzle client configuration
│       └── schema.ts              # Database schema definitions
├── components/
│   ├── employee-dashboard.tsx     # Main dashboard logic & state
│   ├── employee-table.tsx         # Table display component
│   ├── pagination.tsx             # Pagination controls
│   ├── department-filter.tsx      # Department filter dropdown
│   ├── skeleton-row.tsx           # Loading placeholders
│   └── error-fallback.tsx         # Error UI with retry
└── package.json                   # Dependencies and scripts
```

## 🗄️ Database Schema

### employees Table
>>>>>>> 989c76c (Initial project commit)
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

<<<<<<< HEAD
### Activity Logs Table

```sql
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES employees(id),
=======
### activity_logs Table
```sql
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
>>>>>>> 989c76c (Initial project commit)
  action_performed VARCHAR(255) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

<<<<<<< HEAD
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

=======
## 🔌 Environment Variables

Create a `.env.development.local` file (or configure via Vercel dashboard):

```
DATABASE_URL=your_neon_database_url
```

The application automatically connects to your Neon PostgreSQL database through this URL.

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

The application will be available at `http://localhost:3000`

## 📊 API Endpoints

### GET /api/employees

Fetch paginated employee data with optional filtering.

**Query Parameters:**
- `page` (number, default: 1): Page number for pagination
- `limit` (number, default: 10): Items per page (max: 100)
- `department` (string, optional): Filter by department name (case-insensitive)

**Example Requests:**
```bash
# Get first page with 10 employees
GET /api/employees?page=1&limit=10

# Filter by Engineering department
GET /api/employees?page=1&limit=10&department=Engineering

# Get second page
GET /api/employees?page=2&limit=10
```

**Response Format:**
>>>>>>> 989c76c (Initial project commit)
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
<<<<<<< HEAD
    "total": 50,
    "pages": 5
=======
    "total": 12,
    "pages": 2
>>>>>>> 989c76c (Initial project commit)
  }
}
```

<<<<<<< HEAD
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
=======
## ⚡ Performance Optimizations

### Caching Strategy
- **In-Memory Cache**: 30-second TTL for identical queries
- **Cache Key**: Generated from page, limit, and department parameters
- **Automatic Invalidation**: Cache entries expire after 30 seconds
- **Hit Detection**: Console logging for cache performance monitoring

### Database Optimizations
- **Index on department**: Enables fast filtering
- **Connection Pooling**: Managed through pg driver
- **Lazy Loading**: Frontend uses React hooks for efficient data fetching

## 🎨 UI Components

### EmployeeTable
Displays filtered employee data in a responsive table with styling.

### Pagination
Provides navigation between pages with disabled states at boundaries.

### DepartmentFilter
Dropdown selector for filtering employees by department.

### SkeletonLoaders
Animated loading placeholders matching table layout.

### ErrorFallback
User-friendly error message with retry button.

## 🧪 Testing the Application

1. **View All Employees**: Default view shows first 10 employees
2. **Department Filtering**: Select a department from dropdown to filter results
3. **Pagination**: Use Previous/Next buttons to navigate pages
4. **Caching**: Make identical requests to observe cache hits in console
5. **Error Handling**: Network tab can simulate offline errors for testing fallback UI

## 🔄 Data Flow

1. **User** interacts with dashboard (filters, pagination)
2. **Dashboard Component** updates state and fetches from API
3. **API Route** checks in-memory cache first
4. **Cache Hit**: Returns cached data instantly (< 10ms)
5. **Cache Miss**: Queries PostgreSQL with applied filters
6. **Drizzle ORM** constructs and executes type-safe queries
7. **Response**: API returns paginated data with metadata
8. **Frontend**: Updates table and pagination UI
9. **Loader**: Shows skeleton placeholders during fetch
10. **Error**: Displays fallback UI if request fails

## 📱 Responsive Design

The application is fully responsive:
- **Mobile** (< 768px): Single-column layout, optimized touch targets
- **Tablet** (768px - 1024px): Two-column optimizations
- **Desktop** (> 1024px): Full table layout with optimal spacing

## 🛠️ Development Notes

- Uses **TypeScript** for type safety throughout
- Leverages **React hooks** (useState, useEffect, useCallback) for state management
- Implements **Server-Side Rendering** via Next.js for performance
- Follows **React best practices** with component composition
- Uses **Tailwind CSS** for responsive styling without additional CSS files



## 🆘 Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correctly set
- Check Neon dashboard for connection limits
- Ensure environment variables are loaded: `pnpm dev`

### Slow API Responses
- Check browser console for cache hits
- Verify pagination limits (default 10 items)
- Clear browser cache if filter results seem stale

### UI Not Updating
- Check browser console for error messages
- Verify API is responding with `GET /api/employees` requests
- Ensure JavaScript is enabled

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Drizzle ORM Guide](https://orm.drizzle.team)
- [Neon PostgreSQL](https://neon.tech)
- [Tailwind CSS](https://tailwindcss.com)
>>>>>>> 989c76c (Initial project commit)
