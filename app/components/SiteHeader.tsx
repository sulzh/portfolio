import Image from "next/image";
import styles from "../portfolio.module.css";

export default function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={styles.header}>
        <a href={home ? "#top" : "/"} className={styles.wordmark}>
          <Image
            src="/avatar.webp"
            alt="avatar"
            width={48}
            height={48}
            sizes="(max-width: 767px) 40px, 48px"
            className={styles.avatar}
          />
          <span className={styles.wordmarkName}>Andrii Sulzhyk</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href={`${home ? "" : "/"}#skills`}>Skills</a>
          <a href={`${home ? "" : "/"}#about`}>About</a>
          <a href={`${home ? "" : "/"}#projects`}>Work</a>
          <a href="#contact">
            Let’s talk <span>↗</span>
          </a>
        </nav>
      </header>
    </>
  );
}
