import type { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
  {
    company: "Epidata / Nilus",
    role: "Full Stack Developer",
    period: "Jan 2025 - Present",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Built and optimized an end-to-end checkout experience with maps, delivery slots, coupons, payments and mobile-first flows.",
      "Led a Tailwind CSS migration that reduced UI debt and unified the visual system across core platform surfaces.",
      "Improved production stability through stronger error handling, faster issue detection and more resilient customer flows.",
      "Enhanced backoffice operations for orders, customers and delivery statuses with better speed and usability.",
      "Developed manager workflows for merchandise intake, catalog synchronization and store-level stock control.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "SQL"],
  },
  {
    company: "House of CB",
    role: "Full Stack Developer",
    period: "Jun 2023 - Jan 2025",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Migrated a production eCommerce platform from PHP to Next.js, moving the business toward a faster and more maintainable architecture.",
      "Implemented Redis and Nginx caching strategies to improve page speed and reduce AWS infrastructure costs.",
      "Built a ChatGPT API support assistant that automated repetitive customer service cases and reduced support volume.",
      "Created reusable UI components and responsive shopping flows designed to improve conversion across mobile and desktop.",
    ],
    stack: ["Next.js", "React", "PHP", "Redis", "Nginx", "AWS", "OpenAI API"],
  },
  {
    company: "Dikter SA",
    role: "Full Stack Developer",
    period: "Dec 2021 - May 2023",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Migrated and optimized Softland ERP processes, improving SQL efficiency and reporting response times.",
      "Modernized POS workflows with online/offline billing capabilities and operational reporting panels.",
      "Developed internal ticketing backends and AFIP billing services with Node.js integrations.",
      "Supported business-critical retail operations across ERP, POS, reporting and billing workflows.",
    ],
    stack: ["Node.js", "SQL Server", "Stored Procedures", "AFIP", "Softland ERP", "C#"],
  },
  {
    company: "Maritima Heinlein SA",
    role: "Full Stack Developer",
    period: "Feb 2021 - Nov 2021",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Extended a SAP-connected internal system with new business features and reliability improvements.",
      "Built HR modules and UX improvements for internal operational processes.",
      "Worked across ASP.NET MVC, SQL Server and JavaScript/jQuery to maintain and evolve legacy workflows.",
    ],
    stack: ["ASP.NET MVC", "SQL Server", "JavaScript", "jQuery", "SAP"],
  },
  {
    company: "Queiroz Galvao / UT Salado",
    role: "Information Technology",
    period: "Feb 2019 - Jan 2021",
    location: "Buenos Aires, Argentina",
    bullets: [
      "Managed end-to-end technology infrastructure for an active construction operation, keeping systems available and teams productive.",
      "Owned HelpDesk operations, incident tracking, reporting and coordination with headquarters.",
      "Handled IT inventory, purchases, vendors and budget planning for the technology area.",
      "Supported 60+ users across PCs, servers, networks, video surveillance and communications.",
    ],
    stack: ["Infrastructure", "HelpDesk", "Networking", "Servers", "Process Modeling"],
  },
];
