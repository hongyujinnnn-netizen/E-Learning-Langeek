"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BREADCRUMB_LABELS } from "@/lib/breadcrumbLabels";

const formatLabel = (segment: string) =>
  BREADCRUMB_LABELS[segment] ??
  segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export default function AutoBreadcrumb() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const crumbs = [
    { label: "Home", href: "/" },
    ...segments.map((segment, index) => ({
      label: formatLabel(segment),
      href: "/" + segments.slice(0, index + 1).join("/"),
    })),
  ];

  return (
    <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold bg-white px-4 py-1.5 rounded-full shadow-sm border border-slate-100 text-slate-500 mb-6">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        return (
          <span key={crumb.href} className="flex items-center gap-2">
            {isLast ? (
              <span className="text-blue-600">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="hover:text-blue-500 transition-colors"
              >
                {crumb.label}
              </Link>
            )}
            {!isLast && <span className="text-slate-300">/</span>}
          </span>
        );
      })}
    </div>
  );
}
