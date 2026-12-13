import { siteConfig } from "./siteConfig";

/** Escape text per RFC 6350 (backslash, comma, semicolon, newline). */
function esc(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\r?\n/g, "\\n");
}

/** Build a vCard 3.0 string (widest support across iOS and Android contacts apps). */
export function buildVCard(): string {
  const { person, contact, url } = siteConfig;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(person.lastName)};${esc(person.firstName)};;;`,
    `FN:${esc(person.name)}`,
    `TITLE:${esc(person.title)}`,
    `TEL;TYPE=CELL,VOICE:${contact.phoneE164}`,
    `EMAIL;TYPE=INTERNET:${contact.email}`,
    `URL:${url}`,
    "END:VCARD",
  ];
  return lines.join("\r\n") + "\r\n";
}
