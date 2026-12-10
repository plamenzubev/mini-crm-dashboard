"use client";

import { useMemo, useState } from "react";
import type { SortingState } from "@tanstack/react-table";
import { useCustomers } from "@/hooks/use-customers";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { CustomersTable } from "@/components/customers/CustomersTable";
import type { CustomerStatus } from "@/lib/types";

const PAGE_SIZE = 8;

export default function CustomersPage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CustomerStatus | "all">("all");
  const [sorting, setSorting] = useState<SortingState>([{ id: "name", desc: false }]);
  const [page, setPage] = useState(1);

  const query = useMemo(
    () => ({
      search,
      status,
      sortBy: (sorting[0]?.id as "name" | "mrr" | "createdAt") ?? "name",
      sortDir: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
      page,
      pageSize: PAGE_SIZE,
    }),
    [search, status, sorting, page]
  );

  const { data, isFetching } = useCustomers(query);
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{t("customers.title")}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("customers.subtitle")}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            label={t("customers.search")}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder={t("customers.search")}
          />
        </div>
        <Select
          id="status"
          label={t("customers.table.status")}
          value={status}
          onChange={(event) => {
            setStatus(event.target.value as CustomerStatus | "all");
            setPage(1);
          }}
        >
          <option value="all">{t("customers.status.all")}</option>
          <option value="active">{t("customers.status.active")}</option>
          <option value="lead">{t("customers.status.lead")}</option>
          <option value="churned">{t("customers.status.churned")}</option>
        </Select>
      </div>

      <CustomersTable
        data={data?.items ?? []}
        sorting={sorting}
        onSortingChange={(next) => {
          setSorting(next);
          setPage(1);
        }}
      />

      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          disabled={page <= 1 || isFetching}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
        >
          {t("customers.pagination.prev")}
        </Button>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {t("customers.pagination.pageOf", { page, total: totalPages })}
        </span>
        <Button
          variant="secondary"
          disabled={page >= totalPages || isFetching}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          {t("customers.pagination.next")}
        </Button>
      </div>
    </div>
  );
}
