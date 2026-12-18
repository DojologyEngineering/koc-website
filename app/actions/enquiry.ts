"use server";

import { headers } from "next/headers";
import {
  enquiryFromFormData,
  validateEnquiry,
  type EnquiryErrorKey,
  type EnquiryField,
} from "@/lib/enquiry-schema";
import { rateLimit } from "@/lib/rate-limit";
import { enquiryMessages } from "@/lib/enquiry-telegram";
import { sendTelegramMessage } from "@/lib/telegram";

export type EnquiryState = {
  status: "idle" | "success" | "invalid" | "rateLimited" | "error";
  errors?: Partial<Record<EnquiryField, EnquiryErrorKey>>;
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

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatIds = (process.env.TELEGRAM_CHAT_ID ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  if (!token || chatIds.length === 0) {
    console.error("Enquiry not sent: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing.");
    return { status: "error" };
  }

  const messages = enquiryMessages(data);
  // Every chat gets the whole enquiry, in order. One chat receiving it counts as sent.
  const results = await Promise.allSettled(
    chatIds.map(async (chatId) => {
      for (const message of messages) await sendTelegramMessage({ token, chatId, ...message });
    }),
  );
  results.forEach((result, i) => {
    if (result.status === "rejected") {
      console.error(`Enquiry not delivered to Telegram chat ${chatIds[i]}:`, result.reason);
    }
  });
  if (!results.some((result) => result.status === "fulfilled")) return { status: "error" };

  return { status: "success" };
}
