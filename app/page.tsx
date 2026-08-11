import ContactForm from "./ContactForm";

const skillGroups = [
  ["Frontend", "TypeScript / JavaScript / React / Next.js / React Native / HTML / CSS / SCSS"],
  ["State + UI", "Redux Toolkit / RTK Query / Redux-Saga / Material UI / TanStack / Formik / D3.js"],
  ["APIs + Auth", "REST / Node.js / Express / Auth0 / Okta / OAuth / OIDC"],
  ["Tools", "Git / NPM / Jest / GitHub Actions / Figma / Cursor / Claude / Google Stitch"],
];

const roles = [
  {
    dates: "Dec 2022 — Jul 2026",
    company: "Rail — acquired by Ripple",
    role: "Senior Frontend Engineer",
    summary: "Joined an early-stage Canadian fintech startup as its first frontend developer and owned UI engineering across the company.",
    points: [
      "Built three production applications from the ground up for customers and internal teams.",
      "Designed data-heavy operational workflows for customers, counterparties, transactions, banking rails, and compliance.",
      "Owned frontend architecture, API integrations, authentication, testing, debugging, deployment, and product evolution.",
    ],
    tags: ["React", "TypeScript", "RTK Query", "Material UI", "Auth0", "Okta"],
  },
  {
    dates: "Nov 2018 — Nov 2022",
    company: "DAXX / Grid Dynamics",
    role: "Frontend Developer",
    summary: "Developed React applications for bioengineering research and knowledge-management platforms serving scientific users.",
    points: [
      "Created force-directed graphs, heatmaps, hierarchical trees, charts, and custom scientific diagrams with D3.js.",
      "Built reusable visualization components for large biological datasets with smooth interaction and performance.",
    ],
    tags: ["React", "D3.js", "Redux", "Redux-Saga"],
  },
  {
    dates: "Jun 2017 — Oct 2018",
    company: "Omnicore LLC",
    role: "Junior Frontend Developer",
    summary: "Developed corporate and e-commerce websites for major Ukrainian retailers including New Balance, Vsi Svoi, MD Fashion, Ultra Shop, and Borjomi.",
    points: ["Delivered responsive, pixel-accurate layouts, frontend interactions, and scroll-based animations."],
    tags: ["JavaScript", "HTML", "SCSS", "Handlebars", "Figma"],
  },
  {
    dates: "Sep 2016 — Feb 2017",
    company: "Twin Win Games LLC",
    role: "Trainee HTML5 Developer",
    summary: "Built browser-based games and interactive UI components, including a multiplayer chess game with real-time player interactions.",
    points: [],
    tags: ["JavaScript", "jQuery", "HTML5", "WordPress"],
  },
  {
    dates: "Aug 2014 — Aug 2016",
    company: "Olshansky & Partners",
    role: "SEO Specialist / Internet Marketer",
    summary: "Started in analytics, user acquisition, technical SEO audits, marketing strategy, and email marketing.",
    points: [],
    tags: ["Analytics", "Technical SEO", "Marketing"],
  },
];

const selectedProjects = [
  ["Mobile product", "Contributed to a React Native / Expo expense-tracking app, including navigation, screens, and API integrations."],
  ["Corporate platform", "Designed and built a production-ready Next.js website, including architecture, deployment, SEO, and responsive implementation."],
  ["Technical SEO", "Implemented canonical URLs, redirects, metadata, and indexing improvements in an existing production project."],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Andrii Sulzhyk, home">AS/09</a>
        <p className="header-role">Senior Frontend Engineer<br />Kraków, Poland</p>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a><a href="#experience">Experience</a><a className="nav-cta" href="#contact">Contact ↘</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="signal-field" aria-hidden="true"><div className="signal signal-a" /><div className="signal signal-b" /><div className="signal signal-c" /><div className="signal signal-d" /><div className="signal signal-e" /></div>
        <div className="hero-kicker"><span className="status-dot" /> Senior frontend engineer <span>09 years / CET</span></div>
        <div className="hero-title"><p className="micro-copy">Fintech<br />Healthcare<br />E-commerce</p><h1>Andrii<br /><em>Sulzhyk.</em></h1></div>
        <div className="hero-footer">
          <p>Building customer-facing SaaS products, internal platforms, and data-heavy interfaces that turn ambiguous requirements into reliable, production-ready UI.</p>
          <div className="hero-links"><a href="mailto:a.sulzhyk@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/sulzh" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/sulzh" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </div>
      </section>

      <section className="profile" id="profile">
        <span className="section-code">A.001 — Profile</span>
        <p>Senior Frontend Engineer with 9 years of experience. Most recently, I owned the frontend for a Canadian fintech startup acquired by Ripple, delivering three production applications from scratch while working across product, design, operations, compliance, and backend.</p>
        <div className="profile-stats"><div><b>09</b><span>Years in frontend</span></div><div><b>03</b><span>Apps built from zero</span></div><div><b>01</b><span>Frontend owner</span></div></div>
      </section>

      <section className="skills" id="skills">
        <div className="skill-intro"><span className="section-code">B.002 — Technical skills</span><h2>Working<br /><em>set.</em></h2></div>
        <div className="skill-list">{skillGroups.map(([label, items], index) => <div className="skill-row" key={label}><b>0{index + 1}</b><span>{label}</span><p>{items}</p></div>)}</div>
      </section>

      <section className="experience" id="experience">
        <div className="section-head inverse"><span className="section-code">C.003 — Professional experience</span><h2>Where I’ve<br /><em>made things.</em></h2><p>2014 — 2026<br />Kraków / Global</p></div>
        <div className="timeline">{roles.map((item, index) => (
          <article className="role" key={item.company}>
            <div className="role-count">0{index + 1}</div><p className="role-years">{item.dates}</p>
            <div className="role-name"><h3>{item.company}</h3><p>{item.role}</p></div>
            <div className="role-detail"><p className="role-summary">{item.summary}</p>{item.points.length > 0 && <ul className="role-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>}<ul className="role-tags" aria-label={`${item.company} technologies`}>{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
          </article>
        ))}</div>
      </section>

      <section className="projects" id="projects">
        <div className="section-head"><span className="section-code">D.004 — Freelance / Selected projects</span><h2>Selected<br /><em>side work.</em></h2><p>Mobile / Web / SEO</p></div>
        <div className="project-list">{selectedProjects.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="education">
        <div><span className="section-code">E.005 — Education</span><h2>Marketing<br /><em>foundation.</em></h2></div>
        <div className="education-list"><article><span>Master’s degree in Marketing</span><h3>Kyiv National Economics University</h3></article><article><span>Bachelor’s degree in Marketing</span><h3>Poltava National Technical University</h3></article></div>
      </section>

      <section className="contact" id="contact">
        <span className="section-code">F.006 — Contact</span>
        <div className="contact-grid"><div><h2>Start a<br /><em>conversation.</em></h2><p>Have a complex product, an ambitious interface, or a frontend that needs a steady owner? Tell me about it.</p></div><ContactForm /></div>
        <footer><p>Senior Frontend Engineer<br />Kraków / working globally</p><div><a href="mailto:a.sulzhyk@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/sulzh" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/sulzh" target="_blank" rel="noreferrer">GitHub ↗</a></div><p>© 2026 Andrii Sulzhyk<br />Available for the next good thing</p></footer>
      </section>
    </main>
  );
}
