"use client";

import { SIDEBAR_BRAND_SUBTITLE } from "./constants";

type SidebarBrandTextProps = {
  name: string;
  subtitle?: string;
};

export function SidebarBrandText({
  name,
  subtitle = SIDEBAR_BRAND_SUBTITLE,
}: SidebarBrandTextProps) {
  return (
    <span className="min-w-0 text-left">
      <span className="block truncate font-semibold text-lg">{name}</span>
      <span className="block truncate text-muted-foreground text-xs">{subtitle}</span>
    </span>
  );
}
