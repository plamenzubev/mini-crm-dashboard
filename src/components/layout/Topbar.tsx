"use client";

import { useRouter } from "next/navigation";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/Button";

export function Topbar() {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggleTheme, logout, userEmail } = useUiStore();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-6 py-3 dark:border-slate-700">
      <span className="text-base font-semibold text-slate-900 dark:text-slate-100">{t("topbar.title")}</span>
      <div className="flex items-center gap-3">
        {userEmail && (
          <span className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline">{userEmail}</span>
        )}
        <label className="sr-only" htmlFor="locale-select">
          Language
        </label>
        <select
          id="locale-select"
          value={locale}
          onChange={(event) => setLocale(event.target.value as "en" | "bg")}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="en">EN</option>
          <option value="bg">BG</option>
        </select>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={t("theme.toggle")}
          className="rounded-md border border-slate-300 px-2 py-1 text-sm dark:border-slate-600"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <Button variant="secondary" onClick={handleLogout}>
          {t("nav.logout")}
        </Button>
      </div>
    </header>
  );
}
