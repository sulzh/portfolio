import Image from "next/image";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import ContactForm from "./ContactForm";
import { profile, projects, additionalWork } from "@/lib/content";
import { contactConfigured } from "@/lib/contact";
import styles from "./portfolio.module.css";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={styles.header}>
        <a href="#top" className={styles.wordmark}>
          <Image
            src="/avatar.jpg"
            alt=""
            width={48}
            height={48}
            sizes="(max-width: 767px) 40px, 48px"
            className={styles.avatar}
          />
          <span className={styles.wordmarkName}>Andrii Sulzhyk</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#contact">
            Let’s talk <span>↗</span>
          </a>
        </nav>
      </header>
      <main id="main">
        <Hero />
        <section className={styles.section} id="about">
          <div className={styles.about}>
            <div>
              <span className={styles.eyebrow}>01 / About & selected work</span>
              <h2>
                From complex
                <br />
                to useful.
              </h2>
            </div>
            <div className={styles.aboutText}>
              {profile.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div id="projects" className={styles.projects}>
            <div className={styles.workHeading}>
              <h2>Selected work</h2>
              <span>Most recent first / 2016–2026</span>
            </div>
            {projects.map((project, i) => (
              <article className={styles.project} key={project.id}>
                <div className={styles.preview}>
                  {project.image ? (
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 767px) 100vw, 50vw"
                    />
                  ) : (
                    <>
                      <div className={styles.previewTop}>
                        <span>SELECTED WORK / 0{i + 1}</span>
                        <span>↗</span>
                      </div>
                      <span className={styles.previewNumber} aria-hidden="true">
                        0{i + 1}
                      </span>
                      <div className={styles.previewBottom}>
                        <span>{project.company}</span>
                        <span>Project preview coming soon</span>
                      </div>
                    </>
                  )}
                </div>
                <div className={styles.projectText}>
                  <p className={styles.eyebrow}>{project.company}</p>
                  <h3>{project.title}</h3>
                  <p className={styles.role}>
                    {project.role}
                    <br />
                    <span>{project.period}</span>
                  </p>
                  <p>{project.description}</p>
                  <ul className={styles.contributions}>
                    {project.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <ul
                    className={styles.tags}
                    aria-label={`${project.company} technologies`}
                  >
                    {project.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.additional}>
            <h3>Additional selected freelance work</h3>
            {additionalWork.map((w, i) => (
              <article key={`${w.title}-${i}`}>
                <span>0{i + 1}</span>
                <h4>{w.title}</h4>
                <p>{w.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.section} id="skills">
          <div className={styles.sectionHead}>
            <span className={styles.eyebrow}>02 / Skills</span>
            <h2>
              Connected skills.
              <br />
              <span>Complete products.</span>
            </h2>
          </div>
          <Skills />
        </section>
        <section className={`${styles.section} ${styles.contact}`} id="contact">
          <span className={styles.eyebrow}>03 / Contact</span>
          <div className={styles.contactGrid}>
            <div>
              <h2>
                Let’s build
                <br />
                something
                <br />
                <span>useful.</span>
              </h2>
              <p>
                A product challenge, a role, or an idea?
                <br />
                I’d like to hear about it.
              </p>
              <a className={styles.textLink} href={`mailto:${profile.email}`}>
                {profile.email} ↗
              </a>
            </div>
            <ContactForm configured={contactConfigured()} />
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerLinks} aria-label="Profile links">
          {profile.links.map((l) => (
            <a key={l.label} href={l.href} download={l.download || undefined}>
              {l.label}
              <span>{l.download ? "↓" : "↗"}</span>
            </a>
          ))}
        </div>
        <div className={styles.footerMeta}>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>{profile.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
