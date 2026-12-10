"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { t, locale, setLocale } = useI18n();
  const { isAuthenticated, login } = useUiStore();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  function onSubmit(values: LoginFormValues) {
    login(values.email);
    router.push("/dashboard");
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-slate-50 p-6 dark:bg-slate-900">
      <Card className="w-full max-w-sm">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{t("login.title")}</h1>
          <select
            aria-label="Language"
            value={locale}
            onChange={(event) => setLocale(event.target.value as "en" | "bg")}
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="en">EN</option>
            <option value="bg">BG</option>
          </select>
        </div>
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{t("login.subtitle")}</p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Input
            label={t("login.email")}
            type="email"
            autoComplete="email"
            {...register("email")}
            error={errors.email ? t("login.error") : undefined}
          />
          <Input
            label={t("login.password")}
            type="password"
            autoComplete="current-password"
            {...register("password")}
            error={errors.password ? t("login.error") : undefined}
          />
          <Button type="submit">{t("login.submit")}</Button>
        </form>
      </Card>
    </div>
  );
}
