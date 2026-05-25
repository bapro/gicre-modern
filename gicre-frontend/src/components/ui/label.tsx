"use client";

import * as React from "react";
import { Label as LabelPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        // BASE
        "absolute left-3 px-1 rounded-md select-none pointer-events-none",

        // BACKGROUND (IMPORTANT FOR READABILITY)
        "absolute left-3 rounded-md bg-white px-1.5 shadow-sm ring-1 ring-slate-200 transition-all duration-300 backdrop-blur",

        // TEXT BASE
        "text-sm text-muted-foreground",

        // ANIMATION (SMOOTHER)
        "transition-all duration-300 ease-out",

        // FLOATING STATES
        "peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted-foreground",
        "peer-placeholder-shown:scale-100",

        "peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-focus:scale-[0.95]",

        "peer-not-placeholder-shown:top-1.5 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-primary",

        // DISABLED
        "peer-disabled:opacity-50",

        className,
      )}
      {...props}
    />
  );
}

export { Label };
