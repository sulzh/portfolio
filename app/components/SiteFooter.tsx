import { profile } from "@/lib/content";
import styles from "../portfolio.module.css";

export default function SiteFooter() {
  return (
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
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
