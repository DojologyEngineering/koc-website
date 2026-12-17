import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

/** Small uppercase "eyebrow" label: 11px, weight 600, 0.2em tracking. */
export function SectionLabel({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={clsx("text-eyebrow uppercase", className)} {...props} />;
}
