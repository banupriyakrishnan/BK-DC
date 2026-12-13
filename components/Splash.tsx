import { siteConfig } from "@/lib/siteConfig";
import styles from "./Splash.module.css";

/**
 * Opening page: a short branded intro that slides away on its own (pure CSS animation).
 * The inline script runs before the splash is parsed so it can:
 *  - skip it for the rest of the browser session once it has been seen, and
 *  - let a tap/click dismiss it early.
 * It is decorative (aria-hidden) and never blocks keyboard or screen-reader access.
 */
const initScript = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("bk-splash")){d.setAttribute("data-splash-seen","");return}sessionStorage.setItem("bk-splash","1")}catch(e){}document.addEventListener("click",function f(e){var s=document.getElementById("splash");if(s&&s.contains(e.target)){d.setAttribute("data-splash-skip","");document.removeEventListener("click",f)}})})();`;

export default function Splash() {
  const { person, splash } = siteConfig;
  if (!splash.enabled) return null;
  return (
    <>
      <script id="splash-init" dangerouslySetInnerHTML={{ __html: initScript }} />
      <div id="splash" className={styles.splash} aria-hidden="true">
        <div className={styles.content}>
          <span className={styles.monogram}>{person.monogram}</span>
          <p className={styles.name}>{person.name}</p>
          <span className={styles.rule} />
          <p className={styles.title}>{person.title}</p>
        </div>
        <p className={styles.hint}>{splash.skipHint}</p>
      </div>
    </>
  );
}
