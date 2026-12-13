import { siteConfig } from "@/lib/siteConfig";
import styles from "./Header.module.css";

export default function Header() {
  const { person, header } = siteConfig;
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.monogram} aria-hidden="true">
            {person.monogram}
          </span>
          <div>
            <p className={styles.name}>{person.name}</p>
            <p className={styles.title}>{person.title}</p>
          </div>
        </div>
        <p className={styles.label}>{header.label}</p>
      </div>
    </header>
  );
}
