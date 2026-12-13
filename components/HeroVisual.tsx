import { siteConfig } from "@/lib/siteConfig";
import { CheckIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import styles from "./HeroVisual.module.css";

/**
 * Decorative illustration: a shop website on a phone, built from HTML/CSS
 * (no images, no JS). Hidden from assistive tech — the hero text carries the message.
 */
export default function HeroVisual() {
  const m = siteConfig.hero.mockup;
  return (
    <div className={styles.stage} aria-hidden="true">
      <span className={`${styles.ring} ${styles.ringLg}`} />
      <span className={`${styles.ring} ${styles.ringSm}`} />

      <div className={styles.phone}>
        <div className={styles.screen}>
          <span className={styles.notch} />

          <div className={styles.siteBar}>
            <span className={styles.logo} />
            <span className={styles.shopName}>{m.shopName}</span>
            <span className={styles.menu}>
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className={styles.banner}>
            <span className={styles.bannerTitle}>{m.bannerTitle}</span>
            <span className={styles.bannerText}>{m.bannerText}</span>
            <span className={styles.bannerBtn} />
          </div>

          <span className={styles.label}>{m.productsLabel}</span>
          <div className={styles.products}>
            {["a", "b", "c", "d"].map((k) => (
              <div key={k} className={styles.product}>
                <span className={`${styles.thumb} ${styles[`thumb_${k}`]}`} />
                <span className={styles.line} />
                <span className={`${styles.line} ${styles.lineShort}`} />
              </div>
            ))}
          </div>

          <span className={styles.orderBtn}>
            <WhatsAppIcon size={13} />
            {m.orderCta}
          </span>
          <span className={styles.location}>
            <MapPinIcon size={13} />
            {m.location}
          </span>
        </div>
      </div>

      <div className={styles.chip}>
        <span className={styles.chipIcon}>
          <CheckIcon size={12} />
        </span>
        {m.chip}
      </div>

      <div className={styles.toast}>
        <span className={styles.toastIcon}>
          <WhatsAppIcon size={18} />
        </span>
        <span>
          <strong>{m.notificationTitle}</strong>
          <span>{m.notificationText}</span>
        </span>
      </div>
    </div>
  );
}
