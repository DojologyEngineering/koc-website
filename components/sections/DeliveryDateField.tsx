"use client";

import clsx from "clsx";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { CalendarCopy } from "./DeliveryCalendar";

// The calendar (react-day-picker) downloads only when a visitor opens the field.
const DeliveryCalendar = lazy(() => import("./DeliveryCalendar"));

/** 2026-03-15 for the form data (local date, no time zone shift). */
function toIso(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * Target delivery date: looks like the other fields (floating label, underline) and opens a
 * calendar in the site's style: a bottom sheet on phones (full width, large tap targets), a
 * popover under the field from sm. Submits the date as YYYY-MM-DD in a hidden input. Closes on a
 * pick, Escape or a click outside; a form reset clears it.
 */
export function DeliveryDateField({
  id,
  name,
  label,
  locale,
  copy,
  className,
}: {
  id: string;
  name: string;
  label: string;
  locale: string;
  copy: CalendarCopy;
  className: string;
}) {
  const [date, setDate] = useState<Date>();
  const [shown, setShown] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverId = `${id}-calendar`;

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    const clear = () => {
      setDate(undefined);
      setShown("");
    };
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const raised = open || Boolean(date);

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={date ? toIso(date) : ""} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        onClick={() => setOpen((current) => !current)}
        className={clsx(className, "flex min-h-[60px] cursor-pointer items-end text-left")}
      >
        <span className="min-w-0 flex-1">{shown || " "}</span>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={clsx(
            "mb-0.5 size-5 flex-none transition-colors duration-300",
            open ? "text-green-700" : "text-label",
          )}
        >
          <rect
            x="3.5"
            y="5"
            width="17"
            height="15.5"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <label
        htmlFor={id}
        className={clsx(
          "pointer-events-none absolute left-0 transition-all duration-300 ease-soft",
          raised
            ? "top-0 text-[11px] tracking-[0.16em] text-green-600 uppercase"
            : "top-[22px] text-base text-label",
        )}
      >
        {label}
      </label>

      {open && (
        <>
          {/* Phones: dim the page behind the sheet; a tap on it closes the sheet. */}
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-ink/35 transition-opacity duration-300 sm:hidden starting:opacity-0"
          />
          <div
            id={popoverId}
            role="dialog"
            aria-label={label}
            className={clsx(
              "fixed inset-x-0 bottom-0 z-[61] rounded-t-2xl bg-card px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-16px_40px_-12px_rgb(46_38_35/0.3)]",
              "transition-[opacity,translate] duration-300 ease-soft starting:translate-y-6 starting:opacity-0",
              "sm:absolute sm:inset-x-auto sm:top-full sm:bottom-auto sm:left-0 sm:z-30 sm:mt-2 sm:w-[22rem] sm:rounded sm:border sm:border-line-soft sm:p-4 sm:shadow-[0_24px_48px_-20px_rgb(46_38_35/0.35)] sm:starting:translate-y-0",
            )}
          >
            <div className="mx-auto max-w-md sm:max-w-none">
              {/* Phones: a handle and the field name, so the sheet says what it is for. */}
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden"
              />
              <p className="mb-1 px-1 text-[11px] tracking-[0.16em] text-green-600 uppercase sm:hidden">
                {label}
              </p>
              <Suspense fallback={<div className="h-[21rem]" />}>
                <DeliveryCalendar
                  selected={date}
                  onSelect={(picked, text) => {
                    setDate(picked);
                    setShown(text);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  locale={locale}
                  copy={copy}
                />
              </Suspense>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
