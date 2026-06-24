'use client'

interface ErrorFallbackProps {
  onRetry: () => void
}

export function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-red-200 bg-red-50 py-12">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-red-900">Failed to Load Employees</h3>
        <p className="mt-2 text-sm text-red-700">
          The server appears to be offline or unreachable. Please check your connection and try again.
        </p>
      </div>
      <button
        onClick={onRetry}
        className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        Retry
      </button>
    </div>
  )
}
