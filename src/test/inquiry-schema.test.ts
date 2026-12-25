import { describe, expect, it } from "vitest";

import { inquirySchema } from "@/lib/inquiry-schema";

const validInquiry = {
  name: "Wanjiku N.",
  phone: "+254 719 829 299",
  email: "",
  audience: "farm",
  product_interest: "Maziwa Mix",
  message: "Please share the current product details.",
  website: "",
};

describe("AfyaGold pricing enquiry validation", () => {
  it("accepts a complete enquiry without an optional email", () => {
    expect(inquirySchema.safeParse(validInquiry).success).toBe(true);
  });

  it("requires a reachable phone number", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, phone: "" }).success).toBe(false);
  });

  it("accepts only the listed audiences and products", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, audience: "unknown" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...validInquiry, product_interest: "Unknown product" }).success).toBe(false);
  });

  it("rejects malformed optional email addresses and empty messages", () => {
    expect(inquirySchema.safeParse({ ...validInquiry, email: "not-an-email" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...validInquiry, message: "   " }).success).toBe(false);
  });
});