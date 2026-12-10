"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useCustomer } from "@/hooks/use-customers";
import { useI18n } from "@/lib/i18n/i18n-context";
import { formatCurrency, formatDate } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { StatusBadge } from "@/components/customers/StatusBadge";
import { CustomerForm } from "@/components/customers/CustomerForm";

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t } = useI18n();
  const { data, isLoading } = useCustomer(id);
  const [editing, setEditing] = useState(false);

  if (isLoading || !data) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>;
  }

  const { customer, orders } = data;

  return (
    <div className="flex flex-col gap-6">
      <Link href="/customers" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        &larr; {t("customer.detail.back")}
      </Link>

      <Card className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{customer.name}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {customer.company} &middot; {customer.email}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <StatusBadge status={customer.status} />
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {formatCurrency(customer.mrr)} &middot; {formatDate(customer.createdAt)}
            </span>
          </div>
        </div>
        <Button onClick={() => setEditing(true)}>{t("customer.detail.edit")}</Button>
      </Card>

      <Card>
        <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{t("customer.detail.orders")}</h2>
        <ul className="divide-y divide-slate-100 dark:divide-slate-700">
          {orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-700 dark:text-slate-200">{formatDate(order.createdAt)}</span>
              <span className="text-slate-500 dark:text-slate-400">{order.status}</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">{formatCurrency(order.amount)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Modal open={editing} onClose={() => setEditing(false)} title={t("customer.detail.edit")}>
        <CustomerForm customer={customer} onDone={() => setEditing(false)} />
      </Modal>
    </div>
  );
}
