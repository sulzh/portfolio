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
    { prefix: "Product", color: "#315BFF" },
    { prefix: "Frontend", color: "#fe7831" },
    { prefix: "Software", color: "#02be83" },
    { prefix: "Full stack", color: "#fec828" },    
  ],
};

export const profile: Profile = {
  name: "Sulzh",
  location: "",
  email: "a.sulzhyk@gmail.com",
  titles: heroTitles.steps.map(({ prefix }) => `${prefix} ${heroTitles.suffix}`),
  summary: [
    "I'm a product-minded Software Engineer with 9 years of experience turning complex requirements into production software across fintech, healthcare, and e-commerce.",
    "My deepest expertise is in frontend engineering with React and TypeScript, but my work has increasingly extended across product decisions, API design and integration, backend services, architecture, and end-to-end delivery.",
    "Most recently, I spent 3.5 years at Rail, a fintech infrastructure startup acquired by Ripple, I joined as the first dedicated frontend engineer and built three production applications from the ground up. My work covered frontend architecture, complex operational workflows, authentication, API integrations, and end-to-end feature delivery.",
    "I enjoy working across product, design, frontend, and backend boundaries to turn complex requirements into useful, reliable software.",
    "I'm currently expanding my expertise in product and AI engineering, building on my frontend background to take broader ownership across the product lifecycle.",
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
      "React Native",
      "Next.js",
      "Architecture",
      "State Management",
      "Performance",
      "Testing",
      "Design Systems",
    ],
  },
  {
    name: "Backend & APIs",
    description:
      "Backend-for-frontend integrations, API communication, and secure authentication flows.",
    skills: [
      "Node.js",
      "Express",
      "REST",
      "API contracts",
      "Authentication",
      "Integrations",
    ],
  },
  {
    name: "Data visualization",
    description:
      "Interactive scientific interfaces that make complex biological data easier to explore.",
    skills: [
      "D3.js",
      "SVG",
      "Canvas",
      "Graphs",
      "Heatmaps",
      "Hierarchical trees",
      "Boxplots",
    ],
  },
  {
    name: "Delivery & Architecture",
    description:
      "Version control, testing, continuous delivery, and design collaboration.",
    skills: [
      "Technical design",
      "CI/CD",
      "Observability",
      "Testing strategy",
      "Release ownership",
    ],
  },
  {
    name: "Product & UX",
    description:
      "Ownership across requirements, user experience, implementation, and production.",
    skills: [
      "Product discovery",
      "Requirements",
      "Feature ownership",
      "UX decisions",
      "Iteration",
      "Marketing & SEO",
    ],
  },
  {
    name: "Currently expanding",
    description: "Actively developing deeper AI, backend and database expertise.",
    skills: [
      "System Design",
      "SQL",
      "AI Engineering",
      "Backend Architecture",
      "Database Design",
    ],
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
    image: {
      src: "/projects/rail.png",
      alt: "Rail fintech project cover with blue abstract waves and labels for management, onboarding, and internal admin interfaces",
      width: 983,
      height: 983,
    },
    company: "Rail · acquired by Ripple",
    title: "Building fintech applications at Rail",
    role: "Senior Frontend Engineer",
    period: "December 2022 – July 2026",
    description:
      "Owned three production React applications, built from the ground up for customers and internal teams.",
    contributions: [
      "Joined an early-stage fintech startup as its first frontend developer, establishing the UI architecture and delivering three production applications from the ground up for customers and internal teams.",
      "As the company's sole UI developer, owned all frontend engineering across the company and end-to-end delivery of UI features.",
      "Translated Figma designs into reusable React components and complex business forms for customer-facing products, while building the internal Admin platform with Material UI and customized components for data-intensive operational workflows.",
      "Designed and built complex data-heavy React interfaces, including advanced tables, filtering, reusable layouts, drawers, and entity management screens for customer-facing and operational products.",
      "Designed and implemented secure authentication and authorization flows using Okta, Auth0 and OAuth/OIDC across customer-facing and internal applications.",
      "Built backend-for-frontend integrations using TypeScript, Node.js and Express to support API routing and communication between frontend services and backend APIs.",
      "Used AI-assisted workflows with Claude Design, and Google Stitch to prototype Admin UI concepts, explore layout alternatives, validate UX directions, and accelerate implementation.",
      "Partnered closely with Product, Backend, Support, Compliance, and Operations teams to refine requirements, solve production issues, and translate product requirements into scalable frontend solutions and intuitive user experiences.",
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
      "Webpack",
      "HTML",
      "CSS",
      "SCSS",
      "Auth0",
      "Okta",
      "OAuth/OIDC",
      "GitHub Actions",
      "GitHub Copilot",
      "Claude code",
      "Figma",
    ],
  },
  {
    id: "grid-dynamics",
    image: {
      src: "/projects/grid-dynamics.png",
      alt: "Knowledge management platform",
      width: 983,
      height: 983,
    },
    company: "DAXX / Grid Dynamics",
    title: "Scientific data visualization",
    role: "Frontend Developer",
    period: "November 2018 – November 2022",
    description:
      "Contributed to React application for NDA bioengineering research and knowledge-management platform.",
    contributions: [
      "Worked on React application for bioengineering research and knowledge-management platform serving scientific users.",
      "Designed and implemented complex data visualization experiences using D3.js, including: force-directed graphs; heatmaps; hierarchical tree visualizations; line charts; pie charts; custom SVG-based scientific diagrams.",
      "Built reusable visualization components capable of rendering large biological datasets while maintaining smooth interaction and performance.",
      "Collaborated with managers and backend engineers to transform complex domain data into intuitive interactive user experiences.",
      "Contributed to frontend architecture, Redux state management, Redux Saga middleware, reusable component libraries and dashboard development.",
      "Mentored and conducted technical interviews for UI engineers."
    ],
    stack: ["React", "D3.js", "SVG", "Redux", "Redux Saga", "Axious", "Reselect", "HTML", "CSS", "SCSS", "Git"],
  },
  {
    id: "omnicore",
    image: {
      src: "/projects/omnicore.png",
      alt: "E-commerce experiences",
      width: 983,
      height: 983,
    },
    company: "Omnicore",
    title: "E-commerce experiences",
    role: "Junior Frontend Developer",
    period: "June 2017 – October 2018",
    description:
      "Built corporate websites and contributed to e-commerce shopping experiences.",
    contributions: [
      "Developed and maintained the company’s corporate website.",
      "Developed e-commerce websites for big Ukrainian retailers: New Balance, Vsi Svoi, MD Fashion, UltraShop.",
      "Worked on markup, Photoshop and Figma design-to-code implementation across multiple commercial websites.",
      "Implemented responsive, pixel-accurate website layouts, frontend interactions, and scroll-based animations for commercial e-commerce and corporate websites.",
    ],
    stack: ["JavaScript", "jQuery", "HTML", "CSS", "SCSS", "Handlebars", "Webpack"],
  },
  {
    id: "olshansky",
    image: {
      src: "/projects/olshansky.png",
      alt: "E-commerce experiences",
      width: 983,
      height: 983,
    },
    company: "Olshansky & Partners",
    title: "Marketing & growth",
    role: "Internet Marketing Specialist",
    period: "August 2014 – August 2016",
    description:
      "Before moving into software engineering, I worked in digital marketing and SEO, gaining hands-on experience with customer acquisition, analytics, conversion optimization, and online business growth. That background still shapes how I approach software today — not just as a technical system, but as a product built to solve user and business problems.",
    contributions: [
      "Developed marketing strategies.",
      "Wrote technical SEO audits.",
      "Setted up email marketing campains.",
      "Implemented SEO recomendations on WordPress websites.",
    ],
    stack: ["SEO", "PPC", "Email Marketing", "Marketing Strategies", "Digital Marketing", "Wordpress"],
  },
];
export const additionalWork = [
  {
    title: "NDA Project",
    description:
      "During one year contributed to a React Native / Expo expense-tracking mobile application, including navigation flows, screens, charts, and API integrations.",
  },
  {
    title: "NDA Project",
    description:
      "Developed production Next.js corporate website including: design, architecture, responsive UI, deployment, and SEO.",
  },
  {
    title: "Beforis",
    description:
      "Implemented technical SEO improvements in an existing production Vue.js application, including canonical URLs, redirects, metadata, and indexing. Improved the mobile Lighthouse performance score from 64 to 97 through targeted performance optimizations.",
  },
  {
    title: "Cardiolise",
    description: "Contributed to ECG & HRV analytics platform using React JS, Ant Design and CSS in JS.",
  },
  {
    title: "Twin Win Games",
    description:
      "Created and maintained a company corporate WordPress website. Built HTML5 player interactions in collaboration with artists, product managers, and backend developers.",
  }
];
