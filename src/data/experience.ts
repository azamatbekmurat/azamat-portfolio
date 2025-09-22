import { ExperienceItem } from "../types";

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Microsoft — Xbox (via Experis)",
    role: "Software Engineer",
    location: "Redmond, WA",
    period: "2023 — 2025",
    highlights: [
      "Delivered new features for the Xbox Rewards app across Console, Desktop, and Mobile (React Native, TypeScript)",
      "Decommissioned legacy Rewards experience by implementing in‑app banners and smooth redirect to the new app",
      "Improved UI testability/maintainability via component refactors and tooling updates",
      "Built & troubleshot Azure DevOps CI/CD pipelines for Windows, Xbox, and Edge teams",
    ],
    stack: ["React Native", "TypeScript", ".NET", "Azure DevOps", "CI/CD"],
    logo: "https://logo.clearbit.com/microsoft.com",
  },
  {
    company: "Microsoft — Purview & Dynamics 365 (via Experis)",
    role: "Software Engineer",
    location: "Redmond, WA",
    period: "2021 — 2023",
    highlights: [
      "Implemented C# web API endpoints for Dynamics 365 scenarios",
      "Contributed to Microsoft Purview Unified Catalog & Data Map integrations",
      "Partnered with data stewards to align governance UX with platform permissions & policies",
    ],
    stack: ["C#", ".NET", "Web API", "Azure"],
    logo: "https://logo.clearbit.com/microsoft.com",
  },
  {
    company: "WideOrbit",
    role: "Full‑Stack Engineer",
    location: "San Francisco, CA (remote)",
    period: "2019 — 2021",
    highlights: [
      "Built a web app for uploading commercial videos and auctioning TV airtime",
      "Implemented RESTful APIs to integrate internal applications",
      "Wrote complex SQL for analytics on buyer airtime performance",
    ],
    stack: ["React", "Node", "REST", "SQL"],
    logo: "https://logo.clearbit.com/wideorbit.com",
  },
  {
    company: "Quadrant Technologies",
    role: "Software Engineer",
    location: "Remote",
    period: "2025 — Present",
    highlights: [
      "Onboarded and configured benefits; supporting internal product engineering",
      "Focused on front‑end systems with React and modern tooling",
    ],
    stack: ["React", "TypeScript"],
    logo: "https://logo.clearbit.com/quadrantresource.com",
  },
];
