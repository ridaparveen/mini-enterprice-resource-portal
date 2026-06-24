import { pgTable, serial, text, varchar, date, timestamp, integer } from 'drizzle-orm/pg-core'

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
