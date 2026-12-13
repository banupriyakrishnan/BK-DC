import { siteConfig } from "@/lib/siteConfig";
import { ContactCardIcon } from "./Icons";

/** Behaviour is attached by <CardScript /> (data-card-action="save"). */
export default function SaveContactButton() {
  return (
    <button type="button" className="btn btn-outline" data-card-action="save">
      <ContactCardIcon />
      {siteConfig.card.saveLabel}
    </button>
  );
}
