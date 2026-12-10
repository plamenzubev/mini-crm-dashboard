"use client";

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { OrderStatus } from "@/lib/types";

const colorByStatus: Record<OrderStatus, string> = {
  paid: "#16a34a",
  pending: "#d97706",
  refunded: "#dc2626",
};

export function OrdersStatusChart({ data }: { data: { status: OrderStatus; count: number }[] }) {
  const { t } = useI18n();

  return (
    <Card>
      <h2 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">{t("chart.orders")}</h2>
      <div className="h-64" role="img" aria-label={t("chart.orders")}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.15} />
            <XAxis dataKey="status" stroke="currentColor" fontSize={12} />
            <YAxis stroke="currentColor" fontSize={12} />
            <Tooltip />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.status} fill={colorByStatus[entry.status]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
