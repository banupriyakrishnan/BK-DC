import { siteConfig } from "@/lib/siteConfig";
import { buildVCard } from "@/lib/vcard";
import { initCard, type CardScriptConfig } from "@/lib/cardScript";

export const TOAST_ID = "card-toast";

/**
 * Inlines the tiny vanilla script that powers Save Contact and Share.
 * The vCard is generated at build time and embedded as data.
 * id="card-actions" tells scripts/strip-runtime.mjs to keep this script.
 */
export default function CardScript() {
  const { card, seo, url } = siteConfig;
  const config: CardScriptConfig = {
    vcard: buildVCard(),
    vcardFileName: card.vcardFileName,
    share: { title: seo.title, text: card.shareText, url },
    copiedText: card.copiedToast,
    toastId: TOAST_ID,
  };
  const code = `(${initCard.toString()})(${JSON.stringify(config)});`.replace(/</g, "\\u003c");
  return <script id="card-actions" dangerouslySetInnerHTML={{ __html: code }} />;
}
