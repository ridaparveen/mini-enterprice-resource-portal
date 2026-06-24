'use client'

import { useEffect, useState, useCallback } from 'react'
import { EmployeeTable } from './employee-table'
import { Pagination } from './pagination'
import { DepartmentFilter } from './department-filter'
import { ErrorFallback } from './error-fallback'

interface Employee {
  id: number
  name: string
  email: string
  department: string
  role: string
  joinDate: string
}

interface ApiResponse {
  data: Employee[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

const DEPARTMENTS = [
  'Engineering',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
]

export function EmployeeDashboard() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchEmployees = useCallback(
    async (page: number, department: string | null) => {
      try {
        setIsLoading(true)
        setError(null)

        const params = new URLSearchParams({
          page: String(page),
          limit: '10',
        })

        if (department) {
          params.append('department', department)
        }

        const response = await fetch(`/api/employees?${params}`);
        console.log(response)

        if (!response.ok) {
          throw new Error('Failed to fetch employees')
        }

        const data: ApiResponse = await response.json()
        setEmployees(data.data)
        setTotalPages(data.pagination.pages)
        setCurrentPage(data.pagination.page)
      } catch (err) {
        console.error('Fetch error:', err)
        setError(err instanceof Error ? err.message : 'An unknown error occurred')
        setEmployees([])
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  useEffect(() => {
    fetchEmployees(1, selectedDepartment)
  }, [selectedDepartment, fetchEmployees])

  const handlePageChange = (page: number) => {
    fetchEmployees(page, selectedDepartment)
  }

  const handleDepartmentChange = (department: string | null) => {
    setSelectedDepartment(department)
    setCurrentPage(1)
  }

  const handleRetry = () => {
    fetchEmployees(currentPage, selectedDepartment)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Employee Directory</h1>
        <p className="mt-2 text-gray-600">
          Manage and view all employees in your organization
        </p>
      </div>

      <DepartmentFilter
        departments={DEPARTMENTS}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={handleDepartmentChange}
        isLoading={isLoading}
      />

      {error ? (
        <ErrorFallback onRetry={handleRetry} />
      ) : (
        <>
          <EmployeeTable employees={employees} isLoading={isLoading} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            isLoading={isLoading}
          />
        </>
      )}
    </div>
  )
}
