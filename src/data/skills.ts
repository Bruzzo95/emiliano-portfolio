import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Styled Components", "HTML5", "CSS3", "Redux", "Context API"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "PHP", "Express", "REST APIs", "Webhooks", "JWT"],
  },
  {
    title: "Database",
    skills: ["MySQL", "SQL Server", "Stored Procedures", "Redis"],
  },
  {
    title: "Cloud / DevOps",
    skills: ["AWS EC2", "AWS S3", "CloudFront", "Route53", "Lightsail", "PM2", "Nginx", "Linux Server Management"],
  },
  {
    title: "Integrations",
    skills: ["Mercado Pago", "Shopify", "Google Maps API", "AFIP", "SAP", "Softland ERP"],
  },
  {
    title: "AI",
    skills: ["OpenAI API", "ChatGPT Automation", "Support Automation"],
  },
  {
    title: "Analytics",
    skills: ["Mixpanel", "Google Analytics", "Custom Trackers"],
  },
  {
    title: "Mobile",
    skills: ["Capacitor", "Mobile-first apps"],
  },
];
