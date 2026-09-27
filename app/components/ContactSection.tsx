import ContactForm from "../ContactForm";
import { profile } from "@/lib/content";
import styles from "../portfolio.module.css";

export default function ContactSection() {
  return (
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
        <ContactForm />
      </div>
    </section>
  );
}
