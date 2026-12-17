import * as z from "zod/mini";

/**
 * Enquiry form schema, shared by the client (inline validation) and the
 * server action. Error messages are message keys under enquiry.errors.
 * Uses zod/mini to keep the client bundle small.
 */
const optional = (max: number) =>
  z.string().check(z.trim(), z.maxLength(max, { error: "tooLong" }));

export const enquirySchema = z.object({
  firstName: optional(100),
  lastName: optional(100),
  company: optional(200),
  country: optional(100),
  email: z.pipe(
    z
      .string()
      .check(
        z.trim(),
        z.minLength(1, { error: "emailRequired" }),
        z.maxLength(254, { error: "tooLong" }),
      ),
    z.email({ error: "emailInvalid" }),
  ),
  format: optional(200),
  quantity: optional(200),
  deliveryDate: optional(100),
  packaging: optional(300),
  message: optional(5000),
  products: optional(200),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrorKey = "emailRequired" | "emailInvalid" | "tooLong";

export const ENQUIRY_FIELDS = Object.keys(enquirySchema.shape) as EnquiryField[];

/** Turns FormData into a plain object with only the known fields. */
export function enquiryFromFormData(formData: FormData) {
  return Object.fromEntries(
    ENQUIRY_FIELDS.map((field) => [field, String(formData.get(field) ?? "")]),
  );
}

/** First error key per field, or null when valid. */
export function validateEnquiry(input: Record<string, string>) {
  const result = enquirySchema.safeParse(input);
  if (result.success) return { data: result.data, errors: null };
  const errors: Partial<Record<EnquiryField, EnquiryErrorKey>> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField;
    if (!errors[field]) errors[field] = issue.message as EnquiryErrorKey;
  }
  return { data: null, errors };
}
