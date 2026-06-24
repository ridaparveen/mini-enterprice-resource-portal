import { db } from '@/lib/db'
import { employees } from '@/lib/db/schema'
import { eq, ilike } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

// In-memory cache for 30 seconds
const cache = new Map<string, { data: unknown; timestamp: number }>()
const CACHE_TTL = 30000 // 30 seconds

function getCacheKey(page: number, limit: number, department?: string): string {
  return `employees:${page}:${limit}:${department || 'all'}`
}

function isCacheValid(timestamp: number): boolean {
  return Date.now() - timestamp < CACHE_TTL
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))
    const limit = Math.max(1, Math.min(100, parseInt(searchParams.get('limit') || '10', 10)))
    const department = searchParams.get('department') || undefined

    const cacheKey = getCacheKey(page, limit, department)

    // Check cache
    const cached = cache.get(cacheKey)
    if (cached && isCacheValid(cached.timestamp)) {
      console.log('Cache hit for key:', cacheKey)
      return NextResponse.json(cached.data)
    }

    const offset = (page - 1) * limit

    // Build query
    const baseQuery = db.select().from(employees)
    const query = department
      ? baseQuery.where(ilike(employees.department, `%${department}%`))
      : baseQuery

    // Get total count
    const baseCountQuery = db.select({ count: employees.id }).from(employees)
    const countQuery = department
      ? baseCountQuery.where(ilike(employees.department, `%${department}%`))
      : baseCountQuery

    const [countResult, data] = await Promise.all([
      countQuery,
      query.limit(limit).offset(offset),
    ])

    const total = countResult.length > 0 ? Object.keys(countResult[0]).length : 0
    const actualTotal = countResult.length

    const response = {
      data,
      pagination: {
        page,
        limit,
        total: actualTotal,
        pages: Math.ceil(actualTotal / limit),
      },
    }

    // Cache the response
    cache.set(cacheKey, {
      data: response,
      timestamp: Date.now(),
    })

    return NextResponse.json(response)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    )
  }
}
