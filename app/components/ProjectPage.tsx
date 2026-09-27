import type { ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import ContactSection from "./ContactSection";
import styles from "./ProjectPage.module.css";

export default function ProjectPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <article aria-labelledby="project-title">
          <header className={styles.hero} id="top">
            <div className={styles.heroInner}>
              <h1 id="project-title">{title}</h1>
              {subtitle && (
                <p className={styles.subtitle}>
                  <strong>{subtitle}</strong>
                </p>
              )}
            </div>
          </header>
          <div className={styles.content}>{children}</div>
        </article>
        <div className={styles.navigation}>
          <Link href="/#projects">← Back to selected work</Link>
        </div>
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
