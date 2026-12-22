"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import { FileText, LockKeyhole, SquarePlus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@repo/design-system/components/ui/tooltip";
import { NAV_ITEMS, socialLinks } from "@/components/constants";
import { SidebarBrand } from "@/components/sidebar-brand";
import { usePortfolioChat } from "@/contexts/chat-context";
import { resume } from "@/data/resume";
import { PortfolioMark } from "@/features/branding/components/portfolio-mark";
import type { AdminNavLink } from "@/features/project-publisher/lib/get-admin-nav-link";
import { useActiveNavSection } from "@/hooks/use-active-nav-section";

type PortfolioHeaderProps = {
  adminNavLink: AdminNavLink | null;
};

const iconLinkClass =
  "flex size-9 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring max-[380px]:w-7 max-[350px]:w-6";

function IconTooltip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label={label} asChild>{children}</TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6} collisionPadding={8} hideWhenDetached>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

function HeaderLinks({ adminNavLink }: PortfolioHeaderProps) {
  const AdminIcon = adminNavLink?.href === "/admin/unlock" ? LockKeyhole : SquarePlus;

  return (
    <>
      <nav aria-label="Social links" className="flex">
        {socialLinks.map(({ href, icon: Icon, label }) => (
          <IconTooltip key={label} label={label}>
            <Link
              className={iconLinkClass}
              href={href}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Icon aria-hidden="true" className="size-[18px]" />
            </Link>
          </IconTooltip>
        ))}
      </nav>
      <IconTooltip label="Résumé">
        <button
          aria-disabled="true"
          className={`${iconLinkClass} cursor-not-allowed`}
          type="button"
        >
          <FileText aria-hidden="true" className="size-[18px]" />
        </button>
      </IconTooltip>
      {adminNavLink && (
        <IconTooltip label={adminNavLink.label}>
          <Link className={iconLinkClass} href={adminNavLink.href}>
            <AdminIcon aria-hidden="true" className="size-4" />
          </Link>
        </IconTooltip>
      )}
    </>
  );
}

export function PortfolioHeader({ adminNavLink }: PortfolioHeaderProps) {
  const { clearMessages, messages, sendMessage } = usePortfolioChat();
  const activeId = useActiveNavSection(messages);

  return (
    <header className="sticky top-0 z-10 grid shrink-0 grid-cols-[1fr_auto] items-center gap-y-1 bg-background px-5 pt-3 pb-1 shadow-[inset_0_-1px_0_var(--border)] max-[380px]:px-2 md:grid-cols-[1fr_auto_1fr] md:py-3.5">
      <div className="flex min-w-0 items-center gap-2 max-[380px]:gap-1.5">
        <div className="hidden h-9 items-center md:flex">
          <SidebarBrand name={resume.name} onClear={clearMessages} showText={false} />
        </div>
        <div className="md:hidden">
          <PortfolioMark />
        </div>
        <div>
          <h1 className="font-heading text-[15px]/5 font-semibold tracking-tight sm:text-base/5">
            {resume.name}
          </h1>
          <p className="text-xs/4 text-muted-foreground sm:text-[13px]/4">{resume.title}</p>
        </div>
      </div>

      {/* Keep tab order in visual row order at both breakpoints. */}
      <div className="flex items-center md:hidden">
        <HeaderLinks adminNavLink={adminNavLink} />
      </div>
      <nav
        aria-label="Portfolio"
        className="col-span-full flex items-center justify-between sm:justify-center sm:gap-6 md:col-span-1 md:gap-3 lg:gap-6"
      >
        {NAV_ITEMS.map(({ id, label, message }) => (
          <button
            key={id}
            aria-current={id === activeId ? "true" : undefined}
            className="h-10 cursor-pointer rounded-sm px-1 text-sm font-medium text-muted-foreground decoration-1 underline-offset-[6px] transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring aria-current:text-primary aria-current:underline motion-reduce:transition-none max-[360px]:text-[13px] md:h-9"
            onClick={() => sendMessage({ text: message, files: [] })}
            type="button"
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="hidden items-center justify-self-end md:flex">
        <HeaderLinks adminNavLink={adminNavLink} />
      </div>
    </header>
  );
}
