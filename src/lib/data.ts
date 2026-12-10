import type {
  Customer,
  CustomersQuery,
  CustomersResult,
  DashboardStats,
  Order,
  OrderStatus,
} from "./types";

const FIRST_NAMES = [
  "Ivan",
  "Maria",
  "Georgi",
  "Elena",
  "Petar",
  "Kristina",
  "Nikolay",
  "Teodora",
  "Stefan",
  "Yana",
  "Alexander",
  "Desislava",
  "Hristo",
  "Viktoria",
  "Dimitar",
];
const LAST_NAMES = [
  "Ivanov",
  "Petrova",
  "Georgiev",
  "Dimitrova",
  "Stoyanov",
  "Nikolova",
  "Angelov",
  "Hristova",
  "Todorov",
  "Marinova",
];
const COMPANIES = [
  "Nordic Trade OOD",
  "Vega Logistics",
  "BrightRetail",
  "Harborline Shipping",
  "Pulse Analytics",
  "GreenField Foods",
  "Metrica Systems",
  "Coastal Goods",
  "Orbit Wholesale",
  "Summit Textiles",
];
const COUNTRIES = ["Bulgaria", "Romania", "Greece", "Serbia", "North Macedonia"];
const STATUSES: Customer["status"][] = ["active", "lead", "churned"];
const ORDER_STATUSES: OrderStatus[] = ["paid", "pending", "refunded"];

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(42);

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function randomDateWithinMonths(months: number): string {
  const now = Date.now();
  const past = now - Math.floor(rand() * months * 30 * 24 * 60 * 60 * 1000);
  return new Date(past).toISOString();
}

function buildCustomers(count: number): Customer[] {
  return Array.from({ length: count }, (_, i) => {
    const name = `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
    const status = pick(STATUSES);
    return {
      id: `cust_${i + 1}`,
      name,
      email: `${name.toLowerCase().replace(" ", ".")}@example.com`,
      company: pick(COMPANIES),
      country: pick(COUNTRIES),
      status,
      mrr: status === "churned" ? 0 : Math.round(50 + rand() * 950),
      createdAt: randomDateWithinMonths(18),
    };
  });
}

function buildOrders(customers: Customer[], count: number): Order[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `ord_${i + 1}`,
    customerId: pick(customers).id,
    amount: Math.round(20 + rand() * 480),
    status: pick(ORDER_STATUSES),
    createdAt: randomDateWithinMonths(12),
  }));
}

const customers: Customer[] = buildCustomers(64);
const orders: Order[] = buildOrders(customers, 420);

export function listCustomers(query: CustomersQuery): CustomersResult {
  const {
    search = "",
    status = "all",
    sortBy = "name",
    sortDir = "asc",
    page = 1,
    pageSize = 10,
  } = query;

  let items = customers.filter((c) => {
    const matchesSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "all" || c.status === status;
    return matchesSearch && matchesStatus;
  });

  items = items.sort((a, b) => {
    let cmp = 0;
    if (sortBy === "name") cmp = a.name.localeCompare(b.name);
    if (sortBy === "mrr") cmp = a.mrr - b.mrr;
    if (sortBy === "createdAt")
      cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    return sortDir === "asc" ? cmp : -cmp;
  });

  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return { items: paged, total, page, pageSize };
}

export function getCustomerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}

export function updateCustomer(
  id: string,
  patch: Partial<Pick<Customer, "name" | "email" | "company" | "status" | "mrr">>
): Customer | undefined {
  const customer = customers.find((c) => c.id === id);
  if (!customer) return undefined;
  Object.assign(customer, patch);
  return customer;
}

export function getOrdersForCustomer(customerId: string): Order[] {
  return orders.filter((o) => o.customerId === customerId);
}

export function getDashboardStats(): DashboardStats {
  const totalRevenue = orders
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + o.amount, 0);

  const activeCustomers = customers.filter((c) => c.status === "active").length;
  const newLeads = customers.filter((c) => c.status === "lead").length;
  const churned = customers.filter((c) => c.status === "churned").length;
  const churnRate = customers.length ? Math.round((churned / customers.length) * 1000) / 10 : 0;

  const monthBuckets = new Map<string, number>();
  for (const order of orders) {
    if (order.status !== "paid") continue;
    const d = new Date(order.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    monthBuckets.set(key, (monthBuckets.get(key) ?? 0) + order.amount);
  }
  const revenueByMonth = Array.from(monthBuckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, revenue]) => ({ month, revenue }));

  const statusBuckets = new Map<OrderStatus, number>();
  for (const order of orders) {
    statusBuckets.set(order.status, (statusBuckets.get(order.status) ?? 0) + 1);
  }
  const ordersByStatus = ORDER_STATUSES.map((status) => ({
    status,
    count: statusBuckets.get(status) ?? 0,
  }));

  return { totalRevenue, activeCustomers, newLeads, churnRate, revenueByMonth, ordersByStatus };
}
