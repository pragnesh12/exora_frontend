import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/utils";

/**
 * Builds a WhatsApp link with a prefilled message. Until a real number is set
 * in content/site.ts it opens WhatsApp's contact picker instead of a dead link.
 */
export function whatsappLink(message: string = site.whatsappMessage) {
  const digits = isPlaceholder(site.whatsapp)
    ? ""
    : site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function siteUrl() {
  return isPlaceholder(site.url) ? "http://localhost:3000" : site.url;
}
