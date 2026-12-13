import { siteConfig } from "@/lib/siteConfig";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import SaveContactButton from "./SaveContactButton";
import ShareButton from "./ShareButton";
import QRCode from "./QRCode";
import styles from "./ContactBand.module.css";

export default function ContactBand() {
  const { contact, card, url } = siteConfig;
  const qrValue = card.qrTarget === "site" ? url : contact.whatsappHref;
  const qrHeading = card.qrHeading[card.qrTarget];
  return (
    <section id="contact" className={styles.band} aria-labelledby="contact-heading">
      <div className={`container ${styles.grid}`}>
        <div>
          <h2 id="contact-heading" className="section-title">
            {contact.heading}
          </h2>

          <ul className={styles.list}>
            <li className={styles.row}>
              <span className={styles.icon}>
                <PhoneIcon />
              </span>
              <div className={styles.rowBody}>
                <p className={styles.label}>{contact.phoneLabel}</p>
                <a className={styles.value} href={contact.telHref}>
                  {contact.phoneDisplay}
                </a>
              </div>
              <a
                className={styles.iconLink}
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${contact.phoneDisplay} (opens WhatsApp)`}
              >
                <WhatsAppIcon />
              </a>
            </li>
            <li className={styles.row}>
              <span className={styles.icon}>
                <MailIcon />
              </span>
              <div className={styles.rowBody}>
                <p className={styles.label}>{contact.emailLabel}</p>
                <a className={styles.value} href={contact.mailtoHref}>
                  {contact.email}
                </a>
              </div>
            </li>
          </ul>

          <a
            className={`btn btn-primary ${styles.whatsappCta}`}
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            {card.whatsappCta}
            <span className="visually-hidden"> (opens WhatsApp)</span>
          </a>

          <div className={styles.actions}>
            <SaveContactButton />
            <ShareButton />
          </div>
        </div>

        <figure className={styles.qr}>
          <div className={styles.qrFrame}>
            <QRCode value={qrValue} size={200} title={qrHeading} />
          </div>
          <figcaption>
            <span className={styles.qrHeading}>{qrHeading}</span>
            <span className={styles.qrCaption}>{card.qrCaption}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
