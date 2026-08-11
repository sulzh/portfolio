const roles = [
  {
    years: "22—26",
    company: "Rail / Ripple",
    role: "Senior Frontend Engineer",
    description: "First frontend hire and sole UI engineer at a Canadian fintech startup acquired by Ripple. Built three production applications from zero and owned the frontend from architecture through release.",
    tags: ["React", "TypeScript", "RTK Query", "Auth0", "Okta"],
  },
  {
    years: "18—22",
    company: "DAXX / Grid Dynamics",
    role: "Frontend Developer",
    description: "Turned complex biological data into clear, high-performance interfaces for scientific users: force graphs, heatmaps, trees, charts, and custom D3 visualizations.",
    tags: ["React", "D3.js", "Redux", "Redux-Saga"],
  },
  {
    years: "17—18",
    company: "Omnicore",
    role: "Junior Frontend Developer",
    description: "Shipped responsive, pixel-accurate e-commerce experiences for New Balance, Vsi Svoi, MD Fashion, Ultra Shop, and Borjomi.",
    tags: ["JavaScript", "SCSS", "Handlebars", "Figma"],
  },
  {
    years: "14—17",
    company: "Twin Win / Olshansky",
    role: "Early career",
    description: "Built browser games, interactive web experiences, and a real-time chess game after starting in analytics, technical SEO, and digital marketing.",
    tags: ["HTML5", "jQuery", "WordPress", "SEO"],
  },
];

const systems = [
  ["01", "Product systems", "Customer SaaS, internal tools, onboarding flows, dashboards, and business-critical forms."],
  ["02", "Dense data", "Advanced tables, filtering, entity management, and smooth visualization of large datasets."],
  ["03", "End-to-end delivery", "Architecture, secure auth, BFF layers, testing, production debugging, and deployment."],
];

const skillGroups = [
  ["Core", "TypeScript / JavaScript / React / Next.js / React Native"],
  ["State + data", "Redux Toolkit / RTK Query / Redux-Saga / TanStack / D3.js"],
  ["UI systems", "Material UI / Formik / HTML / CSS / SCSS / Figma"],
  ["Platform", "REST / Node.js / Express / Auth0 / Okta / OAuth / Jest"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Andrii Sulzhyk, home">AS/09</a>
        <p className="header-role">Senior Frontend Engineer<br />Independent portfolio / 2026</p>
        <nav aria-label="Primary navigation">
          <a href="#work">Index</a>
          <a href="#experience">Track</a>
          <a className="nav-cta" href="mailto:a.sulzhyk@gmail.com">Contact ↗</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="signal-field" aria-hidden="true">
          <div className="signal signal-a" /><div className="signal signal-b" />
          <div className="signal signal-c" /><div className="signal signal-d" />
          <div className="signal signal-e" />
        </div>
        <div className="hero-kicker"><span className="status-dot" /> Open to ambitious product work <span>KRK / PL / CET</span></div>
        <div className="hero-title">
          <p className="micro-copy">Product thinking<br />Visual precision<br />Engineering depth</p>
          <h1>Complexity,<br /><em>made clear.</em></h1>
        </div>
        <div className="hero-footer">
          <p>Andrii Sulzhyk is a Senior Frontend Engineer building durable, high-clarity interfaces for fintech, healthcare, and commerce.</p>
          <div className="specs"><span>09 years in UI</span><span>03 apps from zero</span><span>01 frontend owner</span></div>
        </div>
      </section>

      <section className="intro-band" id="about">
        <p className="vertical-note">Movement / Systems / Progression</p>
        <div className="intro-copy">
          <span className="section-code">A.001 — Profile</span>
          <p>I work at the point where ambiguous product requirements become interfaces people can trust.</p>
        </div>
        <div className="disc" aria-hidden="true"><span>AS</span></div>
      </section>

      <section className="work" id="work">
        <div className="section-head">
          <span className="section-code">B.002 — Selected impact</span>
          <h2>Built for<br /><em>real pressure.</em></h2>
          <p>From customer onboarding to compliance operations and scientific discovery.</p>
        </div>
        <div className="system-grid">
          {systems.map(([number, title, copy], index) => (
            <article className="system-card" key={number}>
              <div className={`card-graphic graphic-${index + 1}`} aria-hidden="true"><i /><i /><i /></div>
              <div className="card-meta"><span>{number}</span><span>UI / SYSTEM</span></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="section-head inverse">
          <span className="section-code">C.003 — Experience log</span>
          <h2>09 years.<br /><em>One throughline.</em></h2>
          <p>Make difficult software feel obvious.</p>
        </div>
        <div className="timeline">
          {roles.map((item, index) => (
            <article className="role" key={item.company}>
              <div className="role-count">0{index + 1}</div>
              <p className="role-years">{item.years}</p>
              <div className="role-name"><h3>{item.company}</h3><p>{item.role}</p></div>
              <div className="role-detail">
                <p>{item.description}</p>
                <ul aria-label={`${item.company} technologies`}>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills">
        <div className="skill-intro"><span className="section-code">D.004 — Working set</span><p>Tools change.<br />Good judgment compounds.</p></div>
        <div className="skill-list">
          {skillGroups.map(([label, items], index) => (
            <div className="skill-row" key={label}><b>0{index + 1}</b><span>{label}</span><p>{items}</p></div>
          ))}
        </div>
      </section>

      <section className="contact">
        <div className="contact-pattern" aria-hidden="true" />
        <span className="section-code">E.005 — Next movement</span>
        <h2>Let’s build the<br /><em>clear version.</em></h2>
        <a className="email" href="mailto:a.sulzhyk@gmail.com"><span>a.sulzhyk@gmail.com</span><b>↗</b></a>
        <footer>
          <p>Senior Frontend Engineer<br />Kraków / working globally</p>
          <div><a href="https://www.linkedin.com/in/sulzh" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/sulzh" target="_blank" rel="noreferrer">GitHub ↗</a></div>
          <p>© 2026 Andrii Sulzhyk<br />All systems ready</p>
        </footer>
      </section>
    </main>
  );
}
