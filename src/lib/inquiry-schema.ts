import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number is too long.")
    .regex(/^\+?[\d\s()-]+$/, "Please enter a valid phone number."),
  email: z.union([z.email("Please enter a valid email address."), z.literal("")]).optional(),
  audience: z.enum(["farm", "shopper", "wholesale"]),
  product_interest: z.enum([
    "Maziwa Mix",
    "Supalick",
    "Wholesale / bulk",
    "General product enquiry",
  ]),
  message: z.string().trim().min(3, "Please tell us a little about your enquiry.").max(1000, "Message is too long."),
  website: z.string().max(200).optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;