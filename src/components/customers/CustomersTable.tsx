"use client";

import Link from "next/link";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { useMemo } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Customer } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

interface CustomersTableProps {
  data: Customer[];
  sorting: SortingState;
  onSortingChange: (sorting: SortingState) => void;
}

export function CustomersTable({ data, sorting, onSortingChange }: CustomersTableProps) {
  const { t } = useI18n();

  const columns = useMemo<ColumnDef<Customer>[]>(
    () => [
      {
        accessorKey: "name",
        header: t("customers.table.name"),
        cell: ({ row }) => (
          <Link
            href={`/customers/${row.original.id}`}
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            {row.original.name}
          </Link>
        ),
      },
      { accessorKey: "company", header: t("customers.table.company") },
      {
        accessorKey: "status",
        header: t("customers.table.status"),
        enableSorting: false,
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        accessorKey: "mrr",
        header: t("customers.table.mrr"),
        cell: ({ row }) => formatCurrency(row.original.mrr),
      },
      {
        accessorKey: "createdAt",
        header: t("customers.table.createdAt"),
        cell: ({ row }) => formatDate(row.original.createdAt),
      },
    ],
    [t]
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    manualSorting: true,
    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      onSortingChange(next);
    },
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort();
                const sorted = header.column.getIsSorted();
                return (
                  <th key={header.id} className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                    {canSort ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="flex items-center gap-1"
                        aria-label={`Sort by ${header.column.id}`}
                      >
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        <span aria-hidden="true">{sorted === "asc" ? "▲" : sorted === "desc" ? "▼" : ""}</span>
                      </button>
                    ) : (
                      flexRender(header.column.columnDef.header, header.getContext())
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-t border-slate-100 dark:border-slate-700">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-slate-700 dark:text-slate-200">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                {t("customers.empty")}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
