import { describe, expect, it } from "vitest";
import { getDashboardStats, listCustomers } from "./data";

describe("listCustomers", () => {
  it("respects pageSize", () => {
    const result = listCustomers({ page: 1, pageSize: 5 });
    expect(result.items).toHaveLength(5);
    expect(result.pageSize).toBe(5);
  });

  it("filters by status", () => {
    const result = listCustomers({ status: "active", pageSize: 1000 });
    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items.every((c) => c.status === "active")).toBe(true);
  });

  it("filters by search term across name, company and email", () => {
    const all = listCustomers({ pageSize: 1000 }).items;
    const target = all[0];
    const result = listCustomers({ search: target.name.slice(0, 4), pageSize: 1000 });
    expect(result.items.some((c) => c.id === target.id)).toBe(true);
  });

  it("sorts by mrr descending", () => {
    const result = listCustomers({ sortBy: "mrr", sortDir: "desc", pageSize: 1000 });
    const values = result.items.map((c) => c.mrr);
    const sorted = [...values].sort((a, b) => b - a);
    expect(values).toEqual(sorted);
  });
});

describe("getDashboardStats", () => {
  it("returns non-negative aggregate metrics", () => {
    const stats = getDashboardStats();
    expect(stats.totalRevenue).toBeGreaterThanOrEqual(0);
    expect(stats.activeCustomers).toBeGreaterThanOrEqual(0);
    expect(stats.churnRate).toBeGreaterThanOrEqual(0);
    expect(stats.revenueByMonth.length).toBeGreaterThan(0);
    expect(stats.ordersByStatus).toHaveLength(3);
  });
});
