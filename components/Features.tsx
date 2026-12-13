import { siteConfig } from "@/lib/siteConfig";
import { CheckIcon } from "./Icons";
import styles from "./Features.module.css";

export default function Features() {
  const { features } = siteConfig;
  return (
    <section className={styles.section} aria-labelledby="features-heading">
      <div className="container">
        <h2 id="features-heading" className="section-title">
          {features.heading}
        </h2>
        <ul className={styles.grid}>
          {features.items.map((item) => (
            <li key={item.title} className={styles.item}>
              <span className={styles.icon}>
                <CheckIcon size={18} />
              </span>
              <div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.text}>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
