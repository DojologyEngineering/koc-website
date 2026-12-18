"use client";

import clsx from "clsx";
import {
  useActionState,
  useEffect,
  useRef,
  useState,
  startTransition,
  type FormEvent,
} from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import {
  enquiryFromFormData,
  validateEnquiry,
  type EnquiryErrorKey,
  type EnquiryField,
} from "@/lib/enquiry-schema";
import type { CalendarCopy } from "./DeliveryCalendar";
import { DeliveryDateField } from "./DeliveryDateField";

export type EnquiryCopy = {
  productsLegend: string;
  chips: string[];
  fields: Record<
    | "firstName"
    | "lastName"
    | "company"
    | "country"
    | "email"
    | "format"
    | "quantity"
    | "deliveryDate"
    | "packaging"
    | "message",
    string
  >;
  submit: string;
  sending: string;
  honeypot: string;
  errors: Record<EnquiryErrorKey, string>;
  status: Record<"success" | "invalid" | "rateLimited" | "error", string>;
  calendar: CalendarCopy;
  /** Page language, for the calendar's month and day names. */
  locale: string;
};

type FieldDef = {
  name: keyof EnquiryCopy["fields"];
  type?: "text" | "email";
  autoComplete?: string;
  full?: boolean;
  textarea?: boolean;
  required?: boolean;
};

// Order and layout from the design.
const FIELDS: FieldDef[] = [
  { name: "firstName", autoComplete: "given-name" },
  { name: "lastName", autoComplete: "family-name" },
  { name: "company", autoComplete: "organization" },
  { name: "country", autoComplete: "country-name" },
  { name: "email", type: "email", autoComplete: "email", full: true, required: true },
  { name: "format" },
  { name: "quantity" },
  // Rendered as DeliveryDateField: a calendar in the site's style.
  { name: "deliveryDate" },
  { name: "packaging" },
  { name: "message", textarea: true, full: true },
];

const initialState: EnquiryState = { status: "idle" };
/** How long the success note shows; matches --animate-sent-pop in globals.css. */
const SENT_NOTE_MS = 5500;

/** Floating label: sits in the field, moves up and shrinks when focused or filled. */
const labelClass = clsx(
  "pointer-events-none absolute top-[22px] left-0 text-base text-label transition-all duration-300 ease-soft",
  "peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-[0.16em] peer-focus:text-green-600 peer-focus:uppercase",
  "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.16em] peer-[:not(:placeholder-shown)]:text-green-600 peer-[:not(:placeholder-shown)]:uppercase",
);

// 16px on phones so iOS Safari does not zoom on focus; 17px from lg as designed.
const inputClass = clsx(
  "peer block w-full rounded-none border-0 border-b border-line-input bg-transparent pt-[22px] pb-2.5 text-base text-ink transition-[border-color,box-shadow] duration-300 outline-none lg:text-[17px]",
  "focus:border-green-700 focus:shadow-[0_1px_0_0_#035C29]",
  "aria-[invalid=true]:border-ink",
);

