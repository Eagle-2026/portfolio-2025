import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application Security (AppSec) | Abdul Q.",
  description:
    "Application security fundamentals and security controls implemented in full-stack projects, including authentication, authorization, validation, OWASP risks, and API testing.",
};

const implementedControls = [
  "Authentication & Authorization",
  "Role-Based Access Control",
  "Resource Ownership Checks",
  "JWT & HttpOnly Cookies",
  "bcrypt Password Hashing",
  "Input Validation with Zod",
  "API Rate Limiting",
  "Helmet & Security Headers",
  "CORS Configuration",
  "Stripe Webhook Signature Verification",
  "Environment Variable Management",
  "Automated API Security Tests",
  "Safe Error Handling",
];

const securityFundamentals = [
  "OWASP Top 10",
  "HTTP, HTTPS & TLS",
  "Session Security",
  "Cross-Site Scripting (XSS)",
  "SQL Injection",
  "NoSQL Injection",
  "Cross-Site Request Forgery (CSRF)",
  "Broken Access Control (IDOR/BOLA)",
  "Server-Side Request Forgery (SSRF)",
  "Mass Assignment & Data Exposure",
  "File Upload Security",
  "Sensitive Data Protection",
  "Security Misconfiguration",
  "Dependency Security",
  "Security Logging & Monitoring",
  "Threat Modeling",
  "Secure Development & Testing",
  "Burp Suite",
  "Postman",
];

type Evidence = {
  title: string;
  description: string;
  bullets: string[];
  href: string;
  linkLabel: string;
};

const projectEvidence: Evidence[] = [
  {
    title: "Full-Stack E-commerce Application",
    description:
      "Applied defensive security controls to a deployed store with customer, admin, checkout, and order flows.",
    bullets: [
      "Used authentication, role checks, input validation, API rate limiting, and security headers.",
      "Verified Stripe webhook signatures and kept payment status and inventory changes on the server.",
      "Passed 81 backend automated tests, including security-related checks.",
    ],
    href: "https://github.com/Eagle-2026/fullstack-ecommerce-app",
    linkLabel: "View source code",
  },
  {
    title: "Task Manager API",
    description:
      "Built protected REST API workflows with user-specific data access and role-aware permissions.",
    bullets: [
      "Implemented JWT-based authentication and HttpOnly-cookie handling.",
      "Enforced authorization and ownership checks for task data.",
      "Used request validation, password hashing, and API testing in development.",
    ],
    href: "https://github.com/Eagle-2026/task-manager-api",
    linkLabel: "View source code",
  },
];

function SkillTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Security topics">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium leading-6 text-slate-700"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function AppSecPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* INTRODUCTION */}
        <header className="mb-12 max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Application Security (AppSec)
          </h1>

          <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
            I implement and test practical security controls in my full-stack
            applications, with a focus on secure development, web and API
            security, OWASP Top 10 vulnerabilities, and defensive security
            practices.
          </p>
        </header>

        {/* SECURITY SKILLS & KNOWLEDGE */}
        <section aria-labelledby="appsec-knowledge-heading" className="mb-16">
          <h2
            id="appsec-knowledge-heading"
            className="mb-7 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Security Skills &amp; Knowledge
          </h2>

          <div className="space-y-5">
            {/* IMPLEMENTED SECURITY CONTROLS */}
            <article className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 sm:p-7">
              <h3 className="text-xl font-bold text-slate-950">
                Implemented Security Controls
              </h3>

              <p className="mb-5 mt-2 max-w-3xl leading-7 text-slate-700">
                Security controls implemented and tested in my full-stack
                projects.
              </p>

              <SkillTags items={implementedControls} />
            </article>

            {/* WEB & API SECURITY FUNDAMENTALS */}
            <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
              <h3 className="text-xl font-bold text-slate-950">
                Web &amp; API Security Fundamentals
              </h3>

              <p className="mb-5 mt-2 max-w-3xl leading-7 text-slate-700">
                Security concepts, vulnerabilities, and testing techniques
                studied through structured learning and authorized practice.
              </p>

              <SkillTags items={securityFundamentals} />
            </article>
          </div>
        </section>

        {/* SECURITY IN MY PROJECTS */}
        <section
          id="security-work"
          aria-labelledby="security-work-heading"
          className="scroll-mt-8"
        >
          <div className="mb-7">
            <h2
              id="security-work-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Security in My Projects
            </h2>

            <p className="mt-2 max-w-3xl leading-7 text-slate-700">
              Practical examples of application security implemented in my
              projects.
            </p>
          </div>

          {/* PROJECT CARDS */}
          <div className="grid gap-5 md:grid-cols-2">
            {projectEvidence.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
              >
                <h3 className="text-xl font-bold text-slate-950">
                  {project.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-700">
                  {project.description}
                </p>

                <ul className="my-5 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-700">
                  {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-slate-200 pt-4">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source code for ${project.title}`}
                    className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
