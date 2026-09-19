export interface Profile {
  name: string;
  location: string;
  email: string;
  titles: string[];
  summary: string[];
  links: { label: string; href: string; download?: boolean }[];
}
export interface SkillNode {
  id: string;
  label: string;
  group: string;
  kind: "root" | "group" | "skill";
  description: string;
}
export interface SkillLink {
  source: string;
  target: string;
}
export interface Project {
  id: string;
  company: string;
  title: string;
  role: string;
  period: string;
  description: string;
  contributions: string[];
  stack: string[];
  image?: { src: string; alt: string; width: number; height: number };
}
export const heroTitles = {
  suffix: "Engineering",
  steps: [
    { prefix: "Frontend", color: "#5608ca" },
    { prefix: "Full stack", color: "#08757f" },
    { prefix: "AI", color: "#8d8d8e" },
    { prefix: "Software", color: "#eed622" },
    { prefix: "Product", color: "#315BFF" },
  ],
};

export const profile: Profile = {
  name: "Andrii Sulzhyk",
  location: "Kraków, Poland",
  email: "a.sulzhyk@gmail.com",
  titles: heroTitles.steps.map(({ prefix }) => `${prefix} ${heroTitles.suffix}`),
  summary: [
    "I’m a Software Engineer with 9 years of experience building customer-facing products across fintech, healthcare, and e-commerce. My core expertise is React and TypeScript, with hands-on experience in Node.js and Express.",
    "At Rail, a fintech infrastructure startup acquired by Ripple, I joined as the first dedicated frontend engineer and built three production applications from the ground up. My work covered frontend architecture, complex operational workflows, authentication, API integrations, and end-to-end feature delivery.",
    "I enjoy working across product, design, frontend, and backend boundaries to turn complex requirements into useful, reliable software.",
  ],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sulzh" },
    { label: "GitHub", href: "https://github.com/sulzh" },
    {
      label: "Download résumé",
      href: "/Andrii_Sulzhyk_Software_Engineer_CV.pdf",
      download: true,
    },
    { label: "Email", href: "mailto:a.sulzhyk@gmail.com" },
  ],
};
export const skillGroups = [
  {
    name: "Frontend",
    description:
      "Interfaces, architecture, and reusable components for production web and mobile products.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Redux",
      "RTK Query",
      "TanStack",
      "HTML",
      "CSS",
      "SCSS",
      "Material UI",
      "React Native",
    ],
  },
  {
    name: "Backend & APIs",
    description:
      "Backend-for-frontend integrations, API communication, and secure authentication flows.",
    skills: ["Node.js", "Express", "REST APIs", "OAuth/OIDC", "SSR", "PostgreSQL", "Backend API design"],
  },
  {
    name: "Data visualization",
    description:
      "Interactive scientific interfaces that make complex biological data easier to explore.",
    skills: [
      "D3.js",
      "SVG",
      "Force-directed graphs",
      "Heatmaps",
      "Hierarchical trees",
    ],
  },
  {
    name: "Delivery & Tools",
    description:
      "Version control, testing, continuous delivery, and design collaboration.",
    skills: ["Git", "GitHub Actions", "Jest", "Webpack", "Figma"],
  },
  {
    name: "Product",
    description:
      "Ownership across requirements, user experience, implementation, and production.",
    skills: [
      "Feature ownership",
      "Requirements clarification",
      "UX decisions",
      "Complex business workflows",
    ],
  },
  {
    name: "Currently expanding",
    description: "Actively developing deeper AI, backend and database expertise.",
    skills: ["System Design", "SQL", "AI Engineering", "Backend Architecture", "Database Design"],
  },
];
export const skillNodes: SkillNode[] = [
  {
    id: "root",
    label: "Product Engineering",
    group: "root",
    kind: "root",
    description:
      "Connecting product thinking, frontend engineering, and backend integrations.",
  },
  ...skillGroups.flatMap((g) => [
    {
      id: g.name,
      label: g.name,
      group: g.name,
      kind: "group" as const,
      description: g.description,
    },
    ...g.skills.map((s) => ({
      id: `${g.name}:${s}`,
      label: s,
      group: g.name,
      kind: "skill" as const,
      description: `${s} — ${g.description}`,
    })),
  ]),
];
export const skillLinks: SkillLink[] = skillGroups.flatMap((g) => [
  { source: "root", target: g.name },
  ...g.skills.map((s) => ({ source: g.name, target: `${g.name}:${s}` })),
]);
export const projects: Project[] = [
  {
    id: "rail",
    company: "Rail · acquired by Ripple",
    title: "Fintech applications",
    role: "Senior Frontend Engineer",
    period: "December 2022 – July 2026",
    description:
      "Three production React applications, built from the ground up for customers and internal teams.",
    contributions: [
      "Owned frontend architecture, API integrations, implementation, and production debugging as the first dedicated frontend engineer.",
      "Built customer onboarding and operational workflows for transactions, counterparties, banking rails, deposits, withdrawals, and compliance.",
      "Implemented Okta, Auth0, and OAuth/OIDC authentication and authorization, plus Node.js and Express backend-for-frontend integrations.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Material UI",
      "Node.js",
      "Express",
      "Jest",
      "GitHub Actions",
    ],
  },
  {
    id: "grid-dynamics",
    company: "DAXX / Grid Dynamics",
    title: "Scientific data visualization",
    role: "Frontend Developer",
    period: "November 2018 – November 2022",
    description:
      "React applications for bioengineering research and knowledge-management platforms.",
    contributions: [
      "Designed interactive force-directed graphs, heatmaps, hierarchical trees, charts, and scientific SVG diagrams.",
      "Built reusable visualization components for large biological datasets and collaborated on frontend architecture and dashboards.",
    ],
    stack: ["React", "D3.js", "SVG", "Redux", "Redux Saga"],
  },
  {
    id: "omnicore",
    company: "Omnicore",
    title: "E-commerce experiences",
    role: "Junior Frontend Developer",
    period: "June 2017 – October 2018",
    description:
      "Contributed to e-commerce websites for New Balance, Vsi Svoi, MD Fashion, Ultra Shop, and Borjomi.",
    contributions: [
      "Implemented responsive layouts, frontend interactions, templates, and scroll-based animations.",
      "Developed and maintained the company’s corporate website.",
    ],
    stack: ["JavaScript", "HTML", "SCSS", "Handlebars"],
  },
  {
    id: "twin-win",
    company: "Twin Win Games",
    title: "HTML5 games & web",
    role: "Trainee HTML5 Developer",
    period: "September 2016 – February 2017",
    description:
      "Browser-based HTML5 games and interactive UI components, including a multiplayer chess game.",
    contributions: [
      "Built real-time player interactions in collaboration with artists, product managers, and backend developers.",
      "Created and maintained a corporate WordPress website.",
    ],
    stack: ["JavaScript", "jQuery", "HTML5", "WordPress"],
  },
];
export const additionalWork = [
  {
    title: "Expense-tracking mobile app",
    description:
      "React Native / Expo application: navigation flows, screens, and API integrations.",
  },
  {
    title: "Corporate website",
    description:
      "Production Next.js website: architecture, responsive UI, deployment, and SEO.",
  },
  {
    title: "Technical SEO",
    description:
      "Canonical URLs, redirects, metadata, and indexing improvements in an existing production project.",
  },
];
