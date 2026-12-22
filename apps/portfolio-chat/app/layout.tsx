import type { Metadata } from "next";
import { Geist, Manrope } from "next/font/google";
import "./styles.css";
import { TooltipProvider } from "@repo/design-system/components/ui/tooltip";
import { ThemeProvider } from "@repo/design-system/providers/theme";
import type { ReactNode } from "react";
import { resume } from "@/data/resume";
import { ThemeFavicon } from "@/components/theme-favicon";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3018");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Eric Nichols — Portfolio Chat",
    template: "%s | Eric Nichols",
  },
  description:
    `Chat with an AI assistant to explore ${resume.name}' projects, work experience, and background as a ${resume.title} in New York.`,
  openGraph: {
    title: "Eric Nichols — Portfolio Chat",
    description: "Interactive AI portfolio: ask about projects, experience, tech stack, and more.",
    type: "website",
    locale: "en_US",
    siteName: "Eric Nichols",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eric Nichols — Portfolio Chat",
    description: "Interactive AI portfolio: ask about projects, experience, tech stack, and more.",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-theme.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-theme.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

type RootLayoutProperties = {
  readonly children: ReactNode;
};

const RootLayout = ({ children }: RootLayoutProperties) => (
  <html
    className={`${geist.variable} ${manrope.variable} dark font-sans antialiased`}
    lang="en"
    suppressHydrationWarning
  >
    <body>
      <ThemeProvider>
        <ThemeFavicon />
        <TooltipProvider>{children}</TooltipProvider>
      </ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
