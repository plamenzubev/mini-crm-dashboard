"use client";

import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/Card";
import { useI18n } from "@/lib/i18n/i18n-context";

export function RevenueChart({ data }: { data: { month: string; revenue: number }[] }) {
  const { t } = useI18n();

  return (
    <Card>
      <h2 className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-200">{t("chart.revenue")}</h2>
      <div className="h-64" role="img" aria-label={t("chart.revenue")}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.15} />
            <XAxis dataKey="month" stroke="currentColor" fontSize={12} />
            <YAxis stroke="currentColor" fontSize={12} />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
