import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Customer, CustomersQuery, CustomersResult, DashboardStats, Order } from "@/lib/types";

function buildQueryString(query: CustomersQuery): string {
  const params = new URLSearchParams();
  if (query.search) params.set("search", query.search);
  if (query.status) params.set("status", query.status);
  if (query.sortBy) params.set("sortBy", query.sortBy);
  if (query.sortDir) params.set("sortDir", query.sortDir);
  if (query.page) params.set("page", String(query.page));
  if (query.pageSize) params.set("pageSize", String(query.pageSize));
  return params.toString();
}

export function useCustomers(query: CustomersQuery) {
  return useQuery<CustomersResult>({
    queryKey: ["customers", query],
    queryFn: async () => {
      const res = await fetch(`/api/customers?${buildQueryString(query)}`);
      if (!res.ok) throw new Error("Failed to load customers");
      return res.json();
    },
    placeholderData: keepPreviousData,
  });
}

export function useCustomer(id: string) {
  return useQuery<{ customer: Customer; orders: Order[] }>({
    queryKey: ["customer", id],
    queryFn: async () => {
      const res = await fetch(`/api/customers/${id}`);
      if (!res.ok) throw new Error("Failed to load customer");
      return res.json();
    },
    enabled: Boolean(id),
  });
}

export function useUpdateCustomer(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Partial<Customer>) => {
      const res = await fetch(`/api/customers/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Failed to update customer");
      return res.json() as Promise<Customer>;
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["customer", id], (prev: { customer: Customer; orders: Order[] } | undefined) =>
        prev ? { ...prev, customer: updated } : prev
      );
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });
}

export function useDashboardStats() {
  return useQuery<DashboardStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await fetch("/api/stats");
      if (!res.ok) throw new Error("Failed to load stats");
      return res.json();
    },
  });
}