export function EnquiryForm({ copy }: { copy: EnquiryCopy }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [clientErrors, setClientErrors] = useState<Partial<Record<EnquiryField, EnquiryErrorKey>>>(
    {},
  );
  const [state, formAction, isPending] = useActionState(
    async (previous: EnquiryState, formData: FormData) => {
      const result = await sendEnquiry(previous, formData);
      // Clear the form after a successful send.
      if (result.status === "success") {
        formRef.current?.reset();
        setSelected([]);
      }
      return result;
    },
    initialState,
  );

  const errors =
    state.status === "invalid" && state.errors
      ? { ...state.errors, ...clientErrors }
      : clientErrors;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const { errors: found } = validateEnquiry(enquiryFromFormData(formData));
    setClientErrors(found ?? {});
    if (found) {
      const first = FIELDS.find((f) => found[f.name]);
      if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }
    // Submitting manually keeps the fields filled if the server reports an error.
    startTransition(() => formAction(formData));
  };

  const toggle = (chip: string) =>
    setSelected((current) =>
      current.includes(chip) ? current.filter((c) => c !== chip) : [...current, chip],
    );

  // The success note pops in, then disappears after 5.5 seconds (a timer, so it also goes
  // with reduced motion, where the animation is off). Error notes stay until the next send.
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const sent = state.status === "success";
  useEffect(() => {
    if (!sent) return;
    const timer = window.setTimeout(() => setDismissed(state), SENT_NOTE_MS);
    return () => window.clearTimeout(timer);
  }, [sent, state]);
  const statusMessage =
    state.status !== "idle" && !isPending && state !== dismissed ? copy.status[state.status] : "";

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="relative min-w-0 rounded bg-card p-6 sm:p-8 lg:p-[clamp(28px,4vw,56px)]"
    >
      <fieldset className="mb-10">
        <legend className="mb-[18px] text-eyebrow text-ink uppercase">{copy.productsLegend}</legend>
        <div className="flex flex-wrap gap-2.5">
          {copy.chips.map((chip) => {
            const on = selected.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(chip)}
                className={clsx(
                  "min-h-11 cursor-pointer rounded-full border px-[18px] text-sm transition-colors duration-300",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700",
                  on
                    ? "border-green-700 bg-green-700 text-white"
                    : "border-line-input bg-transparent text-ink hover:border-green-700",
                )}
              >
                {chip}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="products" value={selected.join(", ")} />
      </fieldset>

      <div className="grid grid-cols-1 gap-x-7 gap-y-[30px] sm:grid-cols-2">
        {FIELDS.map((field) => {
          const id = `enquiry-${field.name}`;
          const errorKey = errors[field.name];
          const common = {
            id,
            name: field.name,
            placeholder: " ",
            required: field.required,
            "aria-required": field.required || undefined,
            "aria-invalid": errorKey ? true : undefined,
            "aria-describedby": errorKey ? `${id}-error` : undefined,
          };
          return (
            <div key={field.name} className={clsx("relative", field.full && "sm:col-span-2")}>
              {field.name === "deliveryDate" ? (
                <DeliveryDateField
                  id={id}
                  name={field.name}
                  label={copy.fields[field.name]}
                  locale={copy.locale}
                  copy={copy.calendar}
                  className={inputClass}
                />
              ) : field.textarea ? (
                <textarea {...common} rows={3} className={clsx(inputClass, "min-h-24 resize-y")} />
              ) : (
                <input
                  {...common}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  className={inputClass}
                />
              )}
              {field.name !== "deliveryDate" && (
                <label htmlFor={id} className={labelClass}>
                  {copy.fields[field.name]}
                </label>
              )}
              {errorKey && (
                <p
                  id={`${id}-error`}
                  className="mt-2 flex items-start gap-1.5 text-[13px] font-semibold text-ink"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="mt-0.5 flex-none"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M8 4.5v4.2M8 11v.01"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  {copy.errors[errorKey]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 size-px overflow-hidden opacity-0 [clip-path:inset(50%)]"
      >
        <label>
          {copy.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className={clsx(
          "lift mt-10 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3.5 rounded-full bg-green-700 px-[30px] py-[18px] text-[15px] font-semibold text-white sm:w-auto",
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700",
          "disabled:cursor-wait disabled:opacity-80",
        )}
      >
        {isPending ? copy.sending : copy.submit} <span aria-hidden="true">→</span>
      </button>

      <p
        role={state.status === "success" ? "status" : "alert"}
        aria-live={state.status === "success" ? "polite" : "assertive"}
        className={clsx(
          "text-[15px]",
          statusMessage && "mt-6",
          sent ? "text-green-700" : "font-semibold text-ink",
        )}
      >
        {statusMessage && sent ? (
          <span className="inline-block origin-left animate-sent-pop motion-reduce:animate-sent-fade">
            {statusMessage}
          </span>
        ) : (
          statusMessage
        )}
      </p>
    </form>
  );
}
