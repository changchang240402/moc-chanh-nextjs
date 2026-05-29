import React from 'react';
import { Card, CardContent } from '@/components/ui';

interface DataTableProps {
  columns: Array<{
    key: string;
    label: string;
    width?: string;
    render?: (value: unknown, row: unknown) => React.ReactNode;
  }>;
  data: unknown[];
  loading?: boolean;
  emptyMessage?: string;
}

export function DataTable({
  columns,
  data,
  loading = false,
  emptyMessage = 'Không có dữ liệu',
}: DataTableProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-action" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data.length) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-center text-text-muted">{emptyMessage}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-bg-primary">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-3 text-left text-xs font-semibold text-text-primary uppercase tracking-wider"
                  style={{ width: col.width }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row: unknown, idx) => (
              <tr
                key={idx}
                className="border-b border-border hover:bg-bg-secondary transition-colors"
              >
                {columns.map((col) => {
                  const rowRecord = row as Record<string, unknown>;
                  return (
                    <td key={col.key} className="px-6 py-4 text-sm text-text-primary">
                      {col.render
                        ? col.render(rowRecord[col.key], row)
                        : String(rowRecord[col.key])}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
