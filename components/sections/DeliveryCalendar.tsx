"use client";

import { DateLib, DayPicker } from "react-day-picker";
import { enGB, km } from "react-day-picker/locale";

export type CalendarCopy = { previous: string; next: string };

/**
 * The calendar inside the delivery date popover, styled with the site's colours (no library
 * CSS). Loaded only when a visitor opens the field. Past days are disabled; a click on the
 * selected day clears it. The picked date comes back with its display text (15 March 2026,
 * or Khmer month names on the Khmer page; browsers have no built-in Khmer date format).
 */
export default function DeliveryCalendar({
  selected,
  onSelect,
  locale,
  copy,
}: {
  selected: Date | undefined;
  onSelect: (date: Date | undefined, text: string) => void;
  locale: string;
  copy: CalendarCopy;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dayPickerLocale = locale === "km" ? km : enGB;
  const dates = new DateLib({ locale: dayPickerLocale });

  return (
    <DayPicker
      mode="single"
      selected={selected}
      onSelect={(date) => onSelect(date, date ? dates.format(date, "d MMMM yyyy") : "")}
      defaultMonth={selected ?? today}
      startMonth={today}
      disabled={{ before: today }}
      locale={dayPickerLocale}
      weekStartsOn={1}
      autoFocus
      labels={{ labelPrevious: () => copy.previous, labelNext: () => copy.next }}
      classNames={{
        root: "relative text-ink",
        months: "relative",
        month: "flex flex-col gap-2",
        month_caption: "flex h-11 items-center pr-24 pl-1",
        caption_label: "text-[17px] font-medium tracking-[-0.01em]",
        nav: "absolute top-0 right-0 z-10 flex gap-1",
        button_previous: navButton,
        button_next: navButton,
        chevron: "size-4 fill-current",
        month_grid: "w-full border-collapse",
        weekdays: "",
        weekday: "h-8 text-[11px] font-semibold tracking-[0.12em] text-label uppercase",
        week: "",
        day: "p-0 text-center",
        day_button:
          "mx-auto grid h-11 w-full max-w-11 cursor-pointer place-items-center rounded-full text-[15px] tabular-nums transition-colors duration-200 hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-green-700",
        selected:
          "[&>button]:bg-green-700 [&>button]:font-semibold [&>button]:text-white [&>button]:hover:bg-green-700",
        today: "[&>button]:underline [&>button]:decoration-2 [&>button]:underline-offset-4",
        disabled: "[&>button]:cursor-default [&>button]:opacity-30 [&>button]:hover:bg-transparent",
        outside: "invisible",
      }}
    />
  );
}

const navButton =
  "grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-sand disabled:cursor-default disabled:opacity-25 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-green-700";
