export type CustomerStatus = "active" | "lead" | "churned";

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  country: string;
  status: CustomerStatus;
  mrr: number;
  createdAt: string;
}

export type OrderStatus = "paid" | "pending" | "refunded";

export interface Order {
  id: string;
  customerId: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface CustomersQuery {
  search?: string;
  status?: CustomerStatus | "all";
  sortBy?: "name" | "mrr" | "createdAt";
  sortDir?: "asc" | "desc";
  page?: number;
  pageSize?: number;
}

export interface CustomersResult {
  items: Customer[];
  total: number;
  page: number;
  pageSize: number;
}

export interface DashboardStats {
  totalRevenue: number;
  activeCustomers: number;
  newLeads: number;
  churnRate: number;
  revenueByMonth: { month: string; revenue: number }[];
  ordersByStatus: { status: OrderStatus; count: number }[];
}
