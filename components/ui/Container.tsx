import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

/** Content container: max 1400px, 20px side padding on phones, 40px from md, 64px from xl. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={clsx("mx-auto w-full max-w-[1400px] px-5 md:px-10 xl:px-16", className)}
      {...props}
    />
  );
}
