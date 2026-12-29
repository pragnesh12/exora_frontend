import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { today, type Enquiry } from "@/lib/enquiry";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Use a shorter name."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone number.")
    .regex(/^\+?[\d\s()-]+$/, "Enter a phone number using digits only.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Enter a full phone number, at least 10 digits."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(120, "Use a shorter email address.")
    .optional()
    .or(z.literal("")),
  occasion: z.string().trim().min(1, "Choose your function.").max(80),
  date: z
    .string()
    .min(1, "Choose a date. A tentative one is fine.")
    .refine((value) => value >= today(), "Choose today or a later date."),
  city: z.string().trim().min(2, "Enter the city.").max(80, "Use a shorter city name."),
  packageInterest: z.string().trim().max(80).optional().or(z.literal("")),
  notes: z.string().trim().max(500, "Keep notes under 500 characters.").optional().or(z.literal("")),
}) satisfies z.ZodType<Enquiry>;

/** Kept in its own file so Zod only loads when someone starts the form. */
export const enquiryResolver = zodResolver(enquirySchema);
