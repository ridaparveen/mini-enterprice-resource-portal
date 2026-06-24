# Quick Start Guide

Get the Employee Directory Portal running in minutes.

## Prerequisites

- Node.js 18+ installed
- pnpm package manager (recommended) or npm
- Neon PostgreSQL database connection string

## 1. Setup (2 minutes)

### Install Dependencies
```bash
pnpm install
```

### Configure Database
Create `.env.development.local` file:
```bash
DATABASE_URL="postgresql://user:password@host/dbname"
```

The database tables are already created. If needed, recreate them:
```sql
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  join_date DATE NOT NULL
);

CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  employee_id INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  action_performed VARCHAR(255) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 2. Run (1 minute)

### Development Server
```bash
pnpm dev
```

The app will start at `http://localhost:3000`

### Production Build
```bash
pnpm build
pnpm start
```

## 3. Verify (1 minute)

### ✅ Check Dashboard
1. Open http://localhost:3000
2. You should see the Employee Directory with 12 employees
3. Try the department filter dropdown
4. Click Next/Previous for pagination

### ✅ Check API
```bash
# Get all employees
curl "http://localhost:3000/api/employees?page=1&limit=10"

# Filter by Engineering
curl "http://localhost:3000/api/employees?page=1&limit=10&department=Engineering"
```

### ✅ Check Caching
1. Open browser DevTools (F12)
2. Go to Console tab
3. Make the same request twice - you should see:
   - First request: ~350ms
   - Second request: ~8ms with cache hit message

## Usage Examples

### View All Employees
- Default view shows first 10 employees
- Total: 2 pages

### Filter by Department
1. Click "Filter by Department" dropdown
2. Select: Engineering, Marketing, Sales, HR, or Finance
3. Table updates instantly with filtered results

### Navigate Pages
- Use Previous/Previous buttons
- Disabled at boundaries
- Shows "Page X of Y"

### Bulk Operations
Fetch multiple pages at once:
```bash
curl "http://localhost:3000/api/employees?page=1&limit=100"
```

## API Quick Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/employees` | GET | List employees with pagination |

### Query Parameters
- `page=1` - Page number (default: 1)
- `limit=10` - Items per page (default: 10, max: 100)
- `department=Engineering` - Filter by department (optional)

### Examples
```bash
# First 10 employees
/api/employees?page=1&limit=10

# Engineering department
/api/employees?page=1&limit=10&department=Engineering

# Second page, 5 per page
/api/employees?page=2&limit=5

# All at once
/api/employees?page=1&limit=100
```

## Common Tasks

### Add New Employee
Currently must be done via SQL:
```sql
INSERT INTO employees (name, email, department, role, join_date)
VALUES ('John Doe', 'john@company.com', 'Engineering', 'Software Engineer', '2024-01-15');
```

### Log Employee Activity
```sql
INSERT INTO activity_logs (employee_id, action_performed, timestamp)
VALUES (1, 'Login', NOW());
```

### Update Employee Information
```sql
UPDATE employees 
SET department = 'Marketing' 
WHERE id = 5;
```

### Delete Employee
```sql
DELETE FROM employees WHERE id = 12;
```

## Troubleshooting

### Database Connection Error
**Problem**: "Error: connect ECONNREFUSED"

**Solution**:
1. Verify DATABASE_URL is correct
2. Check Neon connection status
3. Restart dev server

### Slow API Response
**Problem**: First request takes >1 second

**Solution**: This is normal
- First request queries database (~350ms)
- Repeat requests hit cache (~8ms)
- Wait 30 seconds for cache to expire

### Empty Table
**Problem**: No employees showing

**Solution**:
1. Verify employees table has data
2. Check browser console for errors
3. Try refreshing the page

### Filter Not Working
**Problem**: Department filter doesn't change results

**Solution**:
1. Make sure a department is actually selected
2. Verify employees exist in that department
3. Clear browser cache and reload

## Performance Tips

### For Development
- Use default page size (10) for faster iterations
- Monitor Network tab in DevTools to see cache hits
- Check Console for cache messages

### For Production
- Increase page limit for bulk operations
- Monitor database connection pool
- Consider Redis for multi-instance deployments

## Project Structure

```
app/
├── api/employees/route.ts    # API endpoint
├── page.tsx                   # Dashboard page
└── layout.tsx                 # Root layout

lib/db/
├── index.ts                   # Database client
└── schema.ts                  # Database schema

components/
├── employee-dashboard.tsx     # Main component
├── employee-table.tsx         # Table UI
├── pagination.tsx             # Navigation
├── department-filter.tsx      # Filter dropdown
├── skeleton-row.tsx           # Loading state
└── error-fallback.tsx         # Error UI
```

## File Documentation

- **README.md** - Complete documentation
- **API_REFERENCE.md** - Detailed API guide
- **CACHING.md** - Caching implementation
- **PROJECT_SUMMARY.md** - Project overview

## Support

### Console Debugging
Enable debug logs:
```javascript
// In browser console
localStorage.debug = 'app:*'
```

### Network Debugging
1. Open DevTools → Network tab
2. Make a request to `/api/employees`
3. Check response time and payload size

### Server Logs
Watch dev server output:
```bash
# Terminal shows:
GET /api/employees?page=1&limit=10 200 in 350ms
Cache hit for key: employees:1:10:all
GET /api/employees?page=1&limit=10 200 in 8ms
```

## Next Steps

1. **Explore the UI** - Test filtering and pagination
2. **Check the API** - Make direct requests to `/api/employees`
3. **Review Code** - Check `components/` for UI patterns
4. **Read Docs** - See README.md for detailed info
5. **Customize** - Add new features or modify styles

## Tips & Tricks

### Clear Cache
- Wait 30 seconds or
- Restart the dev server with Ctrl+C then `pnpm dev`

### Test Department Filter
Try these departments:
- Engineering
- Marketing
- Sales
- HR
- Finance

### Monitor Performance
1. Open Network tab
2. Make requests
3. Look for cache hit times (~8ms) vs miss times (~350ms)

### Responsive Testing
1. Open DevTools
2. Press Ctrl+Shift+M (toggle device toolbar)
3. Try different device sizes

---

**Ready to go!** 🚀

Run `pnpm dev` and visit http://localhost:3000
