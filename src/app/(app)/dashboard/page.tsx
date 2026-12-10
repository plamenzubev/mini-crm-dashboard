"use client";

import { useDashboardStats } from "@/hooks/use-customers";
import { useI18n } from "@/lib/i18n/i18n-context";
import { formatCurrency } from "@/lib/format";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { OrdersStatusChart } from "@/components/dashboard/OrdersStatusChart";

export default function DashboardPage() {
  const { t } = useI18n();
  const { data, isLoading } = useDashboardStats();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{t("dashboard.title")}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("dashboard.subtitle")}</p>
      </div>

      {isLoading || !data ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label={t("kpi.revenue")} value={formatCurrency(data.totalRevenue)} />
            <KpiCard label={t("kpi.activeCustomers")} value={String(data.activeCustomers)} />
            <KpiCard label={t("kpi.newLeads")} value={String(data.newLeads)} />
            <KpiCard label={t("kpi.churnRate")} value={`${data.churnRate}%`} />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <RevenueChart data={data.revenueByMonth} />
            <OrdersStatusChart data={data.ordersByStatus} />
          </div>
        </>
      )}
    </div>
  );
}
