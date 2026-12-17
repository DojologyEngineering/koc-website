import type { ReactNode } from "react";

/**
 * Tags used inside messages for the design's "light + bold" headings.
 * <b> is the key phrase at weight 600; <em> is the company statement's
 * green phrase at weight 500.
 */
export const richTags = {
  b: (chunks: ReactNode) => <span className="font-semibold">{chunks}</span>,
  em: (chunks: ReactNode) => <span className="font-medium text-green-700">{chunks}</span>,
};
