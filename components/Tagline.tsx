import { siteConfig } from "@/lib/siteConfig";
import styles from "./Tagline.module.css";

export default function Tagline() {
  return (
    <section className={styles.section} aria-label="Tagline">
      <div className="container">
        <p className={styles.tagline}>{siteConfig.tagline}</p>
      </div>
    </section>
  );
}
