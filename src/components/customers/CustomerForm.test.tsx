import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/lib/i18n/i18n-context";
import { CustomerForm } from "./CustomerForm";
import type { Customer } from "@/lib/types";

const customer: Customer = {
  id: "cust_1",
  name: "Ivan Ivanov",
  email: "ivan@example.com",
  company: "Nordic Trade OOD",
  country: "Bulgaria",
  status: "active",
  mrr: 200,
  createdAt: "2025-01-01T00:00:00.000Z",
};

function renderForm(onDone: () => void) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <CustomerForm customer={customer} onDone={onDone} />
      </I18nProvider>
    </QueryClientProvider>
  );
}

describe("CustomerForm", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows a validation error and does not submit when the email is invalid", async () => {
    const user = userEvent.setup();
    const onDone = vi.fn();
    renderForm(onDone);

    const emailInput = screen.getByLabelText(/email/i);
    await user.clear(emailInput);
    await user.type(emailInput, "not-an-email");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    expect(await screen.findByText(/enter a valid email address/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
    expect(onDone).not.toHaveBeenCalled();
  });

  it("submits the patch and shows a saved confirmation on success", async () => {
    (fetch as unknown as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      json: async () => ({ ...customer, company: "Updated Co" }),
    });
    const user = userEvent.setup();
    const onDone = vi.fn();
    renderForm(onDone);

    const companyInput = screen.getByLabelText(/company/i);
    await user.clear(companyInput);
    await user.type(companyInput, "Updated Co");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    await waitFor(() => expect(fetch).toHaveBeenCalledWith(
      "/api/customers/cust_1",
      expect.objectContaining({ method: "PATCH" })
    ));
    expect(await screen.findByText(/changes saved/i)).toBeInTheDocument();
  });
});
