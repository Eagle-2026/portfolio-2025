import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Full-Stack Development | Abdul Q.",
  description:
    "Explore frontend, backend, and full-stack development projects using React, Next.js, TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL, with source code, live demos, and technical implementation details.",
};

type Project = {
  title: string;
  summary: string;
  stack: string;
  highlights: string[];
  links: {
    label: string;
    href: string;
  }[];
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Full-Stack E-commerce Application",
    featured: true,
    summary:
      "Deployed online store with product browsing, shopping cart, customer accounts, order history, an admin dashboard, and Stripe Checkout in test mode.",
    stack:
      "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Node.js, Express 5, MongoDB, Mongoose, Stripe, TanStack React Query",
    highlights: [
      "Built authentication, role-based access controls, input validation, rate limiting, and Stripe webhook signature verification.",
      "Implemented MongoDB transactional inventory reservations, server-side payment verification, and safe stock release for expired or failed checkouts.",
      "Passed 81 backend automated tests and verified a hosted Stripe test payment with a successful webhook and paid-order update.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://fullstack-ecommerce-app-rho.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/Eagle-2026/fullstack-ecommerce-app",
      },
    ],
  },
  {
    title: "Full-Stack Task Manager — MongoDB Edition",
    summary:
      "Deployed full-stack task management application with a REST API, MongoDB database, secure user accounts, protected task data, search, filtering, pagination, and background processing.",
    stack:
      "Next.js, React, TypeScript, Node.js, Express, MongoDB, Redis, BullMQ, Docker, JWT, Zod",
    highlights: [
      "Implemented JWT authentication, HttpOnly cookies, role-based permissions, and user-specific task access.",
      "Built responsive task CRUD flows with validation, loading and error states, search, filtering, and sorting.",
      "Used Redis and BullMQ for background jobs; deployed with Vercel, Render, MongoDB Atlas, and Render Valkey.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://task-manager-frontend-xi-kohl.vercel.app",
      },
      {
        label: "Frontend GitHub",
        href: "https://github.com/Eagle-2026/task-manager-frontend",
      },
      {
        label: "Backend GitHub",
        href: "https://github.com/Eagle-2026/task-manager-api",
      },
    ],
  },
  {
    title: "Task Manager API — PostgreSQL Edition",
    summary:
      "Rebuilt the backend REST API of a full-stack task management application using PostgreSQL, with authentication, authorization, relational database design, and background-job processing.",
    stack:
      "Node.js, Express, TypeScript, PostgreSQL, Redis, BullMQ, Docker, JWT, Zod",
    highlights: [
      "Replaced MongoDB relationships with PostgreSQL tables, foreign keys, and SQL migrations.",
      "Maintained route, controller, service, and repository separation.",
      "Used Docker Compose for local PostgreSQL, Redis, API, and worker services.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Eagle-2026/task-manager-api-postgresql",
      },
    ],
  },
  {
    title: "Job Tracker",
    summary:
      "Deployed job application tracker with authenticated access, relational data, validated forms, and CRUD functionality.",
    stack:
      "Next.js, React, TypeScript, PostgreSQL, Prisma, Auth.js, React Hook Form, Zod, TanStack React Query",
    highlights: [
      "Built protected user and job application workflows using Auth.js and PostgreSQL.",
      "Used Prisma for relational data and React Hook Form with Zod for input validation.",
      "Deployed on Vercel with Neon PostgreSQL and verified the application after deployment.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://job-tracker-bice.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/Eagle-2026/job-tracker",
      },
    ],
  },
  {
    title: "Todo App",
    summary:
      "Responsive React task app with create/edit/delete actions, filtering, theme switching, and persistent browser storage.",
    stack:
      "React, Material UI, Context API, LocalStorage, Jest, React Testing Library",
    highlights: [
      "Managed shared application state with Context API and saved tasks in LocalStorage.",
      "Added Jest and React Testing Library tests for important user interactions.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://todo-list-two-kappa-56.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/Eagle-2026/todo-list-2025",
      },
    ],
  },
  {
    title: "Employment Form",
    summary:
      "Multi-step employment form with validation, reusable React components, responsive layouts, and saved progress.",
    stack: "React, React Router, Tailwind CSS, Context API, LocalStorage",
    highlights: [
      "Built step-by-step navigation with reusable forms and client-side validation.",
      "Persisted form data locally so users can resume without losing their progress.",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://employment-form-2025.vercel.app",
      },
      {
        label: "GitHub",
        href: "https://github.com/Eagle-2026/employment-form-2025",
      },
    ],
  },
];

