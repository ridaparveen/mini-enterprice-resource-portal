# Employee Portal - API Reference

## Overview

The Employee Portal exposes a single REST API endpoint for fetching employee data with advanced filtering and pagination capabilities.

## Endpoint: GET /api/employees

Retrieves a paginated list of employees with optional filtering by department.

### Request

**URL**: `/api/employees`

**Method**: `GET`

**Query Parameters**:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number (starting from 1) |
| `limit` | number | 10 | Number of items per page (max: 100) |
| `department` | string | - | Optional: Filter by department (case-insensitive) |

### Response

**Status Code**: `200 OK`

**Content-Type**: `application/json`

**Response Body**:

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
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "email": "bob.smith@company.com",
      "department": "Engineering",
      "role": "Junior Software Engineer",
      "joinDate": "2023-03-22"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 12,
    "pages": 2
  }
}
```

### Error Response

**Status Code**: `500 Internal Server Error`

**Content-Type**: `application/json`

**Response Body**:

```json
{
  "error": "Failed to fetch employees"
}
```

## Examples

### Get First Page of Employees

```bash
curl "http://localhost:3000/api/employees?page=1&limit=10"
```

### Filter by Engineering Department

```bash
curl "http://localhost:3000/api/employees?page=1&limit=10&department=Engineering"
```

**Response**:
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
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "email": "bob.smith@company.com",
      "department": "Engineering",
      "role": "Junior Software Engineer",
      "joinDate": "2023-03-22"
    },
    {
      "id": 5,
      "name": "Eve Davis",
      "email": "eve.davis@company.com",
      "department": "Engineering",
      "role": "DevOps Engineer",
      "joinDate": "2021-09-05"
    },
    {
      "id": 9,
      "name": "Iris Taylor",
      "email": "iris.taylor@company.com",
      "department": "Engineering",
      "role": "QA Engineer",
      "joinDate": "2022-05-03"
    },
    {
      "id": 12,
      "name": "Liam Thompson",
      "email": "liam.thompson@company.com",
      "department": "Engineering",
      "role": "Full Stack Developer",
      "joinDate": "2021-12-01"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### Get Second Page

```bash
curl "http://localhost:3000/api/employees?page=2&limit=5"
```

### Get All Employees in One Request

```bash
curl "http://localhost:3000/api/employees?page=1&limit=100"
```

## Response Field Descriptions

### Employee Object

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Unique identifier for the employee |
| `name` | string | Full name of the employee |
| `email` | string | Email address (unique) |
| `department` | string | Department name (e.g., "Engineering", "Marketing") |
| `role` | string | Job title/role |
| `joinDate` | string | Join date in YYYY-MM-DD format |

### Pagination Object

| Field | Type | Description |
|-------|------|-------------|
| `page` | number | Current page number |
| `limit` | number | Number of items per page |
| `total` | number | Total number of employees matching the filter |
| `pages` | number | Total number of pages available |

## Performance Notes

### Caching

The API implements a 30-second in-memory cache for optimized performance:

- **Cache Key**: Generated from `page`, `limit`, and `department` parameters
- **TTL**: 30 seconds
- **Hit Rate**: Identical queries within 30 seconds are served from cache (< 10ms response time)
- **Invalidation**: Automatic after 30 seconds or on server restart

### Response Times

- **Cache Hit**: ~5-10ms
- **Cache Miss** (fresh query): ~100-500ms depending on database load
- **With Filter**: Similar performance due to indexed department column

### Best Practices

1. **Batch Requests**: Request multiple pages at once when possible
2. **Reuse Filters**: Same filter queries benefit from caching
3. **Pagination**: Use appropriate limit values (10-50 recommended for UI)
4. **Error Handling**: Implement retry logic for failed requests

## Supported Departments

The following departments are available for filtering:

- Engineering
- Marketing
- Sales
- HR
- Finance

## Rate Limiting

Currently, no rate limiting is implemented. This is suitable for internal enterprise use.

## CORS

The API is same-origin only (no CORS headers). Use through the same domain.

## Authentication

Currently, no authentication is required. The API is public within the application.

## Implementation Details

### Caching Logic

```typescript
// Cache key generation
const cacheKey = `employees:${page}:${limit}:${department || 'all'}`

// Check cache validity
if (cache.has(cacheKey) && Date.now() - cache.timestamp < 30000) {
  return cachedData
}

// Cache miss - query database
const data = await db.select().from(employees)...
cache.set(cacheKey, { data, timestamp: Date.now() })
return data
```

### Database Filtering

Department filtering uses `ilike` (case-insensitive LIKE) operator:

```sql
WHERE department ILIKE '%Engineering%'
```

This enables flexible matching while being case-insensitive.

## Troubleshooting

### Slow Responses

1. Check if it's a cache miss (first request for that filter)
2. Verify database connection is active
3. Monitor server console for query errors

### Empty Results

1. Verify the department name matches available departments
2. Check if there are employees in that department
3. Use `department` without value to show all

### 500 Error

1. Check server logs for database connection errors
2. Verify `DATABASE_URL` environment variable is set
3. Ensure database tables exist with correct schema
