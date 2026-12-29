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
  occasion: string;
  date: string;
  city: string;
};

export function enquiryMessage(enquiry: Enquiry) {
  const date = new Date(`${enquiry.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return [
    `Hi ${site.name}, I would like to book a reel shoot.`,
    "",
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    `Function: ${enquiry.occasion}`,
    `Date: ${date}`,
    `City: ${enquiry.city}`,
  ].join("\n");
}
