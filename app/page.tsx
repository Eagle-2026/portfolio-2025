// export default function Home() {
//   return (
//     <main className="min-h-screen bg-white text-slate-800">
//       {/* HERO SECTION */}
//       <section className="py-24 flex flex-col items-center text-center px-6">
//         <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
//           Hi, I’m <span className="text-blue-600">A.Qayyum</span>
//         </h1>

//      <p className="text-xl md:text-2xl text-slate-600 mb-6">
//   <span className="font-bold">FULL-STACK DEVELOPER</span>
//   <span className="block">React • Node.js • Express • MongoDB</span>
// </p>

//         <p className="max-w-xl text-slate-500 mb-8">
//           Junior Full-Stack Developer with hands-on experience building and
//           deploying web applications using React, Next.js, TypeScript, Node.js,
//           and RESTful APIs. Experienced with authentication, databases, API
//           integration, responsive UI development, and modern Git/GitHub
//           workflows. Currently focused on building full-stack applications with
//           the MERN stack. <strong>US Citizen – No sponsorship required.</strong>
//         </p>

//         <a
//           href="/public/FullStack.pdf"
//           className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
//         >
//           Download Resume
//         </a>
//       </section>

//       {/* PROJECTS SECTION */}
//       <section id="projects" className="py-10 px-6 bg-slate-50">
//         <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

//         <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
//           {/* Job Tracker */}
//           <div className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-semibold mb-2">Job Tracker</h3>

//             <p className="text-slate-600 mb-4">
//               Full-stack job tracking application with secure authentication,
//               CRUD operations, real-time updates, and a structured UI designed
//               in Figma before development.
//             </p>

//             <p className="text-sm text-slate-500 mb-2">
//               Tech: Next.js App Router, React, Prisma ORM, PostgreSQL, React
//               Query, Auth.js
//             </p>

//             <p className="text-sm text-slate-500 mb-4">
//               Design: Figma (UI/UX wireframes and dashboard planning before
//               development)
//             </p>

//             <div className="mt-4 text-sm text-slate-600 space-y-2">
//               <p>
//                 <strong>Problem:</strong> Needed a secure, real-time way to
//                 track job applications.
//               </p>
//               <p>
//                 <strong>Solution:</strong> Used Auth.js for authentication and
//                 React Query for server data fetching.
//               </p>
//               <p>
//                 <strong>Outcome:</strong> Deployed to Vercel, used by 50+ weekly
//                 users with protected routes and CRUD features.
//               </p>
//               <p>
//                 <strong>Workflow:</strong> Feature branches, pull requests,
//                 incremental commits, and deployment verification ensured safe
//                 development.
//               </p>
//             </div>

//             <div className="flex gap-3 mt-4">
//               <a
//                 href="https://job-tracker-bice.vercel.app"
//                 className="text-blue-600 hover:underline"
//               >
//                 Live Demo
//               </a>
//               <a
//                 href="https://github.com/Eagle-2026/job-tracker"
//                 className="text-blue-600 hover:underline"
//               >
//                 GitHub
//               </a>
//             </div>
//           </div>

//           {/* Todo App */}
//           <div className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-semibold mb-2">Todo App</h3>

//             <p className="text-slate-600 mb-4">
//               Responsive React app for managing daily tasks with filtering,
//               dark/light mode, and notifications.
//             </p>

//             <p className="text-sm text-slate-500 mb-4">
//               Tech: React, Material-UI, Context API, LocalStorage
//             </p>

//             <div className="mt-4 text-sm text-slate-600 space-y-2">
//               <p>
//                 <strong>Problem:</strong> Default todo apps lose data and lack
//                 proper UX.
//               </p>
//               <p>
//                 <strong>Solution:</strong> Managed state with Context API and
//                 persisted tasks in localStorage.
//               </p>
//               <p>
//                 <strong>Outcome:</strong> Fully responsive app deployed to
//                 Vercel.
//               </p>
//               <p>
//                 <strong>Workflow:</strong> Incremental improvements with testing
//                 and deployment checks.
//               </p>
//             </div>

//             <div className="flex gap-3 mt-4">
//               <a
//                 href="https://todo-list-two-kappa-56.vercel.app"
//                 className="text-blue-600 hover:underline"
//               >
//                 Live Demo
//               </a>
//               <a
//                 href="https://github.com/Eagle-2026/todo-list-2025"
//                 className="text-blue-600 hover:underline"
//               >
//                 GitHub
//               </a>
//             </div>
//           </div>

//           {/* Employment Form */}
//           <div className="bg-white p-6 rounded-xl shadow">
//             <h3 className="text-xl font-semibold mb-2">Employment Form</h3>

//             <p className="text-slate-600 mb-4">
//               Multi-step employment form with validation, saved progress, and
//               responsive design.
//             </p>

