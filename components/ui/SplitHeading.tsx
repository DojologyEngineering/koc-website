import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Section heading in the design's "light + bold" pairing: weight 300 overall,
 * key phrase at 600 (marked with <b> in the message, rendered via richTags).
 * Default size is the H2 scale: 32px on phones up to 60px at 1440px.
 */
export function SplitHeading({
  as: Tag = "h2",
  className,
  children,
  ...props
}: {
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  children: ReactNode;
} & Record<`data-${string}`, string | undefined>) {
  return (
    <Tag
      className={clsx(
        "m-0 font-light",
        className ?? "text-h2 leading-[1.08] tracking-h2 lg:leading-[1.02]",
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
