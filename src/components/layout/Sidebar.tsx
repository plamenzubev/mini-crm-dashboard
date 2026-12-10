"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { useI18n } from "@/lib/i18n/i18n-context";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();

  const links = [
    { href: "/dashboard", label: t("nav.dashboard") },
    { href: "/customers", label: t("nav.customers") },
  ];

  return (
    <nav aria-label="Main navigation" className="flex w-56 flex-col gap-1 border-r border-slate-200 p-4 dark:border-slate-700">
      {links.map((link) => {
        const active = pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={clsx(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-blue-600 text-white"
                : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
