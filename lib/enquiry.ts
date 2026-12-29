import { site } from "@/content/site";

/** Today as YYYY-MM-DD in the visitor's own time zone. */
export function today() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

export type Enquiry = {
  name: string;
  phone: string;
  email?: string;
  occasion: string;
  date: string;
  city: string;
  packageInterest?: string;
  notes?: string;
};

export function enquiryMessage(enquiry: Enquiry, brandName: string = site.name) {
  const date = new Date(`${enquiry.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const lines = [
    `Hi ${brandName}, I would like to book a reel shoot.`,
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
  ];
  if (enquiry.email?.trim()) lines.push(`Email: ${enquiry.email.trim()}`);
  if (enquiry.packageInterest?.trim()) lines.push(`Package: ${enquiry.packageInterest.trim()}`);
  lines.push(`Function: ${enquiry.occasion}`);
  lines.push(`Date: ${date}`);
  lines.push(`City: ${enquiry.city}`);
  if (enquiry.notes?.trim()) lines.push(`Notes: ${enquiry.notes.trim()}`);
  return lines.join("\n");
}
