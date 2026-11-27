"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  {
    label: "Home",
    href: "/",
    icon: "home",
  },
  {
    label: "Full-Stack Development",
    href: "/full-stack",
    icon: "code",
  },
  {
    label: "Application Security",
    href: "/appsec",
    icon: "shield",
  },
  {
    label: "IT Support",
    href: "/it-support",
    icon: "headset",
  },
  {
    label: "Contact",
    href: "/contact",
    icon: "mail",
  },
] as const;

type IconName = (typeof navigation)[number]["icon"];

function NavigationIcon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      {name === "home" && (
        <>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-8h6v8" />
        </>
      )}

      {name === "code" && (
        <>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
        </>
      )}

      {name === "shield" && (
        <>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}

      {name === "headset" && (
        <>
          <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
          <rect x="3" y="12" width="4" height="7" rx="2" />
          <rect x="17" y="12" width="4" height="7" rx="2" />
          <path d="M19 19c0 2-2 3-5 3h-2" />
        </>
      )}

      {name === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
    </svg>
  );
}

function isCurrentPage(pathname: string, href: string) {
  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNavigation() {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-blue-100 bg-blue-50 px-5 py-9 lg:flex">
        <nav aria-label="Main navigation" className="mt-2">
          <ul className="space-y-2">
            {navigation.map(({ href, label, icon }) => {
              const active = isCurrentPage(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      active
                        ? "bg-blue-700 font-bold text-white shadow-sm"
                        : "font-semibold text-slate-800 hover:bg-blue-100 hover:text-blue-700"
                    }`}
                  >
                    <NavigationIcon name={icon} />

                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* MOBILE & TABLET HEADER */}
      <header className="sticky top-0 z-40 border-b border-blue-100 bg-blue-50 lg:hidden">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-lg font-bold tracking-tight text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Abdul Q.
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-controls="mobile-portfolio-navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-blue-200 bg-white text-slate-700 transition-colors duration-200 hover:bg-blue-100 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {mobileMenuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        <nav
          id="mobile-portfolio-navigation"
          aria-label="Mobile navigation"
          hidden={!mobileMenuOpen}
          className="border-t border-blue-100 bg-blue-50 px-5 pb-5 pt-3 shadow-lg sm:px-8"
        >
          <ul className="space-y-2">
            {navigation.map(({ href, label, icon }) => {
              const active = isCurrentPage(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      active
                        ? "bg-blue-700 font-semibold text-white shadow-sm"
                        : "font-medium text-slate-700 hover:bg-blue-100 hover:text-blue-700"
                    }`}
                  >
                    <NavigationIcon name={icon} />

                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </>
  );
}
