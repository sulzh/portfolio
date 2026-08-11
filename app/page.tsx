const roles = [
  {
    years: "2022—2026",
    company: "Rail / Ripple",
    role: "Senior Frontend Engineer",
    description:
      "First frontend hire and sole UI engineer at a Canadian fintech startup acquired by Ripple. Built three production applications from zero and owned the frontend from architecture to deployment.",
    tags: ["React", "TypeScript", "RTK Query", "Auth0", "Okta"],
  },
  {
    years: "2018—2022",
    company: "DAXX / Grid Dynamics",
    role: "Frontend Developer",
    description:
      "Made complex biological data legible for scientific users through high-performance React applications, force-directed graphs, heatmaps, trees, charts, and custom D3 visualizations.",
    tags: ["React", "D3.js", "Redux", "Redux-Saga"],
  },
  {
    years: "2017—2018",
    company: "Omnicore",
    role: "Junior Frontend Developer",
    description:
      "Shipped responsive, pixel-accurate e-commerce experiences for New Balance, Vsi Svoi, MD Fashion, Ultra Shop, and Borjomi.",
    tags: ["JavaScript", "SCSS", "Handlebars", "Figma"],
  },
  {
    years: "2014—2017",
    company: "Twin Win Games + Olshansky & Partners",
    role: "Early career",
    description:
      "Built browser games, interactive web experiences, and a real-time multiplayer chess game after starting in analytics, technical SEO, and digital marketing.",
    tags: ["HTML5", "jQuery", "WordPress", "SEO"],
  },
];

const capabilities = [
  ["01", "Product frontend", "Customer-facing SaaS, internal tools, onboarding, dashboards, and complex business forms."],
  ["02", "Data-rich UI", "Advanced tables, filtering, reusable layouts, entity management, and smooth visualization of large datasets."],
  ["03", "Systems & delivery", "UI architecture, API integration, secure auth, BFF layers, testing, production debugging, and deployment."],
];

const skillGroups = [
  ["Core", "TypeScript · JavaScript · React · Next.js · React Native"],
  ["State & data", "Redux Toolkit · RTK Query · Redux-Saga · TanStack Table · D3.js"],
  ["UI & forms", "Material UI · TanStack Router · Formik · HTML · CSS · SCSS"],
  ["Platform", "REST · Node.js · Express · Auth0 · Okta · OAuth/OIDC · Jest"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Andrii Sulzhyk, home">
          AS<span>®</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-cta" href="mailto:a.sulzhyk@gmail.com">Let’s talk ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><span className="status-dot" /> Available for the next good thing</div>
        <h1>I turn complex<br />products into<br /><em>clear interfaces.</em></h1>
        <div className="hero-bottom">
          <p className="intro">Senior Frontend Engineer with 9 years of experience building dependable products for fintech, healthcare, and e-commerce.</p>
          <div className="hero-meta">
            <span>Kraków, Poland</span>
            <span>50.0647° N, 19.9450° E</span>
          </div>
        </div>
        <div className="orbit-mark" aria-hidden="true"><span>9</span><small>YEARS<br />IN UI</small></div>
      </section>

      <section className="manifesto" id="about">
        <p className="section-label">A / Approach</p>
        <p className="statement">I work where product thinking, visual craft, and engineering discipline meet. From an ambiguous brief to a reliable interface people can use every day.</p>
        <div className="proof-row">
          <div><strong>03</strong><span>Production apps built<br />from the ground up at Rail</span></div>
          <div><strong>01</strong><span>Sole frontend owner<br />across the company</span></div>
          <div><strong>09</strong><span>Years building for<br />real people and teams</span></div>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <p className="section-label">B / Selected impact</p>
          <h2>Useful software,<br /><em>carefully made.</em></h2>
        </div>
        <div className="capability-grid">
          {capabilities.map(([number, title, copy]) => (
            <article className="capability" key={number}>
              <span>{number}</span>
              <div className="capability-shape" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience">
        <div className="section-heading compact">
          <p className="section-label">C / Experience</p>
          <h2>From pixels<br />to <em>platforms.</em></h2>
        </div>
        <div className="timeline">
          {roles.map((item) => (
            <article className="role" key={item.company}>
              <p className="role-years">{item.years}</p>
              <div>
                <h3>{item.company}</h3>
                <p className="role-title">{item.role}</p>
              </div>
              <div className="role-detail">
                <p>{item.description}</p>
                <ul aria-label={`${item.company} technologies`}>
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills">
        <p className="section-label">D / Working set</p>
        <div className="skill-list">
          {skillGroups.map(([label, items]) => (
            <div className="skill-row" key={label}><span>{label}</span><p>{items}</p></div>
          ))}
        </div>
      </section>

      <section className="contact">
        <p className="section-label">E / Contact</p>
        <h2>Have something<br />complex? <em>Good.</em></h2>
        <a className="email" href="mailto:a.sulzhyk@gmail.com">a.sulzhyk@gmail.com <span>↗</span></a>
        <div className="contact-footer">
          <p>Senior Frontend Engineer<br />Based in Kraków, working globally.</p>
          <div>
            <a href="https://www.linkedin.com/in/sulzh" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/sulzh" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <p className="copyright">© {new Date().getFullYear()} Andrii Sulzhyk</p>
        </div>
      </section>
    </main>
  );
}
