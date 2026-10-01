export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO SECTION */}
      <section className="py-24 flex flex-col items-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Hi, I’m <span className="text-blue-600">Abdul Q.</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-6">
          <span className="font-bold">FULL-STACK DEVELOPER</span>

          <span className="block">
            React • Next.js • Node.js • Express • MongoDB • PostgreSQL • TypeScript
          </span>
        </p>

        <p className="max-w-xl text-slate-500 mb-8">
          Full-Stack Developer with hands-on experience building and deploying
          web applications using React, Next.js, TypeScript, Node.js,
          Express.js, MongoDB, PostgreSQL, Redis, and Docker. Experienced with
          RESTful APIs, authentication and authorization, database integration,
          responsive UI development, testing, and modern Git/GitHub workflows.
          US Citizen – No sponsorship required.
        </p>

        <a
          href="/FullStackResume.pdf"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
        >
          Download Resume
        </a>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-10 px-6 bg-slate-50">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2">
          {/* TASK MANAGER */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Task Manager</h3>

            <p className="text-slate-600 mb-4">
              Full-stack task management application with secure authentication,
              role-based authorization, task CRUD operations, validation,
              search, filtering, sorting, pagination, background jobs, and
              protected routes.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              <strong>Tech:</strong> Next.js, TypeScript, React, Tailwind CSS,
              TanStack React Query, Node.js, Express.js, MongoDB, Mongoose,
              Redis, BullMQ, Docker, JWT, bcrypt, Zod
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Deployment:</strong> Vercel, Render, MongoDB Atlas, Render
              Valkey
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Users need a secure and organized way
                to manage personal tasks while keeping task data associated with
                the authenticated user.
              </p>

              <p>
                <strong>Solution:</strong> Built a Next.js frontend connected to
                an Express REST API. Implemented JWT authentication with
                HttpOnly cookies, bcrypt password hashing, protected routes,
                role-based authorization, Zod validation, and user-owned tasks.
              </p>

              <p>
                <strong>Features:</strong> Signup, login, logout, protected
                dashboard, task creation, editing, deletion, search, filtering,
                sorting, pagination, validation, loading/error states, and
                responsive UI.
              </p>

              <p>
                <strong>Architecture:</strong> Separated frontend and backend
                into two GitHub repositories with RESTful API communication
                between the Next.js frontend and Express backend.
              </p>

              <p>
                <strong>Background Processing:</strong> Integrated Redis and
                BullMQ for background task processing and used Docker Compose
                for local API, database, Redis, and worker services.
              </p>

              <p>
                <strong>Production:</strong> Deployed the frontend to Vercel and
                backend to Render with MongoDB Atlas and Render Valkey. Verified
                authentication, API integration, protected routes, CRUD
                functionality, and background job processing in production.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              <a
                href="https://task-manager-frontend-xi-kohl.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/Eagle-2026/task-manager-frontend"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Frontend GitHub
              </a>

              <a
                href="https://github.com/Eagle-2026/task-manager-api"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Backend GitHub
              </a>
            </div>
          </div>

          {/* POSTGRESQL TASK MANAGER API */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">
              Task Manager API – PostgreSQL Edition
            </h3>

            <p className="text-slate-600 mb-4">
              PostgreSQL implementation of the Task Manager backend, rebuilt
              from MongoDB/Mongoose while preserving authentication,
              authorization, validation, background jobs, and layered
              architecture.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              <strong>Tech:</strong> Node.js, Express.js, TypeScript,
              PostgreSQL, Redis, BullMQ, Docker, JWT, bcrypt, Zod
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Database Migration:</strong> Replaced MongoDB ObjectId
                relationships with PostgreSQL integer IDs and foreign keys.
              </p>

              <p>
                <strong>Architecture:</strong> Preserved the Route → Controller
                → Service → Repository architecture while replacing Mongoose
                queries with SQL-based repository logic.
              </p>

              <p>
                <strong>Database:</strong> Added SQL migrations for users, tasks,
                and sessions with PostgreSQL relational persistence.
              </p>

              <p>
                <strong>Development:</strong> Used Docker Compose to run the API,
                PostgreSQL, Redis, and BullMQ worker locally.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-5">
              <a
                href="https://github.com/Eagle-2026/task-manager-api-postgresql"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* JOB TRACKER */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Job Tracker</h3>

            <p className="text-slate-600 mb-4">
              Full-stack job tracking application with secure authentication,
              CRUD operations, server-state management, relational data, and a
              structured responsive UI.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              <strong>Tech:</strong> Next.js App Router, React, TypeScript,
              Prisma ORM, PostgreSQL, TanStack React Query, React Hook Form,
              Zod, Auth.js
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Deployment:</strong> Vercel, Neon PostgreSQL
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Needed a structured way to track job
                applications and manage application data securely.
              </p>

              <p>
                <strong>Solution:</strong> Used Auth.js for authentication,
                Prisma for database access, PostgreSQL for persistent data,
                React Hook Form and Zod for validated forms, and TanStack React
                Query for server-state management.
              </p>

              <p>
                <strong>Outcome:</strong> Deployed to Vercel with protected
                functionality, relational user/job data, and CRUD operations.
              </p>

              <p>
                <strong>Workflow:</strong> Used feature branches, pull requests,
                incremental commits, testing, refactoring, and deployment
                verification.
              </p>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href="https://job-tracker-bice.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/Eagle-2026/job-tracker"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* TODO APP */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Todo App</h3>

            <p className="text-slate-600 mb-4">
              Responsive React application for managing daily tasks with
              filtering, dark/light mode, notifications, and persistent local
              storage.
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Tech:</strong> React, Material UI, Context API,
              LocalStorage, Jest, React Testing Library
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Basic todo applications often lack
                persistent data and a structured user experience.
              </p>

              <p>
                <strong>Solution:</strong> Managed application state with
                Context API and persisted tasks using LocalStorage.
              </p>

              <p>
                <strong>Outcome:</strong> Built a responsive React application
                with create, edit, delete, complete, and filtering
                functionality.
              </p>

              <p>
                <strong>Testing:</strong> Added Jest and React Testing Library
                tests for core user interactions.
              </p>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href="https://todo-list-two-kappa-56.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/Eagle-2026/todo-list-2025"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* EMPLOYMENT FORM */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Employment Form</h3>

            <p className="text-slate-600 mb-4">
              Multi-step employment form with validation, saved progress,
              persistent form state, reusable components, and responsive
              design.
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Tech:</strong> React, React Router, Tailwind CSS, Context
              API, LocalStorage
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Multi-step forms can lose progress and
                make it difficult for users to navigate between steps.
              </p>

              <p>
                <strong>Solution:</strong> Managed form state across multiple
                steps using Context API and LocalStorage.
              </p>

              <p>
                <strong>Outcome:</strong> Created a responsive multi-step
                experience with persistent user data and client-side
                validation.
              </p>
            </div>

            <div className="flex gap-3 mt-4">
              <a
                href="https://employment-form-2025.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/Eagle-2026/employment-form-2025"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="py-20 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* FRONTEND */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-center">Frontend</h3>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                "HTML",
                "CSS",
                "JavaScript (ES6+)",
                "TypeScript",
                "React",
                "Next.js (App Router)",
                "Tailwind CSS",
                "Bootstrap",
                "TanStack React Query",
                "React Hook Form",
                "Responsive UI Design",
                "Form Validation",
                "Error Handling",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-slate-100 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* BACKEND */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-center">Backend</h3>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Node.js",
                "Express.js",
                "RESTful APIs",
                "API Design",
                "Middleware",
                "JWT Authentication",
                "Authentication & Authorization",
                "Role-Based Authorization",
                "Protected Routes",
                "bcrypt",
                "Zod Validation",
                "CORS",
                "API Integration",
                "Auth.js / NextAuth",
                "Redis",
                "BullMQ",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-slate-100 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* DATABASE */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-center">Database</h3>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                "MongoDB",
                "Mongoose",
                "PostgreSQL",
                "Prisma ORM",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-slate-100 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* TOOLS & WORKFLOW */}
          <div>
            <h3 className="text-lg font-semibold mb-3 text-center">
              Tools & Workflow
            </h3>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Git",
                "GitHub",
                "Vercel",
                "Render",
                "Docker",
                "Docker Compose",
                "MongoDB Atlas",
                "Neon",
                "Postman",
                "Figma",
                "Jest",
                "React Testing Library",
                "Client-side State Management",
                "GitHub Issues",
                "Feature Branches",
                "Pull Requests",
                "Incremental Commits",
                "Refactoring",
                "Debugging",
                "Deployment Verification",
                "Responsive Design",
                "Accessibility",
                "Form Validation",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-slate-100 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-16 bg-slate-800 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>

        <div className="flex justify-center gap-6 flex-wrap">
          <a href="mailto:aq.2025@yahoo.com" className="hover:underline">
            Email
          </a>

          <a
            href="https://github.com/Eagle-2026"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/a-q-9b60233a3/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}