import { siteConfig } from "@/lib/siteConfig";
import styles from "./Footer.module.css";

export default function Footer() {
  const { footer, person } = siteConfig;
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.monogram} aria-hidden="true">
          {person.monogram}
        </span>
        <div className={styles.text}>
          <p className={styles.line}>{footer.line}</p>
          <p className={styles.signature}>{footer.signature}</p>
        </div>
      </div>
    </footer>
  );
}
