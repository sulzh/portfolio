import type { Metadata } from "next";
import RailEcosystem from "../components/RailEcosystem";
import ProjectPage from "../components/ProjectPage";
import { siteUrl } from "@/lib/site";
import { projects } from "@/lib/content";
import styles from "../components/ProjectPage.module.css";

const origin = siteUrl();
const title = "Building fintech applications at Rail";
const description =
  "Frontend engineering at Rail: customer-facing financial operations, self-service onboarding, and internal operational tools.";
const images = [
  { url: "/projects/rail.png", width: 983, height: 983, alt: title },
];

export const metadata: Metadata = {
  title: `${title} | Andrii Sulzhyk`,
  description,
  alternates: { canonical: origin ? `${origin}/rail` : null },
  openGraph: {
    title,
    description,
    type: "website",
    ...(origin ? { url: `${origin}/rail`, images } : {}),
  },
  twitter: {
    card: origin ? "summary_large_image" : "summary",
    title,
    description,
    ...(origin ? { images } : {}),
  },
};

export default function RailPage() {
  const project = projects.find((project) => project.id === "rail");
  return (
    <ProjectPage
      title={title}
      subtitle="Rail · Senior Frontend Engineer · 2022–2026"
    >
      <div className={styles.introduction}>
        <p>
          Rail built B2B payment infrastructure connecting traditional banking rails with stablecoins, enabling fintech companies and other businesses to move money globally through a unified platform.
          By 2025, Rail powered over 10% of global B2B stablecoin payment volume, processing billions of dollars in cross-border payments.
        </p>
        <p>
          I joined Rail in late 2022 as its first dedicated frontend engineer.
          My initial challenge was to turn an existing prototype, a new design,
          and a rapidly evolving API into a production-ready customer platform.
          The first MVP shipped in roughly two weeks, and its core architecture
          remained in place throughout the lifetime of the product.
        </p>
        <p>
          As Rail evolved, I took ownership of frontend engineering across the
          company and built three production applications serving customers and
          internal teams. In 2025, Rail was <a href="https://ripple.com/ripple-press/ripple-to-acquire-rail-for-200m-expanding-leadership-in-stablecoin-payments/" target="_blank" rel="noreferrer" className={styles.link}>acquired by Ripple in a $200M deal</a>, bringing its stablecoin payments infrastructure into Ripple’s global payments platform.
        </p>
      </div>

      <RailEcosystem />

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>01 / Product ecosystem</p>
          <h2>Three applications, one product ecosystem</h2>
        </header>
        <div className={styles.applications}>
          <div>
            <p className={styles.label}>01 / Customer</p>
            <h3>Management UI</h3>
            <p>
              The main customer-facing application turned Rail&apos;s underlying
              payment infrastructure into an interface customers could use to
              manage financial operations without relying exclusively on the
              API. It covered payment workflows, accounts, customers,
              custodians, applications, documents, settlements, and other
              operational entities.
            </p>
          </div>
          <div>
            <p className={styles.label}>02 / Onboarding</p>
            <h3>Onboarding UI</h3>
            <p>
              A dedicated self-service application for customer and compliance
              onboarding. I eventually rebuilt the original contractor-developed
              Flutter application in React and TypeScript, bringing it onto the
              same technology stack as the rest of our frontend ecosystem.
            </p>
          </div>
          <div>
            <p className={styles.label}>03 / Operations</p>
            <h3>Internal Admin UI</h3>
            <p>
              A data-heavy operational application for Support, Compliance, and
              Operations. It moved many day-to-day workflows from manual API
              interactions in Postman into a dedicated web interface, making
              internal operations more accessible and efficient.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>02 / Ownership</p>
          <h2>Owning frontend end-to-end</h2>
        </header>
        <div className={styles.prose}>
          <p>
            As the sole frontend engineer, I owned technology and architecture
            decisions, implementation, testing, and end-to-end feature delivery
            across all three applications.
          </p>
          <p>
            For customer-facing products, I worked closely with Product and
            existing designs to translate complex financial requirements into
            usable workflows. For the Internal Admin UI, where we had no
            dedicated UI/UX designer, I also owned much of the interface and UX
            decision-making.
          </p>
          <p>
            I collaborated directly with Product, Backend, Compliance, Support,
            and Operations — from refining requirements and designing technical
            solutions to shipping features and resolving production issues.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>03 / Engineering decisions</p>
          <h2>Engineering decisions</h2>
        </header>
        <div className={styles.stories}>
          <div className={styles.decision}>
            <p className={styles.label}>Decision 01 / Standardization</p>
            <h3>One frontend stack instead of two.</h3>
            <p>
              The original Onboarding application had been built in Flutter by
              an external contractor. While I could have continued developing
              it, maintaining a separate technology stack offered little benefit
              for a web-only product.
            </p>
            <p>
              I chose to rebuild it in React and TypeScript, aligning it with
              Management UI. This reduced maintenance overhead, allowed us to
              reuse tooling and engineering patterns, and made it easier for a
              single frontend engineer to own the entire UI ecosystem.
            </p>
          </div>
          <div className={styles.decision}>
            <p className={styles.label}>Decision 02 / Pragmatism</p>
            <h3>
              A mature component library instead of a custom design system.
            </h3>
            <p>
              For Internal Admin UI, I chose Material UI rather than building a
              custom component and design system. It was an internal, data-heavy
              application with no dedicated designer, so a mature component
              library gave us a consistent foundation, accelerated delivery, and
              reduced long-term maintenance costs.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>04 / Technical execution</p>
          <h2>Technical execution</h2>
        </header>
        <div className={styles.prose}>
          <p>
            Built and maintained three production applications with React and
            TypeScript, establishing shared patterns for API integration, state
            management, authentication, complex forms, error handling, and
            data-heavy interfaces. The products included advanced tables and
            filtering, entity management, role-based workflows, Auth0/Okta
            authentication, and BFF integrations built with Node.js and Express.
          </p>
          {project && project.stack.length > 0 && (
            <ul
              className={styles.technologyTags}
              aria-label="Project technologies"
            >
              {project.stack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <header className={styles.sectionHeader}>
          <p className={styles.label}>05 / Reflection</p>
          <h2>What I learned</h2>
        </header>
        <div className={styles.stories}>
          <div className={styles.lesson}>
            <p className={styles.label}>01 / Architecture</p>
            <h3>Design for the domain you understand.</h3>
            <p>
              One of the most valuable lessons came from the Onboarding
              application. Early requirements were still evolving, and the
              initial architecture optimized well for speed but became
              increasingly difficult to maintain as the number of fields and
              workflows grew. Eventually, even small changes required
              modifications across too many parts of the application.
            </p>
            <p>
              Once the domain became clearer, I redesigned that part of the
              application around a simpler model. Today, I would identify the
              variable parts of the onboarding flow earlier and design a more
              data-driven, configuration-based architecture around them.
            </p>
          </div>
          <div className={styles.lesson}>
            <p className={styles.label}>02 / Product thinking</p>
            <h3>Access to users is an engineering advantage.</h3>
            <p>
              I would also involve the users of Internal Admin UI earlier and
              more systematically. Having direct access to Support, Compliance,
              and Operations created an opportunity for tighter discovery and
              feedback loops that I didn&apos;t fully use at the beginning.
            </p>
          </div>
        </div>
        <div className={styles.conclusion}>
          <p>That experience changed how I approach engineering today:</p>
          <p className={styles.takeaway}>
            Understand the user problem,
            <br />
            validate the direction,
            <br />
            then design the technical solution.
          </p>
          <p>Rather than treating implementation as the starting point.</p>
        </div>
      </section>
    </ProjectPage>
  );
}
