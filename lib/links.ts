import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/utils";

/**
 * Builds a WhatsApp link with a prefilled message. Until a real number is set
 * it opens WhatsApp's contact picker instead of a dead link.
 */
export function whatsappLink(
  message: string = site.whatsappMessage,
  phone: string = site.whatsapp,
) {
  const digits = !phone || isPlaceholder(phone) ? "" : phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function siteUrl(url: string = site.url) {
  return !url || isPlaceholder(url) ? "http://localhost:3000" : url.replace(/\/+$/, "");
}

export function emailLink(email: string) {
  const clean = email?.trim();
  if (!clean || isPlaceholder(clean)) return null;
  return `mailto:${clean}`;
}

export function telLink(phone: string) {
  const clean = phone?.trim();
  if (!clean || isPlaceholder(clean)) return null;
  const normalized = clean.replace(/[^\d+]/g, "");
  return normalized ? `tel:${normalized}` : null;
}

export function externalLink(url: string) {
  const clean = url?.trim();
  if (!clean || isPlaceholder(clean)) return null;
  return clean;
}
