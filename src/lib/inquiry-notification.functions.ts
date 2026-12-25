import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inquiryNoticeSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(25).regex(/^\+?[\d\s()-]+$/),
  email: z.union([z.email().max(254), z.literal("")]),
  audience: z.enum(["farm", "shopper", "wholesale"]),
  product_interest: z.enum([
    "Maziwa Mix",
    "Supalick",
    "Wholesale / bulk",
    "General product enquiry",
  ]),
  message: z.string().trim().min(3).max(1000),
});

export const sendInquiryNotification = createServerFn({ method: "POST" })
  .inputValidator((data) => inquiryNoticeSchema.parse(data))
  .handler(async ({ data }) => {
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const audienceLabels = {
      farm: "Farmer / livestock keeper",
      shopper: "Shopper",
      wholesale: "Retailer / wholesale partner",
    };
    const result = await notifyOwner(
      {
        subject: "New AfyaGold website enquiry",
        text: [
          "A new enquiry was sent through the AfyaGold website.",
          "",
          `Name: ${data.name}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email || "Not provided"}`,
          `Enquiry from: ${audienceLabels[data.audience]}`,
          `Product interest: ${data.product_interest}`,
          "",
          "Message:",
          data.message,
        ].join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `afyagold-inquiry-${data.id}`,
      },
    );

    // The workspace has no email event-log tool, so retain the documented send result for verification.
    console.log("owner notification", JSON.stringify(result));
    return { sent: result.sent };
  });