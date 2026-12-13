import { siteConfig } from "@/lib/siteConfig";
import { TOAST_ID } from "./CardScript";
import { ShareIcon } from "./Icons";
import styles from "./ShareButton.module.css";

/** Behaviour is attached by <CardScript /> (data-card-action="share"). */
export default function ShareButton() {
  return (
    <>
      <button type="button" className="btn btn-outline" data-card-action="share">
        <ShareIcon />
        {siteConfig.card.shareLabel}
      </button>
      <div className={styles.toastRegion} role="status" aria-live="polite">
        <p id={TOAST_ID} className={styles.toast} hidden />
      </div>
    </>
  );
}