//             <p className="text-sm text-slate-500 mb-4">
//               Tech: React, Tailwind CSS, Context API, LocalStorage
//             </p>

//             <div className="mt-4 text-sm text-slate-600 space-y-2">
//               <p>
//                 <strong>Problem:</strong> Multi-step forms often lose progress
//                 and confuse users.
//               </p>
//               <p>
//                 <strong>Solution:</strong> Managed form state across steps using
//                 Context API and localStorage.
//               </p>
//               <p>
//                 <strong>Outcome:</strong> Smooth multi-step experience with
//                 persistent data.
//               </p>
//               <p>
//                 <strong>Workflow:</strong> Iterative development with testing
//                 and deployment validation.
//               </p>
//             </div>

//             <div className="flex gap-3 mt-4">
//               <a
//                 href="https://employment-form-2025.vercel.app"
//                 className="text-blue-600 hover:underline"
//               >
//                 Live Demo
//               </a>
//               <a
//                 href="https://github.com/Eagle-2026/employment-form-2025"
//                 className="text-blue-600 hover:underline"
//               >
//                 GitHub
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* SKILLS SECTION */}
//       <section className="py-20 px-6">
//         <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>

//         <div className="max-w-4xl mx-auto space-y-8">
//           {/* Frontend */}
//           <div>
//             <h3 className="text-lg font-semibold mb-3 text-center">Frontend</h3>
//             <div className="flex flex-wrap justify-center gap-3">
//               {[
//                 "HTML",
//                 "CSS",
//                 "JavaScript (ES6+)",
//                 "TypeScript",
//                 "React",
//                 "Next.js (App Router)",
//                 "Tailwind CSS",
//                 "Bootstrap",
//                 "React Query",
//                 "React Hook Form",
//                 "Responsive UI Design",
//                 "Form Validation & Error Handling",
//               ].map((skill) => (
//                 <span key={skill} className="px-4 py-2 bg-slate-100 rounded-lg">
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Backend */}
//           <div>
//             <h3 className="text-lg font-semibold mb-3 text-center">Backend</h3>
//             <div className="flex flex-wrap justify-center gap-3">
//               {[
//                 "Node.js",
//                 "Express.js",
//                 "RESTful APIs",
//                 "JWT",
//                 "Authentication & Authorization",
//                 "Auth.js / NextAuth",
//                 "API Integration",
//               ].map((skill) => (
//                 <span key={skill} className="px-4 py-2 bg-slate-100 rounded-lg">
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Database */}
//           <div>
//             <h3 className="text-lg font-semibold mb-3 text-center">Database</h3>
//             <div className="flex flex-wrap justify-center gap-3">
//               {["MongoDB", "Mongoose", "PostgreSQL", "Prisma ORM"].map(
//                 (skill) => (
//                   <span
//                     key={skill}
//                     className="px-4 py-2 bg-slate-100 rounded-lg"
//                   >
//                     {skill}
//                   </span>
//                 ),
//               )}
//             </div>
//           </div>

//           {/* Tools & Workflow */}
//           <div>
//             <h3 className="text-lg font-semibold mb-3 text-center">
//               Tools & Workflow
//             </h3>

//             <div className="flex flex-wrap justify-center gap-3">
//               {[
//                 "Git",
//                 "GitHub",
//                 "Vercel",
//                 "Figma (UI/UX Design & Prototyping)",
//                 "Jest",
//                 "React Testing Library",
//                 "GitHub Issues",
//                 "Feature Branches",
//                 "Pull Requests",
//                 "Incremental Commits",
//                 "Refactoring",
//                 "Debugging",
//                 "Deployment Verification",
//               ].map((skill) => (
//                 <span key={skill} className="px-4 py-2 bg-slate-100 rounded-lg">
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CONTACT SECTION */}
//       <section className="py-16 bg-slate-800 text-white text-center">
//         <h2 className="text-2xl font-bold mb-4">Contact</h2>

//         <div className="flex justify-center gap-6">
//           <a href="mailto:aq.2025@yahoo.com" className="hover:underline">
//             Email
//           </a>
//           <a href="https://github.com/Eagle-2026" className="hover:underline">
//             GitHub
//           </a>
//           <a
//             href="https://www.linkedin.com/in/a-q-9b60233a3/"
//             className="hover:underline"
//           >
//             LinkedIn
//           </a>
//         </div>
//       </section>
//     </main>
//   );
// }



