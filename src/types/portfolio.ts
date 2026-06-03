export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Metric = {
  value: string;
  label: string;
  description: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
};

export type Project = {
  title: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  status: "Private" | "Professional" | "Case Study";
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  location: string;
};
