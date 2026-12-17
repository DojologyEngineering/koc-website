import { notFound } from "next/navigation";

/** Unknown paths under a locale render the localised not-found page inside the site layout. */
export default function CatchAll() {
  notFound();
}