export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO SECTION */}
      <section className="py-24 flex flex-col items-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Hi, I’m <span className="text-blue-600">A.Qayyum</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-6">
          <span className="font-bold">FULL-STACK DEVELOPER</span>
          <span className="block">
            React • Next.js • Node.js • Express • MongoDB
          </span>
        </p>

        <p className="max-w-xl text-slate-500 mb-8">
          Junior Full-Stack Developer with hands-on experience building and
          deploying web applications using React, Next.js, TypeScript, Node.js,
          Express, MongoDB, and RESTful APIs. Experienced with authentication,
          authorization, databases, API integration, responsive UI development,
          form validation, and modern Git/GitHub workflows. Currently focused
          on building full-stack applications with the MERN stack.{" "}
          <strong>US Citizen – No sponsorship required.</strong>
        </p>

        <a
          href="/FullStack.pdf"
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
              Full-stack task management application with secure
              authentication, role-based authorization, task CRUD operations,
              validation, search, filtering, sorting, pagination, and
              protected routes.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              <strong>Tech:</strong> Next.js, TypeScript, React, Tailwind CSS,
              TanStack React Query, Node.js, Express.js, MongoDB, Mongoose,
              JWT, bcrypt, Zod
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Deployment:</strong> Vercel, Render, MongoDB Atlas
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Users need a secure and organized
                way to manage personal tasks while keeping task data
                associated with the authenticated user.
              </p>

              <p>
                <strong>Solution:</strong> Built a Next.js frontend connected
                to an Express REST API. Implemented JWT authentication with
                HttpOnly cookies, bcrypt password hashing, protected routes,
                role-based authorization, Zod validation, and user-owned
                tasks.
              </p>

              <p>
                <strong>Features:</strong> Signup, login, logout, protected
                dashboard, task creation, editing, deletion, search,
                filtering, sorting, pagination, validation, loading/error
                states, and responsive UI.
              </p>

              <p>
                <strong>Architecture:</strong> Separated frontend and backend
                into two GitHub repositories with RESTful API communication
                between the Next.js frontend and Express backend.
              </p>

              <p>
                <strong>Production:</strong> Deployed the frontend to Vercel
                and backend to Render with MongoDB Atlas. Verified
                authentication, API integration, protected routes, and CRUD
                functionality in production.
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

          {/* JOB TRACKER */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-2">Job Tracker</h3>

            <p className="text-slate-600 mb-4">
              Full-stack job tracking application with secure authentication,
              CRUD operations, server-state management, and a structured UI
              designed in Figma before development.
            </p>

            <p className="text-sm text-slate-500 mb-2">
              <strong>Tech:</strong> Next.js App Router, React, Prisma ORM,
              PostgreSQL, React Query, Auth.js
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Design:</strong> Figma UI/UX wireframes and dashboard
              planning before development
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Needed a structured way to track job
                applications and manage application data securely.
              </p>

              <p>
                <strong>Solution:</strong> Used Auth.js for authentication,
                Prisma for database access, PostgreSQL for persistent data,
                and React Query for server-state management.
              </p>

              <p>
                <strong>Outcome:</strong> Deployed to Vercel with protected
                routes and CRUD functionality.
              </p>

              <p>
                <strong>Workflow:</strong> Feature branches, incremental
                commits, testing, refactoring, and deployment verification.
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
              LocalStorage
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
                <strong>Outcome:</strong> Fully responsive React application
                deployed to Vercel.
              </p>

              <p>
                <strong>Workflow:</strong> Incremental improvements with
                testing and deployment checks.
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
              persistent form state, and responsive design.
            </p>

            <p className="text-sm text-slate-500 mb-4">
              <strong>Tech:</strong> React, Tailwind CSS, Context API,
              LocalStorage
            </p>

            <div className="mt-4 text-sm text-slate-600 space-y-2">
              <p>
                <strong>Problem:</strong> Multi-step forms can lose progress
                and make it difficult for users to navigate between steps.
              </p>

              <p>
                <strong>Solution:</strong> Managed form state across multiple
                steps using Context API and LocalStorage.
              </p>

              <p>
                <strong>Outcome:</strong> Created a responsive multi-step
                experience with persistent user data.
              </p>

              <p>
                <strong>Workflow:</strong> Iterative development with testing
                and deployment validation.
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
            <h3 className="text-lg font-semibold mb-3 text-center">
              Frontend
            </h3>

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
            <h3 className="text-lg font-semibold mb-3 text-center">
              Backend
            </h3>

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
            <h3 className="text-lg font-semibold mb-3 text-center">
              Database
            </h3>

            <div className="flex flex-wrap justify-center gap-3">
              {[
                "MongoDB",
                "MongoDB Atlas",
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
                "MongoDB Atlas",
                "Figma",
                "Jest",
                "React Testing Library",
                "GitHub Issues",
                "Feature Branches",
                "Pull Requests",
                "Incremental Commits",
                "Refactoring",
                "Debugging",
                "Deployment Verification",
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

        <div className="flex justify-center gap-6">
          <a
            href="mailto:aq.2025@yahoo.com"
            className="hover:underline"
          >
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