const primaryTechnologies = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
];

const skillGroups = [
  {
    title: "Frontend",
    items: [
      "HTML & CSS",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI (MUI)",
      "React Router",
      "Context API",
      "TanStack React Query",
      "React Hook Form",
      "Responsive Design",
      "Accessible UI",
      "Form Validation",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication & Authorization",
      "JWT",
      "Middleware",
      "Zod",
      "Stripe Checkout & Webhooks",
      "Redis",
      "BullMQ",
    ],
  },
  {
    title: "Databases & Infrastructure",
    items: [
      "SQL",
      "MongoDB",
      "Mongoose",
      "PostgreSQL",
      "Prisma ORM",
      "Docker & Docker Compose",
      "MongoDB Atlas",
      "Neon PostgreSQL",
    ],
  },
  {
    title: "Tools & Workflow",
    items: [
      "Git & GitHub",
      "Vercel",
      "Render",
      "Postman",
      "VS Code",
      "Jest",
      "React Testing Library",
      "API Testing",
      "Debugging",
      "Feature Branches & Pull Requests",
      "Technical Documentation",
      "Deployment Verification",
    ],
  },
];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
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

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-7 ${
        project.featured
          ? "border-blue-200 bg-blue-50/40 md:col-span-2"
          : "border-slate-200 bg-white"
      }`}
    >
      {/* FEATURED PROJECT LABEL */}
      {project.featured && (
        <span className="mb-4 w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-800">
          Featured Project · Live Demo
        </span>
      )}

      {/* PROJECT TITLE */}
      <h3 className="mb-3 text-xl font-bold text-slate-950">{project.title}</h3>

      {/* PROJECT DESCRIPTION */}
      <p className="mb-4 leading-7 text-slate-700">{project.summary}</p>

      {/* TECHNOLOGY STACK */}
      <p className="mb-4 text-sm leading-6 text-slate-700">
        <span className="font-semibold text-slate-950">Tech Stack:</span>{" "}
        {project.stack}
      </p>

      {/* IMPLEMENTATION HIGHLIGHTS */}
      <ul className="mb-6 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      {/* STRIPE TEST MODE NOTICE */}
      {project.featured && (
        <p className="mb-4 text-xs font-medium leading-5 text-slate-600">
          Portfolio demonstration uses Stripe test mode only; no real payments.
        </p>
      )}

      {/* PROJECT LINKS */}
      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-200 pt-4">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} for ${project.title}`}
            className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </article>
  );
}

export default function FullStackPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {/* INTRODUCTION */}
        <header className="mb-12 max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Full-Stack Development
          </h1>

          {/* PRIMARY TECHNOLOGIES */}
          <div className="mt-5" aria-label="Primary development technologies">
            <Tags items={primaryTechnologies} />
          </div>

          <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
            I build and deploy responsive web applications using React, Next.js,
            TypeScript, Node.js, Express.js, MongoDB, and PostgreSQL. My project
            experience includes REST API development, authentication and
            authorization, database integration, automated testing, payment
            integrations, and cloud deployment.
          </p>
        </header>

        {/* TECHNOLOGIES & SKILLS */}
        <section aria-labelledby="dev-skills-heading" className="mb-16">
          <div className="mb-6">
            <h2
              id="dev-skills-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Technologies &amp; Skills
            </h2>

            <p className="mt-2 max-w-3xl leading-7 text-slate-700">
              Languages, frameworks, databases, and tools used across my
              development projects.
            </p>
          </div>

          {/* SKILL CATEGORIES */}
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-200 sm:p-6"
              >
                <h3 className="mb-4 text-lg font-bold text-slate-950">
                  {group.title}
                </h3>

                <Tags items={group.items} />
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-6"
        >
          <div className="mb-7">
            <h2
              id="projects-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Projects
            </h2>

            <p className="mt-2 max-w-3xl leading-7 text-slate-700">
              Six frontend, backend, and full-stack projects showcasing
              technical implementations, source code, and live demonstrations
              where available.
            </p>
          </div>

          {/* PROJECT CARDS */}
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
