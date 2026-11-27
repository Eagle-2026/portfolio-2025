// app/layout.tsx
// Shared root layout for the five-page portfolio.
// The sidebar is shown on desktops and the compact menu on tablets/phones.
// Keep page content inside its own page.tsx; navigation is added only once here.

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import SiteNavigation from "../components/SiteNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Q. | Full-Stack Developer, AppSec & IT Support",
  description:
    "Portfolio of Abdul Q. featuring full-stack web development projects, application security fundamentals, and entry-level IT Support technical knowledge.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <SiteNavigation />
        {/* Match the desktop navigation's w-60 (15rem) sidebar width. */}
        <div className="min-w-0 lg:pl-60">{children}</div>
      </body>
    </html>
  );
}
