"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, Menu, Plus, type LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@repo/design-system/components/ui/dialog";
import { cn } from "@repo/design-system/lib/utils";
import type { AdminNavLink } from "@/features/project-publisher/lib/get-admin-nav-link";
import { resume } from "@/data/resume";
import { PortfolioMark } from "@/features/branding/components/portfolio-mark";
import { GreetingButton } from "./greeting-button";
import { NAV_ITEMS, type NavItemId, SIDEBAR_WIDTH, socialLinks } from "./constants";
import { SidebarBrand, SidebarBrandText } from "./sidebar-brand";

type SidebarNavLayout = "rail" | "drawer";

const NAV_ITEM_DRAWER_BASE =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors";

const NAV_ITEM_RAIL_BASE =
  "flex w-full flex-col items-center gap-1 rounded-lg px-1 py-2 text-center transition-colors";

const NAV_ITEM_INACTIVE_CLASS =
  "bg-muted/30 text-muted-foreground hover:bg-muted hover:text-foreground";

const NAV_ITEM_ACTIVE_CLASS = "bg-accent text-accent-foreground";

const NAV_SECTION_LABEL_CLASS =
  "mb-2 px-3 font-medium text-muted-foreground text-xs uppercase tracking-wide";

const SIDEBAR_ASIDE_CLASS = "bg-sidebar border-sidebar-r flex shrink-0 flex-col";

const SHELL_HEADER_CLASS =
  "flex box-content h-9 shrink-0 items-center px-5 py-3.5 shadow-[inset_0_-1px_0_var(--border)]";

const SOCIAL_ICON_CLASS = "size-[1.125rem]";

export type AppSidebarNavMode = "chat" | "link";

function SidebarNavItemVisual({
  icon: Icon,
  label,
  layout,
}: {
  icon: LucideIcon;
  label: string;
  layout: SidebarNavLayout;
}) {
  return (
    <>
      <Icon className="size-4 shrink-0" />
      <span
        className={layout === "rail" ? "w-full text-center text-[10px] leading-tight" : "truncate"}
      >
        {label}
      </span>
    </>
  );
}

type SidebarNavListProps = {
  activeNavId?: NavItemId | null;
  activeAdminPath?: string | null;
  layout: SidebarNavLayout;
  navMode: AppSidebarNavMode;
  onExploreNavClick: (message: string) => void;
  onNavigate?: () => void;
  adminNavLink?: AdminNavLink | null;
};

