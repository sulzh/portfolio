import Image from "next/image";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ContactSection from "./components/ContactSection";
import { profile, projects, additionalWork } from "@/lib/content";
import styles from "./portfolio.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader home />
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
              <span>Most recent first / 2014–2026</span>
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
                  {project.href && (
                    <Link
                      href={project.href}
                      className={`${styles.primaryLink} ${styles.projectLink}`}
                    >
                      Explore case study <span aria-hidden="true">↗</span>
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className={styles.additional}>
            <h3>Additional freelance work</h3>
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
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
