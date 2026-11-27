import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full-Stack Developer | AppSec & IT Support | Abdul Q.",
  description:
    "Abdul Q. — Full-Stack Developer with skills in React, Next.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, application security fundamentals, and entry-level IT Support.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <section
          aria-labelledby="home-heading"
          className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12"
        >
          {/* LEFT SIDE — INTRODUCTION */}
          <div className="max-w-3xl">
            <h1
              id="home-heading"
              className="text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl"
            >
              Hi, I&apos;m <span className="text-blue-700">Abdul Q.</span>
            </h1>

            {/* PROFESSIONAL HEADLINE */}
            <p className="mt-5 text-base font-semibold leading-7 text-slate-800 sm:text-lg">
              Full-Stack Developer
              <span className="mx-2 text-slate-400">|</span>
              AppSec Fundamentals
              <span className="mx-2 text-slate-400">|</span>
              Entry-Level IT Support
            </p>

            {/* CAREER INTRODUCTION */}
            <div className="mt-9 space-y-6 text-base leading-8 text-slate-700">
              <p>
                <strong className="font-semibold text-slate-950">
                  Full-Stack Development:
                </strong>{" "}
                I build responsive web applications using React, Next.js,
                TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL. My
                project experience includes REST APIs, authentication, database
                integration, automated testing, Git version control, and cloud
                deployment. My portfolio includes six frontend, backend, and
                full-stack projects.
              </p>

              <p>
                <strong className="font-semibold text-slate-950">
                  Application Security (AppSec Fundamentals):
                </strong>{" "}
                I implement and test practical security controls, including
                authentication, authorization, role-based access control (RBAC),
                input validation, API rate limiting, and payment webhook
                signature verification. My security knowledge covers OWASP Top
                10, web and API security, secure development practices, and
                application security testing.
              </p>

              <p>
                <strong className="font-semibold text-slate-950">
                  IT Support / Help Desk:
                </strong>{" "}
                I bring hands-on technical troubleshooting experience from
                software development, including Windows, command-line tools,
                software installation and configuration, log analysis, software
                troubleshooting, and technical documentation. My technical focus
                aligns with CompTIA A+ Core 1 and Core 2 fundamentals, including
                computer hardware, networking, operating systems, IT security,
                and structured troubleshooting.
              </p>
            </div>

            {/* WORK AUTHORIZATION */}
            <p className="mt-9 border-t border-slate-200 pt-5 text-sm font-medium text-slate-600">
              U.S. Citizen · No sponsorship required
            </p>
          </div>

          {/* RIGHT SIDE — RÉSUMÉ & PROFESSIONAL LINKS */}
          <div className="lg:mt-2">
            {/* DOWNLOAD RÉSUMÉ */}
            <a
              href="/FullStackResume.pdf"
              download="FullStackResume.pdf"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-4 text-center text-base font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              Download Résumé
            </a>

            {/* PROFESSIONAL PROFILES */}
            <div className="mt-5 flex items-center justify-center gap-7">
              {/* GITHUB */}
              <a
                href="https://github.com/Eagle-2026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
                GitHub
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/abdul-q-9b60233a3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-slate-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5 text-blue-700"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.6c0-1.34-.03-3.06-1.87-3.06-1.88 0-2.17 1.46-2.17 2.97V19H9V9h2.85v1.37h.04a3.13 3.13 0 0 1 2.82-1.55C17.73 8.82 19 10.8 19 13.38V19Z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
