"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useUpdateCustomer } from "@/hooks/use-customers";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import type { Customer } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(1),
  status: z.enum(["active", "lead", "churned"]),
  mrr: z.coerce.number().min(0),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export function CustomerForm({ customer, onDone }: { customer: Customer; onDone: () => void }) {
  const { t } = useI18n();
  const [saved, setSaved] = useState(false);
  const mutation = useUpdateCustomer(customer.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: customer.name,
      email: customer.email,
      company: customer.company,
      status: customer.status,
      mrr: customer.mrr,
    },
  });

  useEffect(() => {
    if (saved) {
      const timeout = setTimeout(onDone, 1200);
      return () => clearTimeout(timeout);
    }
  }, [saved, onDone]);

  function onSubmit(values: FormOutput) {
    mutation.mutate(values, {
      onSuccess: () => setSaved(true),
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
      <Input label={t("customer.form.name")} {...register("name")} error={errors.name ? t("customer.form.error.name") : undefined} />
      <Input
        label={t("customer.form.email")}
        type="email"
        {...register("email")}
        error={errors.email ? t("customer.form.error.email") : undefined}
      />
      <Input label={t("customer.form.company")} {...register("company")} />
      <Select label={t("customer.form.status")} {...register("status")}>
        <option value="active">{t("customers.status.active")}</option>
        <option value="lead">{t("customers.status.lead")}</option>
        <option value="churned">{t("customers.status.churned")}</option>
      </Select>
      <Input
        label={t("customer.form.mrr")}
        type="number"
        min={0}
        {...register("mrr")}
        error={errors.mrr ? t("customer.form.error.mrr") : undefined}
      />
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={mutation.isPending}>
          {t("customer.form.save")}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          {t("customer.form.cancel")}
        </Button>
        <span role="status" aria-live="polite" className="text-sm text-emerald-600 dark:text-emerald-400">
          {saved ? t("customer.form.saved") : ""}
        </span>
      </div>
    </form>
  );
}
