'use client'

interface DepartmentFilterProps {
  departments: string[]
  selectedDepartment: string | null
  onDepartmentChange: (department: string | null) => void
  isLoading: boolean
}

export function DepartmentFilter({
  departments,
  selectedDepartment,
  onDepartmentChange,
  isLoading,
}: DepartmentFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="department-select" className="text-sm font-medium text-gray-700">
        Filter by Department
      </label>
      <select
        id="department-select"
        value={selectedDepartment || ''}
        onChange={(e) => onDepartmentChange(e.target.value || null)}
        disabled={isLoading}
        className="rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  )
}
