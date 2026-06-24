export function SkeletonRow() {
  return (
    <tr className="border-b border-gray-200">
      <td className="px-6 py-4">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-40 animate-pulse rounded bg-gray-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
      </td>
      <td className="px-6 py-4">
        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
      </td>
    </tr>
  )
}

export function SkeletonTable() {
  return (
    <tbody>
      {Array.from({ length: 10 }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </tbody>
  )
}
