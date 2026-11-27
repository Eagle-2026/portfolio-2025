import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Abdul Q.",
  description:
    "Contact Abdul Q. about junior full-stack development, web development, and entry-level IT Support and Help Desk opportunities.",
};

const contactMethods = [
  {
    name: "Email",
    detail: "aq.2025@yahoo.com",
    href: "mailto:aq.2025@yahoo.com",
    action: "Send an email",
    external: false,
    icon: "email",
  },
  {
    name: "GitHub",
    detail: "github.com/Eagle-2026",
    href: "https://github.com/Eagle-2026",
    action: "View GitHub",
    external: true,
    icon: "github",
  },
  {
    name: "LinkedIn",
    detail: "Professional profile",
    href: "https://www.linkedin.com/in/abdul-q-9b60233a3/",
    action: "Connect on LinkedIn",
    external: true,
    icon: "linkedin",
  },
] as const;

type IconName = (typeof contactMethods)[number]["icon"];

function ContactIcon({ name }: { name: IconName }) {
  if (name === "email") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-slate-700"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (name === "github") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7 text-slate-950"
      >
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-7 w-7 text-blue-700"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.6c0-1.34-.03-3.06-1.87-3.06-1.88 0-2.17 1.46-2.17 2.97V19H9V9h2.85v1.37h.04a3.13 3.13 0 0 1 2.82-1.55C17.73 8.82 19 10.8 19 13.38V19Z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* HEADER & DOWNLOAD RÉSUMÉ */}
        <header className="mb-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-12">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Contact
            </h1>

            <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
              I&apos;m open to junior full-stack and web development
              opportunities, as well as entry-level IT Support and Help Desk
              roles. Feel free to reach out to discuss potential opportunities.
            </p>
          </div>

          {/* DOWNLOAD RÉSUMÉ */}
          <div className="lg:mt-2">
            <a
              href="/FullStackResume.pdf"
              download="FullStackResume.pdf"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-4 text-center text-base font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              Download Résumé
            </a>
          </div>
        </header>

        {/* CONTACT METHODS */}
        <section aria-label="Contact methods">
          <div className="space-y-4">
            {contactMethods.map((method) => (
              <a
                key={method.name}
                href={method.href}
                {...(method.external
                  ? {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-200 hover:border-blue-300 hover:bg-blue-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                  {/* ICON & CONTACT INFORMATION */}
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50">
                      <ContactIcon name={method.icon} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="font-bold text-slate-950">
                        {method.name}
                      </h2>

                      <p className="mt-1 break-words text-sm leading-6 text-slate-700">
                        {method.detail}
                      </p>
                    </div>
                  </div>

                  {/* CONTACT ACTION */}
                  <span className="shrink-0 text-sm font-semibold text-blue-700 group-hover:underline">
                    {method.action}{" "}
                    <span aria-hidden="true">
                      {method.external ? "↗" : "→"}
                    </span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