function SidebarNavList({
  activeNavId = null,
  activeAdminPath = null,
  layout,
  navMode,
  onExploreNavClick,
  onNavigate,
  adminNavLink = null,
}: SidebarNavListProps) {
  const isAdminLinkActive = adminNavLink !== null && activeAdminPath === adminNavLink.href;
  const itemBaseClass = layout === "rail" ? NAV_ITEM_RAIL_BASE : NAV_ITEM_DRAWER_BASE;

  return (
    <nav aria-label="Navigation" className="flex flex-1 flex-col overflow-y-auto p-2">
      <div className="flex-1">
        {layout === "drawer" ? <p className={NAV_SECTION_LABEL_CLASS}>Explore</p> : null}
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ id, label, icon, message }) => {
            const isActive = navMode === "chat" && activeNavId === id;
            const itemClassName = cn(
              itemBaseClass,
              isActive ? NAV_ITEM_ACTIVE_CLASS : NAV_ITEM_INACTIVE_CLASS,
            );

            return (
              <li key={id}>
                {navMode === "link" ? (
                  <Link className={itemClassName} href="/" onClick={onNavigate}>
                    <SidebarNavItemVisual icon={icon} label={label} layout={layout} />
                  </Link>
                ) : (
                  <button
                    aria-current={isActive ? "page" : undefined}
                    className={itemClassName}
                    onClick={() => onExploreNavClick(message)}
                    type="button"
                  >
                    <SidebarNavItemVisual icon={icon} label={label} layout={layout} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {adminNavLink ? (
        <div className="border-border mt-2 border-t pt-2">
          {layout === "drawer" ? <p className={NAV_SECTION_LABEL_CLASS}>Admin</p> : null}
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                aria-current={isAdminLinkActive ? "page" : undefined}
                className={cn(
                  itemBaseClass,
                  isAdminLinkActive ? NAV_ITEM_ACTIVE_CLASS : NAV_ITEM_INACTIVE_CLASS,
                )}
                href={adminNavLink.href}
                onClick={onNavigate}
              >
                <SidebarNavItemVisual icon={Plus} label={adminNavLink.label} layout={layout} />
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </nav>
  );
}

type AppSidebarShellProps = {
  activeAdminPath?: string | null;
  activeNavId?: NavItemId | null;
  children: ReactNode;
  navMode: AppSidebarNavMode;
  onBrandClick: () => void;
  onExploreNavClick: (message: string) => void;
  adminNavLink?: AdminNavLink | null;
};

export function AppSidebarShell({
  activeAdminPath = null,
  activeNavId = null,
  adminNavLink = null,
  children,
  navMode,
  onBrandClick,
  onExploreNavClick,
}: AppSidebarShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen]);

  const handleExploreNavClick = useCallback(
    (message: string) => {
      onExploreNavClick(message);
      setMobileOpen(false);
    },
    [onExploreNavClick],
  );

  const Name = navMode === "chat" ? "h1" : "span";
  const desktopBrand =
    navMode === "link" ? (
      <Link
        aria-label={`${resume.name} — home`}
        className="flex items-center justify-center"
        href="/"
        onClick={() => setMobileOpen(false)}
      >
        <GreetingButton as="div" className="size-9 shrink-0" />
      </Link>
    ) : (
      <SidebarBrand name={resume.name} onClear={onBrandClick} showText={false} />
    );

  return (
    <div className="grid h-dvh grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)]">
      <header
        className={cn(
          SHELL_HEADER_CLASS,
          "sticky top-0 z-10 col-span-full gap-2 bg-background max-[360px]:gap-1.5 max-[360px]:px-2",
        )}
      >
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger asChild>
            <button
              aria-label="Open menu"
              className="shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
              type="button"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </DialogTrigger>
          <DialogContent
            aria-describedby={undefined}
            className="top-0! left-0! flex! h-dvh w-64! translate-x-0! translate-y-0! flex-col gap-0! rounded-none! border-0! border-r! bg-sidebar! p-0! data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left motion-reduce:animate-none!"
            showCloseButton={false}
          >
            <DialogTitle className="sr-only">Navigation menu</DialogTitle>
            <div className="flex h-full flex-col">
              <div className={cn(SHELL_HEADER_CLASS, "justify-between gap-2")}>
                <Link
                  className="flex min-w-0 items-center gap-2"
                  href="/"
                  onClick={() => setMobileOpen(false)}
                >
                  <GreetingButton as="div" className="size-9 shrink-0" />
                  <SidebarBrandText name={resume.name} />
                </Link>
                <button
                  aria-label="Close menu"
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                  type="button"
                >
                  <ChevronLeft className="size-4" />
                </button>
              </div>
              <SidebarNavList
                activeAdminPath={activeAdminPath}
                activeNavId={activeNavId}
                adminNavLink={adminNavLink}
                layout="drawer"
                onNavigate={() => setMobileOpen(false)}
                navMode={navMode}
                onExploreNavClick={handleExploreNavClick}
              />
            </div>
          </DialogContent>
        </Dialog>
        <div className="hidden md:flex">{desktopBrand}</div>
        <div className="flex md:hidden">
          <PortfolioMark />
        </div>
        <div className="min-w-0">
          <Name className="block font-heading text-[15px]/5 font-semibold tracking-tight sm:text-base/5">
            {resume.name}
          </Name>
          <span className="block text-xs/4 text-muted-foreground sm:text-[13px]/4">
            {resume.title}
          </span>
        </div>
        <nav aria-label="Social links" className="ml-auto flex shrink-0 items-center gap-2">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <Link
              aria-label={label}
              className="flex h-9 items-center text-muted-foreground transition-colors hover:text-foreground"
              href={href}
              key={label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon className={SOCIAL_ICON_CLASS} />
            </Link>
          ))}
        </nav>
      </header>

      <aside className={cn(SIDEBAR_ASIDE_CLASS, "hidden md:flex")} style={{ width: SIDEBAR_WIDTH }}>
        <div className="flex h-full flex-col overflow-hidden">
          <SidebarNavList
            activeAdminPath={activeAdminPath}
            activeNavId={activeNavId}
            layout="rail"
            navMode={navMode}
            adminNavLink={adminNavLink}
            onExploreNavClick={handleExploreNavClick}
          />
        </div>
      </aside>

      <div className="col-span-full flex min-h-0 min-w-0 flex-col overflow-y-auto md:col-span-1">
        {children}
      </div>
    </div>
  );
}
