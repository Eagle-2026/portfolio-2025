import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Support & Technical Troubleshooting | Abdul Q.",
  description:
    "Entry-level IT Support and Help Desk fundamentals, Windows, hardware, networking, operating systems, IT security, technical troubleshooting, and CompTIA A+ knowledge areas.",
};

const handsOnSkills = [
  "Windows & Command Prompt",
  "Software Installation & Configuration",
  "Structured Troubleshooting",
  "Issue Reproduction & Isolation",
  "Application & Server Log Analysis",
  "Software Debugging",
  "Testing & Verification",
  "Technical Documentation",
];

const skillGroups = [
  {
    title: "Hardware & Devices",
    items: [
      "PC Components",
      "RAM & Storage",
      "Motherboards",
      "Laptops",
      "Mobile Devices",
      "Printers & Scanners",
      "Cables & Ports",
      "Peripherals",
    ],
  },
  {
    title: "Networking",
    items: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "IP Addressing",
      "Wi-Fi",
      "Bluetooth",
      "Network Devices",
      "Network Connectivity",
    ],
  },
  {
    title: "Operating Systems",
    items: [
      "Windows",
      "OS Installation & Configuration",
      "System Utilities",
      "Command-Line Tools",
      "File Systems",
    ],
  },
  {
    title: "IT Security",
    items: [
      "Windows Security",
      "User Accounts & Permissions",
      "Access Controls",
      "Malware Prevention",
      "Security Best Practices",
    ],
  },
  {
    title: "Technical Troubleshooting",
    items: [
      "Hardware Troubleshooting",
      "Network Troubleshooting",
      "Software & Application Errors",
      "OS Troubleshooting",
      "Startup Issues",
      "Printer Troubleshooting",
    ],
  },
  {
    title: "Help Desk & Operational Procedures",
    items: [
      "Ticket Documentation",
      "Customer Communication",
      "Issue Prioritization",
      "Escalation Procedures",
      "Change Management",
    ],
  },
  {
    title: "Virtualization & Cloud",
    items: [
      "Virtual Machines",
      "Hypervisors",
      "Cloud Computing Fundamentals",
    ],
  },
];

function SkillTags({ items }: { items: string[] }) {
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

export default function ITSupportPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

        {/* INTRODUCTION */}
        <header className="mb-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            IT Support &amp; Technical Troubleshooting
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
            I bring hands-on troubleshooting experience from software
            development, with a focus on entry-level IT Support and Help
            Desk roles. My technical focus includes Windows, computer
            hardware, networking, operating systems, IT security, and
            structured problem-solving.
          </p>
        </header>

        {/* HANDS-ON TECHNICAL SKILLS */}
        <section
          aria-labelledby="hands-on-heading"
          className="mb-12"
        >
          <h2
            id="hands-on-heading"
            className="mb-5 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Hands-On Technical Skills
          </h2>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-7">
            <SkillTags items={handsOnSkills} />
          </div>
        </section>

        {/* IT SUPPORT SKILLS & KNOWLEDGE */}
        <section aria-labelledby="knowledge-heading">
          <div className="mb-6">
            <h2
              id="knowledge-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              IT Support Skills &amp; Knowledge
            </h2>

            <p className="mt-2 max-w-3xl leading-7 text-slate-700">
              Technical focus areas aligned with CompTIA A+ Core 1
              (220-1201) and Core 2 (220-1202), covering essential
              Level 1 IT Support and Help Desk fundamentals.
            </p>
          </div>

          {/* TECHNICAL KNOWLEDGE CATEGORIES */}
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className={`rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-200 sm:p-6 ${
                  index === skillGroups.length - 1
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <h3 className="mb-4 text-lg font-bold text-slate-950">
                  {group.title}
                </h3>

                <SkillTags items={group.items} />
              </article>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}