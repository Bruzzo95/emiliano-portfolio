import type { NavItem, SocialLink } from "@/types/portfolio";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Emiliano Bruzzone",
  initials: "EB",
  role: "Full Stack Developer",
  headline:
    "Frontend-minded full stack developer building scalable eCommerce platforms, critical integrations and AI-powered business workflows.",
  summary:
    "I build scalable digital products, high-performance eCommerce platforms and AI-powered business solutions.",
  location: "Buenos Aires, Argentina",
  email: "e.bruzzone@outlook.com",
  phone: "+5492227417803",
  cvUrl: "/cv.pdf",
  linkedin: "https://www.linkedin.com/in/emiliano-bruzzone-b0b77a152/",
  coreBadges: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PHP",
    "SQL",
    "AWS",
    "OpenAI",
  ],
};

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];
