/**
 * Single source of truth for every piece of content on the card.
 * Edit text, phone, email and URLs here — components only read from this file.
 */

/** Public URL of the deployed site. Used for the QR code, canonical URL, OG tags and Share. */
export const SITE_URL = "https://banupriya-card.vercel.app";

const phoneDigits = "918056862946"; // country code + number, digits only
const whatsappMessage = "Hi Banupriya, I'd like a website for my shop.";
const email = "bbabieunab@gmail.com";
const emailSubject = "Website enquiry";

export const siteConfig = {
  url: SITE_URL,
  locale: "en_IN",
  themeColor: "#2B0914",

  person: {
    name: "Banupriya Krishnan",
    firstName: "Banupriya",
    lastName: "Krishnan",
    monogram: "BK",
    title: "Professional Website Developer",
    shortTitle: "Website Developer",
  },

  seo: {
    title: "Banupriya Krishnan — Professional Website Developer",
    description:
      "Modern, mobile-friendly websites for shops and small businesses. Reach more customers online with a website that builds trust and brings in more sales.",
    ogImageAlt: "Banupriya Krishnan — Professional Website Developer",
  },

  /** Opening page shown once per visit (skipped for reduced-motion users). */
  splash: {
    enabled: true,
    skipHint: "Tap to continue",
  },

  header: {
    label: "Web Design Services",
  },

  hero: {
    eyebrow: "Take your shop online",
    heading: "A modern, mobile-friendly website for your business",
    paragraph:
      "Reach more customers online with a website that builds trust and brings in more sales.",
    primaryCta: "Chat on WhatsApp",
    secondaryCta: "Call Now",
    /** Decorative phone illustration next to the hero (hidden from screen readers). */
    mockup: {
      shopName: "Your Shop",
      bannerTitle: "New arrivals",
      bannerText: "Fresh stock every week",
      productsLabel: "Products",
      orderCta: "Order on WhatsApp",
      location: "Find us on Google Maps",
      chip: "Mobile-friendly",
      notificationTitle: "New WhatsApp enquiry",
      notificationText: "Hi, is this available today?",
    },
  },

  features: {
    heading: "What you get",
    items: [
      { title: "Modern & attractive design", text: "Clean look that suits your brand" },
      { title: "Works perfectly on mobile", text: "Looks great on every phone" },
      { title: "Products, prices & offers", text: "Showcase everything you sell" },
      { title: "WhatsApp & call buttons", text: "Customers reach you in one tap" },
      { title: "Google Maps location", text: "Easy to find your shop" },
      { title: "Quick delivery & full support", text: "Fast setup, ongoing help" },
    ],
  },

  tagline: "More customers. More trust. More sales.",

  contact: {
    heading: "Get in touch",
    phoneLabel: "Call / WhatsApp",
    phoneDisplay: "8056862946",
    phoneE164: `+${phoneDigits}`,
    telHref: `tel:+${phoneDigits}`,
    whatsappHref: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`,
    emailLabel: "Email",
    email,
    mailtoHref: `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`,
  },

  card: {
    heading: "Save or share this card",
    saveLabel: "Save Contact",
    shareLabel: "Share",
    copiedToast: "Link copied",
    /**
     * What the QR code opens when scanned:
     *  "whatsapp" → a WhatsApp chat with the pre-filled message (works without hosting)
     *  "site"     → this card's URL (SITE_URL above — only once the site is deployed there)
     */
    qrTarget: "whatsapp" as "whatsapp" | "site",
    qrHeading: { whatsapp: "Scan to chat on WhatsApp", site: "Scan to open this card" },
    qrCaption: "Point your phone camera at the code",
    whatsappCta: "Chat on WhatsApp",
    vcardFileName: "banupriya-krishnan.vcf",
    shareText: "Banupriya Krishnan — Professional Website Developer",
  },

  footer: {
    line: "Let's grow your business together.",
    signature: "— Banupriya Krishnan, Website Developer",
  },

  floatingWhatsappLabel: "Chat with Banupriya on WhatsApp",
} as const;

export type SiteConfig = typeof siteConfig;
