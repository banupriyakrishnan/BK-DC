import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Tagline from "@/components/Tagline";
import ContactBand from "@/components/ContactBand";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CardScript from "@/components/CardScript";
import Splash from "@/components/Splash";
import { siteConfig } from "@/lib/siteConfig";

function jsonLd() {
  const { person, contact, url, seo } = siteConfig;
  const personNode = {
    "@type": "Person",
    "@id": `${url}/#person`,
    name: person.name,
    jobTitle: person.title,
    telephone: contact.phoneE164,
    email: `mailto:${contact.email}`,
    url,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "ProfessionalService",
        "@id": `${url}/#business`,
        name: `${person.name} — Web Design Services`,
        description: seo.description,
        url,
        image: `${url}/opengraph-image`,
        telephone: contact.phoneE164,
        email: contact.email,
        areaServed: { "@type": "Country", name: "India" },
        founder: { "@id": `${url}/#person` },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contact.phoneE164,
          email: contact.email,
          contactType: "sales",
        },
      },
    ],
  };
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Splash />
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <Tagline />
        <ContactBand />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <CardScript />
      <script
        type="application/ld+json"
        // Static, trusted content from siteConfig; "<" escaped to prevent breaking out of the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
