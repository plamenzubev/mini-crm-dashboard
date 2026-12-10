import { Badge } from "@/components/ui/Badge";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { CustomerStatus } from "@/lib/types";

const toneByStatus: Record<CustomerStatus, "green" | "blue" | "red"> = {
  active: "green",
  lead: "blue",
  churned: "red",
};

const labelKeyByStatus: Record<CustomerStatus, "customers.status.active" | "customers.status.lead" | "customers.status.churned"> = {
  active: "customers.status.active",
  lead: "customers.status.lead",
  churned: "customers.status.churned",
};

export function StatusBadge({ status }: { status: CustomerStatus }) {
  const { t } = useI18n();
  return <Badge tone={toneByStatus[status]}>{t(labelKeyByStatus[status])}</Badge>;
}
