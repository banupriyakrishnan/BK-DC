import { siteConfig } from "@/lib/siteConfig";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import HeroVisual from "./HeroVisual";
import styles from "./Hero.module.css";

export default function Hero() {
  const { hero, contact } = siteConfig;
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-heading" className={styles.heading}>
            {hero.heading}
          </h1>
          <p className={styles.lead}>{hero.paragraph}</p>
          <div className={styles.actions}>
            <a className="btn btn-primary btn-lg" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {hero.primaryCta}
              <span className="visually-hidden"> (opens WhatsApp)</span>
            </a>
            <a className="btn btn-outline btn-lg" href={contact.telHref}>
              <PhoneIcon />
              {hero.secondaryCta}
            </a>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
