import { cn } from "@/lib/cn"
import type { ReactNode } from "react"

interface DataTableColumn<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  className?: string
  keyExtractor: (row: T) => string
}

export const DataTable = <T,>({ columns, data, className, keyExtractor }: DataTableProps<T>) => {
  return (
    <div className={cn("overflow-x-auto rounded-lg border border-border", className)}>
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-border bg-surface-elevated">
            {columns.map((col) => (
              <th key={col.key} className={cn("px-4 py-2.5 font-medium text-dim", col.className)}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={keyExtractor(row)} className="border-b border-border-soft last:border-0">
              {columns.map((col) => (
                <td key={col.key} className={cn("px-4 py-3 text-muted", col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
