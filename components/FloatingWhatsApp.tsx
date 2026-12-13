import { siteConfig } from "@/lib/siteConfig";
import { WhatsAppIcon } from "./Icons";
import styles from "./FloatingWhatsApp.module.css";

/** Plain link — no client JS needed. Shown on mobile only (CSS). */
export default function FloatingWhatsApp() {
  return (
    <a
      className={styles.fab}
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={siteConfig.floatingWhatsappLabel}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
