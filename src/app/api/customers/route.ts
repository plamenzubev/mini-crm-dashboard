import { NextRequest, NextResponse } from "next/server";
import { listCustomers } from "@/lib/data";
import type { CustomerStatus } from "@/lib/types";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;

  const result = listCustomers({
    search: params.get("search") ?? undefined,
    status: (params.get("status") as CustomerStatus | "all" | null) ?? "all",
    sortBy: (params.get("sortBy") as "name" | "mrr" | "createdAt" | null) ?? "name",
    sortDir: (params.get("sortDir") as "asc" | "desc" | null) ?? "asc",
    page: Number(params.get("page") ?? "1"),
    pageSize: Number(params.get("pageSize") ?? "10"),
  });

  return NextResponse.json(result);
}
