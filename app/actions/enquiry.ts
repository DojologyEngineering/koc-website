"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import {
  enquiryFromFormData,
  validateEnquiry,
  type EnquiryErrorKey,
  type EnquiryField,
} from "@/lib/enquiry-schema";
import { rateLimit } from "@/lib/rate-limit";

export type EnquiryState = {
  status: "idle" | "success" | "invalid" | "rateLimited" | "error";
  errors?: Partial<Record<EnquiryField, EnquiryErrorKey>>;
};

const LABELS: Record<string, string> = {
  products: "Product of interest",
  firstName: "First name",
  lastName: "Last name",
  company: "Company",
  country: "Country",
  email: "Work email",
  format: "Required format",
  quantity: "Estimated quantity",
  deliveryDate: "Target delivery date",
  packaging: "Packaging requirements",
  message: "Message",
};

export async function sendEnquiry(
  _previous: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // Honeypot: real people never see or fill this field. Pretend success for bots.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const { data, errors } = validateEnquiry(enquiryFromFormData(formData));
  if (!data) return { status: "invalid", errors };

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(ip)) return { status: "rateLimited" };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(
      "Enquiry not sent: RESEND_API_KEY, ENQUIRY_TO_EMAIL or ENQUIRY_FROM_EMAIL is missing.",
    );
    return { status: "error" };
  }

  const name = [data.firstName, data.lastName].filter(Boolean).join(" ");
  const text = Object.entries(LABELS)
    .map(([key, label]) => `${label}: ${data[key as keyof typeof data] || "-"}`)
    .join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((address) => address.trim()),
      replyTo: data.email,
      subject: `Website enquiry${data.company ? ` from ${data.company}` : name ? ` from ${name}` : ""}`,
      text,
    });
    if (error) {
      console.error("Resend error:", error.name, error.message);
      return { status: "error" };
    }
  } catch (err) {
    console.error("Enquiry send failed:", err);
    return { status: "error" };
  }

  return { status: "success" };
}
