export type ExperienceItem = {
  company: string;
  role?: string;
  location?: string;
  period?: string;
  highlights: string[];
  stack?: string[];
  logo?: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  image: string;
  href: string;
  tags?: string[];
};
